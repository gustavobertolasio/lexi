'use client';

import { Button, Over, Seal } from '@lexi/ui';
import { useEffect, useRef, useState } from 'react';

export type Celebration = { seal: string; title: string; text: string };

/** Fila de modais de celebração (nível, conquistas). Acessível: foco no botão, Esc fecha. */
export function CelebrationQueue({ items, onDone }: { items: Celebration[]; onDone?: () => void }) {
  const [i, setI] = useState(0);
  const [prevItems, setPrevItems] = useState(items);
  if (prevItems !== items) {
    // nova fila: recomeça do primeiro item (ajuste de estado durante a renderização, sem efeito)
    setPrevItems(items);
    setI(0);
  }
  const btn = useRef<HTMLButtonElement>(null);
  const cur = items[i];
  useEffect(() => {
    btn.current?.focus();
  }, [i, cur]);
  if (!cur) return null;
  const close = () => {
    if (i + 1 >= items.length) onDone?.();
    setI(i + 1);
  };
  return (
    <div className="sheet-bg" role="dialog" aria-modal="true" aria-labelledby="cel-t" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="sheet stack center">
        <div className="row" style={{ justifyContent: 'center' }}>
          <div className="stamp-in">
            <Seal size="lg">{cur.seal}</Seal>
          </div>
        </div>
        <Over>{cur.title}</Over>
        <h2 id="cel-t">{cur.seal}</h2>
        <p className="mu">{cur.text}</p>
        <Button ref={btn} variant="primary" block go onClick={close}>
          Continuar
        </Button>
      </div>
    </div>
  );
}

export function rewardsToCelebrations(r: { levelUp: boolean; level: number; newBadges: { name: string; description: string }[] }): Celebration[] {
  return [
    ...(r.levelUp ? [{ seal: `Nível ${r.level}`, title: 'Novo nível', text: 'Você subiu de nível. Continue no mesmo ritmo.' }] : []),
    ...r.newBadges.map((b) => ({ seal: b.name, title: 'Nova conquista', text: b.description })),
  ];
}
