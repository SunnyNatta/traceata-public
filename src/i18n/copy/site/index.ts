import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { SiteCopy } from './en';

const modules = import.meta.glob<SiteCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The site's shared words in `locale`. */
export function siteCopy(locale: Locale): SiteCopy {
  return pickCopy(modules, locale);
}
