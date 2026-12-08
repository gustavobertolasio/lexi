import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Termos de Uso' };

export default function Page() {
  return (
    <main className="page narrow stack">
      <Link href="/" className="brand">Lexi</Link>
      <span className="over">Rascunho · revisão jurídica pendente</span>
      <h1>Termos de Uso</h1>
      <p className="mu">A versão final dos Termos de Uso será redigida e revisada pelo jurídico antes do lançamento.</p>
    </main>
  );
}
