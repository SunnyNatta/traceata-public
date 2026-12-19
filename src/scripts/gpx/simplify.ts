// Ramer-Douglas-Peucker on a flat projection in meters, so long tracks stay quick to draw.
import type { Fix } from './parse';

const METERS_PER_DEGREE = 111_320;

/** The points Ramer-Douglas-Peucker would split at, in the order it finds them, and what each split needs to survive. */
type SplitTree = {
  /** Point indexes, parents before children; the first and last point are not in it (they are always kept). */
  point: number[];
  /** How far (meters) the point was from the line it split; it is kept for any tolerance below this. */
  deviation: number[];
  /** Position in `point` of the split this one sits under, or -1 under the whole line. */
  parent: number[];
};

/**
 * Every split RDP makes down to a tolerance of `floor` meters. The splits for a larger tolerance are a pruned copy
 * of this tree (the farthest point of a stretch does not depend on the tolerance), so the tolerance can be raised
 * without walking the line again.
 */
function splitTree(xs: Float64Array, ys: Float64Array, floor: number): SplitTree {
  const tree: SplitTree = { point: [], deviation: [], parent: [] };
  const n = xs.length;
  if (n <= 2) return tree;
  const stack: [number, number, number][] = [[0, n - 1, -1]];
  const floor2 = floor * floor;
  while (stack.length) {
    const [a, b, parent] = stack.pop() ?? [0, 0, -1];
    const ax = xs[a],
      ay = ys[a];
    const dx = xs[b] - ax,
      dy = ys[b] - ay;
    const len2 = dx * dx + dy * dy;
    let worst = -1;
    let worstD = floor2;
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
      const here = tree.point.length;
      tree.point.push(worst);
      tree.deviation.push(Math.sqrt(worstD));
      tree.parent.push(parent);
      if (worst - a > 1) stack.push([a, worst, here]);
      if (b - worst > 1) stack.push([worst, b, here]);
    }
  }
  return tree;
}

/** Indexes of the points to keep for a tolerance, first and last always included. */
function keepFor(n: number, tree: SplitTree, epsilon: number): number[] {
  if (n <= 2) return Array.from({ length: n }, (_, i) => i);
  const survives = new Uint8Array(tree.point.length);
  const keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  for (let k = 0; k < tree.point.length; k++) {
    const parent = tree.parent[k];
    if (tree.deviation[k] > epsilon && (parent < 0 || survives[parent] === 1)) {
      survives[k] = 1;
      keep[tree.point[k]] = 1;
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
 * Which points of every line to keep, one shared tolerance raised until all lines together fit in `budget`.
 * Indices per line, first and last always included; `epsilon` is the tolerance in meters that produced them
 * (1 when the first try fit, 0 for no points).
 */
export function simplifyWithTolerance(lines: Fix[][], budget = 20_000): { indices: number[][]; epsilon: number } {
  const total = lines.reduce((n, l) => n + l.length, 0);
  if (total === 0) return { indices: lines.map(() => []), epsilon: 0 };
  const refLat = lines.flat().reduce((s, f) => s + f.lat, 0) / total;
  const projected = lines.map((l) => project(l, refLat));
  const trees = projected.map(({ xs, ys }) => splitTree(xs, ys, 1));
  let epsilon = 1;
  let used = epsilon;
  let kept: number[][] = [];
  for (let round = 0; round < 12; round++) {
    used = epsilon;
    kept = trees.map((tree, i) => keepFor(projected[i].xs.length, tree, epsilon));
    if (kept.reduce((n, k) => n + k.length, 0) <= budget) break;
    epsilon *= 2;
  }
  return { indices: kept, epsilon: used };
}

/** Which points of every line to keep so all lines together fit in `budget`; first and last always included. */
export function simplifyIndices(lines: Fix[][], budget = 20_000): number[][] {
  return simplifyWithTolerance(lines, budget).indices;
}
