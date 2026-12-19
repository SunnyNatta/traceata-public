// Country borders for "which countries did these tracks cross". The data is Natural Earth 1:50m Admin 0 (public
// domain), simplified by scripts/data/build-countries.mjs. This module validates it and answers point lookups; it
// never imports the JSON itself, so a page ships the borders only when something asks for them.

/** Rings are flat `[lon, lat, lon, lat, ...]`, closed (first point repeated last). The first ring is the outline, the rest are holes. */
export type Polygon = { bbox: Bbox; rings: number[][] };
/** `[west, south, east, north]` in degrees. */
export type Bbox = [number, number, number, number];
export type Country = { code: string; name: string; continent: string; bbox: Bbox; polygons: Polygon[] };

/** A country and how many of the given points fell inside it. */
export type CountryHit = { code: string; count: number; firstTime: number | null };
export type TimedPoint = { lon: number; lat: number; time?: number | null };

const THOUSANDTH = 1 / 1000;

function fail(what: string): never {
  throw new Error(`Country data is malformed: ${what}`);
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

function decodeRing(raw: unknown, where: string): number[] {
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
 * Checks the JSON written by build-countries.mjs (shape, integer steps, ring closure, ranges) and decodes it.
 * Throws with what is wrong: the file is ours, so a bad one is a build mistake.
 */
export function toCountries(json: unknown): Country[] {
  if (!Array.isArray(json)) fail('expected a list of countries');
  return json.map((entry: unknown, index) => {
    if (!isRecord(entry)) fail(`entry ${index} is not an object`);
    const { code, name, continent, polygons } = entry;
    if (typeof code !== 'string' || !code) fail(`entry ${index} has no code`);
    if (typeof name !== 'string' || !name) fail(`${code} has no name`);
    if (typeof continent !== 'string') fail(`${code} has no continent`);
    if (!Array.isArray(polygons) || polygons.length === 0) fail(`${code} has no polygons`);
    const decoded = polygons.map((polygon: unknown, p): Polygon => {
      if (!Array.isArray(polygon) || polygon.length === 0) fail(`${code} polygon ${p} has no rings`);
      const rings = polygon.map((ring: unknown, r) => decodeRing(ring, `${code} polygon ${p} ring ${r}`));
      return { bbox: ringBbox(rings[0]), rings };
    });
    const boxes = decoded.map((p) => p.bbox);
    const bbox: Bbox = [
      Math.min(...boxes.map((b) => b[0])),
      Math.min(...boxes.map((b) => b[1])),
      Math.max(...boxes.map((b) => b[2])),
      Math.max(...boxes.map((b) => b[3])),
    ];
    return { code, name, continent, bbox, polygons: decoded };
  });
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

function inCountry(lon: number, lat: number, country: Country): boolean {
  if (!inBbox(lon, lat, country.bbox)) return false;
  for (const polygon of country.polygons) {
    if (!inBbox(lon, lat, polygon.bbox)) continue;
    const [outline, ...holes] = polygon.rings;
    if (inRing(lon, lat, outline) && !holes.some((h) => inRing(lon, lat, h))) return true;
  }
  return false;
}

/** The country containing the point (outline yes, holes no), or null at sea. Bounding boxes first, then ray casting. */
export function countryAt(lon: number, lat: number, countries: readonly Country[]): Country | null {
  for (const country of countries) if (inCountry(lon, lat, country)) return country;
  return null;
}

/**
 * Countries with at least `minPoints` of the points inside, in order of their first point (so the first country
 * entered comes first), with the count and the earliest point time seen in each. A track hugging a border adds no
 * neighbour for a stray point or two.
 */
export function countriesOf(points: readonly TimedPoint[], countries: readonly Country[], minPoints = 3): CountryHit[] {
  const hits = new Map<string, CountryHit>();
  let last: Country | null = null;
  for (const point of points) {
    // Neighbouring points are usually in the same country: ask that one first.
    const country: Country | null =
      last && inCountry(point.lon, point.lat, last) ? last : countryAt(point.lon, point.lat, countries);
    if (!country) continue;
    last = country;
    const time = point.time ?? null;
    const hit = hits.get(country.code);
    if (!hit) hits.set(country.code, { code: country.code, count: 1, firstTime: time });
    else {
      hit.count++;
      if (time !== null && (hit.firstTime === null || time < hit.firstTime)) hit.firstTime = time;
    }
  }
  return [...hits.values()].filter((h) => h.count >= minPoints);
}
