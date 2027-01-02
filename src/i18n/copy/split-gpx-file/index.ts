import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { SplitGpxFileCopy } from './en';

const modules = import.meta.glob<SplitGpxFileCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function splitGpxFileCopy(locale: Locale): SplitGpxFileCopy {
  return pickCopy(modules, locale);
}
