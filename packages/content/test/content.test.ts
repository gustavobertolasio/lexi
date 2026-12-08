import { describe, expect, it } from 'vitest';
import { badges, getLevel, getTrack, lessonQuestions, Question, skills, Track, tracks } from '../src';

describe('conteúdo', () => {
  it.each(tracks.map((t) => [t.id, t]))('trilha %s segue o schema', (_, t) => {
    expect(() => Track.parse(t)).not.toThrow();
  });
  it('ids de conquistas são únicos', () => {
    expect(new Set(badges.map((b) => b.id)).size).toBe(badges.length);
  });
  it('trilhas "em breve" não são retornadas', () => {
    expect(getTrack('dele')).toBeUndefined();
    expect(getTrack('toles')?.id).toBe('toles');
  });
  it('nível desconhecido cai no primeiro', () => {
    expect(getLevel(getTrack('toles')!, 'X').id).toBe('S');
  });
  it('questões geradas de todas as habilidades são válidas e determinísticas', () => {
    const level = getLevel(getTrack('toles')!, 'F');
    for (const s of skills.filter((x) => x.id !== 'write') as { id: 'vocab' | 'gram' | 'read' | 'listen' }[]) {
      const qs = lessonQuestions(level, s.id, 42);
      expect(qs.length).toBeGreaterThan(0);
      qs.forEach((q) => expect(() => Question.parse(q)).not.toThrow());
    }
    expect(lessonQuestions(level, 'vocab', 42)).toEqual(lessonQuestions(level, 'vocab', 42));
  });
  it('o schema rejeita resposta fora das opções', () => {
    expect(Question.safeParse({ q: 'abc?', options: ['a', 'b'], answer: 2 }).success).toBe(false);
  });
});
