import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { ReverAlternativeCopy } from './en';

const modules = import.meta.glob<ReverAlternativeCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The words of the REVER alternative page in `locale`. */
export function reverAlternativeCopy(locale: Locale): ReverAlternativeCopy {
  return pickCopy(modules, locale);
}
