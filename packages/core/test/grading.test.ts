import { describe, expect, it } from 'vitest';
import { copiedRatio, countWords, findAll, gradeText, normalize, placeLevel, stem, tokenize, type Rubric } from '../src';

const toks = (s: string) => tokenize(s).map((raw) => ({ raw, stem: stem(raw) }));

const rubric: Rubric = {
  minWords: 20,
  maxWords: 80,
  passScore: 60,
  formal: true,
  criteria: [
    {
      id: 'notice',
      label: 'Aviso por escrito',
      weight: 2,
      need: 2,
      met: 'Exigiu aviso por escrito.',
      missed: 'Faltou a exigência de aviso.',
      concepts: [
        { id: 'written', label: 'aviso escrito', any: ['written notice', 'notice in writing'] },
        { id: 'days', label: 'prazo de 30 dias', any: ['30 days', 'thirty days'] },
      ],
    },
    {
      id: 'right',
      label: 'Direito de rescindir',
      weight: 1,
      need: 1,
      met: 'Previu a rescisão.',
      missed: 'Não previu a rescisão.',
      concepts: [{ id: 'terminate', label: 'rescisão', any: ['terminate|rescind'] }],
    },
  ],
  penalties: [{ id: 'actual', label: 'Falso cognato', any: ['=actually'], deduct: 5, feedback: '"Actually" não significa "atualmente".' }],
};

const good =
  'Either party may terminate this Agreement by giving the other party written notice of at least 30 days. The notice shall state the reasons for termination clearly.';

describe('texto', () => {
  it('normaliza acentos, aspas e contrações', () => {
    expect(normalize("Don’t CAN’T won't cannot shan't Ação")).toBe('do not can not will not can not shall not acao');
  });
  it('radical une flexões', () => {
    expect(['terminate', 'terminated', 'terminating', 'terminates'].map(stem)).toEqual(Array(4).fill('terminat'));
    expect(stem('parties')).toBe('party');
    expect(stem('witnesses')).toBe('witness');
    expect(stem('business')).toBe('business');
    expect(stem('promptly')).toBe('prompt');
  });
  it('conta palavras com hífen e apóstrofo', () => {
    expect(countWords("The client's well-known claim.")).toBe(4);
    expect(countWords('   ')).toBe(0);
  });
  it('padrões: sequência, alternativas, curinga e exato', () => {
    const t = toks('The supplier breached the main supply contract and shall pay.');
    expect(findAll(t, 'breach * contract')).toEqual([2]);
    expect(findAll(t, 'breach contract')).toEqual([]);
    expect(findAll(t, 'pay|refund')).toEqual([9]);
    expect(findAll(t, '=shall')).toEqual([8]);
    expect(findAll(t, '=breach')).toEqual([]);
    expect(findAll(toks('a b c d e f'), 'a * f')).toEqual([]);
  });
  it('mede cópia do enunciado', () => {
    expect(copiedRatio('one two', 'x')).toBe(0);
    expect(copiedRatio('draft a clause for the contract', 'Draft a clause for the contract now')).toBe(1);
  });
});

describe('gradeText', () => {
  it('resposta boa passa com confiança', () => {
    const r = gradeText(good, rubric);
    expect(r.score).toBe(100);
    expect(r.passed).toBe(true);
    expect(r.confidence).toBe('alta');
    expect(r.criteria.every((c) => c.met)).toBe(true);
    expect(r.summary).toMatch(/Aprovado/);
  });

  it('explica o que faltou', () => {
    const r = gradeText(
      'Either party may terminate this Agreement by giving the other party written notice. The notice shall state the reasons for termination.',
      rubric,
    );
    const notice = r.criteria.find((c) => c.id === 'notice')!;
    expect(notice.met).toBe(false);
    expect(notice.feedback).toContain('Faltou: prazo de 30 dias');
    expect(r.passed).toBe(true);
  });

  it('negação inverte o sentido e não pontua', () => {
    const r = gradeText(good.replace('may terminate', 'may never terminate').replace('for termination', 'for it'), {
      ...rubric,
      criteria: [rubric.criteria[1]!],
    });
    expect(r.criteria[0]!.negated).toContain('rescisão');
    expect(r.criteria[0]!.feedback).toMatch(/negou/);
    expect(r.passed).toBe(false);
  });

  it('ignoreNegation aceita negativa quando é o pedido', () => {
    const r = gradeText(`${good} The tenant shall not assign the lease.`, {
      ...rubric,
      criteria: [{ ...rubric.criteria[1]!, concepts: [{ id: 'a', label: 'cessão', any: ['assign'], ignoreNegation: true }] }],
    });
    expect(r.criteria[0]!.met).toBe(true);
  });

  it('texto curto perde na proporção e baixa a confiança', () => {
    const r = gradeText('Written notice of 30 days to terminate.', rubric);
    expect(r.issues.find((i) => i.id === 'short')).toBeTruthy();
    expect(r.score).toBeLessThan(50);
    expect(r.confidence).toBe('baixa');
  });

  it('texto longo perde 10', () => {
    const r = gradeText(`${good} ${'The parties agree that this clause applies in every single case. '.repeat(8)}`, rubric);
    expect(r.issues.find((i) => i.id === 'long')!.deduct).toBe(10);
  });

  it('português, contrações, gírias e penalidade da tarefa', () => {
    const r = gradeText(`${good} We don't think it's ok, actually, porque isso não é para nós.`, rubric);
    expect(r.issues.map((i) => i.id)).toEqual(expect.arrayContaining(['portuguese', 'contractions', 'slang', 'actual']));
    expect(r.score).toBeLessThanOrEqual(60);
  });

  it('registro informal liberado quando não é formal', () => {
    const r = gradeText(`${good} We don't mind.`, { ...rubric, formal: false });
    expect(r.issues.map((i) => i.id)).not.toContain('contractions');
  });

  it('lista de palavras-chave não engana', () => {
    const stuffed = 'written notice 30 days terminate written notice 30 days terminate written notice 30 days terminate written notice';
    const r = gradeText(stuffed, rubric);
    expect(r.issues.map((i) => i.id)).toEqual(expect.arrayContaining(['repetition', 'no-sentences']));
    expect(r.passed).toBe(false);
  });

  it('copiar o enunciado limita a nota a 30', () => {
    const r = gradeText(good, rubric, good);
    expect(r.score).toBeLessThanOrEqual(30);
    expect(r.issues.map((i) => i.id)).toContain('copied');
  });

  it('vazio dá zero', () => {
    const r = gradeText('', rubric);
    expect(r.score).toBe(0);
    expect(r.summary).toMatch(/Ainda não/);
  });
});

describe('placeLevel', () => {
  const order = ['S', 'F', 'H', 'A'];
  const band = (id: string, ok: number, total = 10) => Array.from({ length: total }, (_, i) => ({ band: id, correct: i < ok }));

  it('para no primeiro bloco não dominado', () => {
    const r = placeLevel([...band('S', 9), ...band('F', 8), ...band('H', 5), ...band('A', 9)], order);
    expect(r.level).toBe('H');
    expect(r.correct).toBe(31);
    expect(r.bands.map((b) => b.mastered)).toEqual([true, true, false, true]);
  });
  it('domina tudo → último nível; nada → primeiro', () => {
    expect(placeLevel([...band('S', 10), ...band('F', 10), ...band('H', 10), ...band('A', 7)], order).level).toBe('A');
    expect(placeLevel(band('S', 2), order).level).toBe('S');
    expect(placeLevel([], order).bands[0]!.ratio).toBe(0);
  });
});
