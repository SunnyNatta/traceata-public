// The language switch on the built site: the browser's language on a first visit, the picker, and the choice kept.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { LOCALES, localeSegment, localizedPath } from '../src/i18n/locales';
import { localizedPaths, publishedPaths, stubThirdParties } from './pages';

/** The language links on show: the picker in the bar, or the list in the menu on a phone. Opens it. */
async function openLanguages(page: Page) {
  const picker = page.locator('details.lang');
  if (await picker.isVisible()) {
    await picker.locator('summary').click();
    return picker;
  }
  await page.locator('.menu-button').click();
  return page.locator('.menu-languages');
}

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
  const japanese = (await openLanguages(page)).locator('a[data-locale="ja"]');
  await expect(japanese).toHaveAttribute('href', '/ja/about/');
  await japanese.click();
  await expect(page).toHaveURL(/\/ja\/about\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'ja');
  await expect(page.locator('details.lang summary')).toContainText('JA');
  // An English address now opens in Japanese, because the visitor chose it.
  await page.goto('/tools/');
  await expect(page).toHaveURL(/\/ja\/tools\/$/);
  // And choosing English again keeps English.
  await (await openLanguages(page)).locator('a[data-locale="en"]').click();
  await expect(page).toHaveURL(/127[^/]*\/tools\/$/);
  await page.goto('/about/');
  await expect(page).toHaveURL(/127[^/]*\/about\/$/);
});

test('the picker closes on Escape and lists every language with its own name', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/');
  const languages = await openLanguages(page);
  await expect(languages.locator('a[data-locale]')).toHaveCount(11);
  await expect(languages.locator('a[data-locale="cs"]')).toHaveText('Čeština');
  const axe = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(axe.violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  await page.keyboard.press('Escape');
  await expect(languages.locator('a[data-locale="cs"]')).toBeHidden();
});

test('the 404 page offers each language’s home page', async ({ page }) => {
  await stubThirdParties(page);
  await page.goto('/no-such-page/');
  const german = (await openLanguages(page)).locator('a[data-locale="de"]');
  await expect(german).toHaveAttribute('href', '/de/');
});

/**
 * The hardest browser to fit: Verdana is about as wide as the fonts Linux and some Android phones fall back to, and
 * not every browser can hyphenate every language.
 */
const WIDE_FONT =
  ':root { --font-sans: Verdana, "DejaVu Sans", sans-serif; --font-serif: Verdana, "DejaVu Serif", serif } * { -webkit-hyphens: manual !important; hyphens: manual !important }';

for (const locale of LOCALES) {
  test(`the header fits on one row and nothing scrolls sideways at any width (${locale})`, async ({ page }) => {
    await stubThirdParties(page);
    // Keep the English page whatever the browser asks for.
    await page.addInitScript((l) => localStorage.setItem('locale', l), locale);
    for (const [path, font] of [
      ['/', ''],
      ['/about/', ''],
      ['/tools/', ''],
      ['/strava-alternative/', ''],
      ['/gpx-viewer/', ''],
      ['/', WIDE_FONT],
      ['/about/', WIDE_FONT],
      ['/gpx-viewer/', WIDE_FONT],
    ] as const) {
      await page.goto(localizedPath(path, locale));
      if (font) await page.addStyleTag({ content: font });
      for (const width of [320, 360, 375, 393, 430, 481, 600, 721, 768, 900, 1024, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        const seen = await page.evaluate(() => ({
          sideways: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
          navHeight: document.querySelector('nav')?.offsetHeight ?? 0,
          menuEnd: document.querySelector('.menu-button')?.getBoundingClientRect().right ?? Infinity,
        }));
        const at = `${path} at ${width} px${font ? ' in a wide font' : ''}`;
        expect.soft(seen.sideways, `sideways scroll, ${at}`).toBe(0);
        expect.soft(seen.navHeight, `header height, ${at}`).toBeLessThanOrEqual(60);
        expect.soft(seen.menuEnd, `menu button, ${at}`).toBeLessThanOrEqual(width);
      }
    }
  });

  test(`no page scrolls sideways at 320 px in a wide font without hyphenation (${locale})`, async ({ page }) => {
    test.slow(); // one test opens every page of the language
    await stubThirdParties(page);
    await page.addInitScript((l) => localStorage.setItem('locale', l), locale);
    await page.setViewportSize({ width: 320, height: 800 });
    const paths =
      locale === 'en'
        ? publishedPaths()
        : localizedPaths()
            .filter((p) => p.locale === locale)
            .map((p) => p.path);
    for (const path of paths) {
      await page.goto(path); // until loaded: WebKit can report the DOM ready before the styles apply
      await page.addStyleTag({ content: WIDE_FONT });
      const sideways = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect.soft(sideways, path).toBeLessThanOrEqual(0);
    }
  });

  test(`a GPX opens on the page in its language (${locale})`, async ({ page }) => {
    await stubThirdParties(page);
    await page.addInitScript((l) => localStorage.setItem('locale', l), locale);
    await page.goto(localizedPath('/gpx-viewer/', locale));
    await page.locator('input[type="file"]').first().setInputFiles('tests/fixtures/gpx/city-spikes.gpx');
    await expect(page.locator('[data-gpxv-kicker]')).toHaveText(/^GPX · .*2026/);
    if (locale !== 'en') await expect(page.locator('.gpxv-map')).not.toHaveAttribute('data-loading-text', /Loading/);
    expect(localeSegment(locale)).toBe((await page.locator('html').getAttribute('lang'))?.toLowerCase());
  });
}

test('every page names its other languages for search engines', async ({ page }) => {
  await page.goto('/de/gpx-viewer/');
  await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(12);
  await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
    'href',
    'https://traceata.com/gpx-viewer/',
  );
  await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'de_DE');
});

test('a file chosen while the page’s words are still loading is opened', async ({ page }) => {
  await stubThirdParties(page);
  await page.route(/\/_astro\/de[-.][^/]*\.js$/, async (route) => {
    await new Promise((done) => setTimeout(done, 1000));
    await route.continue();
  });
  await page.goto('/de/gpx-viewer/');
  const picker = page.waitForEvent('filechooser');
  await page.locator('[data-drop-pick]').click();
  await (await picker).setFiles('tests/fixtures/gpx/city-spikes.gpx');
  await expect(page.locator('[data-gpxv-kicker]')).toHaveText(/^GPX · .*2026/, { timeout: 15_000 });
});
