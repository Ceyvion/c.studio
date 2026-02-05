import { expect, test } from '@playwright/test';

test.describe('Keyboard and Accessibility', () => {
  test('skip link is first focus target', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');

    await expect(page.locator('.skip-link')).toBeFocused();
  });

  test('back-to-top is not focusable until visible', async ({ page }) => {
    await page.goto('/');

    const control = page.locator('button[aria-label=\"Back to top\"]');
    await expect(control).toHaveAttribute('tabindex', '-1');

    await page.locator('#contact').scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);

    await expect(control).toHaveAttribute('tabindex', '0');
  });
});
