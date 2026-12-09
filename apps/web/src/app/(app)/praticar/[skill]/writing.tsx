'use client';

import { BigNumber, Button, Note, Over, Seal, Stats } from '@lexi/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useBusy } from '@/lib/use-busy';
import { submitWriting } from '@/app/actions/study';
import { CelebrationQueue, rewardsToCelebrations, type Celebration } from '@/components/celebrate';
import { PartLabel, PartNext, type Part } from './part';

type Result = Awaited<ReturnType<typeof submitWriting>>;
const words = (t: string) => (t.trim().match(/[A-Za-zÀ-ÿ0-9]+(?:['’-][A-Za-zÀ-ÿ0-9]+)*/g) ?? []).length;

export function Writing(props: {
  ref_: { trackId: string; levelId: string; taskId: string };
  levelName: string;
  title: string;
  prompt: string;
  guidance: string[];
  minWords: number;
  maxWords: number;
  part: Part | null;
}) {
  const router = useRouter();
  const [text, setText] = useState('');
  const [result, setResult] = useState<Result | null>(null);
  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  useBusy(pending);
  const n = words(text);
  const range = n < props.minWords ? 'abaixo do mínimo' : n > props.maxWords ? 'acima do máximo' : 'dentro do limite';

  const submit = () =>
    start(async () => {
      setError(null);
      try {
        const r = await submitWriting({ ...props.ref_, text });
        setResult(r);
        setCelebrations(rewardsToCelebrations(r));
        window.scrollTo(0, 0);
        router.refresh();
      } catch {
        setError('Não foi possível corrigir agora. Seu texto continua aqui; tente novamente.');
      }
    });

  const head = (
    <header className="topbar">
      <Link href="/praticar" className="btn btn--ghost btn--sm" aria-label="Sair da tarefa">
        ✕ Sair
      </Link>
      <div className="grow" />
      <span className="meta">Escrita · {props.levelName}</span>
    </header>
  );

  if (result) {
    return (
      <>
        {head}
        <main className="page narrow stack">
          <Over>{props.title} · correção</Over>
          <div className="row between" style={{ alignItems: 'flex-end' }}>
            <BigNumber value={result.score} unit="/100" />
            {result.passed && (
              <div className="stamp-in">
                <Seal>{props.part ? 'Lição aprovada' : 'Etapa cumprida'}</Seal>
              </div>
            )}
          </div>
          <h2>{result.passed ? 'Texto aprovado.' : 'Ainda não.'}</h2>
          <p className="mu">{result.summary}</p>
          {props.part && <PartNext part={props.part} passed={result.passed} skill="write" />}
          {result.confidence === 'baixa' && (
            <Note tone="warn">
              Correção automática com baixa confiança: sua nota está perto do corte ou o texto fugiu do tamanho pedido. Compare com o modelo
              de resposta abaixo.
            </Note>
          )}

          <section className="block stack-sm" aria-label="Critérios">
            <span className="xs">Critérios</span>
            {result.criteria.map((c) => (
              <div key={c.id} className={`crit ${c.met ? 'is-met' : 'is-missed'}`}>
                <div className="row between">
                  <b>{c.label}</b>
                  <em className="xs">
                    {Math.round(c.score)}/{Math.round(c.max)}
                  </em>
                </div>
                <p className="mu">{c.feedback}</p>
              </div>
            ))}
          </section>

          {result.issues.length > 0 && (
            <section className="block stack-sm" aria-label="Descontos">
              <span className="xs">Descontos</span>
              {result.issues.map((i) => (
                <div key={i.id} className="crit is-missed">
                  <div className="row between">
                    <b>{i.label}</b>
                    {i.deduct > 0 && <em className="xs">−{i.deduct}</em>}
                  </div>
                  <p className="mu">{i.feedback}</p>
                </div>
              ))}
            </section>
          )}

          <details className="block">
            <summary>Seu texto ({result.words} palavras)</summary>
            <p className="answer">{text}</p>
          </details>
          <details className="block" open={!result.passed}>
            <summary>Modelo de resposta</summary>
            <p className="answer">{result.modelAnswer}</p>
          </details>

          <Stats
            items={[
              { value: `+${result.xp}`, label: 'XP nesta tarefa' },
              { value: result.totalXp, label: 'XP total' },
              { value: result.level, label: 'nível' },
            ]}
          />
          <div className="actions">
            <Link href="/trilha" className="btn btn--primary btn--go">
              Ver trilha <span aria-hidden="true">→</span>
            </Link>
            <Button onClick={() => setResult(null)}>Reescrever</Button>
          </div>
        </main>
        <CelebrationQueue items={celebrations} onDone={() => setCelebrations([])} />
      </>
    );
  }

  return (
    <>
      {head}
      <main className="page narrow stack">
        <Over>
          Escrita · {props.levelName} · {props.title}
        </Over>
        {props.part && <PartLabel part={props.part} />}
        <blockquote className="passage" lang="en">
          {props.prompt}
        </blockquote>
        <ul className="guidance">
          {props.guidance.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <div className="field">
          <label htmlFor="answer">Sua resposta (em inglês)</label>
          <textarea
            id="answer"
            className="input textarea"
            lang="en"
            spellCheck={false}
            rows={12}
            maxLength={5000}
            value={text}
            onChange={(e) => setText(e.target.value)}
            aria-describedby="wc"
          />
          <span id="wc" className={`hint ${n > 0 && range !== 'dentro do limite' ? 'err' : ''}`} aria-live="polite">
            {n} palavras · {props.minWords}–{props.maxWords} pedidas{n > 0 ? ` · ${range}` : ''}
          </span>
        </div>
        <p className="xs">
          A correção é automática, por critérios: verifica se as ideias pedidas aparecem, o registro e o tamanho. O corretor ortográfico do
          navegador está desligado, como na prova.
        </p>
        {error && <Note tone="err">{error}</Note>}
        <Button variant="primary" block go onClick={submit} disabled={pending || n === 0}>
          {pending ? 'Corrigindo…' : 'Enviar para correção'}
        </Button>
      </main>
    </>
  );
}
