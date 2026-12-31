import { expect, test } from '@playwright/test';
import { APP_STORE_ID, PAGES, appStoreUrl, campaignForPage, type PageId } from '../src/site';
import { publishedPaths, stubThirdParties } from './pages';

/** The page id behind a published path; blog posts belong to the blog. */
function pageIdFor(path: string): PageId {
  if (path.startsWith('/blog/')) return 'blog';
  return PAGES.find((p) => p.href === path)?.id ?? 'home';
}

for (const path of publishedPaths()) {
  test(`App Store links on ${path} carry the page's campaign`, async ({ page }) => {
    await stubThirdParties(page);
    await page.goto(path);
    // Links inside inert templates count too: the workspace clones them into the page.
    const hrefs = await page.evaluate((id) => {
      const roots = [document, ...[...document.querySelectorAll('template')].map((t) => t.content)];
      return roots.flatMap((r) =>
        [...r.querySelectorAll<HTMLAnchorElement>('a[href*="apps.apple.com"]')]
          .map((a) => a.getAttribute('href') ?? '')
          .filter((h) => h.includes(id)),
      );
    }, APP_STORE_ID);
    expect(hrefs.length).toBeGreaterThanOrEqual(2);
    expect([...new Set(hrefs)]).toEqual([appStoreUrl(campaignForPage(pageIdFor(path)))]);
  });
}
