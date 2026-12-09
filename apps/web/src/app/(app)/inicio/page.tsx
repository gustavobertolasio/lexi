import { skills } from '@lexi/content';
import { addDays, levelProgress } from '@lexi/core';
import { BigNumber, BlockHeader, Note, Over, Seal, Stats, Track, itemClass } from '@lexi/ui';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { TopBar } from '@/components/nav';
import { WelcomeSheet } from '@/components/welcome';
import { loadProgress } from '@/lib/data';

export const metadata: Metadata = { title: 'Início' };
const DOW = 'DSTQQSS';

export default async function Page() {
  const p = await loadProgress();
  const { profile, track, level, stats } = p;
  const li = track.levels.findIndex((l) => l.id === level.id);
  const lp = levelProgress(stats.xp);
  const doneHere = skills.filter((s) => p.isDone(level.id, s.id)).length;
  const next =
    skills.find((s) => !p.isDone(level.id, s.id) && profile.focus.includes(s.id)) ?? skills.find((s) => !p.isDone(level.id, s.id));
  const lastBadge = [...p.earned.entries()].sort((a, b) => (a[1] < b[1] ? 1 : -1))[0];
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(p.today, i - 6);
    return { d, v: p.byDay.get(d) ?? 0 };
  });
  const max = Math.max(p.goalXp, ...week.map((w) => w.v));
  const nowHm = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: profile.timezone });
  const late = profile.reminder_time && nowHm >= profile.reminder_time.slice(0, 5) && p.todayXp < p.goalXp;

  const renderWeek = (className: string) => (
    <>
      <div className={`block-h ${className}`} style={{ marginTop: 28 }}>
        <b>Últimos 7 dias</b>
        <span>meta {p.goalXp} XP</span>
      </div>
      <div className={`week ${className}`} role="img" aria-label={`XP nos últimos 7 dias: ${week.map((w) => w.v).join(', ')}`}>
        {week.map((w) => (
          <div key={w.d}>
            <i style={{ height: `${Math.max(2, (w.v / max) * 100)}%` }} className={w.v >= p.goalXp ? 'hit' : ''} />
            <span>{DOW[new Date(`${w.d}T12:00:00`).getDay()]}</span>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <>
      <TopBar title="Início" meta={`${stats.streak} ${stats.streak === 1 ? 'dia seguido' : 'dias seguidos'}`} initial={profile.name[0]!.toUpperCase()} />
      <main className="page">
        <div className="split">
          <section className="stack">
            <div>
              <Over>Preparação · {track.name}</Over>
              <div className="row between" style={{ alignItems: 'flex-end', marginTop: 8 }}>
                <BigNumber value={p.preparation} unit="%" />
                {lastBadge && <Seal>{p.badges.find((b) => b.id === lastBadge[0])?.name}</Seal>}
              </div>
            </div>
            <div>
              <Track value={((li + doneHere / skills.length) / track.levels.length) * 100} />
              <div className="ticks">
                {track.levels.map((l) => (l.id === level.id ? <b key={l.id}>{l.name}</b> : <span key={l.id}>{l.name}</span>))}
              </div>
            </div>
            <Stats
              items={[
                { value: lp.level, label: `nível · ${lp.current}/${lp.needed} XP` },
                { value: `${p.todayXp}/${p.goalXp}`, label: 'XP hoje' },
                { value: p.examDays && p.examDays > 0 ? p.examDays : '—', label: 'dias p/ prova' },
              ]}
            />
            {late && <Note tone="warn">Hora de estudar: faltam {p.goalXp - p.todayXp} XP para a meta de hoje.</Note>}
            {renderWeek('desk-only')}
          </section>
          <section className="stack">
            <div>
              <BlockHeader title={level.name} aside={`${doneHere} de ${skills.length} etapas`} />
              {skills.map((s, i) => {
                const done = p.isDone(level.id, s.id);
                const cur = next?.id === s.id;
                return (
                  <Link key={s.id} href={p.practiceHref(p.level.id, s.id)} className={itemClass(done ? 'done' : cur ? 'cur' : undefined)}>
                    <span className="n">§ {i + 1}</span>
                    {s.name}
                    <em>{done ? 'Concluída' : cur ? 'Próxima' : ''}</em>
                  </Link>
                );
              })}
              <Link href="/praticar/cards" className="item">
                <span className="n">§ {skills.length + 1}</span>Flashcards
                <em>{p.cardsDue ? `${p.cardsDue} para revisar` : p.newCards ? `${p.newCards} novos` : 'em dia'}</em>
              </Link>
            </div>
            {next ? (
              <Link href={p.practiceHref(p.level.id, next.id)} className="btn btn--primary btn--block btn--go">
                Continuar: {next.name} <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <>
                <Note tone="ok">Nível {level.name} concluído. Avance na trilha.</Note>
                <Link href="/trilha" className="btn btn--block btn--go">
                  Ver trilha <span aria-hidden="true">→</span>
                </Link>
              </>
            )}
            {renderWeek('mob-only')}
          </section>
        </div>
      </main>
      <Suspense>
        <WelcomeSheet />
      </Suspense>
    </>
  );
}
