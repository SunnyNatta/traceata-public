import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { ToolsCopy } from './en';

const modules = import.meta.glob<ToolsCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The tools hub's words in `locale`. */
export function toolsCopy(locale: Locale): ToolsCopy {
  return pickCopy(modules, locale);
}
