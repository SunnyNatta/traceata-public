// The words of the Merge list: messages for limits, moves and the summary line. Pure, so the wording is tested.
import { distanceMeasure, joinMeasure, kickerDate, number, type Units } from './format';
import { MAX_FILES, type JoinMode, type LimitCheck, type LonLat, type MergeSummary } from './merge';

export const JOIN_LABELS: Record<JoinMode, string> = {
  'one-track': 'One track',
  'one-line': 'One line',
  separate: 'Separate tracks',
};

export const JOIN_HINTS: Record<JoinMode, string> = {
  'one-track': "Best for one trip recorded in parts. Gaps between files aren't drawn as lines.",
  'one-line': 'Joins the end of each file to the start of the next with a straight line.',
  separate: 'Keeps each day or recording as its own track.',
};

export const NEED_ONE_MORE = 'Add at least one more file to merge.';
export const ADD_HINT = 'Add the files to join to this one.';

const plural = (n: number, one: string, many: string) =>
  `${number(n, 0)} ${new Intl.PluralRules('en').select(n) === 'one' ? one : many}`;

/** Why some files were left out, or null when none were. */
export function limitMessage(limit: LimitCheck): string | null {
  if (limit.reason === null || limit.skipped === 0) return null;
  const n = plural(limit.skipped, 'file was', 'files were');
  return limit.reason === 'count'
    ? `Only ${MAX_FILES} files can be merged at once. ${n} not added.`
    : `These files add up to more than 200 MB, which is more than the workspace can merge. ${n} not added.`;
}

export const alreadyAdded = (name: string) => `${name} is already in the list.`;
export const movedMessage = (name: string, position: number, total: number) =>
  `${name} moved to position ${number(position, 0)} of ${number(total, 0)}.`;
export const removedMessage = (name: string) => `${name} removed.`;
export const overlapNote = (other: string) => `Overlaps with ${other}`;

/** "3 files · 12.3 km · 456 points · 3 Jun 2026 – 5 Jun 2026"; one date when both ends fall on the same day. */
export function summaryLine(summary: MergeSummary, units: Units, locale?: string): string {
  const parts = [
    `${number(summary.files, 0, locale)} files`,
    joinMeasure(distanceMeasure(summary.distance, units, locale)),
    `${number(summary.points, 0, locale)} points`,
  ];
  if (summary.start !== null && summary.end !== null) {
    const first = kickerDate(summary.start, locale);
    const last = kickerDate(summary.end, locale);
    parts.push(first === last ? first : `${first} – ${last}`);
  }
  return parts.join(' · ');
}

/** The note about waypoints left out, or null when none were. */
export function duplicatesNote(summary: MergeSummary): string | null {
  return summary.duplicateWaypoints > 0
    ? `${plural(summary.duplicateWaypoints, 'duplicate waypoint', 'duplicate waypoints')} left out`
    : null;
}

/** West, south, east, north of the lines, or null with no points. */
export function boundsOfLines(lines: readonly (readonly LonLat[])[]): [number, number, number, number] | null {
  let west = Infinity;
  let south = Infinity;
  let east = -Infinity;
  let north = -Infinity;
  for (const line of lines)
    for (const [lon, lat] of line) {
      west = Math.min(west, lon);
      east = Math.max(east, lon);
      south = Math.min(south, lat);
      north = Math.max(north, lat);
    }
  return Number.isFinite(west) ? [west, south, east, north] : null;
}
