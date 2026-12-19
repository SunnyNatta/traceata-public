// Where the person sleeps: the position at 03:00 local each day, and the most common one as "home". Home is worked out
// to find trips and to hide the area around it in saved files. It is never shown and never written anywhere, so
// nothing in this module returns text.
import { haversineMeters } from '../gpx/geo';
import { Clusters } from './cluster';
import { dateRange, lowerBound } from './summaries';
import type { LatLng } from './latLng';
import type { HistoryData } from './model';
import { dayNumber, dayStart, MS, ymd, type Selection, type Zone } from './zone';

export const HOME_CLUSTER_METERS = 250;
const NIGHT_HOUR = 3;
/** A point further than this from 03:00 says nothing about where the person slept. */
const NEAREST_POINT_WINDOW_MS = 6 * MS.hour;
const VISITS_LOOKED_BACK = 8;

export type Night = { day: number; lat: number; lon: number };

/** The place at 03:00 local on each day that has one: the visit covering that time, else the nearest point within 6 hours. */
export function nightLocations(data: HistoryData, zone: Zone): Night[] {
  const span = dateRange(data);
  if (!span) return [];
  const { visits, points } = data;
  const starts = Float64Array.from(visits, (v) => v.start);
  const out: Night[] = [];
  for (let day = dayNumber(span.from, zone); day <= dayNumber(span.to, zone); day++) {
    const t = dayStart(day, zone) + NIGHT_HOUR * MS.hour;
    let found: LatLng | null = null;
    const after = lowerBound(starts, t + 1); // visits starting at or before t are before this index
    for (let i = after - 1; i >= Math.max(0, after - VISITS_LOOKED_BACK); i--) {
      if (visits[i].end > t) {
        found = { lat: visits[i].lat, lon: visits[i].lon };
        break;
      }
    }
    if (!found && points.t.length > 0) {
      const i = lowerBound(points.t, t);
      let best = -1;
      for (const j of [i - 1, i]) {
        if (j < 0 || j >= points.t.length) continue;
        if (best < 0 || Math.abs(points.t[j] - t) < Math.abs(points.t[best] - t)) best = j;
      }
      if (best >= 0 && Math.abs(points.t[best] - t) <= NEAREST_POINT_WINDOW_MS)
        found = { lat: points.lat[best], lon: points.lon[best] };
    }
    if (found) out.push({ day, ...found });
  }
  return out;
}

/** The most common night position (clusters of 250 m), or null with no nights. Ties go to the earliest. */
export function homeOf(nights: readonly Night[]): LatLng | null {
  const clusters = new Clusters(HOME_CLUSTER_METERS);
  for (const n of nights) clusters.add(n.lat, n.lon);
  let best: { lat: number; lon: number; count: number } | null = null;
  for (const c of clusters.list) if (!best || c.count > best.count) best = c;
  return best ? { lat: best.lat, lon: best.lon } : null;
}

/** The nights inside a year or month, in the zone. */
export function nightsIn(nights: readonly Night[], selection: Selection): Night[] {
  const { year, month } = selection;
  if (year === undefined) return [...nights];
  return nights.filter((n) => {
    const d = ymd(n.day);
    return d.year === year && (month === undefined || d.month === month);
  });
}

/** Home for a selection: the most common night position in its year, else in all the data. */
export function homeFor(nights: readonly Night[], selection: Selection): LatLng | null {
  if (selection.year !== undefined) {
    const inYear = homeOf(nightsIn(nights, { year: selection.year }));
    if (inYear) return inYear;
  }
  return homeOf(nights);
}

export const metersFrom = (a: LatLng, b: LatLng) => haversineMeters(a, b);
