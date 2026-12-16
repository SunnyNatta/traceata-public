// @ts-check
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://traceata.com';

/**
 * When a page's source last changed, from git (needs full history: the deploy
 * workflow checks out with fetch-depth 0). Undefined when it can't be told.
 */
function lastChanged(/** @type {string} */ url) {
  const slug = new URL(url).pathname.replace(/^\/|\/$/g, '') || 'index';
  // A journal post's source is its Markdown file; every other page is an .astro file.
  const post = `src/content/${slug}.md`;
  const file = slug.startsWith('blog/') && existsSync(post) ? post : `src/pages/${slug}.astro`;
  if (!existsSync(file)) return undefined;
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
  integrations: [
    sitemap({
      serialize(item) {
        const lastmod = lastChanged(item.url);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
