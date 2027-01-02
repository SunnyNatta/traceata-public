import { loadUi } from '../../ui';
import type { Locale } from '../../locales';
import type { FuelUi } from './en';

/**
 * Every language's file, each its own chunk. Outside Vite there is no `import.meta.glob` (the Playwright specs import
 * some modules in plain Node), so there it is English alone.
 */
function languageFiles(): Record<string, () => Promise<FuelUi>> {
  try {
    return import.meta.glob<FuelUi>(['./*.ts', '!./index.ts'], { import: 'default' });
  } catch {
    return { './en.ts': () => import('./en').then((m) => m.default) };
  }
}

const loaders = languageFiles();

/** The fuel calculator's words in the page's language (English in Node). */
export const ui: FuelUi = await loadUi(loaders);

/** The words in `locale`, for markup built at build time. */
export function uiFor(locale: Locale): Promise<FuelUi> {
  return loadUi(loaders, locale);
}
