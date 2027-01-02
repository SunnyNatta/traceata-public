import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { BlogCopy } from './en';

const modules = import.meta.glob<BlogCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The blog frame's words in `locale`. */
export function blogCopy(locale: Locale): BlogCopy {
  return pickCopy(modules, locale);
}
