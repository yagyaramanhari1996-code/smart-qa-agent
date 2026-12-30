import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

test('valid login shows secure area', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  await expect(loginPage.successMessage()).toBeVisible();
});

test('invalid login shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('wronguser', 'wrongpass');
  await expect(loginPage.errorMessage()).toBeVisible();
});