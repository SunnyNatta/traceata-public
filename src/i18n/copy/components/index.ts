import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { ComponentsCopy } from './en';

const modules = import.meta.glob<ComponentsCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The shared components' words in `locale`. */
export function componentsCopy(locale: Locale): ComponentsCopy {
  return pickCopy(modules, locale);
}
