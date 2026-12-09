'use client';

import { Button, Note, Over, Seal, Track } from '@lexi/ui';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useBusy } from '@/lib/use-busy';
import { gradePlacement, saveGoal } from '@/app/actions/study';

type PItem = { q: string; options: string[]; passage?: string };
type PlacementResult = Awaited<ReturnType<typeof gradePlacement>>;
type TrackOpt = {
  id: string;
  title: string;
  description: string;
  soon: boolean;
  levels: { id: string; name: string; cefr: string }[];
  placement: { seed: number; minutes: number; items: PItem[] } | null;
};
type Goal = {
  purpose: string | null;
  trackId: string;
  levelId: string | null;
  examDate: string | null;
  minutes: number;
  reminder: string | null;
  focus: string[];
};

const STEPS = ['Objetivo', 'Trilha', 'Nível', 'Ritmo', 'Lembrete'];
const MINUTES = [10, 20, 30, 45] as const;
const pad = (n: number) => String(n).padStart(2, '0');
const fmt = (d: string) => new Date(`${d}T12:00:00`).toLocaleDateString('pt-BR');

export function Stepper(props: {
  firstName: string;
  tracks: TrackOpt[];
  purposes: { id: string; name: string; description: string }[];
  skills: { id: string; name: string }[];
  initial: Goal;
}) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [g, setG] = useState<Goal>(props.initial);
  const [placement, setPlacement] = useState<{ i: number; answers: number[] } | null>(null);
  const [placed, setPlaced] = useState<PlacementResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, start] = useTransition();
  useBusy(saving);
  const track = props.tracks.find((t) => t.id === g.trackId) ?? props.tracks[0]!;
  const level = track.levels.find((l) => l.id === g.levelId);
  const set = (patch: Partial<Goal>) => setG((x) => ({ ...x, ...patch }));
  const today = new Date().toLocaleDateString('sv');
  const days = g.examDate ? Math.round((Date.parse(`${g.examDate}T12:00:00`) - Date.parse(`${today}T12:00:00`)) / 864e5) : null;

  const canNext = [!!g.purpose, !!g.trackId, !!g.levelId, true, true][step];
  const next = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      setPlaced(null);
      window.scrollTo(0, 0);
      return;
    }
    setError(null);
    start(async () => {
      try {
        await saveGoal({
          purpose: g.purpose!,
          trackId: g.trackId,
          levelId: g.levelId!,
          examDate: g.examDate || null,
          minutes: g.minutes as 10 | 20 | 30 | 45,
          reminder: g.reminder || null,
          focus: g.focus as never,
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        });
        if (g.reminder && 'Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().catch(() => {});
        }
        router.push('/inicio?boasvindas=1');
      } catch {
        setError('Não foi possível salvar seu plano. Tente novamente.');
      }
    });
  };
  const back = () => (placement ? setPlacement(null) : setStep(Math.max(0, step - 1)));

  const Choice = (p: { n: string; title: React.ReactNode; text: string; pressed: boolean; onClick: () => void; disabled?: boolean }) => (
    <button type="button" className="choice" aria-pressed={p.pressed} onClick={p.onClick} disabled={p.disabled}>
      <span className="n">{p.n}</span>
      <span>
        <b>{p.title}</b>
        <small>{p.text}</small>
      </span>
      <span className="r" />
    </button>
  );

  let body: React.ReactNode;
  let foot: React.ReactNode = (
    <Button variant="primary" block go onClick={next} disabled={!canNext || saving}>
      {step === STEPS.length - 1 ? (saving ? 'Salvando…' : 'Começar a estudar') : 'Continuar'}
    </Button>
  );

  if (step === 2 && placement && track.placement) {
    const items = track.placement.items;
    const q = items[placement.i]!;
    const answer = (choice: number) => {
      const answers = [...placement.answers, choice];
      if (answers.length < items.length) return setPlacement({ i: placement.i + 1, answers });
      setError(null);
      start(async () => {
        try {
          const r = await gradePlacement({ trackId: track.id, seed: track.placement!.seed, answers });
          set({ levelId: r.level });
          setPlacement(null);
          setPlaced(r);
          window.scrollTo(0, 0);
        } catch {
          setError('Não foi possível corrigir o nivelamento. Verifique sua conexão e tente de novo.');
        }
      });
    };
    foot = null;
    body = (
      <>
        <div className="row between">
          <Over>
            Nivelamento · {placement.i + 1} de {items.length}
          </Over>
          <span className="xs">{Math.round((100 * placement.i) / items.length)}%</span>
        </div>
        <Track value={(100 * placement.i) / items.length} label="Progresso do nivelamento" />
        {q.passage && <blockquote className="passage">{q.passage}</blockquote>}
        <h1 id="pq">{q.q}</h1>
        <div className="opts" role="group" aria-labelledby="pq">
          {q.options.map((o, j) => (
            <button key={o} type="button" className="opt" disabled={saving} onClick={() => answer(j)}>
              <span className="n">{'abcde'[j]}</span>
              {o}
            </button>
          ))}
        </div>
        <Button variant="ghost" size="sm" disabled={saving} onClick={() => answer(-1)}>
          Não sei: pular esta questão
        </Button>
        {saving && <p className="mu" aria-live="polite">Corrigindo…</p>}
        {error && <Note tone="err">{error}</Note>}
      </>
    );
  } else if (step === 0) {
    body = (
      <>
        <div>
          <Over>Objetivo</Over>
          <h1>O que te traz ao Lexi, {props.firstName}?</h1>
        </div>
        <p className="mu">Vamos montar o plano a partir disso.</p>
        <div className="choices">
          {props.purposes.map((p, i) => (
            <Choice key={p.id} n={pad(i + 1)} title={p.name} text={p.description} pressed={g.purpose === p.id} onClick={() => set({ purpose: p.id })} />
          ))}
        </div>
      </>
    );
  } else if (step === 1) {
    body = (
      <>
        <div>
          <Over>Trilha</Over>
          <h1>Escolha sua trilha</h1>
        </div>
        <p className="mu">Você poderá trocar ou adicionar outras depois.</p>
        <div className="choices">
          {props.tracks.map((t, i) => (
            <Choice
              key={t.id}
              n={pad(i + 1)}
              title={<>{t.title} {t.soon && <span className="tag">em breve</span>}</>}
              text={t.description}
              pressed={g.trackId === t.id}
              disabled={t.soon}
              onClick={() => set({ trackId: t.id, levelId: null })}
            />
          ))}
        </div>
      </>
    );
  } else if (step === 2) {
    body = placed && level ? (
      <>
        <Over>Resultado do nivelamento</Over>
        <div className="row" style={{ gap: 24 }}>
          <Seal size="lg">{level.cefr}</Seal>
          <div className="grow">
            <h1>{level.name}</h1>
            <p className="mu" style={{ marginTop: 6 }}>
              Você acertou {placed.correct} de {placed.total}. Recomendamos começar no nível {level.name} ({level.cefr}).
            </p>
          </div>
        </div>
        <div className="block stack-sm">
          <span className="xs">Desempenho por nível (domínio a partir de 70%)</span>
          {placed.bands.map((b) => (
            <div key={b.id} className="item">
              <span className="n">{b.id}</span>
              <span className="grow">{b.name}</span>
              <em>
                {b.correct}/{b.total} {b.mastered ? '· dominado' : ''}
              </em>
            </div>
          ))}
          <p className="xs">O nível inicial é o primeiro bloco que você ainda não domina. Você pode ajustá-lo depois na Trilha.</p>
        </div>
        {placed.review.length > 0 && (
          <details className="block">
            <summary>Revisar os {placed.review.length} erros, com explicação</summary>
            <ol className="review stack-sm">
              {placed.review.map((r, k) => (
                <li key={k}>
                  <p>
                    <b>{r.q}</b> <span className="xs">· {r.band}</span>
                  </p>
                  <p className="xs">
                    Sua resposta: {r.chosen ?? 'não respondida'} · Certa: <b>{r.correct}</b>
                  </p>
                  <p className="mu">{r.explain}</p>
                </li>
              ))}
            </ol>
          </details>
        )}
      </>
    ) : (
      <>
        <div>
          <Over>Nível</Over>
          <h1>Qual é o seu nível hoje?</h1>
        </div>
        <p className="mu">
          Sem certeza? Faça o teste de nivelamento: {track.placement?.items.length ?? 0} questões, cerca de {track.placement?.minutes ?? 15}{' '}
          minutos. A correção é feita no servidor e mostra seu desempenho em cada nível.
        </p>
        <div className="choices">
          {track.levels.map((l) => (
            <Choice key={l.id} n={l.cefr.split('–')[0]!} title={l.name} text={`Equivalente a ${l.cefr}`} pressed={g.levelId === l.id} onClick={() => set({ levelId: l.id })} />
          ))}
        </div>
        <Button block disabled={!track.placement} onClick={() => setPlacement({ i: 0, answers: [] })}>
          Não sei, fazer o teste de nivelamento
        </Button>
      </>
    );
  } else if (step === 3) {
    body = (
      <>
        <div>
          <Over>Ritmo</Over>
          <h1>Defina seu ritmo</h1>
        </div>
        <p className="mu">Consistência vale mais que intensidade. Comece leve e ajuste depois.</p>
        <div className="block stack-sm">
          <span className="xs">Minutos por dia</span>
          <div className="chips">
            {MINUTES.map((m) => (
              <button key={m} type="button" className="chip" aria-pressed={g.minutes === m} onClick={() => set({ minutes: m })}>
                {m} min
              </button>
            ))}
          </div>
          <p className="xs">Meta diária: {Math.max(15, g.minutes * 3)} XP</p>
        </div>
        <div className="block">
          <div className="field">
            <label htmlFor="exam">Data da prova {g.purpose === 'exam' ? '' : '(opcional)'}</label>
            <input className="input" id="exam" type="date" min={today} value={g.examDate ?? ''} onChange={(e) => set({ examDate: e.target.value || null })} />
          </div>
          {days !== null && days > 0 && (
            <div style={{ marginTop: 12 }}>
              <Note tone="accent">
                {days} dias até a prova, cerca de {Math.round((days * g.minutes) / 60)} horas de estudo no seu ritmo.
              </Note>
            </div>
          )}
        </div>
        <div className="block stack-sm">
          <span className="xs">Onde quer focar?</span>
          <div className="chips">
            {props.skills.map((s) => (
              <button
                key={s.id}
                type="button"
                className="chip"
                aria-pressed={g.focus.includes(s.id)}
                onClick={() => set({ focus: g.focus.includes(s.id) ? g.focus.filter((x) => x !== s.id) : [...g.focus, s.id] })}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </>
    );
  } else {
    body = (
      <>
        <div>
          <Over>Lembrete</Over>
          <h1>Quer um lembrete diário?</h1>
        </div>
        <p className="mu">Escolha um horário fixo para estudar. Dá para mudar quando quiser.</p>
        <div className="block">
          <div className="field">
            <label htmlFor="rem">Horário do lembrete</label>
            <input className="input" id="rem" type="time" value={g.reminder ?? ''} onChange={(e) => set({ reminder: e.target.value || null })} />
          </div>
        </div>
        <div className="block stack-sm">
          <Over>Resumo do plano</Over>
          <h2>{track.title}</h2>
          <p className="mu">
            {level ? `${level.name} (${level.cefr})` : ''} · {g.minutes} min por dia
            {g.examDate ? ` · prova em ${fmt(g.examDate)}` : ''}
          </p>
        </div>
        {error && <Note tone="err">{error}</Note>}
      </>
    );
  }

  const summary: [string, string | null][] = [
    ['Objetivo', props.purposes.find((p) => p.id === g.purpose)?.name ?? null],
    ['Trilha', track.title],
    ['Nível', level ? `${level.name} · ${level.cefr}` : null],
    ['Ritmo', step >= 3 ? `${g.minutes} min/dia` : null],
    ['Prova', g.examDate ? fmt(g.examDate) : null],
  ];

  return (
    <section className="onb">
      <aside className="onb-aside">
        <span className="brand">Lexi</span>
        <ol className="onb-steps">
          {STEPS.map((s, i) => (
            <li key={s} className={i === step ? 'cur' : i < step ? 'done' : ''} aria-current={i === step ? 'step' : undefined}>
              <span>§ {i + 1}</span>
              {s}
            </li>
          ))}
        </ol>
        <div className="onb-sum">
          <Over>Seu plano até aqui</Over>
          {summary.map(([k, v]) => (
            <div key={k} className="item">
              <span className="n" />
              <span className="mu">{k}</span>
              <em>{v ?? '—'}</em>
            </div>
          ))}
        </div>
      </aside>
      <div className="onb-main">
        <div className="onb-head">
          <div className="row between">
            <Button variant="ghost" size="sm" onClick={back} style={{ visibility: step || placement ? 'visible' : 'hidden' }}>
              ← Voltar
            </Button>
            <span className="xs">
              Passo {step + 1} de {STEPS.length}
            </span>
          </div>
          <div className="steps" aria-hidden="true">
            {STEPS.map((s, i) => (
              <i key={s} className={i <= step ? 'on' : ''} />
            ))}
          </div>
        </div>
        <div className="onb-body stack">{body}</div>
        {foot && <div className="onb-foot">{foot}</div>}
      </div>
    </section>
  );
}
