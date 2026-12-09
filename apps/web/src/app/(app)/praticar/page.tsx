import { skills } from '@lexi/content';
import { Over, Track } from '@lexi/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { TopBar } from '@/components/nav';
import { loadProgress } from '@/lib/data';

export const metadata: Metadata = { title: 'Praticar' };

export default async function Page() {
  const p = await loadProgress();
  return (
    <>
      <TopBar title="Praticar" meta={`${p.stats.streak} ${p.stats.streak === 1 ? 'dia seguido' : 'dias seguidos'}`} initial={p.profile.name[0]!.toUpperCase()} />
      <main className="page stack">
        <div>
          <Over>
            {p.level.name} · {p.level.cefr}
          </Over>
          <h1 style={{ marginTop: 6 }}>Praticar</h1>
        </div>
        <div className="prac-grid">
          {skills.map((s, i) => {
            const acc = p.accuracy(p.level.id, s.id);
            return (
              <Link key={s.id} href={p.practiceHref(p.level.id, s.id)} className="prac-card" style={{ textDecoration: 'none' }}>
                <span className="xs">§ {i + 1}</span>
                <b>{s.name}</b>
                <Track value={acc ?? 0} />
                <span className="xs">
                  {acc === null ? 'Ainda não praticado' : `${acc}% de acertos`}
                  {p.isDone(p.level.id, s.id) ? ' · concluída' : ''}
                </span>
              </Link>
            );
          })}
          <Link href="/praticar/cards" className="prac-card" style={{ textDecoration: 'none' }}>
            <span className="xs">§ {skills.length + 1}</span>
            <b>Flashcards</b>
            <Track value={0} />
            <span className="xs">{p.cardsDue ? `${p.cardsDue} para revisar` : 'Repetição espaçada'}</span>
          </Link>
        </div>
      </main>
    </>
  );
}
