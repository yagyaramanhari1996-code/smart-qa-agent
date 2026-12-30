import { test, expect } from '@playwright/test';
import { smartLocator } from '../utils/selfHealingLocator';

test('self-healing locator finds login button even with broken selector', async ({ page }) => {
  await page.goto('/login');

  const brokenSelector = '#this-id-does-not-exist';
  const fallbackText = ' Login'; // matches the button text exactly, not the heading

  const button = await smartLocator(page, brokenSelector, fallbackText);
  await expect(button.first()).toBeVisible();
});