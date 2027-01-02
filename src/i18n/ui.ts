/**
 * Words for the browser tools' scripts. Each tool area has a folder under `src/i18n/ui/<area>/` laid out like
 * the page copy (`en.ts` defines the shape, one file per other language), and an `index.ts` that loads the
 * page's language with `loadUi`. Only that language's file is downloaded: each is its own chunk.
 *
 * The page's language is the `lang` of `<html>`. A worker has no document, so a page that starts one passes
 * its language as the worker's `name` (see `workerOptions`). In Node (unit tests, the build) it is English.
 */
import { localizeDeep } from './copy';
import { DEFAULT_LOCALE, isLocale, localeSegment, regionalTag, type Locale } from './locales';

/** The language of the page (or of the page that started this worker); English when there is none. */
export function documentLocale(): Locale {
  if (typeof document !== 'undefined') {
    const lang = document.documentElement.lang;
    return isLocale(lang) ? lang : DEFAULT_LOCALE;
  }
  const scope: unknown = typeof self === 'undefined' ? undefined : self;
  const name = scope !== null && typeof scope === 'object' && 'name' in scope ? scope.name : undefined;
  return isLocale(name) ? name : DEFAULT_LOCALE;
}

/** Options for `new Worker(...)` that carry the page's language into the worker. */
export function workerOptions(): WorkerOptions {
  return { type: 'module', name: documentLocale() };
}

/** Loads an area's words for `locale` from its lazy modules (keyed `./<segment>.ts`), English when missing. */
export async function loadUi<T>(
  loaders: Readonly<Record<string, () => Promise<T>>>,
  locale: Locale = documentLocale(),
): Promise<T> {
  const load = loaders[`./${localeSegment(locale)}.ts`] ?? loaders[`./${localeSegment(DEFAULT_LOCALE)}.ts`];
  if (!load) throw new Error('A ui folder has no en.ts');
  return localizeDeep(await load(), locale);
}

/**
 * `Intl` tag for number and date formats in scripts: the page's language, in the region the browser asks for (see
 * `regionalTag`). In Node it is plain English, whatever the machine is set to. To ask which language the page is in,
 * use `documentLocale`.
 */
export function intlTag(): string {
  const inBrowser = typeof document !== 'undefined' || typeof self !== 'undefined';
  return regionalTag(documentLocale(), inBrowser ? navigator.languages : []);
}
