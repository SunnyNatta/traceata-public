import { intlTag, loadUi } from '../../ui';
import type { Locale } from '../../locales';
import type { Plural, HistoryUi } from './en';

export type { Plural } from './en';

/**
 * Every language's file, each its own chunk. Outside Vite there is no `import.meta.glob` (the Playwright specs import
 * some modules in plain Node), so there it is English alone.
 */
function languageFiles(): Record<string, () => Promise<HistoryUi>> {
  try {
    return import.meta.glob<HistoryUi>(['./*.ts', '!./index.ts'], { import: 'default' });
  } catch {
    return { './en.ts': () => import('./en').then((m) => m.default) };
  }
}

const loaders = languageFiles();

/** The viewer's words in the page's language (English in Node). */
export const ui: HistoryUi = await loadUi(loaders);

/** The words in `locale`, for markup built at build time. */
export function uiFor(locale: Locale): Promise<HistoryUi> {
  return loadUi(loaders, locale);
}

/** The form of `set` that fits `n` in `locale` (the page's language by default). */
export function plural(set: Plural, n: number, locale: string = intlTag()): string {
  return set[new Intl.PluralRules(locale).select(n)] ?? set.other;
}
