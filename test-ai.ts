import { diagnoseFailure } from './utils/aiAgent';

async function main() {
  const result = await diagnoseFailure(
    'TimeoutError: locator.click: Timeout 5000ms exceeded. waiting for locator("#submit-btn")',
    'await page.click("#submit-btn");'
  );
  console.log(result);
}

main();