import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GpxToVideoCopy } from './en';

const modules = import.meta.glob<GpxToVideoCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function gpxToVideoCopy(locale: Locale): GpxToVideoCopy {
  return pickCopy(modules, locale);
}
