// The name of a downloaded file, made from the name of the one that was opened.
import { ui } from '../../i18n/ui/format';

const MAX_BASE = 120;

/**
 * `("Ride: 5/12.gpx", 'edited', 'gpx')` gives `Ride- 5-12-edited.gpx`. Characters a file system rejects become `-`
 * (repeats collapse), the base is cut to 120 characters, `track` stands in for an empty name, and an empty suffix
 * adds no dash.
 */
export function outputFileName(original: string, suffix: string, extension: string): string {
  const stem = original.replace(/\.[^.]*$/, '');
  // eslint-disable-next-line no-control-regex -- control characters are exactly what must go
  const safe = stem.replace(/[\\/:*?"<>|\u0000-\u001f\u007f]+/g, '-');
  const base = safe.slice(0, MAX_BASE).trim() || ui.fileNames.fallback;
  return `${base}${suffix ? `-${suffix}` : ''}.${extension}`;
}
