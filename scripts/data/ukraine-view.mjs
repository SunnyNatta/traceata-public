// @ts-check
// Natural Earth's default map gives Crimea to Russia; the poster shows it as part of Ukraine. Natural Earth publishes
// no Ukraine-view file at 1:50m or for regions, so the build scripts move the Crimean shapes after reading the source.
// Works on the encoded shapes (see shapes.mjs): a ring is `[x, y, dx, dy, ...]` in integer thousandths of a degree.

/** The Crimean peninsula in thousandths of a degree: west, south, east, north. */
const CRIMEA = [32400, 44300, 36700, 46300];
/** Natural Earth's codes for Crimea and Sevastopol among the first-level regions of Russia. */
export const CRIMEA_REGION_CODES = ['RUS-283', 'RUS-5482'];

/** Whether an encoded polygon's outline lies wholly inside the Crimean box. */
function inCrimea(/** @type {number[][]} */ polygon) {
  const ring = polygon[0];
  let x = 0;
  let y = 0;
  for (let i = 0; i < ring.length; i += 2) {
    x += ring[i];
    y += ring[i + 1];
    if (x < CRIMEA[0] || x > CRIMEA[2] || y < CRIMEA[1] || y > CRIMEA[3]) return false;
  }
  return true;
}

/**
 * Moves Russia's polygons that lie in Crimea to Ukraine. Returns the countries unchanged when either is missing.
 * @param {{ code: string, polygons: number[][][] }[]} countries
 */
export function crimeaToUkraine(countries) {
  const russia = countries.find((c) => c.code === 'RUS');
  const ukraine = countries.find((c) => c.code === 'UKR');
  if (!russia || !ukraine) return countries;
  const moved = russia.polygons.filter(inCrimea);
  russia.polygons = russia.polygons.filter((p) => !inCrimea(p));
  ukraine.polygons.push(...moved);
  return countries;
}

/**
 * Moves the regions of Crimea from Russia's list to Ukraine's, keeping each list in code order.
 * @param {Map<string, { code: string, name: string, polygons: number[][][] }[]>} byCountry
 */
export function crimeaRegionsToUkraine(byCountry) {
  const russia = byCountry.get('RUS');
  if (!russia) return byCountry;
  const moved = russia.filter((r) => CRIMEA_REGION_CODES.includes(r.code));
  byCountry.set(
    'RUS',
    russia.filter((r) => !CRIMEA_REGION_CODES.includes(r.code)),
  );
  const ukraine = byCountry.get('UKR') ?? [];
  byCountry.set(
    'UKR',
    [...ukraine, ...moved].sort((a, b) => a.code.localeCompare(b.code)),
  );
  return byCountry;
}
