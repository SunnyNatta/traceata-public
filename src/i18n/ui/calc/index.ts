import { loadUi } from '../../ui';
import type { Locale } from '../../locales';
import type { CalcUi } from './en';

/**
 * Every language's file, each its own chunk. Outside Vite there is no `import.meta.glob` (the Playwright specs import
 * some modules in plain Node), so there it is English alone.
 */
function languageFiles(): Record<string, () => Promise<CalcUi>> {
  try {
    return import.meta.glob<CalcUi>(['./*.ts', '!./index.ts'], { import: 'default' });
  } catch {
    return { './en.ts': () => import('./en').then((m) => m.default) };
  }
}

const loaders = languageFiles();

/** The calculators' shared words in the page's language (English in Node). */
export const ui: CalcUi = await loadUi(loaders);

/** The words in `locale`, for markup built at build time. */
export function uiFor(locale: Locale): Promise<CalcUi> {
  return loadUi(loaders, locale);
}
