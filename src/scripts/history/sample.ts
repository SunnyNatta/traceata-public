// Picking at most `max` of `count` items, evenly spread over their order, so a sample of a time-sorted list is spread
// over time. Pure.

/** The indices to keep: all of them when `count <= max`, else `max` evenly spaced ones, always including the first. */
export function evenSample(count: number, max: number): number[] {
  if (count <= max) return Array.from({ length: count }, (_, i) => i);
  const out: number[] = [];
  const step = count / max;
  for (let i = 0; i < max; i++) out.push(Math.floor(i * step));
  return out;
}
