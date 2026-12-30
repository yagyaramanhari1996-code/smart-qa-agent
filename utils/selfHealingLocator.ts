import { Page, Locator } from '@playwright/test';

export async function smartLocator(page: Page, cssSelector: string, fallbackText: string): Promise<Locator> {
  const cssLocator = page.locator(cssSelector);
  const count = await cssLocator.count();

  if (count > 0) {
    console.log(`Found via CSS selector: ${cssSelector}`);
    return cssLocator;
  }

  console.log(`CSS selector failed: ${cssSelector}. Healing via text: "${fallbackText}"`);
  return page.getByText(fallbackText);
}