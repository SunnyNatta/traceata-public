// Elevation route colouring (TrackElevationColoring.swift): low colour at the lowest point, high at the highest.

export type Rgb = readonly [number, number, number];

/** `#rrggbb` to channels; null for anything else. */
export function parseHex(hex: string): Rgb | null {
  const m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
}

export function toHex(rgb: Rgb): string {
  return `#${rgb.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
}

/** Linear sRGB blend rounded to 8 bits per channel; `t` outside 0..1 or not finite is clamped (NaN counts as 0). */
export function mix(low: Rgb, high: Rgb, t: number): Rgb {
  const k = Number.isFinite(t) ? Math.min(1, Math.max(0, t)) : 0;
  const channel = (a: number, b: number) => Math.floor(a + (b - a) * k + 0.5);
  return [channel(low[0], high[0]), channel(low[1], high[1]), channel(low[2], high[2])];
}

/** 0 at the lowest value, 1 at the highest; a flat series is all 0 (TrackDisplayGeometry.normalizedLocations). */
export function normalized(values: readonly number[]): number[] {
  if (values.length === 0) return [];
  let lo = Infinity;
  let hi = -Infinity;
  for (const v of values) {
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  const span = hi - lo;
  return span === 0 ? values.map(() => 0) : values.map((v) => (v - lo) / span);
}

/** Like {@link normalized}, but against a known range (the file's lowest and highest point), clamped to 0..1. */
export function normalizedBetween(values: ArrayLike<number>, low: number, high: number): Float32Array {
  const out = new Float32Array(values.length);
  const span = high - low;
  for (let i = 0; i < values.length; i++) {
    out[i] = span > 0 && Number.isFinite(values[i]) ? Math.min(1, Math.max(0, (values[i] - low) / span)) : 0;
  }
  return out;
}
