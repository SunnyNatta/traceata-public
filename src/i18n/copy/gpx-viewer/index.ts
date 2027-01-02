import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GpxViewerCopy } from './en';

const modules = import.meta.glob<GpxViewerCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function gpxViewerCopy(locale: Locale): GpxViewerCopy {
  return pickCopy(modules, locale);
}
