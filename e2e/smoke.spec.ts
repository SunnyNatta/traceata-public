import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { collectProblems, localizedPaths, publishedPaths, stubThirdParties } from './pages';

for (const path of publishedPaths()) {
  test.describe(path, () => {
    for (const scheme of ['dark', 'light'] as const) {
      test(`loads cleanly (${scheme === 'dark' ? 'Night' : 'Paper'})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        await stubThirdParties(page);
        const problems = collectProblems(page);

        const response = await page.goto(path);
        expect(response?.status()).toBe(200);
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page).toHaveTitle(/\S/);
        await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          'href',
          new URL(path, 'https://traceata.com').href,
        );

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, 'page scrolls sideways').toBeLessThanOrEqual(0);

        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
        const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
        expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);

        expect(problems).toEqual([]);
      });
    }

    // Bing flags titles over ~65 characters and descriptions outside 25-160.
    test('title and description fit search-result length', async ({ page }) => {
      await page.goto(path);
      const title = await page.title();
      const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
      expect(title.length, `title: ${title}`).toBeLessThanOrEqual(65);
      expect(description.length, `description: ${description}`).toBeGreaterThanOrEqual(25);
      expect(description.length, `description: ${description}`).toBeLessThanOrEqual(160);
    });
  });
}

// Every page in every other language: it loads, speaks its language, fits phones, and its title and description fit
// search results. Night only: colours don't change with the language.
for (const { locale, path } of localizedPaths()) {
  test(`${path} loads cleanly in its language`, async ({ page }) => {
    await stubThirdParties(page);
    const problems = collectProblems(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(new URL(page.url()).pathname).toBe(path);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      new URL(path, 'https://traceata.com').href,
    );
    const title = await page.title();
    const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? '';
    expect(title.length, `title: ${title}`).toBeLessThanOrEqual(65);
    expect(description.length, `description: ${description}`).toBeGreaterThanOrEqual(25);
    expect(description.length, `description: ${description}`).toBeLessThanOrEqual(160);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, 'page scrolls sideways').toBeLessThanOrEqual(0);
    const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    const serious = axe.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([]);
    expect(problems).toEqual([]);
  });
}

test('unknown URLs get the 404 page, kept out of search', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});
