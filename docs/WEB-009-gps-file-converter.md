# WEB-009: GPS file converter (GPX, KML, KMZ, GeoJSON, TCX, CSV)

**Epic:** Tools
**Priority:** Should Have
**Status:** New
**Depends on:** WEB-003, WEB-005

## Story

As someone with a track in one format and an app or device that wants another,
I want to convert between GPX, KML, KMZ, GeoJSON, TCX and CSV in my browser,
So that I can move my tracks between apps without uploading them to a converter site.

## Context

"KML to GPX", "GPX to KML" and "GPX to CSV" are among the most searched GPS-file tasks, and the converters that come up upload the file. This story adds `/gpx-converter/`.

All conversions go **through WEB-003's `GpxDoc` model**. Each input format has a reader that produces a `GpxDoc`, and each output format has a writer that consumes one. Six readers and six writers then cover every pair (36 conversions), and the GPX writer is the one already tested. New modules live in `src/scripts/formats/`.

KMZ is a ZIP holding a KML. Reading it uses a small **ZIP reader** (`src/scripts/tools/unzip.ts`) built on the browser's `DecompressionStream('deflate-raw')`, so there's no new dependency. Writing it uses WEB-005's `zipStore`.

**FIT is not in this story.** It's a binary format with a large profile, and reading it well needs either a dependency or a big hand-written decoder, which is an owner decision. The page's FAQ says the Traceata app imports FIT.

This story owns **the converter page, the format readers and writers, and the ZIP reader**.

Product law: files never leave the device. Only OpenFreeMap tiles are requested (preview map). Nothing is stored.

## Acceptance Criteria

**Input**

1. Drop zone: **Drop a GPS file here**, button **Choose a file**, `accept=".gpx,.kml,.kmz,.geojson,.json,.tcx,.csv"` (removed on iOS, as the viewer does). One file at a time; the format is detected from the **content**, not the extension (AC 2).
2. Detection, in order: ZIP magic `PK\x03\x04` → KMZ (must contain a `.kml`; prefers `doc.kml`, else the first `.kml` at the root, else the first anywhere); text starting (after BOM and whitespace) with `{` → GeoJSON; XML whose root element's local name is `gpx` → GPX, `kml` → KML, `TrainingCenterDatabase` → TCX; otherwise, text whose first line has columns named like latitude and longitude (AC 7) → CSV. Anything else: "This file isn't GPX, KML, KMZ, GeoJSON, TCX or CSV. FIT files can't be converted here yet."
3. The detected format is shown: "Read as KML · 3 tracks · 2 waypoints · 12,408 points", and an **Input format** select lets the visitor override it (re-reads the file).
4. Limits and errors: 100 MB per file (KMZ: 100 MB unpacked too, "This KMZ unpacks to more than 100 MB…"); damaged files: "This <format> file couldn't be read. It may be damaged or cut short."; nothing to convert: "This file has no tracks, routes or points to convert."

**Readers** (each produces a `GpxDoc`)

5. **KML / KMZ**: `Placemark`s with `LineString` → a track with one segment, name from `<name>`; `MultiGeometry` with several `LineString`s → one track, one segment each; `gx:Track` (`<when>` + `<gx:coord>` "lon lat ele" pairs) and `gx:MultiTrack` → a timed track; `Point` → a waypoint (name, description as **plain text**, HTML stripped with a tag-dropping function, not by rendering); `Folder`/`Document` nesting is flattened in document order; `Polygon` outer rings → a track named "<name> (outline)". `coordinates` parse "lon,lat[,alt]" tuples separated by any whitespace. Styles, icons, network links, overlays and `ExtendedData` are ignored, and the result line says "KML styles and folders aren't kept."
6. **GeoJSON**: `FeatureCollection`, `Feature` or bare geometry. `LineString` → a track; `MultiLineString` → one track, one segment per line; `Point` → a waypoint; `MultiPoint` → waypoints; `Polygon`/`MultiPolygon` → outer rings as tracks named "(outline)". Name from `properties.name` (else `title`); times from `properties.coordinateProperties.times` or `properties.coordTimes` (arrays of ISO strings, per line; the convention used by common GeoJSON converters); elevation from the third coordinate. Coordinates outside lat/lon range are dropped like invalid GPX points.
7. **CSV**: delimiter detected among `,`, `;` and tab (the one giving the most consistent column count over the first 20 lines); header matched case-insensitively: latitude ∈ {`lat`, `latitude`, `y`}, longitude ∈ {`lon`, `lng`, `long`, `longitude`, `x`}, elevation ∈ {`ele`, `elevation`, `alt`, `altitude`}, time ∈ {`time`, `timestamp`, `datetime`, `date_time`}, name ∈ {`name`, `title`}, track ∈ {`track`, `track_name`}, segment ∈ {`segment`, `seg`}. Quoted fields with embedded delimiters and `""` escapes are handled. Decimal commas are accepted when the delimiter is `;`. Times: ISO 8601 (`parseTime`) or Unix seconds/milliseconds (numbers above 10¹¹ are ms). Rows with a `name` and no track column become waypoints **only** when the file has a `type` column with value `waypoint`; otherwise all rows are track points (one track per distinct `track` value, segments by `segment`).
8. **TCX**: each `Activity` → a track named by its `Id` (the start time) and `Sport`; each `Lap` → a segment; each `Trackpoint` with `Position` → a point (`LatitudeDegrees`, `LongitudeDegrees`, `AltitudeMeters`, `Time`); `HeartRateBpm/Value` and `Cadence` go into the point's `extra` as a Garmin `gpxtpx:TrackPointExtension` (`gpxtpx:hr`, `gpxtpx:cad`), and the namespace `xmlns:gpxtpx="http://www.garmin.com/xmlschemas/TrackPointExtension/v1"` is added to the doc; `Course`s → a track (`Track/Trackpoint`) plus `CoursePoint`s as waypoints. Trackpoints without `Position` (indoor) are skipped and counted: "<k> points without a position were skipped."
9. **GPX**: WEB-003's `parseGpxDocument`.

**Output**

10. **Convert to** is a `GpxSegmented` group: **GPX**, **KML**, **KMZ**, **GeoJSON**, **TCX**, **CSV**. The input's own format is available too (useful to tidy a file). Default: GPX, or KML when the input is GPX.
11. **GPX**: WEB-003's `writeGpx`, creator "Traceata GPX converter (traceata.com)".
12. **KML** (KML 2.2, `xmlns="http://www.opengis.net/kml/2.2"`, `xmlns:gx="http://www.google.com/kml/ext/2.2"`): one `Document` named by the doc title; a shared `Style` with id `track` (line colour: the Night `--gold` value from `tokens.css`, converted to KML's `aabbggrr` order by `kmlColor(hex)`, which is unit-tested; width 4); each track → a `Placemark` with `gx:Track` (`<when>` + `<gx:coord>`) when every point has a time, else a `LineString` (one per segment inside a `MultiGeometry` when it has several); `altitudeMode` `clampToGround` when no elevations, else `absolute`; each route → a `LineString` Placemark; each waypoint → a `Point` Placemark with `name` and `description` (escaped text).
13. **KMZ**: the KML above as `doc.kml` in a `zipStore` archive (`.kmz`).
14. **GeoJSON**: `FeatureCollection`; each track → a `Feature` with `MultiLineString` (one line per segment; `LineString` if one), `properties: { name, kind: 'track', coordinateProperties: { times: [[...ISO]] } }` (times only when every point has one); each route → `LineString` with `kind: 'route'`; each waypoint → `Point` with `name`, `desc`, `kind: 'waypoint'`; coordinates `[lon, lat]` or `[lon, lat, ele]` with up to 7 / 2 decimals. Output is valid per RFC 7946 (right-hand rule doesn't apply: no polygons are written).
15. **TCX**: only when every track point has a time; otherwise the TCX option is disabled with the hint "TCX needs a time on every point." One `Activity` (`Sport="Other"`) per track, `Id` = first point time, one `Lap` per segment with `StartTime`, `TotalTimeSeconds`, `DistanceMeters` (haversine), `Intensity` `Active`, `TriggerMethod` `Manual`, and `Track/Trackpoint`s with `Time`, `Position`, `AltitudeMeters` (when present), `DistanceMeters` (cumulative), and `HeartRateBpm`/`Cadence` when the point's extensions hold Garmin `hr`/`cad`. Waypoints and routes are left out, and the page says so.
16. **CSV**: comma-delimited, UTF-8 with BOM (so spreadsheet apps read accents), header `type,track,segment,point,lat,lon,ele,time,name,desc`; one row per track point (`type` = `trackpoint`), route point (`routepoint`) and waypoint (`waypoint`); empty cells for missing values; `time` as ISO 8601 UTC; fields quoted when they contain `,`, `"` or a line break, with `"` doubled. Reading this CSV back with AC 7 gives the same doc (round trip test).
17. Output file name: `outputFileName(name, '', ext)` with the new extension (no suffix: "Morning ride.kml"). **Download <FORMAT>** button text names the format ("Download KML").
18. Every conversion shows what doesn't carry over, under the button, as a short list built by `lossNotes(input, output, doc)`: e.g. GPX→KML with extensions: "Heart rate, cadence and other sensor data aren't kept in KML."; GPX→CSV: "Extensions aren't kept in CSV."; any→TCX: "Waypoints and routes aren't kept in TCX."; KML→anything: "KML styles and folders aren't kept."

**Preview**

19. After reading, the preview map shows the doc (tracks gold, routes dashed, waypoints as pins), so the visitor sees the reader understood the file. Without WebGL the map is replaced by the viewer's note.

**Quality**

20. Round trips keep positions within 1e-7°, elevations within 0.01 m and times to the second (unit tests): GPX→KML→GPX, GPX→GeoJSON→GPX, GPX→CSV→GPX, GPX→TCX→GPX (timed fixture), KML gx:Track→GPX→KML.
21. Converted files open in their usual tools (manual, written in the PR): KML/KMZ in Google Earth (web or Pro), GeoJSON on geojson.io (by pasting text, not uploading a private file: use a fixture), TCX in Garmin Connect's import (with a fixture), CSV in Numbers/Excel with accents intact, GPX in the GPX viewer.
22. Keyboard, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean.
23. A file with hostile names (`<script>` in KML `<name>`, in GeoJSON `properties.name`, in CSV) shows them as text on the page and escapes them in every output.

## Technical Notes

- **Modules** (`src/scripts/formats/`, Tier 1 unless noted):
  - `detect.ts` — `detectFormat(bytes)` (AC 2), BOM handling, `TextDecoder` with `fatal: false`;
  - `kml.ts` — `readKml(text)`, `writeKml(doc)`; uses `xml.ts` from WEB-003 (same tokenizer; namespaces by local name);
  - `geojson.ts` — `readGeoJson(text)` with a runtime validator (no `as` casts: narrow `unknown` with type guards), `writeGeoJson(doc)`;
  - `csv.ts` — `parseCsv(text)` (RFC 4180 + delimiter detection), `readCsv(rows)`, `writeCsv(doc)`;
  - `tcx.ts` — `readTcx(text)`, `writeTcx(doc)`; `garminExtensions(extra)` reads/writes `hr`/`cad` from a point's `extra`;
  - `loss.ts` — `lossNotes(input, output, doc)`;
  - `convert.ts` — `readAny(bytes, format?)`, `writeAs(doc, format)` → `{ text } | { bytes }`.
- **ZIP reader** `src/scripts/tools/unzip.ts` (Tier 1 for parsing, the inflate call is injected): `listZip(bytes)` reads the end-of-central-directory record (search backwards from the end, max 64 KB comment), the central directory, and returns entries `{ name, method, compressedSize, size, offset, crc }`; `readEntry(bytes, entry, inflate)` returns stored data or calls `inflate(raw)`; the page passes `inflateRaw = (b) => new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer()`, and the unit tests pass Node's `zlib.inflateRawSync`. CRC is checked with WEB-005's `crc32`. ZIP64 and encryption: "This KMZ file uses a format that can't be opened here."
- **Worker**: `src/scripts/formats/worker.ts` (Tier 3): `open {name, bytes, format?}` → `opened {format, summary, preview}`; `convert {to}` → `file {name, text | bytes}`.
- **Page**: `src/components/tools/GpsConverter.astro` + `src/scripts/tools/converter/page.ts` (Tier 3).
- **Tests**: one test file per module in `tests/formats/`; fixtures in `tests/fixtures/formats/`: `google-my-maps.kml` (folders, styles, points with HTML descriptions), `gx-track.kml`, `track.kmz` (made in the test with `zipStore` + Node `zlib.deflateRawSync` for a deflated entry), `featurecollection.geojson`, `coordtimes.geojson`, `semicolon-decimal-comma.csv`, `unix-ms.csv`, `garmin-activity.tcx` (hr, cad, a lap without positions), `course.tcx`, `hostile.kml`/`.geojson`/`.csv`. `e2e/gpx-converter.spec.ts`: detection for each fixture; override select; each output downloaded and read back with the matching reader; TCX disabled without times; loss notes; hostile names; axe both themes and widths.

## Content and SEO

- URL: `/gpx-converter/`. Title: "GPX Converter: KML, KMZ, GeoJSON, TCX, CSV | Traceata" (53 characters). Description: "Convert GPX to KML, KMZ, GeoJSON, TCX or CSV, and back. Free, and the file is converted in your browser: it is never uploaded." (126 characters).
- Kicker **Free GPS file converter**; `h1` **Convert GPX, KML, GeoJSON, TCX and CSV.**; dek: "Move a track between apps, maps and spreadsheets. The file is converted here in your browser and never leaves your device."
- How-to `h2` **How to convert a GPS file**: **Pick the file.** "GPX, KML, KMZ, GeoJSON, TCX or CSV; the format is detected for you." / **Check the map.** "It shows what was read." / **Choose the new format.** "Notes tell you what doesn't carry over." / **Download.**
- `reference` table **What each format keeps**: rows GPX, KML/KMZ, GeoJSON, TCX, CSV; columns Tracks, Times, Elevation, Waypoints, Sensor data (✓/—, with text alternatives "Yes"/"No" for screen readers).
- FAQ: "Is my file uploaded?", "Can it convert FIT files?" (not yet; the Traceata app imports FIT), "Why are my KML colours gone?", "How do I open a CSV in Excel with the right accents?", "What is a KMZ file?", "Why is TCX greyed out?".
- App section: `h2` **Bring your tracks into a trip journal**; body: "Traceata, our iPhone app, imports GPX, KML and FIT files, and keeps each trip on your phone with its photos and notes. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPS File Converter', path: '/gpx-converter/', description, requirements: 'Requires a browser with WebGL for the map preview' })` + FAQ.
- Registry: `TOOLS` `{ id: 'gpx-converter', name: 'GPS file converter', summary: 'Convert between GPX, KML, KMZ, GeoJSON, TCX and CSV.', group: 'gpx' }`; nav/footer **GPX converter**.
- Update the GPX viewer FAQ "Can it open KML, FIT or TCX files?": add "To convert KML or TCX to GPX, use the [GPS file converter](/gpx-converter/)."

## Out of Scope

- FIT (read or write): a separate story after an owner decision on a dependency or a hand-written decoder.
- Batch conversion of many files at once.
- KML styling options, folders, network links, ground overlays.
- Shapefile, GPX 1.0 output, OziExplorer, NMEA, IGC, Google location history (WEB-011).
- Route recalculation or snapping to roads.
