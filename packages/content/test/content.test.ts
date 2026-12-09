import { describe, expect, it } from 'vitest';
import { badges, getLevel, getTrack, lessonCount, lessonPassage, lessonQuestions, lessonTitle, Question, skills, Track, tracks, writingTask } from '../src';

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
    expect(getLevel(getTrack('toles')!, 'X').id).toBe('B');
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
  describe('nível Base (várias lições por habilidade)', () => {
    const track = getTrack('toles')!;
    const base = getLevel(track, 'B');
    it('vem antes do Starter', () => {
      expect(track.levels.map((l) => l.id).slice(0, 2)).toEqual(['B', 'S']);
    });
    it('tem o volume planejado para ~25 h', () => {
      expect(base.cards).toHaveLength(200);
      expect(lessonCount(base, 'vocab')).toBe(20);
      expect(lessonCount(base, 'gram')).toBe(12);
      expect(lessonCount(base, 'read')).toBe(8);
      expect(lessonCount(base, 'listen')).toBe(8);
      expect(lessonCount(base, 'write')).toBe(6);
    });
    it('termos e significados não se repetem (distratores de vocabulário ficam inequívocos)', () => {
      expect(new Set(base.cards.map((c) => c.term.toLowerCase())).size).toBe(200);
      expect(new Set(base.cards.map((c) => c.meaning.toLowerCase())).size).toBe(200);
    });
    it('cada lição gera questões válidas, e as objetivas têm explicação', () => {
      for (const s of ['vocab', 'gram', 'read', 'listen'] as const) {
        for (let i = 0; i < lessonCount(base, s); i++) {
          const qs = lessonQuestions(base, s, 9, i);
          expect(qs.length, `${s} ${i}`).toBeGreaterThanOrEqual(5);
          qs.forEach((q) => expect(() => Question.parse(q)).not.toThrow());
          if (s !== 'vocab') qs.forEach((q) => expect(q.explain, `${s} ${i}: ${q.q}`).toBeTruthy());
        }
      }
      expect(lessonPassage(base, 'listen', 7)?.text.length).toBeGreaterThan(20);
      expect(lessonTitle(base, 'read', 0)).toBeTruthy();
      expect(writingTask(base, 5)?.id).toBeTruthy();
    });
    it('lição fora do intervalo não gera questões', () => {
      expect(lessonQuestions(base, 'gram', 1, 99)).toEqual([]);
    });
    it('níveis antigos continuam com uma lição por habilidade', () => {
      const f = getLevel(track, 'F');
      for (const s of skills) expect(lessonCount(f, s.id)).toBe(s.id === 'write' ? f.writing.length : 1);
    });
  });
  it('o schema rejeita resposta fora das opções', () => {
    expect(Question.safeParse({ q: 'abc?', options: ['a', 'b'], answer: 2 }).success).toBe(false);
  });
});
