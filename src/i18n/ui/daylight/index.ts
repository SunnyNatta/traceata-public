import { loadUi } from '../../ui';
import type { Locale } from '../../locales';
import type { DaylightUi } from './en';

/**
 * Every language's file, each its own chunk. Outside Vite there is no `import.meta.glob` (the Playwright specs import
 * some modules in plain Node), so there it is English alone.
 */
function languageFiles(): Record<string, () => Promise<DaylightUi>> {
  try {
    return import.meta.glob<DaylightUi>(['./*.ts', '!./index.ts'], { import: 'default' });
  } catch {
    return { './en.ts': () => import('./en').then((m) => m.default) };
  }
}

const loaders = languageFiles();

/** The daylight calculator's words in the page's language (English in Node). */
export const ui: DaylightUi = await loadUi(loaders);

/** The words in `locale`, for markup built at build time. */
export function uiFor(locale: Locale): Promise<DaylightUi> {
  return loadUi(loaders, locale);
}
