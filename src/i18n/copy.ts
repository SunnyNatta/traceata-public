/**
 * How a page or component finds its words in a language. Each piece of copy lives in a folder under
 * `src/i18n/copy/<name>/`: `en.ts` is the English source and defines the shape, and every other language
 * has a file named after its address segment (`de.ts`, `es-419.ts`, `pt-br.ts`) typed against it. A folder's
 * `index.ts` collects them with `import.meta.glob` and hands them to `pickCopy`.
 */
import { DEFAULT_LOCALE, localeSegment, localizedPath, type Locale } from './locales';

/**
 * The copy for `locale` from a folder's modules (keyed `./<segment>.ts`), English when a file is missing.
 * Links in it are moved under the locale's prefix (see `localizeDeep`), so copy files keep writing
 * `/blog/` in every language.
 */
export function pickCopy<T>(modules: Readonly<Record<string, T>>, locale: Locale): T {
  const english = modules[`./${localeSegment(DEFAULT_LOCALE)}.ts`];
  if (english === undefined) throw new Error('A copy folder has no en.ts');
  const copy = modules[`./${localeSegment(locale)}.ts`] ?? english;
  return localizeDeep(copy, locale);
}

/**
 * A copy of `value` with every site link moved under `locale`'s prefix: a string under an `href` key is
 * an address (`/tools/` → `/de/tools/`), any other string may be HTML whose `href="/..."` links move.
 * Functions and other values are kept as they are.
 */
export function localizeDeep<T>(value: T, locale: Locale, key?: string): T {
  if (locale === DEFAULT_LOCALE) return value;
  if (typeof value === 'string') {
    const moved = key === 'href' && isPagePath(value) ? localizedPath(value, locale) : localizeLinks(value, locale);
    return moved as T;
  }
  if (Array.isArray(value)) return value.map((item: unknown) => localizeDeep(item, locale)) as T;
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = localizeDeep(v, locale, k);
    return out as T;
  }
  return value;
}

/** An object literal, not a Date or other class instance (those are kept as they are). */
function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object') return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/** A root-relative address of a page (not a file such as `/images/a.jpg`, not `//host`). */
function isPagePath(value: string): boolean {
  if (!value.startsWith('/') || value.startsWith('//')) return false;
  const pathname = value.split(/[?#]/)[0] ?? '';
  return !/\.[a-z0-9]+$/i.test(pathname);
}

/**
 * Replaces `{name}` placeholders with values. A placeholder with no value is left as written, so a
 * mistake shows on the page instead of vanishing.
 */
export function fill(template: string, values: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}

/**
 * Root-relative links inside trusted build-time HTML, moved under the locale's prefix (`href="/blog/"` →
 * `href="/de/blog/"`). English and every other address are left as they are.
 */
export function localizeLinks(html: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return html;
  const prefix = `/${localeSegment(locale)}`;
  return html.replace(/href="(\/[^"]*)"/g, (whole, path: string) => {
    if (!isPagePath(path) || path.toLowerCase().startsWith(`${prefix}/`)) return whole;
    return `href="${localizedPath(path, locale)}"`;
  });
}
