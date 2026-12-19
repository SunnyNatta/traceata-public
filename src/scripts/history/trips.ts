// Trips: runs of nights spent far from home. Pure; the times and copy are the caller's.
import { haversineMeters } from '../gpx/geo';
import type { Night } from './home';
import type { LatLng } from './latLng';

export const TRIP_MIN_KM = 100;
/** Away nights this many days apart or fewer are one trip (the export has gaps); further apart are two. */
const MAX_GAP_DAYS = 3;

/** `startDay` is the day of departure (the day before the first night away); `endDay` the day of the last night away. */
export type Trip = { startDay: number; endDay: number; nights: number };

export function tripsAwayFrom(home: LatLng, nights: readonly Night[], minKm = TRIP_MIN_KM): Trip[] {
  const away = nights.filter((n) => haversineMeters(home, n) > minKm * 1000).toSorted((a, b) => a.day - b.day);
  const trips: Trip[] = [];
  let first = -1;
  let last = -1;
  const close = () => {
    if (first >= 0) trips.push({ startDay: first - 1, endDay: last, nights: last - first + 1 });
  };
  for (const n of away) {
    if (first >= 0 && n.day - last <= MAX_GAP_DAYS) last = n.day;
    else {
      close();
      first = n.day;
      last = n.day;
    }
  }
  close();
  return trips;
}
