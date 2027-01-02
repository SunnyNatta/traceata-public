import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { NotFoundCopy } from './en';

const modules = import.meta.glob<NotFoundCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The 404 page's words in `locale` (the page is built in English only). */
export function notFoundCopy(locale: Locale): NotFoundCopy {
  return pickCopy(modules, locale);
}
