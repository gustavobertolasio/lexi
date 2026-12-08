import { z } from 'zod';

/** Formato do conteúdo. O futuro CMS (Payload) vai gravar exatamente neste formato. */
export const Question = z
  .object({ q: z.string().min(3), options: z.array(z.string().min(1)).min(2).max(5), answer: z.number().int().min(0) })
  .refine((x) => x.answer < x.options.length, { message: 'answer fora das opções' })
  .refine((x) => new Set(x.options).size === x.options.length, { message: 'opções duplicadas' });

export const Card = z.object({ term: z.string().min(1), meaning: z.string().min(1), example: z.string().min(1) });

export const SkillId = z.enum(['vocab', 'gram', 'read', 'listen']);
export type SkillId = z.infer<typeof SkillId>;

export const Level = z.object({
  id: z.string().regex(/^[A-Z][A-Z0-9]*$/),
  name: z.string(),
  cefr: z.string(),
  cards: z.array(Card).min(4),
  grammar: z.array(Question).min(1),
  reading: z.object({ text: z.string().min(20), questions: z.array(Question).min(1) }),
  listening: z.object({ text: z.string().min(10), questions: z.array(Question).min(1) }),
});

export const Track = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string(),
  title: z.string(),
  description: z.string(),
  speechLang: z.string(),
  status: z.enum(['published', 'soon']),
  levels: z.array(Level),
});

export type Question = z.infer<typeof Question>;
export type Card = z.infer<typeof Card>;
export type Level = z.infer<typeof Level>;
export type Track = z.infer<typeof Track>;
