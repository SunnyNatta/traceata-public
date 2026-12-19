// Shapes shared by the bundled border data (countries and their regions): decoding the compact rings written by
// scripts/data/shapes.mjs, and point-in-shape lookups. Pure; never imports any data.

/** Rings are flat `[lon, lat, lon, lat, ...]`, closed (first point repeated last). The first ring is the outline, the rest are holes. */
export type Polygon = { bbox: Bbox; rings: number[][] };
/** `[west, south, east, north]` in degrees. */
export type Bbox = [number, number, number, number];
/** Anything with a code and polygons: a country or a region. */
export type Area = { code: string; bbox: Bbox; polygons: Polygon[] };

/** An area and how many of the given points fell inside it. */
export type AreaHit = { code: string; count: number; firstTime: number | null };
export type TimedPoint = { lon: number; lat: number; time?: number | null };

/** Throws with what is wrong in the named data file. */
export type Fail = (what: string) => never;

const THOUSANDTH = 1 / 1000;

function decodeRing(raw: unknown, where: string, fail: Fail): number[] {
  if (!Array.isArray(raw) || raw.length < 8 || raw.length % 2 !== 0) fail(`${where} ring needs at least 4 points`);
  const out: number[] = [];
  let x = 0;
  let y = 0;
  for (let i = 0; i < raw.length; i += 2) {
    const dx: unknown = raw[i];
    const dy: unknown = raw[i + 1];
    if (typeof dx !== 'number' || typeof dy !== 'number' || !Number.isInteger(dx) || !Number.isInteger(dy))
      fail(`${where} ring holds a value that is not an integer step`);
    x += dx;
    y += dy;
    const lon = x * THOUSANDTH;
    const lat = y * THOUSANDTH;
    if (lon < -180 || lon > 180 || lat < -90 || lat > 90) fail(`${where} ring leaves the globe`);
    out.push(lon, lat);
  }
  const last = out.length - 2;
  if (Math.abs(out[0] - out[last]) > 1e-9 || Math.abs(out[1] - out[last + 1]) > 1e-9)
    fail(`${where} ring is not closed`);
  return out;
}

function ringBbox(ring: number[]): Bbox {
  let w = Infinity;
  let s = Infinity;
  let e = -Infinity;
  let n = -Infinity;
  for (let i = 0; i < ring.length; i += 2) {
    w = Math.min(w, ring[i]);
    e = Math.max(e, ring[i]);
    s = Math.min(s, ring[i + 1]);
    n = Math.max(n, ring[i + 1]);
  }
  return [w, s, e, n];
}

/**
 * Decodes one area's encoded polygons (integer thousandths, each point the step from the one before) and their
 * overall box, checking shape, integer steps, ring closure and ranges. `code` names the area in error messages.
 */
export function decodePolygons(polygons: unknown, code: string, fail: Fail): { bbox: Bbox; polygons: Polygon[] } {
  if (!Array.isArray(polygons) || polygons.length === 0) fail(`${code} has no polygons`);
  const decoded = polygons.map((polygon: unknown, p): Polygon => {
    if (!Array.isArray(polygon) || polygon.length === 0) fail(`${code} polygon ${p} has no rings`);
    const rings = polygon.map((ring: unknown, r) => decodeRing(ring, `${code} polygon ${p} ring ${r}`, fail));
    return { bbox: ringBbox(rings[0]), rings };
  });
  const boxes = decoded.map((p) => p.bbox);
  const bbox: Bbox = [
    Math.min(...boxes.map((b) => b[0])),
    Math.min(...boxes.map((b) => b[1])),
    Math.max(...boxes.map((b) => b[2])),
    Math.max(...boxes.map((b) => b[3])),
  ];
  return { bbox, polygons: decoded };
}

/** Ray casting: whether the point is inside one closed ring. */
function inRing(lon: number, lat: number, ring: number[]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 2; i < ring.length; j = i, i += 2) {
    const xi = ring[i];
    const yi = ring[i + 1];
    const xj = ring[j];
    const yj = ring[j + 1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

const inBbox = (lon: number, lat: number, b: Bbox) => lon >= b[0] && lon <= b[2] && lat >= b[1] && lat <= b[3];

/** Whether the point is inside the area: in a polygon's outline and in none of its holes. */
export function inArea(lon: number, lat: number, area: Area): boolean {
  if (!inBbox(lon, lat, area.bbox)) return false;
  for (const polygon of area.polygons) {
    if (!inBbox(lon, lat, polygon.bbox)) continue;
    const [outline, ...holes] = polygon.rings;
    if (inRing(lon, lat, outline) && !holes.some((h) => inRing(lon, lat, h))) return true;
  }
  return false;
}

/** The first area containing the point, or null. Bounding boxes first, then ray casting. */
export function areaAt<T extends Area>(lon: number, lat: number, areas: readonly T[]): T | null {
  for (const area of areas) if (inArea(lon, lat, area)) return area;
  return null;
}

/**
 * Areas with at least `minPoints` of the points inside, in order of their first point, with the count and the
 * earliest point time seen in each. A track hugging a border adds no neighbour for a stray point or two.
 */
export function areasOf(points: readonly TimedPoint[], areas: readonly Area[], minPoints: number): AreaHit[] {
  const hits = new Map<string, AreaHit>();
  let last: Area | null = null;
  for (const point of points) {
    // Neighbouring points are usually in the same area: ask that one first.
    const area: Area | null = last && inArea(point.lon, point.lat, last) ? last : areaAt(point.lon, point.lat, areas);
    if (!area) continue;
    last = area;
    const time = point.time ?? null;
    const hit = hits.get(area.code);
    if (!hit) hits.set(area.code, { code: area.code, count: 1, firstTime: time });
    else {
      hit.count++;
      if (time !== null && (hit.firstTime === null || time < hit.firstTime)) hit.firstTime = time;
    }
  }
  return [...hits.values()].filter((h) => h.count >= minPoints);
}
