// The photo list's rules: what may be added, how rows are ordered and shown, what a download will be called and
// whether it is too big. Pure; the page reads files and draws rows.
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/photos';
import type { PhotoInfo } from './exif';
import type { PhotoFormat } from './jpeg';

export const MAX_PHOTOS = 500;
export const MAX_PHOTO_BYTES = 50 * 1024 * 1024;
/** The start of a file that holds the EXIF block of every camera and phone tested. */
export const HEAD_BYTES = 262_144;
export const MAX_BATCH_BYTES = 1024 * 1024 * 1024;
/** The most files one share sheet gets. */
export const MAX_SHARE = 50;

export type Admitted = { accepted: number[]; tooMany: number; tooBig: string[] };

/** Which of `files` (by index) can join a list that already holds `count` photos, and what was left out and why. */
export function admitFiles(count: number, files: readonly { name: string; size: number }[]): Admitted {
  const accepted: number[] = [];
  const tooBig: string[] = [];
  let tooMany = 0;
  files.forEach((file, index) => {
    if (file.size > MAX_PHOTO_BYTES) tooBig.push(file.name);
    else if (count + accepted.length >= MAX_PHOTOS) tooMany++;
    else accepted.push(index);
  });
  return { accepted, tooMany, tooBig };
}

type Taken = Extract<PhotoInfo, { ok: true }>['taken'];

const EXIF_DATE = /^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)$/;

/** The date as the camera wrote it (`2026:05:13 14:05:09`) read as if it were UTC, or null when it isn't a real date. */
export function parseTaken(text: string): number | null {
  const m = EXIF_DATE.exec(text);
  if (!m) return null;
  const [year, month, day, hour, minute, second] = m.slice(1).map(Number);
  const ms = Date.UTC(year, month - 1, day, hour, minute, second);
  const check = new Date(ms);
  const valid =
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day &&
    check.getUTCHours() === hour &&
    check.getUTCMinutes() === minute &&
    check.getUTCSeconds() === second;
  return valid ? ms : null;
}

/** The moment a photo was taken, as milliseconds since 1970, or null when the date can't be read. */
export function takenInstant(taken: Taken): number | null {
  if (!taken) return null;
  const ms = parseTaken(taken.text);
  return ms === null ? null : ms - (taken.offsetMinutes ?? 0) * 60_000;
}

const twoDigits = new Intl.NumberFormat('en', { minimumIntegerDigits: 2, useGrouping: false });

/**
 * The date and time as the camera wrote them (the clock where the photo was taken), with its offset label
 * (`UTC+02:00`) when the camera wrote one. Text that isn't a date is returned as it is.
 */
export function formatTaken(taken: Taken, locale: string): string | null {
  if (!taken) return null;
  const ms = parseTaken(taken.text);
  if (ms === null) return taken.text;
  const when = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    hourCycle: 'h23',
    timeZone: 'UTC',
  }).format(ms);
  if (taken.offsetMinutes === null) return when;
  const abs = Math.abs(taken.offsetMinutes);
  const label = `UTC${taken.offsetMinutes < 0 ? '-' : '+'}${twoDigits.format(Math.floor(abs / 60))}:${twoDigits.format(abs % 60)}`;
  return `${when} ${label}`;
}

export type Units = 'metric' | 'imperial';

const FEET_PER_METRE = 3.280839895;

/** `35 m`, or `115 ft` for imperial. */
export function formatAltitude(metres: number, units: Units, locale: string): string {
  const imperial = units === 'imperial';
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: imperial ? 'foot' : 'meter',
    unitDisplay: 'short',
    maximumFractionDigits: 0,
  }).format(imperial ? metres * FEET_PER_METRE : metres);
}

export type SortKey = { name: string; located: boolean; taken: Taken };

/** Photos with a location first, then the others; each group oldest first, undated after dated, then by name. */
export function compareRows(a: SortKey, b: SortKey): number {
  if (a.located !== b.located) return a.located ? -1 : 1;
  const ta = takenInstant(a.taken);
  const tb = takenInstant(b.taken);
  if (ta !== tb) {
    if (ta === null) return 1;
    if (tb === null) return -1;
    return ta - tb;
  }
  return a.name.localeCompare(b.name, intlTag());
}

/**
 * The names photos get inside a ZIP: the original names, with `(2)`, `(3)` before the extension for repeats (names
 * that differ only in case count as repeats, because Windows and macOS treat them as one file). A slash in a name
 * would make a folder, so it becomes a dash.
 */
export function uniqueNames(names: readonly string[]): string[] {
  const used = new Set<string>();
  return names.map((original) => {
    const name = original.replace(/[\\/]/g, '-');
    const dot = name.lastIndexOf('.');
    const stem = dot > 0 ? name.slice(0, dot) : name;
    const extension = dot > 0 ? name.slice(dot) : '';
    let candidate = name;
    for (let n = 2; used.has(candidate.toLowerCase()); n++) candidate = `${stem} (${n})${extension}`;
    used.add(candidate.toLowerCase());
    return candidate;
  });
}

export type RemoveMode = 'location' | 'all';

export function cleanedArchiveName(mode: RemoveMode): string {
  return ui.messages.archive[mode];
}

export type DownloadState =
  | { kind: 'empty' }
  | { kind: 'ready'; count: number; bytes: number }
  | { kind: 'too-big'; count: number; bytes: number };

/** What the download button should do for the checked photos' sizes. */
export function downloadState(sizes: readonly number[]): DownloadState {
  if (sizes.length === 0) return { kind: 'empty' };
  const bytes = sizes.reduce((sum, n) => sum + n, 0);
  return { kind: bytes > MAX_BATCH_BYTES ? 'too-big' : 'ready', count: sizes.length, bytes };
}

/** True when every dropped file is a picture (by its first bytes), so the workspace treats the drop as photos. */
export function isPhotoDrop(formats: readonly PhotoFormat[]): boolean {
  return formats.length > 0 && formats.every((f) => f !== 'other');
}
