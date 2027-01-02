import { expect, test, type Page } from '@playwright/test';
import { APP_STORE_ID, PAGES, appStoreUrl, campaignForPage, type PageId } from '../src/site';
import { LOCALES, splitLocalePath } from '../src/i18n/locales';
import { localizedPaths, publishedPaths, stubThirdParties } from './pages';

/** The page id behind a published path in any language; blog posts belong to the blog. */
function pageIdFor(path: string): PageId {
  const bare = splitLocalePath(path).path;
  if (bare.startsWith('/blog/')) return 'blog';
  return PAGES.find((p) => p.href === bare)?.id ?? 'home';
}

/** Checks every link to the app on a page, and that there are at least two (header and menu). */
async function expectCampaign(page: Page, path: string): Promise<void> {
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  // Links inside inert templates count too: the workspace clones them into the page.
  const hrefs = await page.evaluate((id) => {
    const roots = [document, ...[...document.querySelectorAll('template')].map((t) => t.content)];
    return roots.flatMap((r) =>
      [...r.querySelectorAll<HTMLAnchorElement>('a[href*="apps.apple.com"]')]
        .map((a) => a.getAttribute('href') ?? '')
        .filter((h) => h.includes(id)),
    );
  }, APP_STORE_ID);
  expect(hrefs.length, path).toBeGreaterThanOrEqual(2);
  const campaign = campaignForPage(pageIdFor(path), splitLocalePath(path).locale);
  expect([...new Set(hrefs)], path).toEqual([appStoreUrl(campaign)]);
}

for (const path of publishedPaths()) {
  test(`App Store links on ${path} carry the page's campaign`, async ({ page }) => {
    await stubThirdParties(page);
    await expectCampaign(page, path);
  });
}

for (const locale of LOCALES.filter((l) => l !== 'en')) {
  test(`App Store links on every page in ${locale} carry the language's campaign`, async ({ page }) => {
    test.slow(); // one test opens every page of the language
    await stubThirdParties(page);
    const paths = localizedPaths().filter((p) => p.locale === locale);
    expect(paths.length).toBeGreaterThan(PAGES.length);
    for (const { path } of paths) await expectCampaign(page, path);
  });
}
