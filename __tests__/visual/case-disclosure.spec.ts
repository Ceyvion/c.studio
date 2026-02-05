import { expect, test } from '@playwright/test';

test.describe('Case Study Disclosure', () => {
  test('featured case is expanded by default and toggles across cards', async ({ page }) => {
    await page.goto('/case-studies');

    const firstDetail = page.getByText(
      'The delivery sequence prioritized action latency first, then readability under load, then release confidence.'
    );
    const secondDetail = page.getByText(
      'By making transformations deterministic and reviewable, the team could parallelize work safely while reducing rollback incidents during peak publishing periods.'
    );

    await expect(firstDetail).toBeVisible();
    await expect(secondDetail).not.toBeVisible();

    await page
      .getByRole('button', { name: /High-Volume Content Pipeline/i })
      .click();

    await expect(secondDetail).toBeVisible();
    await expect(firstDetail).not.toBeVisible();
  });
});
