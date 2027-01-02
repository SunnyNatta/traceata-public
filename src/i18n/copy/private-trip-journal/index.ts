import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { PrivateTripJournalCopy } from './en';

const modules = import.meta.glob<PrivateTripJournalCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The private trip journal page's words in `locale`. */
export function privateTripJournalCopy(locale: Locale): PrivateTripJournalCopy {
  return pickCopy(modules, locale);
}
