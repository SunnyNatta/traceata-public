// @ts-check
// Shared by the hand-run border builders (build-countries.mjs, build-regions.mjs): simplify, round and encode rings
// the way src/data/countries/index.ts decodes them.

/**
 * Ramer-Douglas-Peucker on a ring in degrees; the first and last points stay.
 * @param {[number, number][]} points
 * @param {number} epsilon
 * @returns {[number, number][]}
 */
export function rdp(points, epsilon) {
  const n = points.length;
  if (n <= 2) return points;
  const keep = new Uint8Array(n);
  keep[0] = keep[n - 1] = 1;
  const stack = [[0, n - 1]];
  while (stack.length) {
    const [a, b] = stack.pop() ?? [0, 0];
    const [ax, ay] = points[a];
    const dx = points[b][0] - ax;
    const dy = points[b][1] - ay;
    const len2 = dx * dx + dy * dy;
    let worst = -1;
    let worstD = epsilon * epsilon;
    for (let i = a + 1; i < b; i++) {
      let px = points[i][0] - ax;
      let py = points[i][1] - ay;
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
      stack.push([a, worst], [worst, b]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

/** @param {number} v */
export const round = (v) => Math.round(v * 1000) / 1000;

/**
 * A ring simplified at `tolerance` degrees, rounded and closed; null when fewer than 4 points remain.
 * @param {[number, number][]} coords
 * @param {number} tolerance
 * @returns {number[] | null}
 */
export function ring(coords, tolerance) {
  const open = coords.slice(0, -1);
  const simple = rdp(open, tolerance).map(([x, y]) => [round(x), round(y)]);
  const unique = simple.filter((p, i) => i === 0 || p[0] !== simple[i - 1][0] || p[1] !== simple[i - 1][1]);
  if (unique.length + 1 < 4) return null;
  const closed = [...unique, unique[0]];
  // Thousandths of a degree, each point stored as the step from the one before: small integers compress and
  // read far shorter than decimals. src/data/countries/index.ts (decodeRing) reverses it.
  let px = 0;
  let py = 0;
  return closed.flatMap(([x, y]) => {
    const ix = Math.round(x * 1000);
    const iy = Math.round(y * 1000);
    const step = [ix - px, iy - py];
    px = ix;
    py = iy;
    return step;
  });
}

/**
 * A GeoJSON Polygon or MultiPolygon as encoded polygons (outline first, then holes), dropping parts that simplify away.
 * @param {{ type: string, coordinates: any }} geometry
 * @param {number} tolerance
 * @returns {number[][][]}
 */
export function encodeGeometry(geometry, tolerance) {
  /** @type {[number, number][][][]} */
  const polygons = geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;
  const kept = [];
  for (const polygon of polygons) {
    const [outer, ...holes] = polygon.map((r) => ring(r, tolerance));
    if (!outer) continue;
    kept.push([outer, ...holes.filter(/** @param {number[] | null} h */ (h) => h !== null)]);
  }
  return kept;
}
