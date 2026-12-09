import { skills } from '@lexi/content';
import { BlockHeader, Over, Track, itemClass } from '@lexi/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { setCurrentLevel } from '@/app/actions/study';
import { TopBar } from '@/components/nav';
import { SubmitButton } from '@/components/submit-button';
import { loadProgress } from '@/lib/data';

export const metadata: Metadata = { title: 'Trilha' };

export default async function Page() {
  const p = await loadProgress();
  const li = p.track.levels.findIndex((l) => l.id === p.level.id);
  return (
    <>
      <TopBar title="Trilha" meta={`${p.stats.streak} ${p.stats.streak === 1 ? 'dia seguido' : 'dias seguidos'}`} initial={p.profile.name[0]!.toUpperCase()} />
      <main className="page stack">
        <div>
          <Over>{p.track.title}</Over>
          <h1 style={{ marginTop: 6 }}>Sua trilha</h1>
          <p className="mu" style={{ marginTop: 6 }}>
            Conclua cada etapa com 70% ou mais de acertos para avançar.
          </p>
        </div>
        <div className="levels">
          {p.track.levels.map((L, i) => {
            const n = skills.filter((s) => p.isDone(L.id, s.id)).length;
            const locked = i > li + 1;
            return (
              <section key={L.id} className={`level ${locked ? 'is-locked' : ''}`} aria-label={`${L.name} ${L.cefr}`}>
                <BlockHeader
                  title={
                    <>
                      {L.name} <span className="xs">{L.cefr}</span>
                    </>
                  }
                  aside={i === li ? <span className="tag tag--accent">atual</span> : locked ? 'bloqueado' : `${n}/${skills.length}`}
                />
                <div style={{ margin: '10px 0 2px' }}>
                  <Track value={(100 * n) / skills.length} />
                </div>
                {!locked && (
                  <Link href={`/trilha/${L.id}`} className={itemClass()}>
                    <span className="n">§ 0</span>
                    Antes de começar
                    <em>Guia do nível</em>
                  </Link>
                )}
                {skills.map((s, k) => {
                  const done = p.isDone(L.id, s.id);
                  const ls = p.lessons(L.id, s.id);
                  const count = ls.total > 1 ? `${ls.passed}/${ls.total} lições` : null;
                  const cur = !done && i === li && skills.slice(0, k).every((x) => p.isDone(L.id, x.id));
                  if (locked)
                    return (
                      <div key={s.id} className={itemClass('locked')}>
                        <span className="n">§ {k + 1}</span>
                        {s.name}
                        <em />
                      </div>
                    );
                  return (
                    <Link key={s.id} href={p.practiceHref(L.id, s.id)} className={itemClass(done ? 'done' : cur ? 'cur' : undefined)}>
                      <span className="n">§ {k + 1}</span>
                      {s.name}
                      <em>{done ? 'Concluída · refazer' : count ? (cur ? `${count} · continuar →` : count) : cur ? 'Iniciar →' : 'Disponível'}</em>
                    </Link>
                  );
                })}
                {i !== li && !locked && (
                  <form action={setCurrentLevel.bind(null, L.id)}>
                    <SubmitButton className="btn btn--ghost btn--sm btn--flush" pendingText="Salvando…">
                      Definir como nível atual
                    </SubmitButton>
                  </form>
                )}
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
