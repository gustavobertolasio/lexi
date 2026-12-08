/**
 * Correção determinística de respostas abertas.
 *
 * Não "entende" o texto: verifica, por rubrica, se a resposta contém as IDEIAS esperadas
 * (conceitos com sinônimos e variações), na polaridade certa (negação), com o registro e
 * o tamanho adequados, sem colar o enunciado nem encher de palavras-chave. Cada decisão
 * vira uma explicação para o aluno. Mesma entrada → mesma nota, sempre.
 *
 * Sintaxe dos padrões (conceitos e penalidades):
 *   "written notice"        → sequência de palavras (com radical: notices, noticed…)
 *   "terminate|rescind"     → alternativas para uma posição
 *   "breach * contract"     → `*` aceita de 0 a 3 palavras no meio
 *   "=shall"                → palavra exata, sem radical
 */

export type Concept = {
  id: string;
  /** Como o conceito aparece na explicação ao aluno (pt-BR). */
  label: string;
  any: string[];
  /** Conta mesmo se negado (ex.: "shall not assign" é o que se pede). */
  ignoreNegation?: boolean;
};

export type Criterion = {
  id: string;
  label: string;
  weight: number;
  concepts: Concept[];
  /** Quantos conceitos distintos bastam para nota cheia no critério. */
  need: number;
  /** Feedback quando cumprido / quando faltou (pt-BR). */
  met: string;
  missed: string;
};

export type Penalty = { id: string; label: string; any: string[]; deduct: number; feedback: string };

export type Rubric = {
  criteria: Criterion[];
  penalties?: Penalty[];
  minWords: number;
  maxWords: number;
  passScore: number;
  /** Texto formal: contrações e gírias perdem pontos. */
  formal: boolean;
};

export type CriterionResult = {
  id: string;
  label: string;
  score: number;
  max: number;
  met: boolean;
  found: string[];
  missing: string[];
  negated: string[];
  feedback: string;
};

export type Issue = { id: string; label: string; deduct: number; feedback: string };

export type GradeResult = {
  score: number;
  passed: boolean;
  words: number;
  criteria: CriterionResult[];
  issues: Issue[];
  /** 'baixa' quando a nota está perto do corte ou o texto foge do formato: sugerir revisão. */
  confidence: 'alta' | 'baixa';
  summary: string;
};

/* ---------------- Texto ---------------- */

const NEGATORS = new Set(['not', 'no', 'never', 'without', 'neither', 'nor', 'none', 'nothing', 'nobody']);
const PT_MARKERS = new Set([
  'que', 'nao', 'para', 'uma', 'com', 'sao', 'esta', 'tambem', 'porque', 'entao', 'voce', 'mas', 'pelo', 'pela',
  'isso', 'muito', 'seu', 'sua', 'dos', 'das', 'aos', 'ele', 'ela', 'eles', 'foi', 'ser', 'tem', 'sobre', 'quando',
]);
const FUNCTION_WORDS = new Set(
  ('the a an of to in on at by for with from as and or but if that this these those is are was were be been being ' +
    'has have had do does did shall will would should may might must can could not it its we you they he she i our ' +
    'your their his her which who whom whose any all each either other such than then there here into upon under')
    .split(' '),
);
const SLANG = ['gonna', 'wanna', 'gotta', 'hey', 'guys', 'yeah', 'ok', 'okay', 'stuff', 'kinda', 'lol', 'btw', 'thx', 'pls'];

export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/\bcan't\b/g, 'can not')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/\bshan't\b/g, 'shall not')
    .replace(/n't\b/g, ' not')
    .replace(/\bcannot\b/g, 'can not');
}

export const tokenize = (text: string): string[] => normalize(text).match(/[a-z0-9]+/g) ?? [];

/** Radical simples para inglês: une flexões comuns (terminate/terminated/terminating → terminat). */
export function stem(w: string): string {
  let s = w;
  if (s.length > 4 && s.endsWith('ies')) s = `${s.slice(0, -3)}y`;
  else if (s.endsWith('sses')) s = s.slice(0, -2);
  else if (s.length > 5 && s.endsWith('ing')) s = s.slice(0, -3);
  else if (s.length > 4 && s.endsWith('ed')) s = s.slice(0, -2);
  else if (s.length > 3 && s.endsWith('s') && !/(ss|us|is)$/.test(s)) s = s.slice(0, -1);
  if (s.length > 5 && s.endsWith('ly')) s = s.slice(0, -2);
  if (s.length > 3 && s.endsWith('e')) s = s.slice(0, -1);
  return s;
}

export const countWords = (text: string) => (text.trim().match(/[A-Za-zÀ-ÿ0-9]+(?:['’-][A-Za-zÀ-ÿ0-9]+)*/g) ?? []).length;

type Token = { raw: string; stem: string };
type Matcher = { kind: 'gap' } | { kind: 'word'; exact: Set<string>; stems: Set<string> };

function compile(pattern: string): Matcher[] {
  return pattern
    .trim()
    .split(/\s+/)
    .map((part): Matcher => {
      if (part === '*') return { kind: 'gap' };
      const exact = new Set<string>();
      const stems = new Set<string>();
      for (const alt of part.split('|')) {
        if (alt.startsWith('=')) exact.add(tokenize(alt.slice(1))[0] ?? alt.slice(1));
        else for (const t of tokenize(alt)) stems.add(stem(t));
      }
      return { kind: 'word', exact, stems };
    });
}

const hit = (m: Extract<Matcher, { kind: 'word' }>, t: Token) => m.exact.has(t.raw) || m.stems.has(t.stem);

/** Posições de início em que o padrão casa. `*` absorve de 0 a 3 palavras. */
export function findAll(tokens: Token[], pattern: string): number[] {
  const ms = compile(pattern);
  const from = (mi: number, ti: number): boolean => {
    if (mi === ms.length) return true;
    const m = ms[mi]!;
    if (m.kind === 'gap') {
      for (let skip = 0; skip <= 3; skip++) if (from(mi + 1, ti + skip)) return true;
      return false;
    }
    return ti < tokens.length && hit(m, tokens[ti]!) && from(mi + 1, ti + 1);
  };
  const starts: number[] = [];
  for (let i = 0; i < tokens.length; i++) if (from(0, i)) starts.push(i);
  return starts;
}

const negatedAt = (tokens: Token[], start: number) =>
  tokens.slice(Math.max(0, start - 3), start).some((t) => NEGATORS.has(t.raw));

const toTokens = (text: string): Token[] => tokenize(text).map((raw) => ({ raw, stem: stem(raw) }));

/** Proporção de trigramas da resposta que vêm do enunciado (cópia). */
export function copiedRatio(answer: string, prompt: string): number {
  const grams = (ts: string[]) => {
    const g: string[] = [];
    for (let i = 0; i + 2 < ts.length; i++) g.push(ts.slice(i, i + 3).join(' '));
    return g;
  };
  const a = grams(tokenize(answer));
  if (!a.length) return 0;
  const p = new Set(grams(tokenize(prompt)));
  return a.filter((g) => p.has(g)).length / a.length;
}

/* ---------------- Correção ---------------- */

export function gradeText(answer: string, rubric: Rubric, prompt = ''): GradeResult {
  const tokens = toTokens(answer);
  const words = countWords(answer);
  const issues: Issue[] = [];

  // 1) Conteúdo: conceitos por critério, respeitando negação.
  const totalWeight = rubric.criteria.reduce((s, c) => s + c.weight, 0);
  const criteria = rubric.criteria.map((c): CriterionResult => {
    const found: string[] = [];
    const negated: string[] = [];
    for (const concept of c.concepts) {
      const starts = concept.any.flatMap((p) => findAll(tokens, p));
      const positive = concept.ignoreNegation ? starts : starts.filter((s) => !negatedAt(tokens, s));
      if (positive.length) found.push(concept.label);
      else if (starts.length) negated.push(concept.label);
    }
    const ratio = Math.min(1, found.length / Math.max(1, c.need));
    const max = (100 * c.weight) / totalWeight;
    const met = ratio >= 1;
    const missing = c.concepts.map((x) => x.label).filter((l) => !found.includes(l) && !negated.includes(l));
    let feedback = met ? c.met : c.missed;
    if (!met && missing.length) feedback += ` Faltou: ${missing.slice(0, 3).join('; ')}.`;
    if (negated.length) feedback += ` Atenção: você negou ${negated.join('; ')}, o que inverte o sentido esperado.`;
    return { id: c.id, label: c.label, score: max * ratio, max, met, found, missing, negated, feedback };
  });
  let score = criteria.reduce((s, c) => s + c.score, 0);

  // 2) Tamanho: abaixo do mínimo a nota cai na proporção; acima do máximo, desconto fixo.
  if (words < rubric.minWords) {
    const factor = words / rubric.minWords;
    issues.push({
      id: 'short',
      label: 'Texto curto',
      deduct: Math.round(score * (1 - factor)),
      feedback: `Seu texto tem ${words} palavras; o mínimo é ${rubric.minWords}. Respostas curtas não demonstram o que a prova avalia.`,
    });
  } else if (words > rubric.maxWords) {
    issues.push({
      id: 'long',
      label: 'Texto longo',
      deduct: 10,
      feedback: `Seu texto tem ${words} palavras; o máximo é ${rubric.maxWords}. Na prova, exceder o limite costuma custar pontos: seja objetivo.`,
    });
  }

  // 3) Idioma: marcas de português.
  const pt = tokens.filter((t) => PT_MARKERS.has(t.raw)).length;
  if (pt >= 3) {
    issues.push({ id: 'portuguese', label: 'Trechos em português', deduct: 25, feedback: 'Há trechos em português. A resposta precisa estar inteiramente em inglês.' });
  }

  // 4) Registro formal.
  if (rubric.formal) {
    const contractions = (answer.match(/\b[a-z]+(?:n['’]t|['’](?:re|ve|ll|m|d))\b/gi) ?? []).length;
    if (contractions) {
      issues.push({
        id: 'contractions',
        label: 'Contrações',
        deduct: Math.min(15, contractions * 5),
        feedback: `${contractions === 1 ? 'Foi usada 1 contração' : `Foram usadas ${contractions} contrações`} (ex.: don't, we'll). Em textos jurídicos formais, escreva por extenso: do not, we will.`,
      });
    }
    const slang = SLANG.filter((s) => tokens.some((t) => t.raw === s));
    if (slang.length) {
      issues.push({ id: 'slang', label: 'Informalidade', deduct: Math.min(15, slang.length * 5), feedback: `Linguagem informal (${slang.join(', ')}) não cabe no registro jurídico.` });
    }
  }

  // 5) Penalidades específicas da tarefa (falsos cognatos, termos errados…).
  for (const p of rubric.penalties ?? []) {
    if (p.any.some((pat) => findAll(tokens, pat).length)) issues.push({ id: p.id, label: p.label, deduct: p.deduct, feedback: p.feedback });
  }

  // 6) Anti-truque: repetição/lista de palavras-chave e cópia do enunciado.
  const variety = tokens.length ? new Set(tokens.map((t) => t.raw)).size / tokens.length : 1;
  if (tokens.length >= 12 && variety < 0.35) {
    issues.push({ id: 'repetition', label: 'Repetição', deduct: 20, feedback: 'O texto repete muito as mesmas palavras. Desenvolva as ideias em frases completas.' });
  }
  // Inglês real tem ~35–50% de palavras gramaticais; listas de palavras-chave quase nenhuma.
  const functional = tokens.length ? tokens.filter((t) => FUNCTION_WORDS.has(t.raw)).length / tokens.length : 1;
  if (tokens.length >= 12 && functional < 0.15) {
    issues.push({ id: 'no-sentences', label: 'Sem frases', deduct: 20, feedback: 'O texto parece uma lista de termos. A prova avalia frases completas e bem conectadas.' });
  }

  score -= issues.reduce((s, i) => s + i.deduct, 0);
  const copied = prompt ? copiedRatio(answer, prompt) : 0;
  if (copied >= 0.6) {
    issues.push({ id: 'copied', label: 'Cópia do enunciado', deduct: 0, feedback: 'Boa parte do texto repete o enunciado. Reescreva com suas palavras: a nota foi limitada a 30.' });
    score = Math.min(score, 30);
  }

  score = Math.max(0, Math.min(100, Math.round(score)));
  const passed = score >= rubric.passScore;
  const confidence: GradeResult['confidence'] =
    Math.abs(score - rubric.passScore) <= 8 || words < rubric.minWords * 0.6 || words > rubric.maxWords * 1.5 ? 'baixa' : 'alta';
  const metCount = criteria.filter((c) => c.met).length;
  const summary = passed
    ? `Aprovado: ${metCount} de ${criteria.length} critérios atendidos.`
    : `Ainda não: ${metCount} de ${criteria.length} critérios atendidos. Veja abaixo o que faltou e compare com o modelo de resposta.`;
  return { score, passed, words, criteria, issues, confidence, summary };
}

/* ---------------- Nivelamento ---------------- */

export type PlacementAnswer = { band: string; correct: boolean };

/**
 * Coloca o aluno no primeiro nível (em ordem) cujo bloco ele NÃO domina (acerto < limiar).
 * Dominou todos → último nível. Errar o básico e "acertar" o avançado não sobe o nível:
 * o primeiro bloco falho manda, o que reduz o efeito do chute.
 */
export function placeLevel(answers: PlacementAnswer[], order: string[], threshold = 0.7) {
  const bands = order.map((id) => {
    const mine = answers.filter((a) => a.band === id);
    const correct = mine.filter((a) => a.correct).length;
    const ratio = mine.length ? correct / mine.length : 0;
    return { id, correct, total: mine.length, ratio, mastered: mine.length > 0 && ratio >= threshold };
  });
  const firstGap = bands.findIndex((b) => !b.mastered);
  const level = order[firstGap === -1 ? order.length - 1 : firstGap]!;
  const total = answers.length;
  const correct = answers.filter((a) => a.correct).length;
  return { level, bands, correct, total };
}
