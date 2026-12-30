// Hiking time: Naismith's rule with Langmuir's corrections, Tobler's hiking function, breaks and the clock. Pure
// maths in kilometres, metres and hours; the page converts units and words.
import { haversineMeters } from '../../scripts/gpx/stats';
import type { Fix } from '../../scripts/gpx/parse';
import { KM, MI } from './pace';

const FOOT_M = 0.3048;

export type Steepness = 'gentle' | 'steep' | 'mixed';
export type Pace = 'relaxed' | 'average' | 'fit';

/** Time multipliers: a relaxed walker takes 25% longer than Naismith, a fit one 15% less. */
export const PACE_FACTOR = { relaxed: 1.25, average: 1, fit: 0.85 } as const satisfies Record<Pace, number>;

/** Naismith: 5 km an hour on the flat, plus an hour for every 600 m of climb. */
export function naismithHours({ km, climbM }: { km: number; climbM: number }): number {
  return km / 5 + climbM / 600;
}

/** Langmuir's correction in hours (signed): gentle descents (5-12 degrees) save 10 min per 300 m, steep ones cost 10. */
export function langmuirHours({ descentM, steepness }: { descentM: number; steepness: Steepness }): number {
  const tenMinutes = (descentM / 300) * (10 / 60);
  if (steepness === 'gentle') return -tenMinutes;
  if (steepness === 'steep') return tenMinutes;
  return 0;
}

/** Naismith plus Langmuir. A gentle descent can never take the time under the flat-distance time. */
export function naismithWithLangmuir(input: {
  km: number;
  climbM: number;
  descentM: number;
  steepness: Steepness;
}): number {
  const hours = naismithHours(input) + langmuirHours(input);
  return input.steepness === 'gentle' ? Math.max(hours, input.km / 5) : hours;
}

/**
 * Tobler's hiking function: speed in km/h for a slope (rise over run), fastest, 6 km/h, on a 5% downhill. The slope
 * is held to 45 degrees either way, so a typo-sized climb over a tiny distance gives a slow walk, not infinity.
 */
export function toblerKmh(slope: number): number {
  const s = Math.max(-1, Math.min(1, slope));
  return 6 * Math.exp(-3.5 * Math.abs(s + 0.05));
}

/**
 * Tobler without a profile: the distance is split between up and down in proportion to climb and descent, each part
 * walked at its own steady slope. With neither, the walk is flat.
 */
export function toblerHoursSimple({ km, climbM, descentM }: { km: number; climbM: number; descentM: number }): number {
  const total = climbM + descentM;
  if (total <= 0) return km / toblerKmh(0);
  const upKm = (km * climbM) / total;
  const downKm = km - upKm;
  let hours = 0;
  if (upKm > 0) hours += upKm / toblerKmh(climbM / (upKm * 1000));
  if (downKm > 0) hours += downKm / toblerKmh(-descentM / (downKm * 1000));
  return hours;
}

/** A route as two arrays for `toblerHoursProfile`: metres along it, and elevation in metres (NaN where unknown). */
export function profileArrays(fixes: readonly Fix[]): { distance: Float64Array; ele: Float32Array } {
  const distance = new Float64Array(fixes.length);
  const ele = new Float32Array(fixes.length);
  fixes.forEach((fix, i) => {
    if (i > 0) distance[i] = distance[i - 1] + haversineMeters(fixes[i - 1], fix);
    ele[i] = fix.ele ?? NaN;
  });
  return { distance, ele };
}

/**
 * Tobler along a real route: for each step, the time at the speed of the slope over the `windowM` of route around
 * it (the rise between the window's ends over its length, so GPS elevation noise does not read as cliffs). Steps
 * with no elevation count as flat. `distance` must not decrease.
 */
export function toblerHoursProfile(distance: Float64Array, ele: Float32Array, windowM = 50): number {
  const n = Math.min(distance.length, ele.length);
  const half = windowM / 2;
  let hours = 0;
  let lo = 0;
  let hi = 0;
  for (let i = 1; i < n; i++) {
    const step = distance[i] - distance[i - 1];
    if (step <= 0) continue;
    const mid = (distance[i - 1] + distance[i]) / 2;
    while (lo + 1 <= i - 1 && distance[lo + 1] <= mid - half) lo++;
    hi = Math.max(hi, i);
    while (hi < n - 1 && distance[hi] < mid + half) hi++;
    const span = distance[hi] - distance[lo];
    const rise = ele[hi] - ele[lo];
    const slope = span > 0 && Number.isFinite(rise) ? rise / span : 0;
    hours += step / 1000 / toblerKmh(slope);
  }
  return hours;
}

export type Rests = { everyHourMin: number; lunchMin: number };

/**
 * Moving time plus rests: one break per full hour moving, none after the last hour (a walk of exactly 3 h has two),
 * and the lunch when the walk is over 3 h. Decided on whole minutes, so 2 h 00 min plus rounding noise is still 2 h.
 */
export function withBreaks(movingHours: number, { everyHourMin, lunchMin }: Rests): number {
  const movingMin = Math.round(movingHours * 60);
  const breaks = Math.max(0, Math.ceil(movingMin / 60) - 1);
  const lunch = movingMin > 180 ? lunchMin : 0;
  return movingHours + (breaks * everyHourMin + lunch) / 60;
}

export type BackBy = { minutes: number; nextDay: boolean; days: number };

/** The clock time (minutes after midnight) after `totalHours` from `startMinutes`, and how many days later it falls. */
export function backBy(startMinutes: number, totalHours: number): BackBy {
  const end = startMinutes + Math.round(totalHours * 60);
  const days = Math.floor(end / 1440);
  return { minutes: end - days * 1440, nextDay: days > 0, days };
}

/** Moving time, time with rests and the back-by clock for one method's moving time. */
export function planDay(
  movingHours: number,
  options: Rests & { startMinutes: number },
): { movingHours: number; totalHours: number; back: BackBy } {
  const totalHours = withBreaks(movingHours, options);
  return { movingHours, totalHours, back: backBy(options.startMinutes, totalHours) };
}

/** The reference table: Naismith hours (average pace, no breaks) for each distance against each climb. */
export function referenceTable(
  distancesKm: readonly number[],
  climbsM: readonly number[],
): { km: number; hours: number[] }[] {
  return distancesKm.map((km) => ({ km, hours: climbsM.map((climbM) => naismithHours({ km, climbM })) }));
}

/** The same table for distances in miles and climbs in feet. */
export function referenceTableMiles(
  miles: readonly number[],
  climbsFt: readonly number[],
): { miles: number; hours: number[] }[] {
  const climbsM = climbsFt.map((ft) => ft * FOOT_M);
  return miles.map((mi) => ({
    miles: mi,
    hours: climbsM.map((climbM) => naismithHours({ km: (mi * MI) / KM, climbM })),
  }));
}
