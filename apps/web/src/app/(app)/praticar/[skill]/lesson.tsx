'use client';

import { BigNumber, Button, Note, Over, Seal, Stats, Track } from '@lexi/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useBusy } from '@/lib/use-busy';
import { gradeAnswer, submitLesson } from '@/app/actions/study';
import { CelebrationQueue, rewardsToCelebrations, type Celebration } from '@/components/celebrate';
import { speak } from '@/lib/speech';
import { PartLabel, PartNext, type Part } from './part';

type Ref = { trackId: string; levelId: string; skill: 'vocab' | 'gram' | 'read' | 'listen'; seed: number; lesson: number };
type Result = Awaited<ReturnType<typeof submitLesson>>;

export function Lesson(props: {
  ref_: Ref;
  skillName: string;
  levelName: string;
  questions: { q: string; options: string[] }[];
  passage: string | null;
  listening: { text: string; lang: string } | null;
  part: Part | null;
}) {
  const router = useRouter();
  const { questions } = props;
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<{ choice: number; answer: number; correct: boolean; explain: string | null } | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  useBusy(pending);
  const q = questions[i];

  const [choosing, setChoosing] = useState<number | null>(null);
  const choose = (choice: number) => {
    setChoosing(choice);
    start(async () => {
      try {
        const r = await gradeAnswer({ ...props.ref_, index: i, choice });
        setFeedback({ choice, ...r });
        setAnswers((a) => [...a, choice]);
      } catch {
        setError('Não foi possível corrigir agora. Verifique sua conexão.');
      }
    });
  };

  const next = () => {
    setFeedback(null);
    if (i + 1 < questions.length) return setI(i + 1);
    start(async () => {
      try {
        const r = await submitLesson({ ...props.ref_, answers });
        setResult(r);
        setCelebrations(rewardsToCelebrations(r));
        router.refresh();
      } catch {
        setError('Não foi possível salvar o resultado. Tente novamente.');
      }
    });
  };

  const head = (pct: number, label: string) => (
    <header className="topbar">
      <Link href="/praticar" className="btn btn--ghost btn--sm" aria-label="Sair da lição">
        ✕ Sair
      </Link>
      <div className="grow">
        <Track value={pct} />
      </div>
      <span className="meta">{label}</span>
    </header>
  );

  if (result) {
    const pct = Math.round(result.ratio * 100);
    return (
      <>
        {head(100, `${result.total}/${result.total}`)}
        <main className="page narrow stack">
          <Over>{props.skillName} · resultado</Over>
          <div className="row between" style={{ alignItems: 'flex-end' }}>
            <BigNumber value={pct} unit="%" />
            {result.passed && (
              <div className="stamp-in">
                <Seal>{props.part ? 'Lição aprovada' : 'Etapa cumprida'}</Seal>
              </div>
            )}
          </div>
          <h2>{result.passed ? (props.part ? 'Lição aprovada.' : 'Etapa concluída.') : 'Quase lá.'}</h2>
          <p className="mu">
            {result.correct} de {result.total} acertos.{' '}
            {result.passed
              ? props.part
                ? ''
                : 'A próxima etapa da trilha está liberada.'
              : `Você precisa de 70% para ${props.part ? 'aprovar a lição' : 'concluir a etapa'}.`}
          </p>
          {props.part && <PartNext part={props.part} passed={result.passed} skill={props.ref_.skill} />}
          <Stats
            items={[
              { value: `+${result.xp}`, label: 'XP nesta lição' },
              { value: result.totalXp, label: 'XP total' },
              { value: result.level, label: 'nível' },
            ]}
          />
          <div className="actions">
            <Link href="/trilha" className="btn btn--primary btn--go">
              Ver trilha <span aria-hidden="true">→</span>
            </Link>
            <Button onClick={() => window.location.reload()}>Refazer</Button>
          </div>
        </main>
        <CelebrationQueue items={celebrations} onDone={() => setCelebrations([])} />
      </>
    );
  }

  if (!q) return null;
  return (
    <>
      {head((100 * i) / questions.length, `${i + 1}/${questions.length}`)}
      <main className="page narrow stack">
        <Over>
          {props.skillName} · {props.levelName}
        </Over>
        {props.part && <PartLabel part={props.part} />}
        {props.passage && <blockquote className="passage">{props.passage}</blockquote>}
        {props.listening && (
          <div className="row">
            <Button variant="primary" onClick={() => speak(props.listening!.text, props.listening!.lang)}>
              Ouvir o áudio
            </Button>
            <Button onClick={() => speak(props.listening!.text, props.listening!.lang, 0.6)}>Ouvir devagar</Button>
          </div>
        )}
        <h2 id="q-title">{q.q}</h2>
        <div className="opts" role="group" aria-labelledby="q-title">
          {q.options.map((o, j) => (
            <button
              key={o}
              type="button"
              className={`opt ${feedback && j === feedback.answer ? 'ok' : ''} ${feedback && j === feedback.choice && !feedback.correct ? 'no' : ''}`}
              disabled={!!feedback || pending}
              onClick={() => choose(j)}
            >
              <span className="n">{pending && !feedback && choosing === j ? <span className="spinner" aria-hidden="true" /> : 'abcde'[j]}</span>
              {o}
            </button>
          ))}
        </div>
        {feedback && (
          <div aria-live="polite">
            <Note tone={feedback.correct ? 'ok' : 'err'}>
              {feedback.correct ? 'Correto.' : `Resposta certa: ${q.options[feedback.answer]}`}
            </Note>
            {feedback.explain && <p className="mu" style={{ marginTop: 10 }}>{feedback.explain}</p>}
            <Button variant="primary" block go style={{ marginTop: 16 }} onClick={next} disabled={pending} autoFocus>
              {i + 1 < questions.length ? 'Continuar' : pending ? 'Salvando…' : 'Ver resultado'}
            </Button>
          </div>
        )}
        {error && <Note tone="err">{error}</Note>}
      </main>
    </>
  );
}
