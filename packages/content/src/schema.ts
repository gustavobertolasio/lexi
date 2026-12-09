import { z } from 'zod';

/**
 * Formato do conteúdo. É o contrato entre os agentes (autor e corretor), a plataforma e o futuro CMS.
 * Tudo aqui é validado no `pnpm test`: conteúdo fora do formato não chega à produção.
 */

export const Question = z
  .object({
    q: z.string().min(3),
    options: z.array(z.string().min(1)).min(2).max(5),
    answer: z.number().int().min(0),
    /** Por que a resposta certa é a certa e qual a armadilha comum (pt-BR). Escrito pelo agente corretor. */
    explain: z.string().min(10).optional(),
  })
  .refine((x) => x.answer < x.options.length, { message: 'answer fora das opções' })
  .refine((x) => new Set(x.options).size === x.options.length, { message: 'opções duplicadas' });

export const Card = z.object({ term: z.string().min(1), meaning: z.string().min(1), example: z.string().min(1) });

/** Habilidades com questões objetivas. */
export const ObjectiveSkill = z.enum(['vocab', 'gram', 'read', 'listen']);
export type ObjectiveSkill = z.infer<typeof ObjectiveSkill>;
export const SkillId = z.enum(['vocab', 'gram', 'read', 'listen', 'write']);
export type SkillId = z.infer<typeof SkillId>;

/* ---------- Correção de texto aberto (formato de @lexi/core › Rubric) ---------- */
const Pattern = z.string().min(1).refine((p) => !/\*\s*\*/.test(p) && !/^\s*\*|\*\s*$/.test(p), 'curinga no início/fim ou duplicado');
export const Concept = z.object({
  id: z.string(),
  label: z.string().min(3),
  any: z.array(Pattern).min(1),
  ignoreNegation: z.boolean().optional(),
});
export const Criterion = z
  .object({
    id: z.string(),
    label: z.string().min(3),
    weight: z.number().positive(),
    concepts: z.array(Concept).min(1),
    need: z.number().int().min(1),
    met: z.string().min(5),
    missed: z.string().min(5),
  })
  .refine((c) => c.need <= c.concepts.length, { message: 'need maior que o número de conceitos' });
export const Rubric = z
  .object({
    criteria: z.array(Criterion).min(2),
    penalties: z.array(z.object({ id: z.string(), label: z.string(), any: z.array(Pattern).min(1), deduct: z.number().int().min(1).max(50), feedback: z.string().min(10) })).optional(),
    minWords: z.number().int().min(10),
    maxWords: z.number().int(),
    passScore: z.number().int().min(30).max(90),
    formal: z.boolean(),
  })
  .refine((r) => r.maxWords > r.minWords, { message: 'maxWords deve ser maior que minWords' });

/** Respostas de referência que calibram a rubrica: o teste exige que a nota caia na faixa. */
export const Calibration = z.object({
  label: z.enum(['excelente', 'boa', 'mediana', 'fraca', 'fora do tema', 'truque']),
  text: z.string().min(1),
  expect: z.tuple([z.number().min(0).max(100), z.number().min(0).max(100)]),
  /** Por que essa resposta merece essa faixa (para revisão humana). */
  why: z.string().min(10),
});

export const WritingTask = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** Tipo de tarefa, como na prova. */
  kind: z.enum(['email', 'letter', 'clause', 'memo', 'advice', 'short-answer']),
  title: z.string(),
  /** Enunciado mostrado ao aluno (em inglês, como na prova). */
  prompt: z.string().min(40),
  /** Instruções e dicas em pt-BR. */
  guidance: z.array(z.string()).min(1),
  rubric: Rubric,
  /** Resposta-modelo mostrada depois da correção. */
  modelAnswer: z.string().min(40),
  calibration: z.array(Calibration).min(3),
});

/* ---------- Conteúdo de preparação antes da trilha ---------- */
export const Briefing = z.object({
  summary: z.string().min(40),
  objectives: z.array(z.string()).min(3),
  /** Como o nível é trabalhado no Lexi. */
  approach: z.array(z.string()).min(3),
  /** O que a prova cobra neste nível, sem inventar dados oficiais. */
  exam: z.string().min(40),
  /** Uma linha por habilidade do nível. */
  skills: z.record(SkillId, z.string().min(10)),
  tips: z.array(z.string()).min(2),
});

/** Texto de leitura ou de escuta com as suas questões. */
export const Passage = z.object({
  /** Título da lição (recomendado quando o nível tem várias). */
  title: z.string().optional(),
  text: z.string().min(10),
  questions: z.array(Question).min(1),
});

export const Level = z.object({
  id: z.string().regex(/^[A-Z][A-Z0-9]*$/),
  name: z.string(),
  cefr: z.string(),
  briefing: Briefing,
  cards: z.array(Card).min(4),
  /** Cards por lição de vocabulário. Sem isso, todos os cards formam uma lição só. */
  cardsPerLesson: z.number().int().min(6).optional(),
  /**
   * Lições: um array simples é uma lição; um array de arrays (ou de textos) são várias.
   * A etapa só conta como concluída quando todas as lições da habilidade forem aprovadas.
   */
  grammar: z.union([z.array(Question).min(1), z.array(z.array(Question).min(4)).min(2)]),
  reading: z.union([Passage, z.array(Passage).min(2)]),
  listening: z.union([Passage, z.array(Passage).min(2)]),
  writing: z.array(WritingTask).min(1),
});

/* ---------- Nivelamento ---------- */
export const PlacementItem = z.intersection(
  Question,
  z.object({
    /** Nível que a questão discrimina (id de um Level da trilha). */
    band: z.string(),
    skill: z.enum(['vocab', 'gram', 'read']),
    /** Texto de apoio (leitura). */
    passage: z.string().min(20).optional(),
  }),
);

export const Placement = z.object({
  /** Acerto mínimo para considerar um bloco dominado. */
  threshold: z.number().min(0.5).max(0.9),
  minutes: z.number().int().positive(),
  items: z.array(PlacementItem).min(20),
});

export const Track = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    name: z.string(),
    title: z.string(),
    description: z.string(),
    speechLang: z.string(),
    status: z.enum(['published', 'soon']),
    placement: Placement.optional(),
    levels: z.array(Level),
  })
  .superRefine((t, ctx) => {
    if (t.status !== 'published') return;
    if (!t.placement) ctx.addIssue({ code: 'custom', message: 'trilha publicada precisa de nivelamento' });
    const ids = new Set(t.levels.map((l) => l.id));
    t.placement?.items.forEach((it, i) => {
      if (!ids.has(it.band)) ctx.addIssue({ code: 'custom', path: ['placement', 'items', i, 'band'], message: `nível ${it.band} não existe` });
      if (!it.explain) ctx.addIssue({ code: 'custom', path: ['placement', 'items', i, 'explain'], message: 'item de nivelamento sem explicação' });
    });
    for (const id of ids) {
      const n = t.placement?.items.filter((it) => it.band === id).length ?? 0;
      if (n < 8) ctx.addIssue({ code: 'custom', path: ['placement'], message: `nível ${id} tem ${n} itens no nivelamento (mínimo 8)` });
    }
  });

export type Question = z.infer<typeof Question>;
export type Passage = z.infer<typeof Passage>;
export type Card = z.infer<typeof Card>;
export type Level = z.infer<typeof Level>;
export type Track = z.infer<typeof Track>;
export type WritingTask = z.infer<typeof WritingTask>;
export type Briefing = z.infer<typeof Briefing>;
export type PlacementItem = z.infer<typeof PlacementItem>;
export type Placement = z.infer<typeof Placement>;
