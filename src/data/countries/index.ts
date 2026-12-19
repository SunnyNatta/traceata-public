// Country borders for "which countries did these tracks cross". The data is Natural Earth 1:50m Admin 0 (public
// domain), simplified by scripts/data/build-countries.mjs. This module validates it and answers point lookups; it
// never imports the JSON itself, so a page ships the borders only when something asks for them.
import { areaAt, areasOf, decodePolygons, type AreaHit, type Bbox, type Polygon, type TimedPoint } from '../shapes';

export type { Bbox, Polygon, TimedPoint };
export type Country = { code: string; name: string; continent: string; bbox: Bbox; polygons: Polygon[] };

/** A country and how many of the given points fell inside it. */
export type CountryHit = AreaHit;

function fail(what: string): never {
  throw new Error(`Country data is malformed: ${what}`);
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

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
    return { code, name, continent, ...decodePolygons(polygons, code, fail) };
  });
}

/** The country containing the point (outline yes, holes no), or null at sea. Bounding boxes first, then ray casting. */
export function countryAt(lon: number, lat: number, countries: readonly Country[]): Country | null {
  return areaAt(lon, lat, countries);
}

/**
 * Countries with at least `minPoints` of the points inside, in order of their first point (so the first country
 * entered comes first), with the count and the earliest point time seen in each. A track hugging a border adds no
 * neighbour for a stray point or two.
 */
export function countriesOf(points: readonly TimedPoint[], countries: readonly Country[], minPoints = 3): CountryHit[] {
  return areasOf(points, countries, minPoints);
}
