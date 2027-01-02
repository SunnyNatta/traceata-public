import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { PaddlingBoatingTrackerCopy } from './en';

const modules = import.meta.glob<PaddlingBoatingTrackerCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

/** The paddling-boating-tracker page's words in `locale`. */
export function paddlingBoatingTrackerCopy(locale: Locale): PaddlingBoatingTrackerCopy {
  return pickCopy(modules, locale);
}
