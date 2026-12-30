import { test, expect } from '@playwright/test';
import path from 'path';

test('file upload succeeds', async ({ page }) => {
  await page.goto('/upload');
  const filePath = path.join(__dirname, 'sample.txt');
  await page.setInputFiles('#file-upload', filePath);
  await page.click('#file-submit');
  await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');
});