import { expect, test } from '@playwright/test';

test('About page hydrates cleanly, switches language, and persists the choice across reloads', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });

  await page.goto('/about');
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans');
  await expect(
    page.getByRole('heading', { name: '哈尔滨工业大学（威海）', exact: true }),
  ).toBeVisible();
  const toEnglish = page.getByRole('button', { name: 'EN', exact: true });
  await toEnglish.click();

  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(
    page.getByRole('heading', { name: 'Harbin Institute of Technology (Weihai)', exact: true }),
  ).toBeVisible();
  await expect(
    page
      .locator('.about-bio')
      .filter({ hasText: 'senior software engineer with years of experience' }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem('felix-studio-v1') ?? '{}').locale),
  ).toBe('en');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(
    page.getByRole('heading', { name: 'Harbin Institute of Technology (Weihai)', exact: true }),
  ).toBeVisible();

  await page.getByRole('button', { name: '中文', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans');
  await expect(
    page.getByRole('heading', { name: '哈尔滨工业大学（威海）', exact: true }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => JSON.parse(localStorage.getItem('felix-studio-v1') ?? '{}').locale),
  ).toBe('zh');

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hans');
  expect(errors).toEqual([]);
});

test('About page inherits the locale saved from the main studio', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('felix-studio-v1', JSON.stringify({ quality: 'low', locale: 'en' }));
  });
  await page.goto('/about');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(
    page.getByRole('heading', { name: 'Harbin Institute of Technology (Weihai)', exact: true }),
  ).toBeVisible();
});
