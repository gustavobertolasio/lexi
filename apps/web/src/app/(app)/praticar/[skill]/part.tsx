import Link from 'next/link';

/** Posição da lição dentro de uma habilidade com várias lições (ex.: nível Base). */
export type Part = { index: number; total: number; passed: number; title: string | null; levelId: string };

export function PartLabel({ part }: { part: Part }) {
  return (
    <p className="xs">
      Lição {part.index + 1} de {part.total}
      {part.title ? ` · ${part.title}` : ''} · {part.passed} aprovada{part.passed === 1 ? '' : 's'}
    </p>
  );
}

/** Depois do resultado: segue para a próxima lição, ou explica que a etapa fecha com todas aprovadas. */
export function PartNext({ part, passed, skill }: { part: Part; passed: boolean; skill: string }) {
  const last = part.index + 1 >= part.total;
  if (!passed) return <p className="mu">A etapa fecha quando as {part.total} lições estiverem aprovadas.</p>;
  if (last) return <p className="mu">Última lição desta habilidade. Se todas estiverem aprovadas, a etapa está concluída.</p>;
  return (
    <Link href={`/praticar/${skill}?nivel=${part.levelId}&licao=${part.index + 2}`} className="btn btn--primary btn--go">
      Próxima lição ({part.index + 2} de {part.total}) <span aria-hidden="true">→</span>
    </Link>
  );
}
