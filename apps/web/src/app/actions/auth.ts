'use server';

import { redirect } from 'next/navigation';
import { z } from 'zod';
import { supabaseServer } from '@/lib/supabase/server';
import { publicEnv } from '@/lib/env';

export type FormValues = { name?: string; email?: string; terms?: boolean; marketing?: boolean };
export type FormState = { error?: string; info?: string; values?: FormValues } | undefined;

/** Devolve o que o usuário digitou (nunca a senha) para o formulário não perder os campos. */
const echo = (f: FormData): FormValues => ({
  name: String(f.get('name') ?? '').slice(0, 60),
  email: String(f.get('email') ?? '').slice(0, 254),
  terms: f.get('terms') === 'on',
  marketing: f.get('marketing') === 'on',
});

const Email = z.email('Informe um e-mail válido.').max(254).transform((s) => s.trim().toLowerCase());
const SignUp = z.object({
  name: z.string().trim().min(1, 'Informe seu nome.').max(60),
  email: Email,
  password: z
    .string()
    .min(10, 'A senha precisa de 10+ caracteres, letras e números.')
    .max(128)
    .regex(/[a-z]/i, 'A senha precisa de 10+ caracteres, letras e números.')
    .regex(/\d/, 'A senha precisa de 10+ caracteres, letras e números.'),
  terms: z.literal('on', { error: 'É preciso aceitar os Termos e a Política de Privacidade.' }),
  marketing: z.literal('on').optional(),
});

export async function signUp(_: FormState, form: FormData): Promise<FormState> {
  const parsed = SignUp.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message, values: echo(form) };
  const { name, email, password, marketing } = parsed.data;
  const supabase = await supabaseServer();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${publicEnv.NEXT_PUBLIC_SITE_URL}/auth/confirmar`,
      data: { name, terms_version: process.env.TERMS_VERSION ?? '2026-12', marketing: marketing === 'on' },
    },
  });
  // Mensagem genérica: não revela se o e-mail já tem conta.
  if (error) return { error: 'Não foi possível criar a conta. Verifique os dados ou tente entrar.', values: echo(form) };
  if (!data.session) return { info: 'Enviamos um link de confirmação para o seu e-mail.' };
  redirect('/configurar');
}

const SignIn = z.object({ email: Email, password: z.string().min(1).max(128) });

export async function signIn(_: FormState, form: FormData): Promise<FormState> {
  const parsed = SignIn.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: 'E-mail ou senha incorretos.', values: echo(form) };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: 'E-mail ou senha incorretos.', values: echo(form) };
  redirect('/inicio');
}

export async function signOut() {
  const supabase = await supabaseServer();
  await supabase.auth.signOut();
  redirect('/entrar');
}
