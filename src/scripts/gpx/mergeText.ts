// The words of the Merge list: messages for limits, moves and the summary line. Pure, so the wording is tested.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/gpx';
import { distanceMeasure, joinMeasure, kickerDate, number, plural, type Units } from './format';
import { MAX_FILES, type JoinMode, type LimitCheck, type LonLat, type MergeSummary } from './merge';

export const JOIN_LABELS: Record<JoinMode, string> = ui.merge.joins;

export const JOIN_HINTS: Record<JoinMode, string> = ui.merge.joinHints;

export const NEED_ONE_MORE = ui.merge.needOneMore;
export const ADD_HINT = ui.merge.addHint;

/** Why some files were left out, or null when none were. */
export function limitMessage(limit: LimitCheck): string | null {
  if (limit.reason === null || limit.skipped === 0) return null;
  const skipped = plural(ui.merge.skipped, limit.skipped);
  return limit.reason === 'count'
    ? fill(ui.merge.tooMany, { max: number(MAX_FILES, 0), skipped })
    : fill(ui.merge.tooBig, { skipped });
}

export const alreadyAdded = (name: string) => fill(ui.merge.alreadyAdded, { name });
export const movedMessage = (name: string, position: number, total: number) =>
  fill(ui.merge.moved, { name, position: number(position, 0), total: number(total, 0) });
export const removedMessage = (name: string) => fill(ui.merge.removed, { name });
export const overlapNote = (other: string) => fill(ui.merge.overlap, { other });

/** "3 files · 12.3 km · 456 points · 3 Jun 2026 – 5 Jun 2026"; one date when both ends fall on the same day. */
export function summaryLine(summary: MergeSummary, units: Units, locale?: string): string {
  const words = ui.merge;
  const parts = [
    plural(words.files, summary.files, locale),
    joinMeasure(distanceMeasure(summary.distance, units, locale)),
    plural(words.points, summary.points, locale),
  ];
  if (summary.start !== null && summary.end !== null) {
    const first = kickerDate(summary.start, locale);
    const last = kickerDate(summary.end, locale);
    parts.push(first === last ? first : fill(words.dateRange, { first, last }));
  }
  return parts.join(words.separator);
}

/** The note about waypoints left out, or null when none were. */
export function duplicatesNote(summary: MergeSummary): string | null {
  return summary.duplicateWaypoints > 0 ? plural(ui.merge.duplicates, summary.duplicateWaypoints) : null;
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
