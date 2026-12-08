import { skills } from '@lexi/content';
import { BlockHeader, Over, Seal } from '@lexi/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { TopBar } from '@/components/nav';
import { loadProgress } from '@/lib/data';

export const metadata: Metadata = { title: 'Antes de começar' };

export default async function Page({ params }: { params: Promise<{ nivel: string }> }) {
  const { nivel } = await params;
  const p = await loadProgress();
  const level = p.track.levels.find((l) => l.id === nivel);
  if (!level) notFound();
  const b = level.briefing;
  const first = skills.find((s) => !p.isDone(level.id, s.id)) ?? skills[0]!;

  return (
    <>
      <TopBar title="Trilha" meta={p.track.name} initial={p.profile.name[0]!.toUpperCase()} />
      <main className="page narrow stack">
        <Link href="/trilha" className="btn btn--ghost btn--sm" style={{ alignSelf: 'flex-start', paddingLeft: 0 }}>
          ← Trilha
        </Link>
        <div className="row" style={{ gap: 20 }}>
          <Seal size="lg">{level.cefr}</Seal>
          <div className="grow">
            <Over>Antes de começar · {p.track.name}</Over>
            <h1 style={{ marginTop: 6 }}>{level.name}</h1>
          </div>
        </div>
        <p className="lead">{b.summary}</p>

        <section className="block">
          <BlockHeader title="O que você vai aprender" />
          <ol className="brief-list">
            {b.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
        </section>

        <section className="block">
          <BlockHeader title="Como o Lexi trabalha este nível" />
          <ol className="brief-list">
            {b.approach.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
        </section>

        <section className="block">
          <BlockHeader title="Por habilidade" />
          {skills.map((s, k) => (
            <div key={s.id} className="item">
              <span className="n">§ {k + 1}</span>
              <span className="grow">
                <b>{s.name}</b>
                <small className="mu" style={{ display: 'block' }}>
                  {b.skills[s.id]}
                </small>
              </span>
            </div>
          ))}
        </section>

        <section className="block">
          <BlockHeader title="Na prova" />
          <p className="mu">{b.exam}</p>
        </section>

        <section className="block">
          <BlockHeader title="Dicas" />
          <ul className="brief-list">
            {b.tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <Link href={`/praticar/${first.id}?nivel=${level.id}`} className="btn btn--primary btn--block btn--go">
          Começar por {first.name} <span aria-hidden="true">→</span>
        </Link>
      </main>
    </>
  );
}
