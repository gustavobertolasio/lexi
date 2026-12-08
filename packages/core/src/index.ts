/**
 * Regras de negócio puras (sem I/O). Rodam no servidor: o cliente nunca decide XP, nível ou conquistas.
 */

/* ---------- Datas (sempre 'YYYY-MM-DD' no fuso do usuário) ---------- */
export type Day = string;
export const toDay = (d: Date, timeZone = 'America/Sao_Paulo'): Day => d.toLocaleDateString('sv', { timeZone });
export const addDays = (day: Day, n: number): Day => {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

/* ---------- XP e níveis ---------- */
export const XP = { correct: 10, wrong: 2, card: 5, lessonPassed: 20, lessonPerfect: 50, lessonFailed: 5 } as const;
export const PASS_RATIO = 0.7;

/** Nível = floor(sqrt(xp/50)) + 1 → curva que desacelera. */
export const levelOf = (xp: number): number => Math.floor(Math.sqrt(Math.max(0, xp) / 50)) + 1;
/** XP acumulado necessário para atingir o nível `l`. */
export const xpForLevel = (l: number): number => 50 * (Math.max(1, l) - 1) ** 2;
export function levelProgress(xp: number) {
  const level = levelOf(xp);
  const from = xpForLevel(level);
  const to = xpForLevel(level + 1);
  return { level, current: xp - from, needed: to - from, ratio: (xp - from) / (to - from) };
}

/** XP de uma lição, calculado no servidor a partir das respostas corrigidas. */
export function lessonXp(correct: number, total: number) {
  if (total <= 0) throw new Error('lição sem questões');
  if (correct < 0 || correct > total) throw new Error('acertos fora do intervalo');
  const ratio = correct / total;
  const perAnswer = correct * XP.correct + (total - correct) * XP.wrong;
  const bonus = ratio === 1 ? XP.lessonPerfect : ratio >= PASS_RATIO ? XP.lessonPassed : XP.lessonFailed;
  return { ratio, passed: ratio >= PASS_RATIO, perfect: ratio === 1, xp: perAnswer + bonus };
}

/** Meta diária em XP a partir dos minutos/dia escolhidos. */
export const dailyGoalXp = (minutesPerDay: number) => Math.max(15, Math.round(minutesPerDay * 3));

/* ---------- Sequência (streak) ---------- */
/** Dias seguidos com estudo. Se hoje ainda não houve estudo, conta a partir de ontem (não “quebra” cedo). */
export function streak(activeDays: Iterable<Day>, today: Day): number {
  const set = new Set(activeDays);
  let day = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(day)) {
    n++;
    day = addDays(day, -1);
  }
  return n;
}

/* ---------- Repetição espaçada (SM-2) ---------- */
export type CardState = { ease: number; interval: number; reps: number; due: Day };
export type Grade = 'again' | 'hard' | 'good' | 'easy';
const QUALITY: Record<Grade, number> = { again: 1, hard: 3, good: 4, easy: 5 };
export const newCard = (today: Day): CardState => ({ ease: 2.5, interval: 0, reps: 0, due: today });

export function review(card: CardState, grade: Grade, today: Day): CardState {
  const q = QUALITY[grade];
  let { ease, interval, reps } = card;
  if (q < 3) {
    reps = 0;
    interval = 1;
  } else {
    interval = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease);
    reps += 1;
  }
  ease = Math.max(1.3, ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return { ease: Number(ease.toFixed(2)), interval, reps, due: addDays(today, grade === 'again' ? 0 : interval) };
}

/* ---------- Progresso de preparação ---------- */
/** % de etapas concluídas da trilha (cada nível × cada habilidade). */
export function preparation(completedStages: number, levels: number, skillsPerLevel: number) {
  const total = levels * skillsPerLevel;
  return total === 0 ? 0 : Math.round((100 * Math.min(completedStages, total)) / total);
}

/* ---------- Conquistas (regras declarativas) ---------- */
export type Stats = {
  xp: number;
  level: number;
  streak: number;
  answered: number;
  cardsReviewed: number;
  perfectLessons: number;
  levelsCompleted: number;
};
export type BadgeRule = { metric: keyof Stats; gte: number };
export type BadgeDef = { id: string; name: string; description: string; rule: BadgeRule };

export const earnedBadges = (defs: BadgeDef[], stats: Stats, alreadyEarned: Iterable<string> = []) => {
  const owned = new Set(alreadyEarned);
  return defs.filter((b) => !owned.has(b.id) && stats[b.rule.metric] >= b.rule.gte);
};
export * from './grading';
