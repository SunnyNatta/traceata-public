import { describe, expect, it } from 'vitest';
import { sourceFileFor } from '../src/lib/source-file';

const existing =
  (...files: string[]) =>
  (path: string) =>
    files.includes(path);

describe('sourceFileFor', () => {
  it('maps the site root to the index page', () => {
    expect(sourceFileFor('https://traceata.com/', existing('src/pages/[...lang]/index.astro'))).toBe(
      'src/pages/[...lang]/index.astro',
    );
  });

  it('maps a page URL with a trailing slash to its .astro file', () => {
    expect(sourceFileFor('https://traceata.com/about/', existing('src/pages/[...lang]/about.astro'))).toBe(
      'src/pages/[...lang]/about.astro',
    );
  });

  it('maps a blog post to its Markdown file', () => {
    const exists = existing('src/content/blog/walk-a-city.md');
    expect(sourceFileFor('https://traceata.com/blog/walk-a-city/', exists)).toBe('src/content/blog/walk-a-city.md');
  });

  it('maps a translated blog post to the Markdown file in its language folder', () => {
    const exists = existing('src/content/blog/walk-a-city.md', 'src/content/blog/pt-br/walk-a-city.md');
    expect(sourceFileFor('https://traceata.com/pt-br/blog/walk-a-city/', exists)).toBe(
      'src/content/blog/pt-br/walk-a-city.md',
    );
  });

  it('maps a translated page to its copy file, or its .astro file without one', () => {
    const page = 'src/pages/[...lang]/about.astro';
    expect(sourceFileFor('https://traceata.com/de/about/', existing(page, 'src/i18n/copy/about/de.ts'))).toBe(
      'src/i18n/copy/about/de.ts',
    );
    expect(sourceFileFor('https://traceata.com/de/about/', existing(page))).toBe(page);
    expect(sourceFileFor('https://traceata.com/ja/', existing('src/i18n/copy/home/ja.ts'))).toBe(
      'src/i18n/copy/home/ja.ts',
    );
  });

  it('maps an English page to its copy file too, where its words are', () => {
    const exists = existing('src/pages/[...lang]/about.astro', 'src/i18n/copy/about/en.ts', 'src/i18n/copy/home/en.ts');
    expect(sourceFileFor('https://traceata.com/about/', exists)).toBe('src/i18n/copy/about/en.ts');
    expect(sourceFileFor('https://traceata.com/', exists)).toBe('src/i18n/copy/home/en.ts');
  });

  it('maps a folder index page to its index.astro file', () => {
    expect(sourceFileFor('https://traceata.com/blog/', existing('src/pages/[...lang]/blog/index.astro'))).toBe(
      'src/pages/[...lang]/blog/index.astro',
    );
  });

  it('prefers the Markdown post over an .astro page with the same slug', () => {
    const exists = existing('src/content/blog/walk-a-city.md', 'src/pages/[...lang]/blog/walk-a-city.astro');
    expect(sourceFileFor('https://traceata.com/blog/walk-a-city/', exists)).toBe('src/content/blog/walk-a-city.md');
  });

  it('only looks for Markdown under blog/', () => {
    expect(sourceFileFor('https://traceata.com/about/', existing('src/content/about.md'))).toBeUndefined();
  });

  it('finds the 404 page outside the language folder', () => {
    expect(sourceFileFor('https://traceata.com/404/', existing('src/pages/404.astro'))).toBe('src/pages/404.astro');
  });

  it('returns undefined when no source file exists (redirects, generated pages)', () => {
    expect(sourceFileFor('https://traceata.com/imports/', existing())).toBeUndefined();
  });
});
