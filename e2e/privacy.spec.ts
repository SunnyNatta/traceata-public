import { expect, test } from '@playwright/test';
import { stubThirdParties } from './pages';

/** The day the "what leaves your iPhone" policy was published; the effective date may only move later. */
const PUBLISHED = Date.parse('December 31, 2026');

test('the privacy policy says what leaves the iPhone', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/privacy/');
  const main = page.getByRole('main');
  await expect(main).not.toContainText('never sent to us, or to anyone else, by Traceata');

  await expect(page.locator('#what-leaves')).toHaveText('What leaves your iPhone');
  const entries = page.locator('#what-leaves ~ ul').first();
  for (const word of ['Apple', 'OpenStreetMap', 'overpass-api.de']) await expect(entries).toContainText(word);

  const effective = await page.locator('.effective').innerText();
  const date = Date.parse(effective.replace('Effective date:', '').trim());
  expect(date).toBeGreaterThanOrEqual(PUBLISHED);
});

test('the privacy policy says the chosen language is kept in the browser', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/privacy/');
  const main = page.getByRole('main');
  await expect(main).toContainText('we save that choice in your browser’s local storage');
  await expect(main).not.toContainText('It uses no cookies, stores nothing on your device');
});
