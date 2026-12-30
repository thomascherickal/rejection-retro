import { test, expect } from '@playwright/test';

async function tabTo(page, locator) {
  for (let i = 0; i < 100; i += 1) {
    if (await locator.evaluate((el) => el === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('not reachable by keyboard');
}

test.beforeEach(({ page }) => page.route('https://openrouter.ai/**', (r) => r.fulfill({ json: { data: [] }, headers: { 'access-control-allow-origin': '*' } }))); // tabbing may pass the assistant

async function log(page, company) {
  await tabTo(page, page.getByLabel('Company'));
  await page.keyboard.type(company);
  await tabTo(page, page.getByLabel('Stage where it ended'));
  await page.keyboard.type('Screen');
  await tabTo(page, page.getByLabel('Main cause'));
  await page.keyboard.type('Comp');
  await tabTo(page, page.getByRole('button', { name: 'Save' }));
  await page.keyboard.press('Enter');
  await expect(page.getByText('Logged. That took courage.').first()).toBeVisible();
}

test('log five entries by keyboard and get one fix', async ({ page }) => {
  await page.goto('./#/');
  for (const name of ['A', 'B', 'C', 'D', 'E']) await log(page, name);
  await page.goto('./#/pattern');
  await expect(page.getByRole('heading', { name: 'A possible pattern: Screen, Compensation' })).toBeVisible();
  const add = page.getByRole('button', { name: 'Add to my list' });
  await tabTo(page, add);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'Done' })).toBeVisible();
});
