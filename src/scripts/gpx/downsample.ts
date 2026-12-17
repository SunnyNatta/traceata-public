// Thins a chart line to about what the chart can draw (ChartDownsampling.minMax in the app).

/** About one point per two pixels across a full-width chart; more is invisible. */
export const TARGET_POINT_COUNT = 600;

/**
 * Indices to keep: the first and last sample and each bucket's lowest and highest, in order, so peaks survive.
 * Samples that are NaN never count as a low or a high. Input that already fits the budget keeps every index.
 */
export function minMaxIndices(values: ArrayLike<number>, budget = TARGET_POINT_COUNT): number[] {
  const n = values.length;
  if (n <= budget) return Array.from({ length: n }, (_, i) => i);
  const out: number[] = [0];
  const inner = n - 2;
  const buckets = Math.max(1, Math.floor((budget - 2) / 2));
  for (let b = 0; b < buckets; b++) {
    const lower = 1 + Math.floor((inner * b) / buckets);
    const upper = 1 + Math.floor((inner * (b + 1)) / buckets);
    if (lower >= upper) continue;
    let lo = lower;
    let hi = lower;
    for (let i = lower; i < upper; i++) {
      if (values[i] < values[lo] || Number.isNaN(values[lo])) lo = i;
      if (values[i] > values[hi] || Number.isNaN(values[hi])) hi = i;
    }
    out.push(Math.min(lo, hi));
    if (lo !== hi) out.push(Math.max(lo, hi));
  }
  out.push(n - 1);
  return out;
}
