// Which chosen files the poster accepts, and the sentences for limits, progress and failures (words from
// i18n/ui/poster). Pure; the page shows them.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { plural, ui, type Plural } from '../../i18n/ui/poster';
import { number } from '../gpx/format';

export const MAX_FILES = 1000;
export const MAX_TOTAL_BYTES = 500 * 1024 * 1024;
export const MAX_FILE_BYTES = 100 * 1024 * 1024;

export type Candidate = { name: string; size: number };
export type Admission<T extends Candidate> = {
  accepted: T[];
  /** Files over the per-file limit: not read, listed with the files that couldn't be read. */
  tooBig: T[];
  /** Files left out because the poster is full. */
  skipped: number;
  reason: 'count' | 'bytes' | null;
};

/**
 * Which of the incoming files go on the poster, given how many files and bytes it already holds. Files over 100 MB
 * are set aside. The rest are taken in order until the 1,000-file or 500 MB limit would be passed; the first file
 * that doesn't fit and every one after it are skipped.
 */
export function admitFiles<T extends Candidate>(
  held: { count: number; bytes: number },
  incoming: readonly T[],
): Admission<T> {
  const tooBig = incoming.filter((f) => f.size > MAX_FILE_BYTES);
  const readable = incoming.filter((f) => f.size <= MAX_FILE_BYTES);
  const accepted: T[] = [];
  let count = held.count;
  let bytes = held.bytes;
  let reason: Admission<T>['reason'] = null;
  for (const file of readable) {
    if (count + 1 > MAX_FILES) {
      reason = 'count';
      break;
    }
    if (bytes + file.size > MAX_TOTAL_BYTES) {
      reason = 'bytes';
      break;
    }
    accepted.push(file);
    count++;
    bytes += file.size;
  }
  return { accepted, tooBig, skipped: readable.length - accepted.length, reason };
}

export type FailReason = 'too-big' | 'not-gpx' | 'unreadable' | 'empty' | 'no-track';

export const FAIL_MESSAGES: Record<FailReason, string> = ui.files.failed;

/** "track.gpx: Damaged or cut short." for the list of files that couldn't be read. */
export const failedLine = (name: string, reason: FailReason): string =>
  fill(ui.files.failedLine, { name, reason: FAIL_MESSAGES[reason] });

const counted = (set: Plural, n: number, values: Readonly<Record<string, string | number>> = {}) =>
  fill(plural(set, n), { n: number(n, 0, intlTag()), ...values });

/** Why some files were left out, or null when none were. */
export function limitMessage(skipped: number, reason: Admission<Candidate>['reason']): string | null {
  if (reason === null || skipped === 0) return null;
  return reason === 'count'
    ? counted(ui.files.tooMany, skipped, { max: number(MAX_FILES, 0, intlTag()) })
    : counted(ui.files.tooLarge, skipped);
}

export const readingProgress = (done: number, total: number) =>
  fill(plural(ui.files.reading, total), { done: number(done, 0, intlTag()), total: number(total, 0, intlTag()) });

/** "3 files couldn't be read and were left out." */
export const failureSummary = (failed: number): string => counted(ui.files.failedSummary, failed);

export const NOTHING_READABLE = ui.files.nothingReadable;

/** The select's hint when some files have no times. */
export function untimedHint(untimed: number): string | null {
  return untimed === 0 ? null : counted(ui.files.untimed, untimed);
}

/** The status line under the file list: "23 files added". */
export const filesLine = (n: number) => counted(ui.files.added, n);

/** "2 files were already added." */
export const duplicatesLine = (n: number) => fill(plural(ui.files.duplicates, n), { n: String(n) });
