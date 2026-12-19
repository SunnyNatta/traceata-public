# Region borders

One `<CODE>.json` per country, built from Natural Earth 1:10m Admin 1 – States, Provinces (public domain). `<CODE>` is
the country's code in `../countries/countries.json` (Natural Earth's `ADM0_A3`), so the poster loads a file only when a
track crosses that country.

- Source: https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_10m_admin_1_states_provinces.geojson
- Tag: `v5.1.2` of `nvkelso/natural-earth-vector`
- Downloaded and built: 2026-12-19

Rebuild by hand (the script never fetches): download the file, then
`node scripts/data/build-regions.mjs path/to/ne_10m_admin_1_states_provinces.geojson`. It rewrites every file here.

Each region keeps `adm1_code` as its code and `name_en` (else `name`) as its name. Rings are simplified at 0.01 degrees
and encoded like the country borders (integer thousandths of a degree, each point the step from the one before): 240
files, about 3 MB raw in all; the largest, Russia, is about 260 KB raw and 100 KB gzipped. Regions of places that
`countries.json` does not have (bases, disputed zones) are left out.

Crimea and Sevastopol are listed under Ukraine (`UKR.json`), though Natural Earth files them under Russia and keeps
their `RUS-…` codes: `build-regions.mjs` moves them with `scripts/data/ukraine-view.mjs`, to match the country borders.

Natural Earth's first level is not the same depth everywhere: the United Kingdom comes as counties and unitary
authorities, France as departments, Italy and Spain as provinces. The poster shows them as they are.
