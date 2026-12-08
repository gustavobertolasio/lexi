import { createClient } from '@supabase/supabase-js';
import { expect, test } from '@playwright/test';
import { PASSWORD, uniqueEmail } from './helpers';

const URL = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

test.describe('segurança', () => {
  test('cabeçalhos de segurança e CSP com nonce', async ({ request }) => {
    const res = await request.get('/entrar');
    const h = res.headers();
    expect(h['content-security-policy']).toMatch(/script-src 'self' 'nonce-[^']+' 'strict-dynamic'/);
    expect(h['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(h['x-frame-options']).toBe('DENY');
    expect(h['x-content-type-options']).toBe('nosniff');
    expect(h['strict-transport-security']).toContain('max-age=');
    expect(h['x-powered-by']).toBeUndefined();
  });

  test('rotas privadas redirecionam quem não está logado', async ({ page, request }) => {
    for (const path of ['/inicio', '/trilha', '/perfil', '/praticar/vocab']) {
      await page.goto(path);
      await expect(page).toHaveURL(/\/entrar$/);
    }
    const res = await request.get('/api/me/export', { maxRedirects: 0 });
    expect([302, 307, 401]).toContain(res.status());
  });

  test('usuário não consegue se dar XP nem ler dados de outros pela API do banco', async () => {
    test.skip(!URL || !ANON, 'variáveis do Supabase ausentes');
    const anon = createClient(URL, ANON, { auth: { persistSession: false } });
    expect((await anon.from('xp_events').select('*')).data ?? []).toHaveLength(0);

    const email = uniqueEmail('rls');
    const { data } = await anon.auth.signUp({ email, password: PASSWORD, options: { data: { name: 'RLS' } } });
    const uid = data.user!.id;

    const tries = await Promise.all([
      anon.from('xp_events').insert({ user_id: uid, amount: 500, reason: 'lesson', day: '2026-12-08' }),
      anon.from('user_badges').insert({ user_id: uid, badge_id: 'xp1000', earned_on: '2026-12-08' }),
      anon.from('stages').insert({ user_id: uid, track_id: 'toles', level_id: 'A', skill: 'vocab', completed_on: '2026-12-08' }),
      anon.from('profiles').update({ name: 'hacker' }).eq('id', uid).select(),
    ]);
    tries.slice(0, 3).forEach((r) => expect(r.error).not.toBeNull());
    expect(tries[3].data ?? []).toHaveLength(0); // update silenciosamente bloqueado pela RLS

    const profiles = await anon.from('profiles').select('id');
    expect(profiles.data?.map((p) => p.id)).toEqual([uid]); // só enxerga o próprio perfil
  });
});

test('sessão sem perfil não entra em laço de redirecionamento', async ({ page }, info) => {
  const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;
  test.skip(!URL || !SERVICE, 'variáveis do Supabase ausentes');
  const email = uniqueEmail(`noprof-${info.project.name}`);
  const name = `Sem Perfil ${Date.now()}`;
  await page.goto('/criar-conta');
  await page.getByLabel('Nome', { exact: true }).fill(name);
  await page.getByLabel('E-mail', { exact: true }).fill(email);
  await page.getByLabel('Senha', { exact: true }).fill(PASSWORD);
  await page.getByRole('checkbox', { name: /Termos de Uso/ }).check();
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(page).toHaveURL(/\/configurar/);

  const admin = createClient(URL, SERVICE!, { auth: { persistSession: false } });
  const { data } = await admin.from('profiles').select('id').eq('name', name).order('created_at', { ascending: false }).limit(1);
  await admin.from('profiles').delete().eq('id', data![0]!.id);

  await page.goto('/inicio');
  await expect(page).toHaveURL(/\/entrar\?erro=perfil/);
  await expect(page.getByText('Não encontramos os dados da sua conta')).toBeVisible();
});
