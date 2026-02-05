import { expect, test } from '@playwright/test';

test.describe('Navigation Motion', () => {
  test('primary nav transitions to case studies', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('[data-route-shell="true"]');

    await page.getByRole('link', { name: /^Case Studies$/i }).first().click();

    await expect(page).toHaveURL(/\/case-studies$/);
    await expect(page.getByRole('heading', { name: 'Case Studies' })).toBeVisible();
  });

  test('hero CTA transitions to contact', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /start a project/i }).click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole('heading', { name: /start a conversation/i })).toBeVisible();
  });
});
