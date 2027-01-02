import { readdirSync, readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';
import { existsSync } from 'node:fs';
import { PAGES } from '../src/site';
import { LOCALES, localeSegment, localizedPath, type Locale } from '../src/i18n/locales';

/** The published posts of one language folder (the English one is the blog folder itself). */
function postSlugs(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => !/^draft:\s*true\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8')))
    .map((f) => f.replace(/\.md$/, ''));
}

/** Every published English URL of the built site: home, each page in PAGES, the blog posts that aren't drafts. */
export function publishedPaths(): string[] {
  const posts = postSlugs('src/content/blog').map((slug) => `/blog/${slug}/`);
  return ['/', ...PAGES.map((p) => p.href), ...posts];
}

/** The same pages in every other language: each page, and each post that has a translation. */
export function localizedPaths(): { locale: Locale; path: string }[] {
  const out: { locale: Locale; path: string }[] = [];
  for (const locale of LOCALES) {
    if (locale === 'en') continue;
    const posts = postSlugs(`src/content/blog/${localeSegment(locale)}`).map((slug) => `/blog/${slug}/`);
    for (const path of ['/', ...PAGES.map((p) => p.href), ...posts])
      out.push({ locale, path: localizedPath(path, locale) });
  }
  return out;
}

/**
 * Answer every request that leaves the local server (Cloudflare Web Analytics, Google Fonts)
 * with an empty response of the right type, so tests never count as visits and never depend
 * on the network.
 */
export async function stubThirdParties(page: Page): Promise<void> {
  await page.route(
    // blob: and data: URLs are the page's own (WebKit hands them to the router, which would empty them).
    (url) => url.protocol.startsWith('http') && url.hostname !== '127.0.0.1',
    (route) => {
      const type = route.request().resourceType();
      const contentType = type === 'script' ? 'text/javascript' : type === 'stylesheet' ? 'text/css' : 'text/plain';
      return route.fulfill({ status: 200, contentType, body: '', headers: { 'access-control-allow-origin': '*' } });
    },
  );
}

/** WebKit's own media-control icons log these; they are not the page's errors. */
const BROWSER_NOISE = [/^Button failed to load/, /^Failed to load resource/];

/**
 * Collects what went wrong on the page: script errors, console errors, and same-origin
 * requests that failed or answered 4xx/5xx. Media requests are left out: browsers cancel
 * and restart video range requests as a matter of course.
 */
export function collectProblems(page: Page): string[] {
  const problems: string[] = [];
  const local = (url: string) => new URL(url).hostname === '127.0.0.1';
  page.on('pageerror', (e) => problems.push(`script: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error' && !BROWSER_NOISE.some((re) => re.test(m.text()))) problems.push(`console: ${m.text()}`);
  });
  page.on('response', (r) => {
    if (local(r.url()) && r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`);
  });
  page.on('requestfailed', (r) => {
    if (local(r.url()) && r.resourceType() !== 'media') problems.push(`failed (${r.failure()?.errorText}): ${r.url()}`);
  });
  return problems;
}

/**
 * A download's suggested name as the browser keeps it. WebKit on Linux turns spaces into underscores,
 * so accept both spellings; any other difference is still a failure.
 */
export function fileNameVariants(name: string): string[] {
  return [name, name.replaceAll(' ', '_')];
}
