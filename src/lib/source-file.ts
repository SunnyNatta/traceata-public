import { DEFAULT_LOCALE, localeSegment, splitLocalePath } from '../i18n/locales';

/**
 * The source file a built page comes from, for the sitemap's `lastmod`.
 * A blog post's source is its Markdown file (a translation's is in the language's folder,
 * `src/content/blog/de/<slug>.md`). Every other page is `src/pages/[...lang]/<slug>.astro` or
 * `src/pages/[...lang]/<slug>/index.astro` (the 404 page stays at `src/pages/404.astro`); a translated
 * page's words live in `src/i18n/copy/<slug>/<segment>.ts`, which is tried first. Returns undefined when
 * no such file exists (redirects, generated pages).
 *
 * `exists` is injected so the rule stays testable without a file system.
 */
export function sourceFileFor(url: string, exists: (path: string) => boolean): string | undefined {
  const { locale, path } = splitLocalePath(new URL(url).pathname);
  const slug = path.replace(/^\/|\/$/g, '') || 'index';
  const candidates = [
    `src/pages/[...lang]/${slug}.astro`,
    `src/pages/[...lang]/${slug}/index.astro`,
    `src/pages/${slug}.astro`,
  ];
  if (locale !== DEFAULT_LOCALE) {
    candidates.unshift(`src/i18n/copy/${slug === 'index' ? 'home' : slug}/${localeSegment(locale)}.ts`);
  }
  if (slug.startsWith('blog/')) {
    const post = slug.slice('blog/'.length);
    candidates.unshift(
      locale === DEFAULT_LOCALE
        ? `src/content/blog/${post}.md`
        : `src/content/blog/${localeSegment(locale)}/${post}.md`,
    );
  }
  return candidates.find((file) => exists(file));
}
