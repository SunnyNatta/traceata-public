// @ts-check
// Builds src/data/countries/countries.json from Natural Earth 1:50m Admin 0 – Countries (public domain).
// The maintainer downloads the GeoJSON; this script never fetches. Run by hand, commit the output:
//   node scripts/data/build-countries.mjs path/to/ne_50m_admin_0_countries.geojson
import { readFileSync, writeFileSync } from 'node:fs';
import { encodeGeometry } from './shapes.mjs';
import { crimeaToUkraine } from './ukraine-view.mjs';

const TOLERANCE = 0.02;
const input = process.argv[2];
if (!input) {
  console.error('Usage: node scripts/data/build-countries.mjs <ne_50m_admin_0_countries.geojson>');
  process.exit(1);
}

const data = JSON.parse(readFileSync(input, 'utf8'));
const countries = [];
for (const feature of data.features) {
  const { ADM0_A3: code, NAME_EN: name, CONTINENT: continent } = feature.properties;
  const kept = encodeGeometry(feature.geometry, TOLERANCE);
  if (kept.length) countries.push({ code, name, continent, polygons: kept });
}
crimeaToUkraine(countries);
countries.sort((a, b) => a.code.localeCompare(b.code));
const out = 'src/data/countries/countries.json';
writeFileSync(out, JSON.stringify(countries));
console.log(`${countries.length} countries written to ${out}`);
