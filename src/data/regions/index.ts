// Region borders (states, provinces, counties: Natural Earth 1:10m Admin 1, public domain), one JSON file per country
// built by scripts/data/build-regions.mjs and named by the country's code in countries.json. Each file is its own
// chunk, fetched from the site only when a track crosses that country.
import { areasOf, decodePolygons, type AreaHit, type Bbox, type Polygon, type TimedPoint } from '../shapes';

export type Region = { code: string; name: string; country: string; bbox: Bbox; polygons: Polygon[] };
export type RegionHit = AreaHit;

/** A region counts when at least this many points of the simplified tracks fall inside it, as for countries. */
export const MIN_REGION_POINTS = 3;

function fail(what: string): never {
  throw new Error(`Region data is malformed: ${what}`);
}

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * Checks one country's region file (shape, integer steps, ring closure, ranges) and decodes it. Throws with what is
 * wrong: the file is ours, so a bad one is a build mistake.
 */
export function toRegions(json: unknown, country: string): Region[] {
  if (!Array.isArray(json)) fail(`${country}: expected a list of regions`);
  return json.map((entry: unknown, index) => {
    if (!isRecord(entry)) fail(`${country} entry ${index} is not an object`);
    const { code, name, polygons } = entry;
    if (typeof code !== 'string' || !code) fail(`${country} entry ${index} has no code`);
    if (typeof name !== 'string' || !name) fail(`${code} has no name`);
    return { code, name, country, ...decodePolygons(polygons, code, fail) };
  });
}

/** Regions with at least `minPoints` of the points inside, in order of their first point. */
export function regionsOf(points: readonly TimedPoint[], regions: readonly Region[], minPoints = MIN_REGION_POINTS) {
  return areasOf(points, regions, minPoints);
}

/** What `import.meta.glob('./*.json', { import: 'default' })` gives: a lazy import per file path. */
export type RegionModules = Record<string, () => Promise<unknown>>;

/** Loads a country's regions by its code; resolves to an empty list when there is none or it can't be read. */
export type RegionLoader = (country: string) => Promise<Region[]>;

/**
 * A loader over the lazy region modules, caching each country. A country without a file, a file that fails to load
 * and a malformed file all give no regions rather than an error, so the poster is still made.
 */
export function regionLoader(modules: RegionModules): RegionLoader {
  const cache = new Map<string, Promise<Region[]>>();
  return (country) => {
    let loading = cache.get(country);
    if (!loading) {
      const load = modules[`./${country}.json`];
      loading = load
        ? load()
            .then((json) => toRegions(json, country))
            .catch(() => [])
        : Promise.resolve([]);
      cache.set(country, loading);
    }
    return loading;
  };
}

/** The bundled region files, each its own chunk, loaded on first ask. */
export const loadRegions: RegionLoader = regionLoader(import.meta.glob('./*.json', { import: 'default' }));
