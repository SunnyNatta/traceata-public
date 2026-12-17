import { describe, expect, it } from 'vitest';
import { sourceFileFor } from '../src/lib/source-file';

const existing =
  (...files: string[]) =>
  (path: string) =>
    files.includes(path);

describe('sourceFileFor', () => {
  it('maps the site root to the index page', () => {
    expect(sourceFileFor('https://traceata.com/', existing('src/pages/index.astro'))).toBe('src/pages/index.astro');
  });

  it('maps a page URL with a trailing slash to its .astro file', () => {
    expect(sourceFileFor('https://traceata.com/about/', existing('src/pages/about.astro'))).toBe(
      'src/pages/about.astro',
    );
  });

  it('maps a blog post to its Markdown file', () => {
    const exists = existing('src/content/blog/walk-a-city.md');
    expect(sourceFileFor('https://traceata.com/blog/walk-a-city/', exists)).toBe('src/content/blog/walk-a-city.md');
  });

  it('maps a folder index page to its index.astro file', () => {
    expect(sourceFileFor('https://traceata.com/blog/', existing('src/pages/blog/index.astro'))).toBe(
      'src/pages/blog/index.astro',
    );
  });

  it('prefers the Markdown post over an .astro page with the same slug', () => {
    const exists = existing('src/content/blog/walk-a-city.md', 'src/pages/blog/walk-a-city.astro');
    expect(sourceFileFor('https://traceata.com/blog/walk-a-city/', exists)).toBe('src/content/blog/walk-a-city.md');
  });

  it('only looks for Markdown under blog/', () => {
    expect(sourceFileFor('https://traceata.com/about/', existing('src/content/about.md'))).toBeUndefined();
  });

  it('falls back to an .astro page under blog/ when no Markdown post exists', () => {
    const exists = existing('src/pages/blog/special.astro');
    expect(sourceFileFor('https://traceata.com/blog/special/', exists)).toBe('src/pages/blog/special.astro');
  });

  it('returns undefined when no source file exists (redirects, generated pages)', () => {
    expect(sourceFileFor('https://traceata.com/imports/', existing())).toBeUndefined();
  });
});
