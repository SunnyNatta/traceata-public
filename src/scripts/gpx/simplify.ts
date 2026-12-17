// Ramer-Douglas-Peucker on a flat projection in meters, so long tracks stay quick to draw.
import type { Fix } from './parse';

const METERS_PER_DEGREE = 111_320;

/** Indexes of the points to keep, first and last always included. */
function rdp(xs: Float64Array, ys: Float64Array, epsilon: number): number[] {
  const n = xs.length;
  if (n <= 2) return Array.from({ length: n }, (_, i) => i);
  const keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  const stack: [number, number][] = [[0, n - 1]];
  const eps2 = epsilon * epsilon;
  while (stack.length) {
    const [a, b] = stack.pop()!;
    const ax = xs[a],
      ay = ys[a];
    const dx = xs[b] - ax,
      dy = ys[b] - ay;
    const len2 = dx * dx + dy * dy;
    let worst = -1;
    let worstD = eps2;
    for (let i = a + 1; i < b; i++) {
      let px = xs[i] - ax,
        py = ys[i] - ay;
      if (len2 > 0) {
        const t = Math.max(0, Math.min(1, (px * dx + py * dy) / len2));
        px -= t * dx;
        py -= t * dy;
      }
      const d2 = px * px + py * py;
      if (d2 > worstD) {
        worstD = d2;
        worst = i;
      }
    }
    if (worst > 0) {
      keep[worst] = 1;
      if (worst - a > 1) stack.push([a, worst]);
      if (b - worst > 1) stack.push([worst, b]);
    }
  }
  const out: number[] = [];
  for (let i = 0; i < n; i++) if (keep[i]) out.push(i);
  return out;
}

function project(fixes: Fix[], refLat: number) {
  const k = Math.cos((refLat * Math.PI) / 180) * METERS_PER_DEGREE;
  const xs = new Float64Array(fixes.length);
  const ys = new Float64Array(fixes.length);
  fixes.forEach((f, i) => {
    xs[i] = f.lon * k;
    ys[i] = f.lat * METERS_PER_DEGREE;
  });
  return { xs, ys };
}

/**
 * Simplifies every line with one shared tolerance, raising it until all lines together fit in
 * `budget` points. Returns [lon, lat] pairs, the order MapLibre wants.
 */
export function simplifyLines(lines: Fix[][], budget = 20_000): [number, number][][] {
  const total = lines.reduce((n, l) => n + l.length, 0);
  if (total === 0) return lines.map(() => []);
  const refLat = lines.flat().reduce((s, f) => s + f.lat, 0) / total;
  const projected = lines.map((l) => project(l, refLat));
  let epsilon = 1;
  let kept: number[][] = [];
  for (let round = 0; round < 12; round++) {
    kept = projected.map(({ xs, ys }) => rdp(xs, ys, epsilon));
    if (kept.reduce((n, k) => n + k.length, 0) <= budget) break;
    epsilon *= 2;
  }
  return kept.map((idx, li) => idx.map((i) => [lines[li][i].lon, lines[li][i].lat] as [number, number]));
}
