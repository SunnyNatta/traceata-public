// Which chosen files the poster accepts, and the words for limits, progress and failures. Pure; the page shows them.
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

export const FAIL_MESSAGES: Record<FailReason, string> = {
  'too-big': 'Larger than 100 MB, which is more than the poster can read.',
  'not-gpx': "Doesn't look like a GPX file.",
  unreadable: 'Damaged or cut short.',
  empty: 'Has no track, route or waypoints.',
  'no-track': 'Has waypoints only, no track or route to draw.',
};

const count = (n: number, one: string, many: string) =>
  `${number(n, 0, 'en')} ${new Intl.PluralRules('en').select(n) === 'one' ? one : many}`;

/** Why some files were left out, or null when none were. */
export function limitMessage(skipped: number, reason: Admission<Candidate>['reason']): string | null {
  if (reason === null || skipped === 0) return null;
  const n = count(skipped, 'file was', 'files were');
  return reason === 'count'
    ? `Only ${number(MAX_FILES, 0, 'en')} files can go on one poster. ${n} not added.`
    : `These files add up to more than 500 MB, which is more than the poster can read. ${n} not added.`;
}

export const readingProgress = (done: number, total: number) =>
  `Reading ${number(done, 0, 'en')} of ${number(total, 0, 'en')} files…`;

/** "3 files couldn't be read and were left out." */
export function failureSummary(failed: number): string {
  return failed === 1
    ? "1 file couldn't be read and was left out."
    : `${number(failed, 0, 'en')} files couldn't be read and were left out.`;
}

export const NOTHING_READABLE = 'None of these files could be read, so there is nothing to put on a poster.';

/** The select's hint when some files have no times. */
export function untimedHint(untimed: number): string | null {
  if (untimed === 0) return null;
  return untimed === 1
    ? '1 file without times only appears on All years.'
    : `${number(untimed, 0, 'en')} files without times only appear on All years.`;
}

/** The status line under the file list: "23 files on the poster". */
export const filesLine = (n: number) => `${count(n, 'file', 'files')} added`;
