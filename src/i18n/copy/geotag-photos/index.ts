import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GeotagPhotosCopy } from './en';

const modules = import.meta.glob<GeotagPhotosCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function geotagPhotosCopy(locale: Locale): GeotagPhotosCopy {
  return pickCopy(modules, locale);
}
