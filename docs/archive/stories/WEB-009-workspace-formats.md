# WEB-009: Workspace formats: open KML, KMZ, GeoJSON, TCX and CSV, and Export as any of them

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-003, WEB-005

## Story

As someone with a track in one format and an app or device that wants another,
I want the GPX workspace to open KML, KMZ, GeoJSON, TCX and CSV files as well as GPX, and to export the file in any of those formats,
So that I can view, fix and convert a track in one place, without uploading it to a converter site.

## Context

"KML to GPX", "GPX to KML" and "GPX to CSV" are among the most searched GPS-file tasks. In the workspace (WEB-003), conversion is two things:

1. **Open any format**: the workspace detects the file's format and reads it into WEB-003's `GpxDoc`. The view, every mode (Trim, Merge, Split, Clean) and **Download GPX** then work on it unchanged. So "KML to GPX" is just: open the KML, then Download GPX.
2. **Export**: a new **Export** tab writes the current version as GPX, KML, KMZ, GeoJSON, TCX or CSV, listing what doesn't carry over.

Its landing page is `/gpx-converter/`. Readers and writers live in `src/scripts/formats/`. KMZ (a ZIP with a KML inside) is read with a small **ZIP reader** on the browser's `DecompressionStream('deflate-raw')` and written with WEB-005's `zipStore`, so there's no new dependency.

**FIT is not in this story.** It's binary with a large profile; reading it needs a dependency or a big decoder, which is an owner decision. The FAQ says the Traceata app imports FIT.

This story owns **format detection, the readers and writers, the ZIP reader, the Export mode and the converter landing page**.

Product law: files never leave the device. Only OpenFreeMap tiles are requested. Nothing is stored.

## Acceptance Criteria

**Opening any format**

1. The workspace's file input accepts `.gpx,.kml,.kmz,.geojson,.json,.tcx,.csv` (the `accept` attribute is still removed on iOS). The format is detected from the **content**, in order: ZIP magic `PK\x03\x04` → KMZ (must contain a `.kml`: `doc.kml`, else the first at the root, else the first anywhere); text starting (after BOM/whitespace) with `{` → GeoJSON; XML whose root's local name is `gpx` → GPX, `kml` → KML, `TrainingCenterDatabase` → TCX; text whose first line names latitude and longitude columns (AC 6) → CSV.
2. Anything else: "This file isn't GPX, KML, KMZ, GeoJSON, TCX or CSV. FIT files can't be opened here yet." Damaged: "This <format> file couldn't be read. It may be damaged or cut short." Nothing usable: "This file has no tracks, routes or points to show." KMZ unpacking to over 100 MB: "This KMZ unpacks to more than 100 MB, which is more than the workspace can open."
3. For non-GPX files, the panel header's kicker reads "<FORMAT> · <date>" (e.g. "KML · 14 May 2026"), and a one-time toast says what wasn't read (the reader's `lossNotes`, AC 16), e.g. "Read as KML. Styles and folders aren't kept."
4. Merge (WEB-004) accepts every format too: each added file is detected and read the same way.

**Readers** (each produces a `GpxDoc`)

5. **KML / KMZ**: `Placemark` `LineString` → a track (one segment), name from `<name>`; `MultiGeometry` of `LineString`s → one track, a segment each; `gx:Track` (`<when>` + `<gx:coord>` "lon lat ele") and `gx:MultiTrack` → timed tracks; `Point` → a waypoint (description as plain text: tags dropped by a pure function, never rendered); `Folder`/`Document` nesting flattened in document order; `Polygon` outer rings → tracks named "<name> (outline)". `coordinates` parse "lon,lat[,alt]" tuples separated by any whitespace.
6. **CSV**: delimiter `,` `;` or tab (the most consistent column count over the first 20 lines); headers matched case-insensitively: latitude {`lat`, `latitude`, `y`}, longitude {`lon`, `lng`, `long`, `longitude`, `x`}, elevation {`ele`, `elevation`, `alt`, `altitude`}, time {`time`, `timestamp`, `datetime`, `date_time`}, name {`name`, `title`}, track {`track`, `track_name`}, segment {`segment`, `seg`}, type {`type`}. RFC 4180 quoting; decimal commas with `;`. Times: ISO 8601 or Unix seconds/milliseconds (above 10¹¹ = ms). Rows with `type` = `waypoint` become waypoints, `routepoint` route points, anything else track points (one track per `track` value, segments by `segment`).
7. **GeoJSON**: `FeatureCollection`, `Feature` or bare geometry. `LineString` → track; `MultiLineString` → one track, segment per line; `Point`/`MultiPoint` → waypoints; polygons → outline tracks. Name from `properties.name` (else `title`); times from `properties.coordinateProperties.times` or `properties.coordTimes`; elevation from the third coordinate; out-of-range coordinates dropped.
8. **TCX**: each `Activity` → a track (name: `Sport` and `Id`); each `Lap` → a segment; `Trackpoint`s with `Position` → points (`LatitudeDegrees`, `LongitudeDegrees`, `AltitudeMeters`, `Time`); `HeartRateBpm/Value` and `Cadence` → a Garmin `gpxtpx:TrackPointExtension` in the point's `extra` (`gpxtpx:hr`, `gpxtpx:cad`, namespace `http://www.garmin.com/xmlschemas/TrackPointExtension/v1` added); points without a position are skipped and counted ("<k> points without a position were skipped."); `Course`s → a track plus `CoursePoint` waypoints.

**Export tab**

9. The **Export** tab (label **Export**, hash `#export`, needs nothing) shows **Format** (`GpxSegmented`): **GPX**, **KML**, **KMZ**, **GeoJSON**, **TCX**, **CSV**. The default is KML when the open file came from GPX, else GPX. The action bar's primary action is **Download <FORMAT>** (WEB-005's `setPrimaryAction`). Export doesn't change the history.
10. **GPX**: WEB-003's `writeGpx`, the same as Download GPX.
11. **KML** (2.2, with the `gx` namespace): one `Document` named by the title; a shared `Style` `track` (line colour: Night `--gold` from `tokens.css`, converted to KML's `aabbggrr` by `kmlColor(hex)`, unit-tested; width 4); each track → a `Placemark` with `gx:Track` when every point has a time, else `LineString` (`MultiGeometry` for several segments); `altitudeMode` `absolute` with elevations, else `clampToGround`; routes → `LineString` Placemarks; waypoints → `Point` Placemarks with escaped `name` and `description`.
12. **KMZ**: the KML as `doc.kml` in a `zipStore` archive.
13. **GeoJSON** (RFC 7946): a `FeatureCollection`. Tracks → `MultiLineString` (or `LineString` for one segment) with `properties: { name, kind: 'track', coordinateProperties: { times } }` (times only when complete); routes → `LineString` with `kind: 'route'`; waypoints → `Point` with `name`, `desc` and `kind: 'waypoint'`. Coordinates to 7 decimals, elevation to 2.
14. **TCX**: only when every track point has a time; otherwise the option is disabled with "TCX needs a time on every point." One `Activity` (`Sport="Other"`) per track; `Id` = first time; a `Lap` per segment with `StartTime`, `TotalTimeSeconds`, `DistanceMeters`, `Intensity` `Active`, `TriggerMethod` `Manual`; `Trackpoint`s with `Time`, `Position`, `AltitudeMeters`, cumulative `DistanceMeters`, and `HeartRateBpm`/`Cadence` from Garmin extensions. Waypoints and routes are left out.
15. **CSV**: comma-delimited, UTF-8 with BOM; header `type,track,segment,point,lat,lon,ele,time,name,desc`; rows for track points, route points and waypoints; ISO 8601 UTC times; RFC 4180 quoting. Reading it back with AC 6 gives the same doc.
16. Under the format choice, `lossNotes(source, target, doc)` lists what doesn't carry over: e.g. "Heart rate, cadence and other sensor data aren't kept in KML.", "Extensions aren't kept in CSV.", "Waypoints and routes aren't kept in TCX.", "KML styles and folders aren't kept." (for a KML source). With nothing lost: "Everything in the file carries over."
17. File name: `outputFileName(title, '', ext)` ("Morning ride.kml").

**Landing page `/gpx-converter/`**

18. `ToolPage` with `<GpxWorkspace initialTool="export" dropTitle="Drop a GPS file to convert" dropButton="Choose a file" dropFine="GPX, KML, KMZ, GeoJSON, TCX or CSV. Your file is read in this browser and never uploaded." />`.

**Quality**

19. Round trips within 1e-7° (positions), 0.01 m (elevation) and 1 s (times): GPX→KML→GPX, GPX→GeoJSON→GPX, GPX→CSV→GPX, GPX→TCX→GPX (timed), KML gx:Track→GPX→KML.
20. Manual (in the PR): KML/KMZ in Google Earth, GeoJSON on geojson.io (a fixture only), TCX in Garmin Connect import (a fixture), CSV in Numbers/Excel with accents intact.
21. Hostile names (`<script>` in KML `<name>`, GeoJSON `properties.name`, CSV) show as text and are escaped in every output.
22. Keyboard, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean.

## Technical Notes

- **Modules** `src/scripts/formats/` (Tier 1): `detect.ts` (`detectFormat(bytes)`), `kml.ts` (`readKml`, `writeKml`, `kmlColor`; on WEB-003's `xml.ts`), `geojson.ts` (`readGeoJson` with type guards on `unknown`, no `as` casts; `writeGeoJson`), `csv.ts` (`parseCsv`, `readCsv`, `writeCsv`), `tcx.ts` (`readTcx`, `writeTcx`, `garminExtensions(extra)`), `loss.ts` (`lossNotes`), `convert.ts` (`readAny(bytes, format?)` → `{ format, doc, notes } | error`; `writeAs(doc, format)` → `{ text } | { bytes }`).
- **ZIP reader** `src/scripts/tools/unzip.ts` (Tier 1): `listZip(bytes)` (end record searched backwards within 64 KB; central directory), `readEntry(bytes, entry, inflate)`. The page passes `inflateRaw` built on `DecompressionStream('deflate-raw')`; tests pass Node's `zlib.inflateRawSync`. CRC checked with WEB-005's `crc32`. ZIP64 or encrypted: "This KMZ file uses a format that can't be opened here."
- **Worker** (WEB-003's): `open` calls `readAny` first. A GPX keeps today's path (`readGpx` on its own text, so View numbers are byte-for-byte the viewer's). Other formats are read into a `GpxDoc`, and View comes from `readGpx(writeGpx(doc))`. `export {format}` → file.
- **Mode UI** `src/scripts/workspace/modes/export.ts` (Tier 3); register `export` with `landing: 'gpx-converter'`, verb "convert".
- **Tests** `tests/formats/*.test.ts`; fixtures `tests/fixtures/formats/`: `google-my-maps.kml`, `gx-track.kml`, `track.kmz` (made in the test with `zipStore` and a deflated entry from Node `zlib.deflateRawSync`), `featurecollection.geojson`, `coordtimes.geojson`, `semicolon-decimal-comma.csv`, `unix-ms.csv`, `garmin-activity.tcx`, `course.tcx`, `hostile.kml`/`.geojson`/`.csv`. `e2e/workspace-formats.spec.ts`: each fixture opens with its kicker and toast; Trim works on a KML; Merge of a GPX and a GeoJSON; each export downloaded and read back; TCX disabled without times; landing page; axe.

## Content and SEO

- `/gpx-viewer/`: FAQ "Can it open KML, FIT or TCX files?" becomes "Yes for KML, KMZ, GeoJSON, TCX and CSV: they open like a GPX, and Export saves them in another format. FIT isn't supported yet; the Traceata app on iPhone imports FIT files."; add Export to how-to step 5; description stays ≤ 160.
- **Landing** URL: `/gpx-converter/`. Title: "GPX Converter: KML, KMZ, GeoJSON, TCX, CSV | Traceata" (53 characters). Description: "Convert GPX to KML, KMZ, GeoJSON, TCX or CSV, and back. Free, and the file is converted in your browser: it is never uploaded." (126 characters).
- Kicker **Free GPS file converter**; `h1` **Convert GPX, KML, GeoJSON, TCX and CSV.**; dek: "Move a track between apps, maps and spreadsheets. The file is converted here in your browser and never leaves your device."
- How-to `h2` **How to convert a GPS file**: **Pick the file.** "GPX, KML, KMZ, GeoJSON, TCX or CSV; the format is detected for you." / **Check the map.** "It shows what was read." / **Choose the new format.** "Notes tell you what doesn't carry over." / **Download.**
- `reference` slot table **What each format keeps**: rows GPX, KML/KMZ, GeoJSON, TCX, CSV; columns Tracks, Times, Elevation, Waypoints, Sensor data; cells "Yes"/"No" (with ✓/— as `aria-hidden` decoration).
- FAQ: "Is my file uploaded?", "Can it convert FIT files?", "Why are my KML colours gone?", "How do I open a CSV in Excel with the right accents?", "What is a KMZ file?", "Why is TCX greyed out?".
- App section: `h2` **Bring your tracks into a trip journal**; body: "Traceata, our iPhone app, imports GPX, KML and FIT files, and keeps each trip on your phone with its photos and notes. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPS File Converter', path: '/gpx-converter/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` nav/footer **GPX converter**; `TOOLS` `{ id: 'gpx-converter', name: 'GPS file converter', summary: 'Convert between GPX, KML, KMZ, GeoJSON, TCX and CSV.', group: 'gpx' }`.

## Out of Scope

- FIT (read or write): a later story after an owner decision.
- Separate landing pages per format pair ("kml to gpx", "gpx to csv"); one converter page for now, more if search data says so.
- KML styling, folders, network links, overlays; Shapefile, NMEA, IGC; Google location history (WEB-011).
