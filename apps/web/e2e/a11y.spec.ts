import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { onboard, signUp, uniqueEmail } from './helpers';

const scan = (page: import('@playwright/test').Page) =>
  new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();

test('telas públicas sem violações de acessibilidade (WCAG 2.1 AA)', async ({ page }) => {
  for (const path of ['/entrar', '/criar-conta', '/privacidade']) {
    await page.goto(path);
    const { violations } = await scan(page);
    expect(violations.map((v) => `${path}: ${v.id} (${v.nodes.length})`)).toEqual([]);
  }
});

test('telas do app sem violações de acessibilidade', async ({ page }, info) => {
  await signUp(page, uniqueEmail(`a11y-${info.project.name}`));
  await onboard(page);
  await page.getByRole('button', { name: 'Continuar' }).click();
  for (const path of ['/inicio', '/trilha', '/trilha/F', '/praticar', '/conquistas', '/perfil', '/praticar/gram', '/praticar/write', '/praticar/read?nivel=B&licao=1', '/trilha/B']) {
    await page.goto(path);
    const { violations } = await scan(page);
    expect(violations.map((v) => `${path}: ${v.id} (${v.nodes.length})`)).toEqual([]);
  }
});
