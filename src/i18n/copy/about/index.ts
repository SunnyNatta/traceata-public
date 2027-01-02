import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { AboutCopy } from './en';

const modules = import.meta.glob<AboutCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The About page's words in `locale`. */
export function aboutCopy(locale: Locale): AboutCopy {
  return pickCopy(modules, locale);
}
