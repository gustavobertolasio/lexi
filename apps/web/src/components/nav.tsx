'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const ICON: Record<string, React.ReactNode> = {
  inicio: (
    <>
      <path d="M4 10.5 12 4l8 6.5V20H4z" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  trilha: <path d="M6 4v16M6 6h12M6 12h9M6 18h12" />,
  praticar: (
    <>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
      <path d="M5 17a3 3 0 0 1 3-3h11" />
    </>
  ),
  conquistas: (
    <>
      <circle cx="12" cy="10" r="6" />
      <circle cx="12" cy="10" r="3.2" />
      <path d="m9 15.5-1 5 4-2 4 2-1-5" />
    </>
  ),
  perfil: (
    <>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
    </>
  ),
};
const TABS = [
  ['inicio', 'Início'],
  ['trilha', 'Trilha'],
  ['praticar', 'Praticar'],
  ['conquistas', 'Conquistas'],
  ['perfil', 'Perfil'],
] as const;

export function NavBar({ footer }: { footer: string }) {
  const path = usePathname();
  return (
    <nav className="tabbar" aria-label="Navegação principal">
      <span className="brand">Lexi</span>
      {TABS.map(([k, label]) => {
        const active = path === `/${k}` || path.startsWith(`/${k}/`);
        return (
          <Link key={k} href={`/${k}`} aria-current={active ? 'page' : undefined} className="tab">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              {ICON[k]}
            </svg>
            <span>{label}</span>
          </Link>
        );
      })}
      <div className="side-foot">{footer}</div>
    </nav>
  );
}

export function TopBar({ title, meta, initial }: { title: string; meta?: string; initial: string }) {
  return (
    <header className="topbar">
      <h1 className="top-title">{title}</h1>
      <span className="grow" />
      {meta && <span className="meta">{meta}</span>}
      <Link href="/perfil" className="avatar" aria-label="Perfil">
        {initial}
      </Link>
    </header>
  );
}
