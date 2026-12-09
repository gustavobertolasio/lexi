'use client';

import { Button, Note, Over, Track } from '@lexi/ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useBusy } from '@/lib/use-busy';
import { rateCard } from '@/app/actions/study';
import { CelebrationQueue, rewardsToCelebrations, type Celebration } from '@/components/celebrate';
import { speak } from '@/lib/speech';

type Card = { index: number; term: string; meaning: string; example: string };
const GRADES = [
  ['again', 'Errei'],
  ['hard', 'Difícil'],
  ['good', 'Bom'],
  ['easy', 'Fácil'],
] as const;

export function Flashcards({ cards, levelName, lang }: { cards: Card[]; levelName: string; lang: string }) {
  const router = useRouter();
  const [queue, setQueue] = useState(cards);
  const [pos, setPos] = useState(0);
  const [flip, setFlip] = useState(false);
  const [celebrations, setCelebrations] = useState<Celebration[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();
  useBusy(pending);
  const card = queue[pos];

  const rate = (grade: (typeof GRADES)[number][0]) =>
    start(async () => {
      try {
        const r = await rateCard({ index: card!.index, grade });
        if (!r.skipped) setCelebrations(rewardsToCelebrations(r));
        if (grade === 'again') setQueue((q) => [...q, card!]);
        setPos((p) => p + 1);
        setFlip(false);
      } catch {
        setError('Não foi possível salvar. Verifique sua conexão.');
      }
    });

  const head = (
    <header className="topbar">
      <Link href="/praticar" className="btn btn--ghost btn--sm" aria-label="Sair dos flashcards">
        ✕ Sair
      </Link>
      <div className="grow">
        <Track value={queue.length ? (100 * pos) / queue.length : 100} />
      </div>
      <span className="meta">{card ? `${pos + 1}/${queue.length}` : ''}</span>
    </header>
  );

  if (!card)
    return (
      <>
        {head}
        <main className="page narrow stack">
          <Over>Flashcards</Over>
          <h1>Tudo revisado.</h1>
          <p className="mu">Os próximos cartões voltam conforme a sua memória: amanhã ou em alguns dias.</p>
          <Link href="/inicio" className="btn btn--primary btn--go" onClick={() => router.refresh()}>
            Voltar ao início <span aria-hidden="true">→</span>
          </Link>
        </main>
        <CelebrationQueue items={celebrations} onDone={() => setCelebrations([])} />
      </>
    );

  return (
    <>
      {head}
      <main className="page narrow stack">
        <Over>Flashcards · {levelName}</Over>
        <button
          type="button"
          className="flash"
          style={{ width: '100%', background: 'none', color: 'inherit', font: 'inherit', borderLeft: 0, borderRight: 0 }}
          onClick={() => setFlip(!flip)}
          aria-label={flip ? `Tradução: ${card.meaning}. Toque para voltar.` : `Termo: ${card.term}. Toque para ver a tradução.`}
        >
          <span className="xs">{flip ? 'Tradução' : 'Termo'}</span>
          <b>{flip ? card.meaning : card.term}</b>
          {flip ? (
            <span className="mu">
              <i>{card.example}</i>
            </span>
          ) : (
            <span className="xs">Toque ou pressione Enter para virar</span>
          )}
        </button>
        {flip ? (
          <>
            <p className="xs center">Quão bem você lembrou?</p>
            <div className="rate">
              {GRADES.map(([g, label]) => (
                <Button key={g} variant={g === 'good' ? 'primary' : 'secondary'} onClick={() => rate(g)} disabled={pending}>
                  {label}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <Button variant="quiet" onClick={() => speak(card.term, lang)}>
            Ouvir pronúncia
          </Button>
        )}
        {error && <Note tone="err">{error}</Note>}
      </main>
      <CelebrationQueue items={celebrations} onDone={() => setCelebrations([])} />
    </>
  );
}
