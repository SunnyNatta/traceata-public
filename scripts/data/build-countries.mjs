// @ts-check
// Builds src/data/countries/countries.json from Natural Earth 1:50m Admin 0 – Countries (public domain).
// The maintainer downloads the GeoJSON; this script never fetches. Run by hand, commit the output:
//   node scripts/data/build-countries.mjs path/to/ne_50m_admin_0_countries.geojson
import { readFileSync, writeFileSync } from 'node:fs';

const TOLERANCE = 0.02;
const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/data/build-countries.mjs <ne_50m_admin_0_countries.geojson>');
  process.exit(1);
}

/**
 * Ramer-Douglas-Peucker on a ring in degrees; the first and last points stay.
 * @param {[number, number][]} points
 * @param {number} epsilon
 * @returns {[number, number][]}
 */
function rdp(points, epsilon) {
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
const round = (v) => Math.round(v * 1000) / 1000;

/**
 * A ring simplified, rounded and closed; null when fewer than 4 points remain.
 * @param {[number, number][]} coords
 * @returns {number[] | null}
 */
function ring(coords) {
  const open = coords.slice(0, -1);
  const simple = rdp(open, TOLERANCE).map(([x, y]) => [round(x), round(y)]);
  const unique = simple.filter((p, i) => i === 0 || p[0] !== simple[i - 1][0] || p[1] !== simple[i - 1][1]);
  if (unique.length + 1 < 4) return null;
  const closed = [...unique, unique[0]];
  // Thousandths of a degree, each point stored as the step from the one before: small integers compress and
  // read far shorter than decimals. src/data/countries/index.ts reverses it.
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

const data = JSON.parse(readFileSync(input, 'utf8'));
const countries = [];
for (const feature of data.features) {
  const { ADM0_A3: code, NAME_EN: name, CONTINENT: continent } = feature.properties;
  const polygons = feature.geometry.type === 'Polygon' ? [feature.geometry.coordinates] : feature.geometry.coordinates;
  const kept = [];
  for (const polygon of polygons) {
    const [outer, ...holes] = polygon.map(/** @param {[number, number][]} r */ (r) => ring(r));
    if (!outer) continue;
    kept.push([outer, ...holes.filter(/** @param {number[] | null} h */ (h) => h !== null)]);
  }
  if (kept.length) countries.push({ code, name, continent, polygons: kept });
}
countries.sort((a, b) => a.code.localeCompare(b.code));
const out = 'src/data/countries/countries.json';
writeFileSync(out, JSON.stringify(countries));
console.log(`${countries.length} countries written to ${out}`);
