import { getTrack, lessonCount, lessonQuestions } from '@lexi/content';
import { expect, type Page } from '@playwright/test';

export const PASSWORD = 'SenhaE2E-2026';
export const uniqueEmail = (tag: string) => `e2e-${tag}-${Date.now()}-${Math.floor(Math.random() * 1e6)}@exemplo.test`;

export async function signUp(page: Page, email: string, name = 'Ana Teste') {
  await page.goto('/criar-conta');
  await page.getByLabel('Nome', { exact: true }).fill(name);
  await page.getByLabel('E-mail', { exact: true }).fill(email);
  await page.getByLabel('Senha', { exact: true }).fill(PASSWORD);
  await page.getByRole('checkbox', { name: /Termos de Uso/ }).check();
  await page.getByRole('button', { name: 'Criar conta' }).click();
  await expect(page).toHaveURL(/\/configurar/);
}

/** Completa o onboarding escolhendo Foundation. */
export async function onboard(page: Page) {
  await page.getByRole('button', { name: /Passar em uma prova/ }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click(); // trilha TOLES já vem marcada
  await page.getByRole('button', { name: /Foundation/ }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: '30 min' }).click();
  await page.getByRole('button', { name: 'Continuar' }).click();
  await page.getByRole('button', { name: 'Começar a estudar' }).click();
  await expect(page).toHaveURL(/\/inicio/);
}

/** Resposta certa a partir do conteúdo (o teste conhece o gabarito; o navegador não). */
export function correctOption(question: string, levelId = 'F'): string {
  const level = getTrack('toles')!.levels.find((l) => l.id === levelId)!;
  const term = question.match(/“(.+)”/)?.[1];
  if (term) return level.cards.find((c) => c.term === term)!.meaning;
  const all = (['gram', 'read', 'listen'] as const).flatMap((sk) =>
    Array.from({ length: lessonCount(level, sk) }, (_, i) => lessonQuestions(level, sk, 1, i)).flat(),
  );
  const q = all.find((x) => x.q === question)!;
  return q.options[q.answer]!;
}

/** Opção certa de um item do nivelamento, pelo texto da pergunta (as opções vêm embaralhadas). */
export function placementAnswer(question: string): string {
  const item = getTrack('toles')!.placement!.items.find((i) => i.q === question)!;
  return item.options[item.answer]!;
}
