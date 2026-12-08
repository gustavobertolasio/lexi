import 'server-only';
import { badges, getLevel, getTrack, skills, type Track } from '@lexi/content';
import { dailyGoalXp, levelOf, preparation, streak, toDay, type Stats } from '@lexi/core';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { supabaseServer } from './supabase/server';

export type Profile = {
  id: string;
  name: string;
  timezone: string;
  purpose: string | null;
  track_id: string;
  level_id: string | null;
  exam_date: string | null;
  minutes_per_day: number;
  reminder_time: string | null;
  focus: string[];
  onboarded: boolean;
  created_at: string;
};

/** Usuário autenticado (validado no servidor do Supabase, não só pelo cookie). */
export const getUser = cache(async () => {
  const supabase = await supabaseServer();
  const { data } = await supabase.auth.getUser();
  return data.user;
});

export const requireProfile = cache(async (opts: { onboarded?: boolean } = { onboarded: true }) => {
  const user = await getUser();
  if (!user) redirect('/entrar');
  const supabase = await supabaseServer();
  const { data: profile, error } = await supabase.from('profiles').select('*').eq('id', user.id).maybeSingle<Profile>();
  if (error) console.error('[requireProfile]', error.code, error.message);
  // Logado sem perfil: mandar para /entrar criaria um laço com o proxy (que devolve logados para /inicio).
  if (!profile) redirect('/auth/sem-perfil');
  if (opts.onboarded && !profile.onboarded) redirect('/configurar');
  return { user, profile };
});

export const trackOf = (p: Profile): Track => getTrack(p.track_id) ?? getTrack('toles')!;

/** Tudo o que as telas de progresso precisam, em consultas paralelas. */
export const loadProgress = cache(async () => {
  const { user, profile } = await requireProfile();
  const supabase = await supabaseServer();
  const track = trackOf(profile);
  const level = getLevel(track, profile.level_id);
  const today = toDay(new Date(), profile.timezone);

  const [xp, stages, earned, results, cards] = await Promise.all([
    supabase.from('xp_events').select('amount, reason, day').eq('user_id', user.id),
    supabase.from('stages').select('level_id, skill, completed_on').eq('user_id', user.id).eq('track_id', track.id),
    supabase.from('user_badges').select('badge_id, earned_on').eq('user_id', user.id),
    supabase.from('lesson_results').select('level_id, skill, correct, total').eq('user_id', user.id).eq('track_id', track.id),
    supabase.from('srs_cards').select('card_index, due').eq('user_id', user.id).eq('track_id', track.id).eq('level_id', level.id),
  ]);

  const events = xp.data ?? [];
  const totalXp = events.reduce((s, e) => s + e.amount, 0);
  const byDay = new Map<string, number>();
  events.forEach((e) => byDay.set(e.day, (byDay.get(e.day) ?? 0) + e.amount));
  const done = new Set((stages.data ?? []).map((s) => `${s.level_id}:${s.skill}`));
  const levelsCompleted = track.levels.filter((l) => skills.every((s) => done.has(`${l.id}:${s.id}`))).length;
  const res = results.data ?? [];
  const accuracy = (levelId: string, skill: string) => {
    const r = res.filter((x) => x.level_id === levelId && x.skill === skill);
    const t = r.reduce((s, x) => s + x.total, 0);
    return t ? Math.round((100 * r.reduce((s, x) => s + x.correct, 0)) / t) : null;
  };
  const seenCards = new Map((cards.data ?? []).map((c) => [c.card_index, c.due as string]));

  const stats: Stats = {
    xp: totalXp,
    level: levelOf(totalXp),
    streak: streak(byDay.keys(), today),
    answered: res.reduce((s, x) => s + x.total, 0),
    cardsReviewed: events.filter((e) => e.reason === 'card').length,
    perfectLessons: res.filter((x) => x.correct === x.total).length,
    levelsCompleted,
  };

  return {
    user,
    profile,
    track,
    level,
    today,
    stats,
    byDay,
    todayXp: byDay.get(today) ?? 0,
    goalXp: dailyGoalXp(profile.minutes_per_day),
    isDone: (levelId: string, skill: string) => done.has(`${levelId}:${skill}`),
    accuracy,
    preparation: preparation(done.size, track.levels.length, skills.length),
    earned: new Map((earned.data ?? []).map((b) => [b.badge_id, b.earned_on as string])),
    badges,
    cardsDue: [...seenCards.values()].filter((d) => d <= today).length,
    newCards: level.cards.length - seenCards.size,
    examDays: profile.exam_date ? Math.ceil((Date.parse(`${profile.exam_date}T12:00:00`) - Date.now()) / 864e5) : null,
  };
});
