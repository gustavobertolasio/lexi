'use client';

import { useEffect } from 'react';

/** Liga a barra de progresso do topo enquanto uma ação do servidor (transição) está pendente. */
export function useBusy(pending: boolean) {
  useEffect(() => {
    if (!pending) return;
    window.dispatchEvent(new Event('lexi:busy'));
    return () => void window.dispatchEvent(new Event('lexi:idle'));
  }, [pending]);
}
