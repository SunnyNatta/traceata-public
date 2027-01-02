import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { ReliveAlternativeCopy } from './en';

const modules = import.meta.glob<ReliveAlternativeCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The words of the Relive alternative page in `locale`. */
export function reliveAlternativeCopy(locale: Locale): ReliveAlternativeCopy {
  return pickCopy(modules, locale);
}
