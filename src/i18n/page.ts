/** The languages a page is built in, and the language of the page being built. */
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
