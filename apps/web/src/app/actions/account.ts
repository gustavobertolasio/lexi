'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { getUser } from '@/lib/data';
import { supabaseAdmin, supabaseServer } from '@/lib/supabase/server';

export async function setTheme(theme: string) {
  const t = z.enum(['auto', 'light', 'dark']).parse(theme);
  const store = await cookies();
  if (t === 'auto') store.delete('theme');
  else store.set('theme', t, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax', httpOnly: true, secure: true });
  revalidatePath('/', 'layout');
}

/** Consentimento de marketing: registra um novo evento (histórico LGPD), nunca sobrescreve. */
export async function setMarketing(granted: boolean) {
  const user = await getUser();
  if (!user) throw new Error('não autenticado');
  await supabaseAdmin()
    .from('consents')
    .insert({ user_id: user.id, kind: 'marketing', version: process.env.TERMS_VERSION ?? '2026-12', granted: z.boolean().parse(granted) });
  revalidatePath('/perfil');
}

/** Exclusão definitiva (LGPD art. 18, VI). Apaga o usuário; as tabelas caem em cascata. */
export async function deleteAccount(_: unknown, form: FormData) {
  const user = await getUser();
  if (!user) redirect('/entrar');
  if (form.get('confirm') !== 'EXCLUIR') return { error: 'Digite EXCLUIR para confirmar.' };
  const { error } = await supabaseAdmin().auth.admin.deleteUser(user.id);
  if (error) return { error: 'Não foi possível excluir agora. Tente novamente.' };
  await (await supabaseServer()).auth.signOut();
  redirect('/entrar?excluida=1');
}
