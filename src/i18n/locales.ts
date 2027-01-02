/**
 * The languages traceata.com is offered in (the same as the Traceata app) and the rules that map a
 * locale to its address. English is the default and keeps the unprefixed addresses (`/blog/`); every
 * other locale lives under its own first path segment (`/de/blog/`, `/pt-br/blog/`).
 */

export const LOCALES = ['en', 'de', 'es', 'es-419', 'fr', 'it', 'pt-BR', 'ja', 'ko', 'pl', 'cs'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

/** The `localStorage` key that keeps the visitor's chosen language. */
export const LOCALE_STORAGE_KEY = 'locale';

/** The name of each language, written in that language, for the language picker. */
export const LOCALE_NAMES: Readonly<Record<Locale, string>> = {
  en: 'English',
  de: 'Deutsch',
  es: 'Español (España)',
  'es-419': 'Español (Latinoamérica)',
  fr: 'Français',
  it: 'Italiano',
  'pt-BR': 'Português (Brasil)',
  ja: '日本語',
  ko: '한국어',
  pl: 'Polski',
  cs: 'Čeština',
};

/** The short code shown on the picker button. */
export const LOCALE_SHORT: Readonly<Record<Locale, string>> = {
  en: 'EN',
  de: 'DE',
  es: 'ES',
  'es-419': 'ES',
  fr: 'FR',
  it: 'IT',
  'pt-BR': 'PT',
  ja: 'JA',
  ko: 'KO',
  pl: 'PL',
  cs: 'CS',
};

/** The Open Graph locale of each language (`og:locale`). */
export const OPEN_GRAPH_LOCALES: Readonly<Record<Locale, string>> = {
  en: 'en_US',
  de: 'de_DE',
  es: 'es_ES',
  'es-419': 'es_LA',
  fr: 'fr_FR',
  it: 'it_IT',
  'pt-BR': 'pt_BR',
  ja: 'ja_JP',
  ko: 'ko_KR',
  pl: 'pl_PL',
  cs: 'cs_CZ',
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** The address segment of a locale: lower case, so `pt-BR` is `/pt-br/`. */
export function localeSegment(locale: Locale): string {
  return locale.toLowerCase();
}

/** The locale named by an address segment, any letter case, or `null` when it names none. */
export function localeFromSegment(segment: string | undefined | null): Locale | null {
  if (!segment) return null;
  const lower = segment.toLowerCase();
  return LOCALES.find((locale) => localeSegment(locale) === lower) ?? null;
}

/** Splits an address path into its locale and the path without it (`/de/blog/` → `de`, `/blog/`). */
export function splitLocalePath(pathname: string): { locale: Locale; path: string } {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const [, first, ...rest] = clean.split('/');
  const locale = localeFromSegment(first);
  if (!locale || locale === DEFAULT_LOCALE) return { locale: DEFAULT_LOCALE, path: clean };
  return { locale, path: `/${rest.join('/')}` };
}

/**
 * The address of `path` in `locale`. Only paths that start with `/` are changed: a fragment (`#faq`),
 * an outside address or a `mailto:` link is returned as it is. A path that already names a locale keeps
 * only the new one.
 */
export function localizedPath(path: string, locale: Locale): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const match = /^([^?#]*)(.*)$/.exec(path);
  const pathname = match?.[1] ?? path;
  const suffix = match?.[2] ?? '';
  const bare = splitLocalePath(pathname).path;
  if (locale === DEFAULT_LOCALE) return `${bare}${suffix}`;
  return `/${localeSegment(locale)}${bare}${suffix}`;
}

/**
 * The supported locale that best fits the browser's languages, in their order of preference, or `null`.
 * An exact match wins; otherwise the language alone decides: Spanish outside Spain is Latin American
 * Spanish, any Portuguese is Brazilian Portuguese, and every other language from any country is that
 * language.
 */
export function matchBrowserLocale(languages: readonly string[]): Locale | null {
  for (const raw of languages) {
    if (typeof raw !== 'string' || raw.trim() === '') continue;
    const tag = raw.trim().replace(/_/g, '-').toLowerCase();
    const exact = LOCALES.find((locale) => locale.toLowerCase() === tag);
    if (exact) return exact;
    const [language, region] = tag.split('-');
    if (language === 'pt') return 'pt-BR';
    if (language === 'es') return !region || region === 'es' ? 'es' : 'es-419';
    const plain = LOCALES.find((locale) => locale === language);
    if (plain) return plain;
  }
  return null;
}

/**
 * The tag for numbers and dates in scripts: the browser's own variant of the page's language (an `en-GB` visitor on the
 * English page reads `14 May 2026`), else the page's. A page in a regional variant (`pt-BR`, `es-419`) keeps its region.
 */
export function regionalTag(pageTag: string, browser: readonly string[]): string {
  const language = (tag: string) => tag.toLowerCase().split('-')[0];
  if (pageTag.includes('-')) return pageTag;
  return browser.find((tag) => language(tag) === language(pageTag)) ?? pageTag;
}

/** The BCP 47 tag for `Intl` and `lang`: the locale itself. */
export function intlLocale(locale: Locale): string {
  return locale;
}
