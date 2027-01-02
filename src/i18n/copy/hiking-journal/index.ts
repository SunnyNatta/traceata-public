import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { HikingJournalCopy } from './en';

const modules = import.meta.glob<HikingJournalCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The hiking-journal page's words in `locale`. */
export function hikingJournalCopy(locale: Locale): HikingJournalCopy {
  return pickCopy(modules, locale);
}
