import { test, expect } from '@playwright/test';

test('dynamic loading shows hidden element after click', async ({ page }) => {
  await page.goto('/dynamic_loading/1');
  await page.click('button');
  await expect(page.locator('#finish')).toBeVisible({ timeout: 10000 });
});