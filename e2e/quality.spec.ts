import { expect, test } from '@playwright/test';

const pages = ['/', '/work/', '/work/video-content/', '/work/graphic-design/', '/experience/', '/about/', '/resume/', '/contact/', '/id/'];

for (const path of pages) {
  test(`${path}: no errors, no broken pictures`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    }
    expect(errors).toEqual([]);
  });
}
