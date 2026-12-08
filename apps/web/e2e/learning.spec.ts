import { getTrack } from '@lexi/content';
import { expect, test } from '@playwright/test';
import { onboard, placementAnswer, signUp, uniqueEmail } from './helpers';

test('nivelamento de 40 questões: domina Starter e Foundation → começa no Higher', async ({ page }, info) => {
  test.setTimeout(120_000);
  const items = getTrack('toles')!.placement!.items;
  await signUp(page, uniqueEmail(`place-${info.project.name}`));
  await page.getByRole('button', { name: /Passar em uma prova/ }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: /fazer o teste de nivelamento/ }).click();

  for (let i = 0; i < items.length; i++) {
    await expect(page.getByText(`Nivelamento · ${i + 1} de 40`)).toBeVisible();
    const q = (await page.locator('#pq').textContent())!;
    const band = items.find((x) => x.q === q)!.band;
    if (band === 'S' || band === 'F') {
      // Texto exato da opção (sem a letra a–e): "consult" não pode casar com "consulting".
      const right = placementAnswer(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      await page.locator('.opts .opt').filter({ hasText: new RegExp(`^[a-e]\\s*${right}$`) }).click();
    } else await page.getByRole('button', { name: /Não sei/ }).click();
  }

  await expect(page.getByText('Resultado do nivelamento')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Higher' })).toBeVisible();
  await expect(page.getByText('Você acertou 20 de 40')).toBeVisible();
  await page.getByText(/Revisar os 20 erros/).click();
  await expect(page.locator('.review li')).toHaveCount(20);
});

test('escrita livre: texto bom é aprovado com feedback; lista de palavras-chave reprova', async ({ page }, info) => {
  await signUp(page, uniqueEmail(`write-${info.project.name}`));
  await onboard(page);
  await page.getByRole('button', { name: 'Continuar' }).click();
  const task = getTrack('toles')!.levels.find((l) => l.id === 'F')!.writing[0]!;

  await page.goto('/praticar/write');
  await expect(page.getByText(task.prompt)).toBeVisible();
  await page.getByLabel('Sua resposta (em inglês)').fill('Dear clause 4 contract damaged 40 200 refund replace within 7 days regards.');
  await page.getByRole('button', { name: 'Enviar para correção' }).click();
  await expect(page.getByRole('heading', { name: 'Ainda não.' })).toBeVisible();
  await expect(page.getByText('Texto curto')).toBeVisible();

  await page.getByRole('button', { name: 'Reescrever' }).click();
  await page.getByLabel('Sua resposta (em inglês)').fill(task.calibration.find((c) => c.label === 'boa')!.text);
  await page.getByRole('button', { name: 'Enviar para correção' }).click();
  await expect(page.getByRole('heading', { name: 'Texto aprovado.' })).toBeVisible();
  await expect(page.getByText('Etapa cumprida')).toBeVisible();

  // Gravado para o titular (LGPD: entra na exportação)
  const data = await (await page.request.get('/api/me/export')).json();
  expect(data.writing_submissions).toHaveLength(2);
  expect(data.writing_submissions[1].grader_version).toBe('rubric-v1');
});

test('briefing do nível antes da trilha', async ({ page }, info) => {
  await signUp(page, uniqueEmail(`brief-${info.project.name}`));
  await onboard(page);
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.goto('/trilha');
  await page.getByRole('link', { name: /Antes de começar/ }).first().click();
  await expect(page).toHaveURL(/\/trilha\/[A-Z]/);
  await expect(page.getByText('O que você vai aprender')).toBeVisible();
  await expect(page.getByRole('link', { name: /Começar por/ })).toBeVisible();
});
