import { expect, test } from '@playwright/test';
import { correctOption, onboard, PASSWORD, signUp, uniqueEmail } from './helpers';

test('jornada completa: cadastro → plano → lição perfeita → conquistas → exportar → excluir', async ({ page }, info) => {
  const email = uniqueEmail(info.project.name);
  await signUp(page, email);
  await onboard(page);

  // Celebração do plano criado
  await expect(page.getByRole('dialog')).toContainText('Plano criado');
  await page.getByRole('button', { name: 'Continuar' }).click();
  await expect(page.getByText('Preparação · TOLES')).toBeVisible();

  // Lição de vocabulário com 100%
  await page.goto('/praticar/vocab');
  for (let i = 0; i < 6; i++) {
    const q = (await page.locator('#q-title').textContent())!;
    await page.getByRole('button', { name: correctOption(q), exact: false }).first().click();
    await expect(page.getByText('Correto.')).toBeVisible();
    await page.getByRole('button', { name: i < 5 ? 'Continuar' : 'Ver resultado' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Etapa concluída.' })).toBeVisible();
  await expect(page.getByText('+110')).toBeVisible(); // 6×10 + 50 de bônus, calculado no servidor

  // Celebrações: nível 2 e conquistas
  const dialog = page.getByRole('dialog');
  const seen: string[] = [];
  while (await dialog.isVisible()) {
    seen.push((await dialog.getByRole('heading').textContent()) ?? '');
    await dialog.getByRole('button', { name: 'Continuar' }).click();
  }
  expect(seen).toEqual(expect.arrayContaining(['Nível 2', 'Primeiro passo', 'Veredito perfeito']));

  await page.goto('/conquistas');
  await expect(page.getByText('2 de 8')).toBeVisible();

  // Sair e entrar de novo
  await page.goto('/perfil');
  await page.getByRole('button', { name: 'Sair da conta' }).click();
  await expect(page).toHaveURL(/\/entrar/);
  await page.getByLabel('E-mail', { exact: true }).fill(email);
  await page.getByLabel('Senha', { exact: true }).fill('senha-errada-123');
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.locator('form [role=alert]')).toHaveText('E-mail ou senha incorretos.');
  await page.getByLabel('Senha', { exact: true }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page).toHaveURL(/\/inicio/);

  // Portabilidade (LGPD): exporta e não contém segredos
  const res = await page.request.get('/api/me/export');
  expect(res.status()).toBe(200);
  const data = await res.json();
  expect(data.conta.email).toBe(email);
  expect(data.lesson_results).toHaveLength(1);
  expect(JSON.stringify(data)).not.toMatch(/password|encrypted|hash/i);

  // Exclusão definitiva
  await page.goto('/perfil');
  await page.getByRole('button', { name: 'Excluir minha conta e dados' }).click();
  await page.getByLabel('Digite EXCLUIR para confirmar').fill('EXCLUIR');
  await page.getByRole('button', { name: 'Excluir definitivamente' }).click();
  await expect(page).toHaveURL(/\/entrar\?excluida=1/);
  await page.getByLabel('E-mail', { exact: true }).fill(email);
  await page.getByLabel('Senha', { exact: true }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Entrar' }).click();
  await expect(page.locator('form [role=alert]')).toHaveText('E-mail ou senha incorretos.');
});

test('cadastro valida senha e termos', async ({ page }) => {
  await page.goto('/criar-conta');
  await page.getByLabel('Nome', { exact: true }).fill('Teste');
  await page.getByLabel('E-mail', { exact: true }).fill(uniqueEmail('val'));
  await page.getByLabel('Senha', { exact: true }).fill('curta1');
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(page.locator('form [role=alert]')).toContainText('10+ caracteres');
  await page.getByLabel('Senha', { exact: true }).fill(PASSWORD);
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(page.locator('form [role=alert]')).toContainText('aceitar os Termos');
});
