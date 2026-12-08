'use client';

import { Button, Note, Over } from '@lexi/ui';
import Link from 'next/link';
import { useActionState } from 'react';
import { signIn } from '@/app/actions/auth';

export function SignInForm({ deleted, profileMissing }: { deleted: boolean; profileMissing?: boolean }) {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form action={action} className="auth-form stack" noValidate>
      <div>
        <Over>Entrar</Over>
        <h2 style={{ marginTop: 6 }}>Bem-vindo de volta</h2>
      </div>
      {deleted && <Note tone="ok">Sua conta e seus dados foram excluídos.</Note>}
      {profileMissing && (
        <Note tone="warn">Não encontramos os dados da sua conta. Tente entrar de novo; se persistir, fale com o suporte.</Note>
      )}
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input className="input" id="email" name="email" type="email" autoComplete="email" inputMode="email" required defaultValue={state?.values?.email} />
      </div>
      <div className="field">
        <label htmlFor="password">Senha</label>
        <input className="input" id="password" name="password" type="password" autoComplete="current-password" required />
      </div>
      <p className="hint err" role="alert">
        {state?.error}
      </p>
      <Button variant="primary" block go type="submit" disabled={pending}>
        {pending ? 'Entrando…' : 'Entrar'}
      </Button>
      <p className="center mu">
        Novo por aqui? <Link href="/criar-conta">Criar conta grátis</Link>
      </p>
    </form>
  );
}
