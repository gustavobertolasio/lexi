'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/**
 * Barra fina no topo enquanto uma página carrega. Começa no clique em um link interno
 * ou numa ação pendente (`useBusy`) e termina quando a URL muda ou a ação acaba.
 */
export function NavProgress() {
  const url = `${usePathname()}?${useSearchParams().toString()}`;
  // URL em que o carregamento começou: se a URL atual já é outra, a página nova chegou.
  const [from, setFrom] = useState<string | null>(null);
  const [fading, setFading] = useState(false);
  const urlRef = useRef(url);
  const safety = useRef<number | undefined>(undefined);
  useEffect(() => {
    urlRef.current = url;
  }, [url]);

  useEffect(() => {
    const finish = () => {
      window.clearTimeout(safety.current);
      setFrom(null);
      setFading(true);
      window.setTimeout(() => setFading(false), 300);
    };
    const start = () => {
      setFading(false);
      setFrom(urlRef.current);
      window.clearTimeout(safety.current);
      // Navegação abortada ou que não muda a URL: não deixa a barra presa.
      safety.current = window.setTimeout(finish, 20_000);
    };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
      const next = new URL(a.href, location.href);
      if (next.origin !== location.origin) return;
      if (next.pathname === location.pathname && next.search === location.search) return;
      start();
    };
    document.addEventListener('click', onClick, true);
    window.addEventListener('lexi:busy', start);
    window.addEventListener('lexi:idle', finish);
    return () => {
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('lexi:busy', start);
      window.removeEventListener('lexi:idle', finish);
    };
  }, []);

  const loading = from !== null && from === url;
  const arrived = from !== null && from !== url;

  useEffect(() => {
    if (loading) document.documentElement.setAttribute('aria-busy', 'true');
    else document.documentElement.removeAttribute('aria-busy');
  }, [loading]);

  return <div className={`nav-progress ${loading ? 'is-loading' : arrived || fading ? 'is-done' : ''}`} aria-hidden="true" />;
}
