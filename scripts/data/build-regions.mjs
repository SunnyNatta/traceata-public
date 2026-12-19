// @ts-check
// Builds src/data/regions/<CODE>.json, one file per country, from Natural Earth 1:10m Admin 1 – States, Provinces
// (public domain). <CODE> is the country's code in src/data/countries/countries.json (Natural Earth's ADM0_A3), so
// the poster loads only the files of countries a track crosses. The maintainer downloads the GeoJSON; this script
// never fetches. Run by hand after build-countries.mjs, commit the output:
//   node scripts/data/build-regions.mjs path/to/ne_10m_admin_1_states_provinces.geojson
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { encodeGeometry } from './shapes.mjs';
import { crimeaRegionsToUkraine } from './ukraine-view.mjs';

const TOLERANCE = 0.01;
const OUT = 'src/data/regions';
const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/data/build-regions.mjs <ne_10m_admin_1_states_provinces.geojson>');
  process.exit(1);
}

/** @type {{ code: string }[]} */
const countries = JSON.parse(readFileSync('src/data/countries/countries.json', 'utf8'));
const known = new Set(countries.map((c) => c.code));

const data = JSON.parse(readFileSync(input, 'utf8'));
/** @type {Map<string, { code: string, name: string, polygons: number[][][] }[]>} */
const byCountry = new Map();
let skipped = 0;
for (const feature of data.features) {
  const { adm0_a3: country, adm1_code: code, name_en: nameEn, name } = feature.properties;
  // Regions of places countries.json doesn't have (bases, disputed zones) could never be looked up.
  if (!known.has(country)) {
    skipped++;
    continue;
  }
  const polygons = encodeGeometry(feature.geometry, TOLERANCE);
  // Natural Earth keeps a few unnamed placeholder shapes (adm1_code ending in "+99?"); one in a file makes the loader
  // reject the whole country, so they stay out.
  if (!polygons.length || !(nameEn || name)) {
    skipped++;
    continue;
  }
  const list = byCountry.get(country) ?? [];
  list.push({ code, name: nameEn || name, polygons });
  byCountry.set(country, list);
}

crimeaRegionsToUkraine(byCountry);

mkdirSync(OUT, { recursive: true });
for (const file of readdirSync(OUT)) if (file.endsWith('.json')) rmSync(`${OUT}/${file}`);
let total = 0;
for (const [country, regions] of [...byCountry].sort(([a], [b]) => a.localeCompare(b))) {
  regions.sort((a, b) => a.code.localeCompare(b.code));
  const text = JSON.stringify(regions);
  total += text.length;
  writeFileSync(`${OUT}/${country}.json`, text);
}
console.log(
  `${byCountry.size} countries, ${(total / 1e6).toFixed(2)} MB written to ${OUT} (${skipped} regions skipped)`,
);
