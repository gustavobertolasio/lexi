import type { BadgeDef } from '@lexi/core';
import { type Level, type ObjectiveSkill, type Passage, type PlacementItem, type Question, type SkillId, type Track, type WritingTask } from './schema';
import { toles } from './tracks/toles';

export * from './schema';

export const tracks: Track[] = [
  toles,
  {
    id: 'dele',
    name: 'DELE',
    title: 'Espanhol Jurídico · DELE',
    description: 'Em breve.',
    speechLang: 'es-ES',
    status: 'soon',
    levels: [],
  },
];

export const skills: { id: SkillId; name: string }[] = [
  { id: 'vocab', name: 'Vocabulário' },
  { id: 'gram', name: 'Gramática' },
  { id: 'read', name: 'Leitura' },
  { id: 'listen', name: 'Escuta' },
  { id: 'write', name: 'Escrita' },
];

export const purposes = [
  { id: 'exam', name: 'Passar em uma prova', description: 'TOLES, certificações, processos seletivos' },
  { id: 'career', name: 'Usar no trabalho', description: 'Contratos, e-mails e reuniões com clientes' },
  { id: 'study', name: 'Estudar por conta própria', description: 'No meu ritmo, sem prazo' },
] as const;

export const badges: BadgeDef[] = [
  { id: 'first', name: 'Primeiro passo', description: 'Responda sua primeira questão', rule: { metric: 'answered', gte: 1 } },
  { id: 'streak3', name: 'Em chamas', description: '3 dias seguidos', rule: { metric: 'streak', gte: 3 } },
  { id: 'streak7', name: 'Semana de tribunal', description: '7 dias seguidos', rule: { metric: 'streak', gte: 7 } },
  { id: 'cards20', name: 'Memória de jurista', description: 'Revise 20 flashcards', rule: { metric: 'cardsReviewed', gte: 20 } },
  { id: 'perfect', name: 'Veredito perfeito', description: '100% em uma lição', rule: { metric: 'perfectLessons', gte: 1 } },
  { id: 'lvl5', name: 'Bacharel', description: 'Chegue ao nível 5', rule: { metric: 'level', gte: 5 } },
  { id: 'xp1000', name: 'Sócio do escritório', description: 'Acumule 1.000 XP', rule: { metric: 'xp', gte: 1000 } },
  { id: 'stage', name: 'Etapa vencida', description: 'Conclua um nível inteiro da trilha', rule: { metric: 'levelsCompleted', gte: 1 } },
];

export const getTrack = (id: string) => tracks.find((t) => t.id === id && t.status === 'published');
export const getLevel = (track: Track, id: string | null | undefined): Level =>
  track.levels.find((l) => l.id === id) ?? track.levels[0]!;

const grammarLessons = (l: Level): Question[][] =>
  Array.isArray(l.grammar[0]) ? (l.grammar as Question[][]) : [l.grammar as Question[]];
const passages = (l: Level, skill: 'read' | 'listen'): Passage[] => {
  const x = skill === 'read' ? l.reading : l.listening;
  return Array.isArray(x) ? x : [x];
};
const cardLessons = (l: Level) => {
  const size = l.cardsPerLesson ?? l.cards.length;
  return Array.from({ length: Math.ceil(l.cards.length / size) }, (_, i) => l.cards.slice(i * size, (i + 1) * size));
};

/** Quantas lições a habilidade tem no nível (escrita: uma por tarefa). */
export function lessonCount(level: Level, skill: SkillId): number {
  if (skill === 'write') return level.writing.length;
  if (skill === 'gram') return grammarLessons(level).length;
  if (skill === 'vocab') return cardLessons(level).length;
  return passages(level, skill).length;
}

/** Título da lição, quando houver. */
export function lessonTitle(level: Level, skill: SkillId, lesson: number): string | null {
  if (skill === 'write') return level.writing[lesson]?.title ?? null;
  if (skill === 'read' || skill === 'listen') return passages(level, skill)[lesson]?.title ?? null;
  return null;
}

/** Texto de apoio de uma lição de leitura ou escuta. */
export const lessonPassage = (level: Level, skill: 'read' | 'listen', lesson = 0): Passage | undefined => passages(level, skill)[lesson];

/** Questões de uma lição. Vocabulário é gerado a partir dos cards com distratores determinísticos por semente. */
export function lessonQuestions(level: Level, skill: ObjectiveSkill, seed = 1, lesson = 0): Question[] {
  if (skill === 'gram') return grammarLessons(level)[lesson] ?? [];
  if (skill === 'read' || skill === 'listen') return passages(level, skill)[lesson]?.questions ?? [];
  const rand = mulberry32(seed);
  const shuffle = <T,>(a: T[]) => a.map((v) => [rand(), v] as const).sort((x, y) => x[0] - y[0]).map(([, v]) => v);
  // Distratores vêm do nível inteiro: só a lição deixaria as opções fáceis demais.
  return shuffle(cardLessons(level)[lesson] ?? [])
    .slice(0, 6)
    .map((card) => {
      const others = shuffle(level.cards.filter((x) => x !== card).map((x) => x.meaning)).slice(0, 2);
      const options = shuffle([card.meaning, ...others]);
      return { q: `O que significa “${card.term}”?`, options, answer: options.indexOf(card.meaning) };
    });
}

/** Tarefa de escrita do nível: pelo id, ou pela posição (lição). */
export const writingTask = (level: Level, id: string | number = 0): WritingTask | undefined =>
  typeof id === 'string' ? level.writing.find((w) => w.id === id) : level.writing[id];

/**
 * Itens do nivelamento com as opções embaralhadas pela semente (o gabarito no arquivo pode ficar
 * sempre na mesma posição). Mesma semente → mesma ordem: o servidor reconstrói para corrigir.
 */
export function placementItems(track: Track, seed: number): PlacementItem[] {
  const rand = mulberry32(seed);
  return (track.placement?.items ?? []).map((item) => {
    const order = item.options.map((_, i) => i).map((i) => [rand(), i] as const).sort((a, b) => a[0] - b[0]).map(([, i]) => i);
    return { ...item, options: order.map((i) => item.options[i]!), answer: order.indexOf(item.answer) };
  });
}

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
