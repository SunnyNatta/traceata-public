# Country borders

`countries.json` is built from Natural Earth 1:50m Admin 0 – Countries (public domain).

- Source: https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson
- Tag: `v5.1.2` of `nvkelso/natural-earth-vector`
- Downloaded and built: 2026-12-19

Rebuild by hand (the script never fetches): download the file, then
`node scripts/data/build-countries.mjs path/to/ne_50m_admin_0_countries.geojson`.

Each ring is simplified at 0.02 degrees, rounded to 3 decimals and stored as integer thousandths of a degree, each
point as the step from the one before (about 445 KB raw, 180 KB gzipped). `index.ts` decodes and validates it.
Crimea is shown as part of Ukraine: Natural Earth's default map gives it to Russia and publishes no Ukraine-view file at
1:50m, so `build-countries.mjs` moves the Crimean polygon with `scripts/data/ukraine-view.mjs`. Regions follow
(see `../regions/README.md`).

Very small countries are partly lost: see the microstate tests in `tests/data/countries.test.ts`.
