import { expect, test } from '@playwright/test';

for (const width of [360, 768, 1280]) {
  for (const path of ['/', '/work/video-content/', '/resume/', '/about/']) {
    test(`${path} at ${width}px has no sideways scroll`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(over).toBeLessThanOrEqual(0);
    });
  }
}
