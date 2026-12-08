import { describe, expect, it } from 'vitest';
import {
  addDays,
  dailyGoalXp,
  earnedBadges,
  lessonXp,
  levelOf,
  levelProgress,
  newCard,
  preparation,
  review,
  streak,
  toDay,
  xpForLevel,
  type BadgeDef,
  type Stats,
} from '../src';

describe('datas', () => {
  it('soma dias atravessando meses e anos', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });
  it('converte no fuso de São Paulo', () => {
    expect(toDay(new Date('2026-12-09T01:00:00Z'))).toBe('2026-12-08');
  });
});

describe('níveis', () => {
  it('começa no nível 1 e sobe com a curva', () => {
    expect(levelOf(0)).toBe(1);
    expect(levelOf(49)).toBe(1);
    expect(levelOf(50)).toBe(2);
    expect(levelOf(200)).toBe(3);
    expect(levelOf(-10)).toBe(1);
  });
  it('xpForLevel é inverso de levelOf', () => {
    for (let l = 1; l < 20; l++) expect(levelOf(xpForLevel(l))).toBe(l);
  });
  it('calcula progresso dentro do nível', () => {
    expect(levelProgress(110)).toEqual({ level: 2, current: 60, needed: 150, ratio: 0.4 });
  });
});

describe('XP de lição', () => {
  it('lição perfeita', () => expect(lessonXp(6, 6)).toEqual({ ratio: 1, passed: true, perfect: true, xp: 110 }));
  it('aprovada com 70%', () => expect(lessonXp(7, 10)).toMatchObject({ passed: true, perfect: false, xp: 96 }));
  it('reprovada', () => expect(lessonXp(0, 3)).toMatchObject({ passed: false, xp: 11 }));
  it('rejeita entradas inválidas', () => {
    expect(() => lessonXp(1, 0)).toThrow();
    expect(() => lessonXp(4, 3)).toThrow();
  });
  it('meta diária tem piso', () => {
    expect(dailyGoalXp(20)).toBe(60);
    expect(dailyGoalXp(1)).toBe(15);
  });
});

describe('sequência', () => {
  const t = '2026-12-08';
  it('conta dias seguidos incluindo hoje', () => expect(streak(['2026-12-06', '2026-12-07', t], t)).toBe(3));
  it('não quebra se hoje ainda não estudou', () => expect(streak(['2026-12-06', '2026-12-07'], t)).toBe(2));
  it('zera com buraco', () => expect(streak(['2026-12-05'], t)).toBe(0));
});

describe('SM-2', () => {
  const t = '2026-12-08';
  it('intervalos crescem com acertos', () => {
    let c = newCard(t);
    c = review(c, 'good', t);
    expect(c).toMatchObject({ interval: 1, reps: 1, due: '2026-12-09' });
    c = review(c, 'good', t);
    expect(c.interval).toBe(3);
    c = review(c, 'good', t);
    expect(c.interval).toBe(8);
  });
  it('erro reinicia e mantém o cartão para hoje', () => {
    const c = review({ ease: 2.5, interval: 10, reps: 4, due: t }, 'again', t);
    expect(c).toMatchObject({ reps: 0, interval: 1, due: t });
    expect(c.ease).toBeLessThan(2.5);
  });
  it('ease nunca cai abaixo de 1.3', () => {
    let c = newCard(t);
    for (let i = 0; i < 20; i++) c = review(c, 'again', t);
    expect(c.ease).toBe(1.3);
  });
  it('fácil aumenta o ease', () => expect(review(newCard(t), 'easy', t).ease).toBe(2.6));
});

describe('preparação e conquistas', () => {
  it('percentual de etapas', () => {
    expect(preparation(1, 4, 4)).toBe(6);
    expect(preparation(99, 4, 4)).toBe(100);
    expect(preparation(0, 0, 4)).toBe(0);
  });
  const defs: BadgeDef[] = [
    { id: 'first', name: 'Primeiro passo', description: '', rule: { metric: 'answered', gte: 1 } },
    { id: 'streak3', name: 'Em chamas', description: '', rule: { metric: 'streak', gte: 3 } },
  ];
  const stats: Stats = { xp: 0, level: 1, streak: 1, answered: 5, cardsReviewed: 0, perfectLessons: 0, levelsCompleted: 0 };
  it('retorna só conquistas novas', () => {
    expect(earnedBadges(defs, stats).map((b) => b.id)).toEqual(['first']);
    expect(earnedBadges(defs, stats, ['first'])).toEqual([]);
  });
});
