import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { MergeGpxFilesCopy } from './en';

const modules = import.meta.glob<MergeGpxFilesCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function mergeGpxFilesCopy(locale: Locale): MergeGpxFilesCopy {
  return pickCopy(modules, locale);
}
