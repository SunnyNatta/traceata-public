// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://traceata.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Keep source whitespace as written: compression drops the space where a line of
  // text wraps onto an inline element ("with the\n<a>" became "with the<a>").
  compressHTML: false,
  integrations: [sitemap()],
});
