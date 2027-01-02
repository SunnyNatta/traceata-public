import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { HomeCopy } from './en';

const modules = import.meta.glob<HomeCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The home page's words in `locale`. */
export function homeCopy(locale: Locale): HomeCopy {
  return pickCopy(modules, locale);
}
