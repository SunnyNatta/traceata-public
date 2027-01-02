import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { ScenicAlternativeCopy } from './en';

const modules = import.meta.glob<ScenicAlternativeCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The words of the Scenic alternative page in `locale`. */
export function scenicAlternativeCopy(locale: Locale): ScenicAlternativeCopy {
  return pickCopy(modules, locale);
}
