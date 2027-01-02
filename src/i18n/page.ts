/** The languages a page is built in, and the language of the page being built. */
import type { PageId } from '../site';
import {
  DEFAULT_LOCALE,
  LOCALES,
  localeFromSegment,
  localeSegment,
  localizedPath,
  splitLocalePath,
  type Locale,
} from './locales';

/** `getStaticPaths` entries for a page under `src/pages/[...lang]/`: no segment for English. */
export function localeStaticPaths(): { params: { lang: string | undefined } }[] {
  return LOCALES.map((locale) => ({
    params: { lang: locale === DEFAULT_LOCALE ? undefined : localeSegment(locale) },
  }));
}

/** The locale of a `[...lang]` parameter. Throws for an unknown segment (a build-time mistake). */
export function localeFromParam(lang: string | undefined): Locale {
  if (lang === undefined || lang === '') return DEFAULT_LOCALE;
  const locale = localeFromSegment(lang);
  if (!locale || locale === DEFAULT_LOCALE) throw new Error(`No locale "${lang}"`);
  return locale;
}

/** The locale of a built page, from its address (`/de/tools/` → `de`). For layouts and components. */
export function localeOfPath(pathname: string): Locale {
  return splitLocalePath(pathname).locale;
}

/** Every language's address of the page at `pathname`, for `hreflang` links and the picker. */
export function alternates(pathname: string): { locale: Locale; href: string }[] {
  return LOCALES.map((locale) => ({ locale, href: localizedPath(pathname, locale) }));
}

/**
 * Where the language picker goes from a page: the same page in each language. The 404 page is built once, in English,
 * so from there it is each language's home page.
 */
export function pickerLinks(current: PageId, pathname: string): { locale: Locale; href: string }[] {
  return alternates(current === 'not-found' ? '/' : pathname);
}
