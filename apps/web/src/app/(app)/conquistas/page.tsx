import { Over, Seal, Stats } from '@lexi/ui';
import type { Metadata } from 'next';
import { TopBar } from '@/components/nav';
import { loadProgress } from '@/lib/data';

export const metadata: Metadata = { title: 'Conquistas' };
const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR');

export default async function Page() {
  const p = await loadProgress();
  return (
    <>
      <TopBar title="Conquistas" meta={`${p.stats.streak} ${p.stats.streak === 1 ? 'dia seguido' : 'dias seguidos'}`} initial={p.profile.name[0]!.toUpperCase()} />
      <main className="page stack">
        <div>
          <Over>
            {p.earned.size} de {p.badges.length}
          </Over>
          <h1 style={{ marginTop: 6 }}>Conquistas</h1>
        </div>
        <div style={{ maxWidth: 520 }}>
          <Stats
            items={[
              { value: p.stats.level, label: 'nível' },
              { value: p.stats.streak, label: 'dias seguidos' },
              { value: p.stats.xp, label: 'XP total' },
            ]}
          />
        </div>
        <ul className="badges" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {p.badges.map((b) => {
            const on = p.earned.get(b.id);
            return (
              <li key={b.id} className="badge">
                <Seal locked={!on}>{on ? b.name : 'bloqueada'}</Seal>
                <b>{b.name}</b>
                <small>{b.description}</small>
                {on && <span className="tag tag--accent">{fmt(on)}</span>}
              </li>
            );
          })}
        </ul>
      </main>
    </>
  );
}
