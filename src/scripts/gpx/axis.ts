// Round y-axis ticks and distance ticks for the profile charts (ProfileAxisScaling in the app).
// Work happens in the display unit (km/h, mph, kn, m, ft) so labels never read like 18, 36, 54.

export type AxisScale = { domain: readonly [number, number]; ticks: number[]; step: number };

const FALLBACK: AxisScale = { domain: [0, 10], ticks: [0, 5, 10], step: 5 };
const SPEED_HEADROOM = 0.05;
const SPEED_MAX_LABELS = 6;
const SPEED_MIN_LABELS = 3;
const ELEVATION_PAD_FRACTION = 0.1;
const ELEVATION_MIN_PAD = 3;
const ELEVATION_MAX_LABELS = 5;
const EPSILON = 1e-9;
const MAX_STEPS = 60;

/** 5, 10, 20, 50, 100, 200, 500, 1000, ... */
function* steps(): Generator<number> {
  const mantissas = [1, 2, 5];
  let index = 2;
  let exponent = 0;
  for (let n = 0; n < MAX_STEPS; n++) {
    yield mantissas[index] * 10 ** exponent;
    if (index === 2) {
      index = 0;
      exponent++;
    } else index++;
  }
}

const multiples = (first: number, last: number, step: number) =>
  Array.from({ length: last - first + 1 }, (_, k) => ((first + k) * step === 0 ? 0 : (first + k) * step));

/** From 0 to 5 % above the top value, with 3 to 6 labels. Missing, zero or negative values give 0 to 10. */
export function speedAxis(maxValue: number | null): AxisScale {
  if (maxValue === null || !Number.isFinite(maxValue) || maxValue <= 0) return FALLBACK;
  const top = maxValue * (1 + SPEED_HEADROOM);
  for (const step of steps()) {
    const count = Math.floor(top / step + EPSILON) + 1;
    if (count > SPEED_MAX_LABELS) continue;
    if (count < SPEED_MIN_LABELS) return { domain: [0, 2 * step], ticks: multiples(0, 2, step), step };
    return { domain: [0, top], ticks: multiples(0, count - 1, step), step };
  }
  return FALLBACK;
}

/** From the lowest to the highest altitude, padded each way, with at most 5 labels. */
export function elevationAxis(minValue: number | null, maxValue: number | null): AxisScale {
  if (minValue === null || maxValue === null || !Number.isFinite(minValue) || !Number.isFinite(maxValue))
    return FALLBACK;
  if (minValue > maxValue) return FALLBACK;
  const pad = Math.max((maxValue - minValue) * ELEVATION_PAD_FRACTION, ELEVATION_MIN_PAD);
  const low = minValue - pad;
  const high = maxValue + pad;
  for (const step of steps()) {
    const first = Math.ceil(low / step - EPSILON);
    const last = Math.floor(high / step + EPSILON);
    if (last - first + 1 > ELEVATION_MAX_LABELS) continue;
    if (last - first + 1 <= 1) {
      const wideFirst = Math.floor(low / step);
      const wideLast = Math.ceil(high / step);
      return { domain: [wideFirst * step, wideLast * step], ticks: multiples(wideFirst, wideLast, step), step };
    }
    return { domain: [low, high], ticks: multiples(first, last, step), step };
  }
  return FALLBACK;
}

/** 3 to 5 round distance ticks from 0 up to `total` (in the display unit); a flat or empty total gives [0]. */
export function distanceTicks(total: number): number[] {
  if (!Number.isFinite(total) || total <= 0) return [0];
  for (const step of steps()) {
    const count = Math.floor(total / step + EPSILON) + 1;
    if (count <= 5) return multiples(0, count - 1, step);
  }
  return [0];
}
