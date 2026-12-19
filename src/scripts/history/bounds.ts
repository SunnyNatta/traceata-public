// The box to frame a map on: the middle 90 % of the points, so one far-away trip doesn't zoom the world out. Pure.
export type Box = [west: number, south: number, east: number, north: number];

const FEW = 20;

function span(values: ArrayLike<number>): [number, number] {
  const sorted = Float64Array.from(values).sort();
  if (sorted.length < FEW) return [sorted[0], sorted[sorted.length - 1]];
  return [
    sorted[Math.floor(sorted.length * 0.05)],
    sorted[Math.min(sorted.length - 1, Math.ceil(sorted.length * 0.95) - 1)],
  ];
}

/** `null` for no points. Fewer than 20 points are framed whole. */
export function frameBounds(lon: ArrayLike<number>, lat: ArrayLike<number>): Box | null {
  if (lon.length === 0 || lon.length !== lat.length) return null;
  const [west, east] = span(lon);
  const [south, north] = span(lat);
  return [west, south, east, north];
}
