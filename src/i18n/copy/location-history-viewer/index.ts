import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { LocationHistoryViewerCopy } from './en';

const modules = import.meta.glob<LocationHistoryViewerCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

export function locationHistoryViewerCopy(locale: Locale): LocationHistoryViewerCopy {
  return pickCopy(modules, locale);
}
