import { gradeText } from '@lexi/core';
import { describe, expect, it } from 'vitest';
import { getTrack, placementItems, tracks, writingTask } from '../src';

const published = tracks.filter((t) => t.status === 'published');
const tasks = published.flatMap((t) => t.levels.flatMap((l) => l.writing.map((w) => ({ track: t.id, level: l.id, w }))));

/**
 * Calibração das rubricas (responsabilidade do agente legal-english-grader):
 * cada resposta de referência precisa cair na faixa de nota esperada.
 */
describe('calibração das tarefas de escrita', () => {
  const cases = tasks.flatMap(({ track, level, w }) =>
    w.calibration.map((c) => [`${track}/${level}/${w.id} · ${c.label}`, w, c] as const),
  );
  it.each(cases)('%s', (_, w, c) => {
    const r = gradeText(c.text, w.rubric, w.prompt);
    const [min, max] = c.expect;
    expect(r.score, `nota ${r.score}; ${r.criteria.map((x) => `${x.id}=${Math.round(x.score)}`).join(' ')}; ${r.issues.map((i) => i.id).join(',')}`).toBeGreaterThanOrEqual(min);
    expect(r.score).toBeLessThanOrEqual(max);
  });

  it('o modelo de resposta passa com folga em todas as tarefas', () => {
    for (const { w } of tasks) expect(gradeText(w.modelAnswer, w.rubric, w.prompt).score, w.id).toBeGreaterThanOrEqual(80);
  });

  it('toda tarefa tem calibração excelente e uma negativa (fraca, fora do tema ou truque)', () => {
    for (const { w } of tasks) {
      const labels = w.calibration.map((c) => c.label);
      expect(labels, w.id).toContain('excelente');
      expect(labels.some((l) => ['fraca', 'fora do tema', 'truque'].includes(l)), w.id).toBe(true);
    }
  });

  it('ids de tarefa são únicos e writingTask encontra por id', () => {
    const ids = tasks.map((t) => t.w.id);
    expect(new Set(ids).size).toBe(ids.length);
    const level = getTrack('toles')!.levels[0]!;
    expect(writingTask(level)?.id).toBe(level.writing[0]!.id);
    expect(writingTask(level, 'nao-existe')).toBeUndefined();
  });
});

describe('nivelamento', () => {
  const track = getTrack('toles')!;

  it('tem 50 itens, 10 por nível (Base incluído)', () => {
    expect(track.placement!.items).toHaveLength(50);
    for (const l of track.levels) expect(track.placement!.items.filter((i) => i.band === l.id)).toHaveLength(10);
  });

  it('embaralha as opções de forma determinística sem perder o gabarito', () => {
    const a = placementItems(track, 7);
    expect(a).toEqual(placementItems(track, 7));
    a.forEach((it, i) => {
      const orig = track.placement!.items[i]!;
      expect(it.options[it.answer]).toBe(orig.options[orig.answer]);
      expect([...it.options].sort()).toEqual([...orig.options].sort());
    });
    // A resposta certa não fica sempre na mesma posição.
    expect(new Set(a.map((x) => x.answer)).size).toBeGreaterThan(2);
  });

  it('trilha sem nivelamento devolve lista vazia', () => {
    expect(placementItems({ ...track, placement: undefined }, 1)).toEqual([]);
  });
});
