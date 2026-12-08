/**
 * @lexi/ui — componentes de apresentação do design system "Editorial suíço".
 * Sem estado e sem dependência de dados: recebem tudo por props.
 * Estilos: importe '@lexi/ui/styles.css' uma vez na raiz do app.
 */
import type { ComponentProps, ReactNode } from 'react';

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

type BtnProps = ComponentProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'quiet' | 'ghost' | 'danger';
  block?: boolean;
  go?: boolean;
  size?: 'md' | 'sm';
};
export function Button({ variant = 'secondary', block, go, size = 'md', className, children, ...rest }: BtnProps) {
  return (
    <button
      className={cx(
        'btn',
        variant !== 'secondary' && `btn--${variant}`,
        block && 'btn--block',
        go && 'btn--go',
        size === 'sm' && 'btn--sm',
        className,
      )}
      {...rest}
    >
      {children}
      {go && <span aria-hidden="true">→</span>}
    </button>
  );
}

export const Over = ({ children }: { children: ReactNode }) => <span className="over">{children}</span>;

export const BigNumber = ({ value, unit }: { value: number | string; unit?: string }) => (
  <div className="num">
    {value}
    {unit && <sup>{unit}</sup>}
  </div>
);

export const Seal = ({ children, size, locked }: { children: ReactNode; size?: 'lg'; locked?: boolean }) => (
  <div className={cx('seal', size === 'lg' && 'seal--lg', locked && 'locked')}>{children}</div>
);

export const Track = ({ value, accent, label = 'Progresso' }: { value: number; accent?: boolean; label?: string }) => (
  <div
    className={cx('track', accent && 'track--accent')}
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.round(value)}
  >
    <i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
  </div>
);

export const Stats = ({ items }: { items: { value: ReactNode; label: string }[] }) => (
  <div className="stats">
    {items.map((s) => (
      <div key={s.label}>
        <b>{s.value}</b>
        <span>{s.label}</span>
      </div>
    ))}
  </div>
);

export const BlockHeader = ({ title, aside }: { title: ReactNode; aside?: ReactNode }) => (
  <div className="block-h">
    <b>{title}</b>
    <span>{aside}</span>
  </div>
);

export type ItemState = 'done' | 'cur' | 'locked' | undefined;
export const Item = ({ n, children, meta, state }: { n: ReactNode; children: ReactNode; meta?: ReactNode; state?: ItemState }) => (
  <>
    <span className="n">{n}</span>
    {children}
    <em>{meta}</em>
  </>
);
export const itemClass = (state?: ItemState) => cx('item', state);

export const Note = ({ tone, children }: { tone?: 'accent' | 'ok' | 'err' | 'warn'; children: ReactNode }) => (
  <p className={cx('note', tone && `note--${tone}`)} role={tone === 'err' ? 'alert' : undefined}>
    {children}
  </p>
);
