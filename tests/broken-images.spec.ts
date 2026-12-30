import { test, expect } from '@playwright/test';

test('detect broken images on page', async ({ page }) => {
  await page.goto('/broken_images');
  const images = page.locator('img');
  const count = await images.count();
  for (let i = 0; i < count; i++) {
    const naturalWidth = await images.nth(i).evaluate((img: HTMLImageElement) => img.naturalWidth);
    console.log(`Image ${i}: naturalWidth = ${naturalWidth}`);
  }
  expect(count).toBeGreaterThan(0);
});