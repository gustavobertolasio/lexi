'use client';

import { Button, Note, Over } from '@lexi/ui';
import Link from 'next/link';
import { useActionState, useState } from 'react';
import { signUp } from '@/app/actions/auth';

const LABELS = ['Muito fraca', 'Fraca', 'Razoável', 'Boa', 'Forte', 'Excelente'];
const score = (p: string) =>
  [p.length >= 10, /[a-z]/i.test(p), /\d/.test(p), /[^a-z0-9]/i.test(p), p.length >= 14].filter(Boolean).length;

export function SignUpForm() {
  const [state, action, pending] = useActionState(signUp, undefined);
  const [pw, setPw] = useState('');
  const s = score(pw);
  const v = state?.values;
  return (
    <form action={action} className="auth-form stack" noValidate>
      <div>
        <Over>Nova conta</Over>
        <h2 style={{ marginTop: 6 }}>Crie sua conta</h2>
      </div>
      <div className="field">
        <label htmlFor="name">Nome</label>
        <input className="input" id="name" name="name" autoComplete="name" maxLength={60} required defaultValue={v?.name} />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input className="input" id="email" name="email" type="email" autoComplete="email" inputMode="email" required defaultValue={v?.email} />
      </div>
      <div className="field">
        <label htmlFor="password">Senha</label>
        <input
          className="input"
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          aria-describedby="pw-hint"
          value={pw}
          onChange={(e) => setPw(e.target.value)}
        />
        <div className="meter" aria-hidden="true">
          <i style={{ width: `${s * 20}%` }} />
        </div>
        <span className="hint" id="pw-hint">
          {pw ? LABELS[s] : 'Mínimo de 10 caracteres, com letras e números.'}
        </span>
      </div>
      <label className="check">
        <input type="checkbox" name="terms" required defaultChecked={v?.terms} />
        <span>
          Li e aceito os <Link href="/termos" target="_blank">Termos de Uso</Link> e a{' '}
          <Link href="/privacidade" target="_blank">Política de Privacidade</Link>.
        </span>
      </label>
      <label className="check">
        <input type="checkbox" name="marketing" defaultChecked={v?.marketing} />
        <span>Quero receber dicas de estudo por e-mail (opcional).</span>
      </label>
      {state?.info ? (
        <Note tone="ok">{state.info}</Note>
      ) : (
        <p className="hint err" role="alert">
          {state?.error}
        </p>
      )}
      <Button variant="primary" block go type="submit" disabled={pending}>
        {pending ? 'Criando…' : 'Criar conta'}
      </Button>
      <p className="center mu">
        Já tem conta? <Link href="/entrar">Entrar</Link>
      </p>
    </form>
  );
}
