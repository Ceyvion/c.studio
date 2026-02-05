import { test, expect } from '@playwright/test';

test.describe('Visual Background Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for page to fully load including 3D canvas
    await page.waitForSelector('canvas', { timeout: 10000 });
    // Give Three.js time to render
    await page.waitForTimeout(1000);
  });

  test('page renders with canvas element', async ({ page }) => {
    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();
  });

  test('dark mode has correct background color', async ({ page }) => {
    await page.waitForTimeout(300);

    // Check body background
    const bodyBg = await page.evaluate(() => {
      return getComputedStyle(document.body).backgroundColor;
    });

    // Should be deep starlight dark (#0b0f1a = rgb(11, 15, 26))
    expect(bodyBg).toMatch(/rgb\(11,\s*15,\s*26\)/);
  });

  test('light mode has correct background color', async ({ page }) => {
    await page.getByRole('button', { name: /switch to light theme/i }).click();
    await page.waitForTimeout(500);

    // Check body background
    const bodyBg = await page.evaluate(() => {
      return getComputedStyle(document.body).backgroundColor;
    });

    // Should be cool light surface (#f3f6fb = rgb(243, 246, 251))
    expect(bodyBg).toMatch(/rgb\(243,\s*246,\s*251\)/);
  });

  test('grain overlay is present', async ({ page }) => {
    const grainOverlay = page.locator('.grain-overlay');
    await expect(grainOverlay).toBeVisible();
  });

  test('space vignette is present', async ({ page }) => {
    const vignette = page.locator('.space-vignette');
    await expect(vignette).toBeVisible();
  });

  test('hero section renders correctly', async ({ page }) => {
    const hero = page.locator('#intro');
    await expect(hero).toBeVisible();

    // Check hero content is visible
    const h1 = page.locator('h1');
    await expect(h1).toBeVisible();
    await expect(h1).toContainText('studio');
  });

  test.describe('Visual Screenshots', () => {
    test('full page dark mode screenshot', async ({ page }) => {
      await page.evaluate(() => {
        document.documentElement.setAttribute('data-theme', 'dark');
      });
      await page.waitForTimeout(1000);

      await expect(page).toHaveScreenshot('homepage-dark.png', {
        fullPage: false,
        maxDiffPixelRatio: 0.15, // Allow some variance for 3D rendering
      });
    });

    test('full page light mode screenshot', async ({ page }) => {
      await page.getByRole('button', { name: /switch to light theme/i }).click();
      await page.waitForTimeout(1000);

      await expect(page).toHaveScreenshot('homepage-light.png', {
        fullPage: false,
        maxDiffPixelRatio: 0.15,
      });
    });
  });
});

test.describe('Scroll Behavior', () => {
  test('content sections are accessible via scroll', async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('canvas');

    // Scroll to custom-software section
    await page.locator('#custom-software').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);

    const section = page.locator('#custom-software');
    await expect(section).toBeInViewport();
  });
});

test.describe('3D Elements', () => {
  test('canvas has correct dimensions', async ({ page }) => {
    await page.goto('/');
    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();

    const box = await canvas.boundingBox();
    expect(box?.width).toBeGreaterThan(0);
    expect(box?.height).toBeGreaterThan(0);
  });

  test('canvas is positioned correctly (fixed, full viewport)', async ({ page }) => {
    await page.goto('/');

    const canvasContainer = page.locator('.fixed.inset-0');
    await expect(canvasContainer).toBeVisible();

    const style = await canvasContainer.evaluate((el) => {
      const computed = getComputedStyle(el);
      return {
        position: computed.position,
        top: computed.top,
        left: computed.left,
      };
    });

    expect(style.position).toBe('fixed');
    expect(style.top).toBe('0px');
    expect(style.left).toBe('0px');
  });

  test('canvas is only mounted on homepage', async ({ page }) => {
    await page.goto('/case-studies');
    await expect(page.locator('canvas')).toHaveCount(0);
  });
});

test.describe('Reduced Motion', () => {
  test('scroll indicator animation is suppressed when reduced motion is enabled', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await page.waitForSelector('#intro');

    const animationDuration = await page
      .getByTestId('scroll-indicator-pulse')
      .evaluate((el) => getComputedStyle(el).animationDuration);

    expect(parseFloat(animationDuration)).toBeLessThanOrEqual(0.001);
  });
});
