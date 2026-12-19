// @ts-check
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { sourceFileFor } from './src/lib/source-file.ts';

const SITE = 'https://traceata.com';

/**
 * When a page's source last changed, from git (needs full history: the deploy
 * workflow checks out with fetch-depth 0). Undefined when it can't be told.
 */
function lastChanged(/** @type {string} */ url) {
  const file = sourceFileFor(url, existsSync);
  if (!file) return undefined;
  try {
    const iso = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], { encoding: 'utf8' }).trim();
    return iso || undefined;
  } catch {
    return undefined;
  }
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Keep source whitespace as written: compression drops the space where a line of
  // text wraps onto an inline element ("with the\n<a>" became "with the<a>").
  compressHTML: false,
  // Pages that became blog posts. Old links land on the post.
  redirects: {
    '/how-to-record-a-trip/': '/blog/how-to-record-a-trip/',
    '/multi-day-adventure/': '/blog/multi-day-adventure/',
    '/imports/': '/blog/import-gpx-fit-apple-health/',
    '/apple-health-routes-with-photos/': '/blog/import-gpx-fit-apple-health/',
    '/trip-memories/': '/blog/salar-de-uyuni-ten-years-later/',
  },
  // Module workers (every `new Worker` passes type: 'module'), so a worker's dynamic imports stay separate chunks:
  // the travel poster's worker loads one region file per country it meets instead of carrying them all.
  vite: { worker: { format: 'es' } },
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = lastChanged(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
