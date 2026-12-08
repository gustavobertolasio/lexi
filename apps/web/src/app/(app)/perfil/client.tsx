'use client';

import { Button, Note } from '@lexi/ui';
import { useActionState, useState, useTransition } from 'react';
import { deleteAccount, setMarketing, setTheme } from '@/app/actions/account';

export function ThemePicker({ current }: { current: string }) {
  const [pending, start] = useTransition();
  return (
    <div className="chips" style={{ marginTop: 12 }} role="group" aria-label="Tema">
      {[
        ['auto', 'Automático'],
        ['light', 'Claro'],
        ['dark', 'Escuro'],
      ].map(([k, n]) => (
        <button key={k} type="button" className="chip" aria-pressed={current === k} disabled={pending} onClick={() => start(() => setTheme(k!))}>
          {n}
        </button>
      ))}
    </div>
  );
}

export function MarketingToggle({ initial }: { initial: boolean }) {
  const [on, setOn] = useState(initial);
  const [pending, start] = useTransition();
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={on}
        disabled={pending}
        onChange={(e) => {
          const v = e.target.checked;
          setOn(v);
          start(() => setMarketing(v));
        }}
      />
      <span>Receber dicas de estudo por e-mail</span>
    </label>
  );
}

export function DeleteAccount() {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(deleteAccount, undefined);
  if (!open)
    return (
      <Button variant="danger" block onClick={() => setOpen(true)}>
        Excluir minha conta e dados
      </Button>
    );
  return (
    <form action={action} className="stack-sm" style={{ borderTop: '1px solid var(--err)', paddingTop: 12 }}>
      <p className="mu">
        Isto apaga sua conta, seu progresso e seus consentimentos de forma permanente. Não é possível desfazer.
      </p>
      <div className="field">
        <label htmlFor="confirm">Digite EXCLUIR para confirmar</label>
        <input className="input" id="confirm" name="confirm" autoComplete="off" required />
      </div>
      {state?.error && <Note tone="err">{state.error}</Note>}
      <div className="actions">
        <Button type="button" onClick={() => setOpen(false)}>
          Cancelar
        </Button>
        <Button variant="danger" type="submit" disabled={pending}>
          {pending ? 'Excluindo…' : 'Excluir definitivamente'}
        </Button>
      </div>
    </form>
  );
}
