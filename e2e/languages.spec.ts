// The language switch on the built site: the browser's language on a first visit, the picker, and the choice kept.
import { expect, test } from '@playwright/test';
import { stubThirdParties } from './pages';

test.describe('a first visit from a German browser', () => {
  test.use({ locale: 'de-DE' });

  test('opens an English address in German', async ({ page }) => {
    await stubThirdParties(page);
    await page.goto('/gpx-viewer/');
    await expect(page).toHaveURL(/\/de\/gpx-viewer\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
  });

  test('keeps a shared link in another language as sent', async ({ page }) => {
    await stubThirdParties(page);
    await page.goto('/fr/tools/');
    await expect(page).toHaveURL(/\/fr\/tools\/$/);
  });
});

test.describe('a browser in a language Traceata has no words for', () => {
  test.use({ locale: 'nl-NL' });

  test('stays in English', async ({ page }) => {
    await stubThirdParties(page);
    await page.goto('/tools/');
    await expect(page).toHaveURL(/\/tools\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });
});

test('the picker opens the page in another language and the choice wins from then on', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/about/');
  const picker = page.locator('details.lang');
  await picker.locator('summary').click();
  const japanese = picker.locator('a[data-locale="ja"]');
  await expect(japanese).toHaveAttribute('href', '/ja/about/');
  await japanese.click();
  await expect(page).toHaveURL(/\/ja\/about\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.locator('details.lang summary')).toContainText('JA');
  // An English address now opens in Japanese, because the visitor chose it.
  await page.goto('/tools/');
  await expect(page).toHaveURL(/\/ja\/tools\/$/);
  // And choosing English again keeps English.
  await page.locator('details.lang summary').click();
  await page.locator('details.lang a[data-locale="en"]').click();
  await expect(page).toHaveURL(/\/tools\/$/);
  await page.goto('/about/');
  await expect(page).toHaveURL(/\/about\/$/);
});

test('the picker closes on Escape and lists every language with its own name', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/');
  const picker = page.locator('details.lang');
  await picker.locator('summary').click();
  await expect(picker.locator('a[data-locale]')).toHaveCount(11);
  await expect(picker.locator('a[data-locale="cs"]')).toHaveText('Čeština');
  await page.keyboard.press('Escape');
  await expect(picker).not.toHaveAttribute('open', '');
});

test('every page names its other languages for search engines', async ({ page }) => {
  await page.goto('/de/gpx-viewer/');
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(12);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://traceata.com/gpx-viewer/',
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'de_DE');
});
