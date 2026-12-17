// MapLibre `line-gradient` expressions for the route colouring modes. MapLibre paint can't read CSS
// variables, so colours arrive as strings already read from the palette.
import type { SpeedBand } from './speedBands';

export type Expression = unknown[];

/** About how many stops a speed gradient may hold (the story's cap). */
export const MAX_SPEED_STOPS = 1000;
/** How many stops an elevation gradient may hold. */
export const MAX_ELEVATION_STOPS = 256;

type Run = { band: SpeedBand; from: number };

/** Neighbouring samples of one band become one run; the run starts at its first sample's progress. */
function bandRuns(bands: readonly SpeedBand[]): Run[] {
  const runs: Run[] = [];
  for (let i = 0; i < bands.length; i++)
    if (i === 0 || bands[i] !== bands[i - 1]) runs.push({ band: bands[i], from: i });
  return runs;
}

/** Keeps the `max` longest runs (and always the first); a dropped run takes the colour before it. */
function capRuns(runs: Run[], total: number, max: number): Run[] {
  if (runs.length <= max) return runs;
  const length = (r: number) => (r + 1 < runs.length ? runs[r + 1].from : total) - runs[r].from;
  const keep = new Set<number>([0]);
  const byLength = runs.map((_, r) => r).sort((a, b) => length(b) - length(a) || a - b);
  for (const r of byLength) {
    if (keep.size >= max) break;
    keep.add(r);
  }
  const kept: Run[] = [];
  runs.forEach((run, r) => {
    if (keep.has(r) && (kept.length === 0 || kept[kept.length - 1].band !== run.band)) kept.push(run);
  });
  return kept;
}

/**
 * A `step` expression on `line-progress`: sample i's band colours the stretch from its progress to the next
 * sample's. `progress` is 0..1 and non-decreasing, one value per band. With no samples it is one solid colour.
 */
export function speedGradient(
  progress: ArrayLike<number>,
  bands: readonly SpeedBand[],
  colors: Readonly<Record<SpeedBand, string>>,
  maxStops = MAX_SPEED_STOPS,
): Expression {
  if (bands.length === 0) return ['to-color', colors.stopped];
  const runs = capRuns(bandRuns(bands), bands.length, Math.max(1, maxStops));
  const expression: Expression = ['step', ['line-progress'], colors[runs[0].band]];
  let last = 0;
  for (let r = 1; r < runs.length; r++) {
    const at = progress[runs[r].from];
    if (!(at > last)) continue; // step inputs must rise strictly
    expression.push(at, colors[runs[r].band]);
    last = at;
  }
  return expression;
}

/**
 * An `interpolate` expression from `low` to `high` colours by the values' position between the file's lowest
 * and highest point, sampled evenly by distance down to at most `maxStops` stops.
 * `colorAt(t)` returns the colour for 0..1 (see elevationColor.mix).
 */
export function elevationGradient(
  progress: ArrayLike<number>,
  normalizedElevation: ArrayLike<number>,
  colorAt: (t: number) => string,
  maxStops = MAX_ELEVATION_STOPS,
): Expression {
  const n = progress.length;
  const expression: Expression = ['interpolate', ['linear'], ['line-progress']];
  if (n === 0) return ['to-color', colorAt(0)];
  const picks: number[] = [];
  const count = Math.min(n, Math.max(2, maxStops));
  for (let k = 0; k < count; k++) picks.push(count === 1 ? 0 : Math.round((k * (n - 1)) / (count - 1)));
  let last = -Infinity;
  for (const i of picks) {
    const at = Math.min(1, Math.max(0, progress[i]));
    if (!(at > last)) continue;
    expression.push(at, colorAt(normalizedElevation[i]));
    last = at;
  }
  // An interpolate needs at least one stop pair; a single usable stop is a flat colour.
  if (expression.length <= 5) return ['to-color', colorAt(normalizedElevation[0])];
  return expression;
}
