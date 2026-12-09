'use server';

import { badges, getLevel, getTrack, lessonCount, lessonQuestions, type Level, ObjectiveSkill, placementItems, purposes, skills, SkillId, tracks, writingTask } from '@lexi/content';
import {
  earnedBadges,
  gradeText,
  lessonXp,
  placeLevel,
  levelOf,
  newCard,
  review,
  streak,
  toDay,
  XP,
  type CardState,
  type Stats,
} from '@lexi/core';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getUser } from '@/lib/data';
import { supabaseAdmin } from '@/lib/supabase/server';

const DAILY_XP_CAP = 600; // trava contra farm de XP

async function authed() {
  const user = await getUser();
  if (!user) throw new Error('não autenticado');
  const db = supabaseAdmin();
  const { data: profile } = await db.from('profiles').select('timezone, track_id').eq('id', user.id).single();
  return { userId: user.id, db, tz: (profile?.timezone as string) ?? 'America/Sao_Paulo' };
}

/* ---------------- Onboarding ---------------- */
const Goal = z
  .object({
    purpose: z.enum(purposes.map((p) => p.id) as [string, ...string[]]),
    trackId: z.enum(tracks.filter((t) => t.status === 'published').map((t) => t.id) as [string, ...string[]]),
    levelId: z.string().max(4),
    examDate: z.iso.date().nullable(),
    minutes: z.union([z.literal(10), z.literal(20), z.literal(30), z.literal(45)]),
    reminder: z.string().regex(/^\d{2}:\d{2}$/).nullable(),
    focus: z.array(SkillId).max(skills.length),
    timezone: z.string().max(64).optional(),
  })
  .refine((g) => getTrack(g.trackId)!.levels.some((l) => l.id === g.levelId), { message: 'nível inválido' });

export async function saveGoal(input: z.input<typeof Goal>) {
  const g = Goal.parse(input);
  const { userId, db } = await authed();
  let timezone = 'America/Sao_Paulo';
  try {
    if (g.timezone) timezone = new Intl.DateTimeFormat('en', { timeZone: g.timezone }).resolvedOptions().timeZone;
  } catch {}
  const { error } = await db
    .from('profiles')
    .update({
      purpose: g.purpose,
      track_id: g.trackId,
      level_id: g.levelId,
      exam_date: g.examDate,
      minutes_per_day: g.minutes,
      reminder_time: g.reminder,
      focus: [...new Set(g.focus)],
      timezone,
      onboarded: true,
    })
    .eq('id', userId);
  if (error) throw new Error('falha ao salvar o plano');
  revalidatePath('/', 'layout');
  return { ok: true };
}

export async function setCurrentLevel(levelId: string) {
  const { userId, db } = await authed();
  const { data } = await db.from('profiles').select('track_id').eq('id', userId).single();
  const track = getTrack(data?.track_id ?? 'toles');
  if (!track?.levels.some((l) => l.id === levelId)) throw new Error('nível inválido');
  await db.from('profiles').update({ level_id: levelId }).eq('id', userId);
  revalidatePath('/', 'layout');
}

/* ---------------- Lições (corrigidas no servidor) ---------------- */
const LessonRef = z.object({
  trackId: z.string().max(32),
  levelId: z.string().max(4),
  skill: ObjectiveSkill,
  seed: z.number().int().min(1).max(2 ** 31),
  lesson: z.number().int().min(0).max(199).default(0),
});

function questionsFor(ref: z.infer<typeof LessonRef>) {
  const track = getTrack(ref.trackId);
  if (!track) throw new Error('trilha inválida');
  const level = track.levels.find((l) => l.id === ref.levelId);
  if (!level) throw new Error('nível inválido');
  if (ref.lesson >= lessonCount(level, ref.skill)) throw new Error('lição inválida');
  return lessonQuestions(level, ref.skill, ref.seed, ref.lesson);
}

/**
 * A etapa só fecha quando todas as lições da habilidade foram aprovadas
 * (no nível com uma lição só, basta a aprovação atual).
 */
async function allLessonsPassed(userId: string, trackId: string, level: Level, skill: SkillId) {
  const n = lessonCount(level, skill);
  if (n === 1) return true;
  const db = supabaseAdmin();
  const where = { user_id: userId, track_id: trackId, level_id: level.id };
  if (skill === 'write') {
    const { data } = await db.from('writing_submissions').select('task_id').match(where).eq('passed', true);
    const ok = new Set((data ?? []).map((r) => r.task_id));
    return level.writing.every((t) => ok.has(t.id));
  }
  const { data } = await db.from('lesson_results').select('lesson, correct, total').match({ ...where, skill });
  const ok = new Set((data ?? []).filter((r) => lessonXp(r.correct, r.total).passed).map((r) => r.lesson));
  return Array.from({ length: n }, (_, i) => i).every((i) => ok.has(i));
}

/** Corrige uma questão (sem gravar nada) para o feedback imediato. */
export async function gradeAnswer(input: z.input<typeof LessonRef> & { index: number; choice: number }) {
  await authed();
  const ref = LessonRef.parse(input);
  const q = questionsFor(ref)[z.number().int().min(0).parse(input.index)];
  if (!q) throw new Error('questão inválida');
  return { correct: q.answer === input.choice, answer: q.answer, explain: q.explain ?? null };
}

export async function submitLesson(input: z.input<typeof LessonRef> & { answers: number[] }) {
  const { userId, db, tz } = await authed();
  const ref = LessonRef.parse(input);
  const qs = questionsFor(ref);
  const answers = z.array(z.number().int().min(-1).max(5)).length(qs.length).parse(input.answers);
  const correct = qs.filter((q, i) => q.answer === answers[i]).length;
  const result = lessonXp(correct, qs.length);
  const today = toDay(new Date(), tz);
  const before = await statsOf(userId, tz);

  await db.from('lesson_results').insert({
    user_id: userId,
    track_id: ref.trackId,
    level_id: ref.levelId,
    skill: ref.skill,
    lesson: ref.lesson,
    correct,
    total: qs.length,
  });
  const xp = await awardXp(userId, result.xp, 'lesson', today);
  const level = getTrack(ref.trackId)!.levels.find((l) => l.id === ref.levelId)!;
  if (result.passed && (await allLessonsPassed(userId, ref.trackId, level, ref.skill))) {
    await db
      .from('stages')
      .upsert(
        { user_id: userId, track_id: ref.trackId, level_id: ref.levelId, skill: ref.skill, completed_on: today },
        { onConflict: 'user_id,track_id,level_id,skill', ignoreDuplicates: true },
      );
  }
  const rewards = await rewardsAfter(userId, tz, before);
  revalidatePath('/', 'layout');
  return { correct, total: qs.length, ...result, xp, ...rewards };
}

/* ---------------- Escrita livre (rubrica determinística) ---------------- */
/** Versão do motor + rubricas: gravada em cada redação para permitir reavaliação futura. */
const GRADER_VERSION = 'rubric-v1';

const Writing = z.object({
  trackId: z.string().max(32),
  levelId: z.string().max(4),
  taskId: z.string().max(64),
  text: z.string().trim().min(1, 'Escreva sua resposta.').max(5000, 'Texto longo demais.'),
});

export async function submitWriting(input: z.input<typeof Writing>) {
  const w = Writing.parse(input);
  const { userId, db, tz } = await authed();
  const track = getTrack(w.trackId);
  const level = track?.levels.find((l) => l.id === w.levelId);
  const task = level && writingTask(level, w.taskId);
  if (!track || !level || !task) throw new Error('tarefa inválida');

  const result = gradeText(w.text, task.rubric, task.prompt);
  const today = toDay(new Date(), tz);
  const before = await statsOf(userId, tz);
  const { error } = await db.from('writing_submissions').insert({
    user_id: userId,
    track_id: track.id,
    level_id: level.id,
    task_id: task.id,
    body: w.text,
    score: result.score,
    passed: result.passed,
    feedback: result,
    grader_version: GRADER_VERSION,
  });
  if (error) throw new Error('falha ao salvar a redação');
  const xp = await awardXp(userId, lessonXp(Math.round(result.score / 10), 10).xp, 'lesson', today);
  if (result.passed && (await allLessonsPassed(userId, track.id, level, 'write'))) {
    await db
      .from('stages')
      .upsert(
        { user_id: userId, track_id: track.id, level_id: level.id, skill: 'write', completed_on: today },
        { onConflict: 'user_id,track_id,level_id,skill', ignoreDuplicates: true },
      );
  }
  const rewards = await rewardsAfter(userId, tz, before);
  revalidatePath('/', 'layout');
  return { ...result, xp, modelAnswer: task.modelAnswer, ...rewards };
}

/* ---------------- Nivelamento (corrigido no servidor) ---------------- */
const PlacementInput = z.object({
  trackId: z.string().max(32),
  seed: z.number().int().min(1).max(2 ** 31),
  /** Índice escolhido por item; -1 = "não sei". */
  answers: z.array(z.number().int().min(-1).max(4)),
});

export async function gradePlacement(input: z.input<typeof PlacementInput>) {
  const p = PlacementInput.parse(input);
  const { userId, db } = await authed();
  const track = getTrack(p.trackId);
  if (!track?.placement) throw new Error('trilha sem nivelamento');
  const items = placementItems(track, p.seed);
  if (p.answers.length !== items.length) throw new Error('respostas incompletas');

  const marked = items.map((it, i) => ({ band: it.band, correct: p.answers[i] === it.answer }));
  const order = track.levels.map((l) => l.id);
  const placed = placeLevel(marked, order, track.placement.threshold);
  await db.from('placement_results').insert({
    user_id: userId,
    track_id: track.id,
    level_id: placed.level,
    correct: placed.correct,
    total: placed.total,
    bands: placed.bands,
  });
  const names = Object.fromEntries(track.levels.map((l) => [l.id, l.name]));
  return {
    level: placed.level,
    correct: placed.correct,
    total: placed.total,
    bands: placed.bands.map((b) => ({ ...b, name: names[b.id]! })),
    // Revisão dos erros: o gabarito só é revelado depois de entregar a prova.
    review: items
      .map((it, i) => ({ it, chosen: p.answers[i]! }))
      .filter(({ it, chosen }) => chosen !== it.answer)
      .map(({ it, chosen }) => ({
        q: it.q,
        band: names[it.band]!,
        chosen: chosen >= 0 ? it.options[chosen]! : null,
        correct: it.options[it.answer]!,
        explain: it.explain ?? '',
      })),
  };
}

/* ---------------- Flashcards ---------------- */
const Rate = z.object({ index: z.number().int().min(0).max(500), grade: z.enum(['again', 'hard', 'good', 'easy']) });

export async function rateCard(input: z.input<typeof Rate>) {
  const { index, grade } = Rate.parse(input);
  const { userId, db, tz } = await authed();
  const { data: p } = await db.from('profiles').select('track_id, level_id').eq('id', userId).single();
  const track = getTrack(p?.track_id ?? 'toles')!;
  const level = getLevel(track, p?.level_id);
  if (index >= level.cards.length) throw new Error('cartão inválido');
  const today = toDay(new Date(), tz);
  const before = await statsOf(userId, tz);
  const { data: row } = await db
    .from('srs_cards')
    .select('ease, interval, reps, due')
    .match({ user_id: userId, track_id: track.id, level_id: level.id, card_index: index })
    .maybeSingle();
  const current: CardState = row ? { ...row, ease: Number(row.ease) } : newCard(today);
  if (current.due > today) return { skipped: true as const }; // não está pendente: não gera XP
  const next = review(current, grade, today);
  await db.from('srs_cards').upsert({ user_id: userId, track_id: track.id, level_id: level.id, card_index: index, ...next });
  await awardXp(userId, XP.card, 'card', today);
  const rewards = await rewardsAfter(userId, tz, before);
  return { skipped: false as const, due: next.due, ...rewards };
}

/* ---------------- XP, estatísticas e conquistas ---------------- */
async function awardXp(userId: string, amount: number, reason: 'lesson' | 'card', day: string) {
  const db = supabaseAdmin();
  const { data } = await db.from('xp_events').select('amount').eq('user_id', userId).eq('day', day);
  const todayTotal = (data ?? []).reduce((s, e) => s + e.amount, 0);
  const granted = Math.max(0, Math.min(amount, DAILY_XP_CAP - todayTotal));
  if (granted > 0) await db.from('xp_events').insert({ user_id: userId, amount: granted, reason, day });
  return granted;
}

async function statsOf(userId: string, tz: string): Promise<Stats> {
  const db = supabaseAdmin();
  const [xp, res, st] = await Promise.all([
    db.from('xp_events').select('amount, reason, day').eq('user_id', userId),
    db.from('lesson_results').select('correct, total').eq('user_id', userId),
    db.from('stages').select('track_id, level_id, skill').eq('user_id', userId),
  ]);
  const events = xp.data ?? [];
  const total = events.reduce((s, e) => s + e.amount, 0);
  const done = new Set((st.data ?? []).map((s) => `${s.track_id}:${s.level_id}:${s.skill}`));
  const levelsCompleted = tracks.reduce(
    (n, t) => n + t.levels.filter((l) => skills.every((s) => done.has(`${t.id}:${l.id}:${s.id}`))).length,
    0,
  );
  return {
    xp: total,
    level: levelOf(total),
    streak: streak(new Set(events.map((e) => e.day)), toDay(new Date(), tz)),
    answered: (res.data ?? []).reduce((s, r) => s + r.total, 0),
    cardsReviewed: events.filter((e) => e.reason === 'card').length,
    perfectLessons: (res.data ?? []).filter((r) => r.correct === r.total).length,
    levelsCompleted,
  };
}

async function rewardsAfter(userId: string, tz: string, before: Stats) {
  const db = supabaseAdmin();
  const after = await statsOf(userId, tz);
  const { data: owned } = await db.from('user_badges').select('badge_id').eq('user_id', userId);
  const fresh = earnedBadges(badges, after, (owned ?? []).map((b) => b.badge_id));
  if (fresh.length) {
    await db.from('user_badges').upsert(
      fresh.map((b) => ({ user_id: userId, badge_id: b.id, earned_on: toDay(new Date(), tz) })),
      { onConflict: 'user_id,badge_id', ignoreDuplicates: true },
    );
  }
  return {
    totalXp: after.xp,
    level: after.level,
    levelUp: after.level > before.level,
    newBadges: fresh.map((b) => ({ id: b.id, name: b.name, description: b.description })),
  };
}
