import { test, expect } from '@playwright/test';

test('add and remove element', async ({ page }) => {
  await page.goto('/add_remove_elements/');
  await page.click('button[onclick="addElement()"]');
  await expect(page.locator('.added-manually')).toHaveCount(1);
  await page.click('.added-manually');
  await expect(page.locator('.added-manually')).toHaveCount(0);
});