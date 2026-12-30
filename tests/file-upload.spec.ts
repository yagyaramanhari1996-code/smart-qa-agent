import { test, expect } from '@playwright/test';

test('file upload succeeds', async ({ page }) => {
  await page.goto('/upload');
  const filePath = 'C:\\Users\\hp\\Downloads\\Yagyaraman_TesttEng_ManAuto_RES.pdf';
  await page.setInputFiles('#file-upload', filePath);
  await page.click('#file-submit');
  await expect(page.locator('#uploaded-files')).toHaveText('Yagyaraman_TesttEng_ManAuto_RES.pdf');
});