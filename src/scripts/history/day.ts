// One day of history: the visits and movements in order, and the path. Pure; words come from labels.ts.
import { fill } from '../../i18n/copy';
import { DEFAULT_LOCALE } from '../../i18n/locales';
import { documentLocale, intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/history';
import { MOVE_LABELS, visitLabel } from './labels';
import type { HistoryData, MoveType } from './model';
import { lowerBound } from './summaries';
import { dayNumber, dayOfKey, dayStart, type Range, type Zone } from './zone';

export type DayItem =
  | { kind: 'visit'; start: number; end: number; label: string }
  | { kind: 'move'; start: number; end: number; type: MoveType; label: string; meters: number | null };

export type DayTimeline = { range: Range; items: DayItem[]; pointCount: number };

/** The range a local date covers, or null when the key isn't a date. */
export function dayRange(key: string, zone: Zone): Range | null {
  const day = dayOfKey(key);
  return day === null ? null : { from: dayStart(day, zone), to: dayStart(day + 1, zone) };
}

/** What happened on a local date, in time order. Items belong to the day they start on. */
export function dayTimeline(data: HistoryData, key: string, zone: Zone): DayTimeline | null {
  const range = dayRange(key, zone);
  if (!range) return null;
  const items: DayItem[] = [];
  for (const v of data.visits) {
    if (v.start >= range.from && v.start < range.to)
      items.push({ kind: 'visit', start: v.start, end: v.end, label: visitLabel(v.kind) });
  }
  for (const m of data.moves) {
    if (m.start >= range.from && m.start < range.to)
      items.push({
        kind: 'move',
        start: m.start,
        end: m.end,
        type: m.type,
        label: MOVE_LABELS[m.type],
        meters: m.meters,
      });
  }
  items.sort((a, b) => a.start - b.start || (a.kind === 'visit' ? -1 : 1));
  const pointCount = lowerBound(data.points.t, range.to) - lowerBound(data.points.t, range.from);
  return { range, items, pointCount };
}

// 24-hour times; English writes them as British English does (08:12).
const hm = new Intl.DateTimeFormat(documentLocale() === DEFAULT_LOCALE ? 'en-GB' : intlTag(), {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'UTC',
});

/**
 * "08:12–17:45 · Visit · Work" or "17:45–18:20 · Driving · 23 km". `distance` formats metres in the visitor's units.
 */
export function dayLine(item: DayItem, zone: Zone, distance: (meters: number) => string): string {
  const at = (t: number) => hm.format(t + zone(t) * 60_000);
  const words = ui.day;
  const times = fill(words.times, { from: at(item.start), to: at(item.end) });
  if (item.kind === 'visit') return fill(words.visit, { times, label: item.label });
  return item.meters === null
    ? fill(words.move, { times, label: item.label })
    : fill(words.moveWithDistance, { times, label: item.label, distance: distance(item.meters) });
}

/** The local date key of an instant. */
export const keyOf = (t: number, zone: Zone) => dayNumber(t, zone);
