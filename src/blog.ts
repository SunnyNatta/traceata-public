import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, LOCALES, localeFromSegment, localeSegment, type Locale } from './i18n/locales';

/**
 * Posts live in src/content/blog: English at the top (`walk-a-city.md`), each translation in a folder
 * named after its language's address segment (`de/walk-a-city.md`), with the same file name.
 */
export type Post = CollectionEntry<'blog'>;

/** The language and the slug (the English file name) of a post's id (`de/walk-a-city` → `de`, `walk-a-city`). */
export function postLocale(id: string): { locale: Locale; slug: string } {
  const slash = id.indexOf('/');
  if (slash < 0) return { locale: DEFAULT_LOCALE, slug: id };
  const locale = localeFromSegment(id.slice(0, slash));
  if (!locale) throw new Error(`Blog post "${id}" is in a folder that names no language`);
  return { locale, slug: id.slice(slash + 1) };
}

/** Every post in every language, drafts left out of the built site (shown by `npm run dev`). */
async function allPosts(): Promise<Post[]> {
  return getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
}

/** Newest first. */
function newestFirst(posts: Post[]): Post[] {
  return [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** The posts written in `locale`, newest first. */
export async function publishedPosts(locale: Locale = DEFAULT_LOCALE): Promise<Post[]> {
  return newestFirst((await allPosts()).filter((p) => postLocale(p.id).locale === locale));
}

/**
 * The blog index of `locale`: each post in that language, or in English where it has no translation
 * yet (`translated: false`, linking to the English post). Newest first.
 */
export async function postsForIndex(locale: Locale): Promise<{ post: Post; translated: boolean }[]> {
  const all = await allPosts();
  const english = all.filter((p) => postLocale(p.id).locale === DEFAULT_LOCALE);
  const own = new Map(all.filter((p) => postLocale(p.id).locale === locale).map((p) => [postLocale(p.id).slug, p]));
  return newestFirst(english).map((en) => {
    const translation = own.get(en.id);
    return translation ? { post: translation, translated: true } : { post: en, translated: locale === DEFAULT_LOCALE };
  });
}

/** The languages a post (by slug) is written in, for its `hreflang` links. */
export async function postLanguages(slug: string): Promise<Locale[]> {
  const all = await allPosts();
  return LOCALES.filter((locale) =>
    all.some((p) => postLocale(p.id).locale === locale && postLocale(p.id).slug === slug),
  );
}

/** The address of a post. */
export function postHref(post: Post): string {
  const { locale, slug } = postLocale(post.id);
  return locale === DEFAULT_LOCALE ? `/blog/${slug}/` : `/${localeSegment(locale)}/blog/${slug}/`;
}
