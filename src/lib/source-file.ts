/**
 * The source file a built page comes from, for the sitemap's `lastmod`.
 * A blog post's source is its Markdown file; every other page is `src/pages/<slug>.astro`
 * or `src/pages/<slug>/index.astro`. Returns undefined when no such file exists
 * (redirects, generated pages).
 *
 * `exists` is injected so the rule stays testable without a file system.
 */
export function sourceFileFor(url: string, exists: (path: string) => boolean): string | undefined {
  const slug = new URL(url).pathname.replace(/^\/|\/$/g, '') || 'index';
  const candidates = [`src/pages/${slug}.astro`, `src/pages/${slug}/index.astro`];
  if (slug.startsWith('blog/')) candidates.unshift(`src/content/${slug}.md`);
  return candidates.find((file) => exists(file));
}
