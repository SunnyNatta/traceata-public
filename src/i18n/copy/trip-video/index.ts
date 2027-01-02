import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { TripVideoCopy } from './en';

const modules = import.meta.glob<TripVideoCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The trip video page's words in `locale`. */
export function tripVideoCopy(locale: Locale): TripVideoCopy {
  return pickCopy(modules, locale);
}
