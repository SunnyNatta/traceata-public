# WEB-006: Photo location viewer and remover

**Epic:** Tools
**Priority:** Must Have
**Status:** Completed
**Depends on:** WEB-002, WEB-003, WEB-005

## Story

As someone about to post or send travel photos,
I want to see which photos carry the place they were taken, and remove that location (or all hidden data) from copies of them,
So that I don't give away my home, my hotel or where my kids go to school, and I don't have to upload my photos to a stranger's site to check.

## Context

Phone cameras write the GPS position into each photo's EXIF data. Some social networks remove it, but email, messengers that send "files", cloud links, marketplaces and forums often don't. Online EXIF removers upload the photos. This tool reads and cleans the photos in the browser, and **never re-encodes the image**: the pixels are copied byte for byte, so there is no quality loss.

This story adds `/photo-location-remover/` and builds the **JPEG metadata kit** that WEB-010 (photos on the track) and WEB-016 (geotagging) reuse:

- `src/scripts/photos/jpeg.ts` — JPEG segment reader and writer;
- `src/scripts/photos/exif.ts` — a TIFF/EXIF reader (location, date taken, camera, orientation, embedded thumbnail), with in-place GPS removal and a minimal-EXIF builder.

It reuses WEB-003's `FileDropZone`, `attachDropZone`, `downloadBlob`, `outputFileName` and MapLibre loader (`src/scripts/map/maplibre.ts`), and WEB-005's `zipStore`. It also builds **`createPreviewMap`**, a small map for tools outside the GPX workspace, which WEB-013 and WEB-015 reuse. The workspace has its own map.

This story owns **the photo location page and the JPEG/EXIF kit**. Writing a location into photos is WEB-016.

Product law: photos never leave the device. The map is **opt-in** (AC 9), because map tiles for the area a photo was taken in tell the tile server roughly where the visitor's photos are from. Nothing is stored.

## Acceptance Criteria

**Adding photos**

1. The drop zone reads **Drop photos here** with the button **Choose photos**, `accept="image/jpeg,.jpg,.jpeg"`, `multiple`, and the fine print "Your photos are read in this browser. They are never uploaded, and the pictures themselves are never changed." **Add more photos** adds to the list.
2. Limits: 500 photos per visit, 50 MB per photo. Over the limit: "Only 500 photos can be checked at once. <n> photos were not added." / "<name> is larger than 50 MB and was not added."
3. To list photos fast, only the **first 256 KB** of each file is read (`file.slice(0, 262144)`), which holds the EXIF block of every camera and phone tested (AC 21). The whole file is read only when a cleaned copy is made.
4. Unsupported files are listed with a note and can't be cleaned:
   - HEIC/HEIF (detected from the `ftyp` brand `heic`, `heix`, `hevc`, `mif1`): "HEIC photos can't be read yet. Share or export them as JPEG (on iPhone: Settings › Camera › Formats › Most Compatible, or share from Photos)."
   - PNG, WebP, GIF, anything else: "Only JPEG photos are supported for now."
   - A JPEG whose segments can't be read: "This photo couldn't be read. It may be damaged."

**The list**

5. A summary at the top reads "**<k> of <n> photos** show where they were taken." (or "None of these <n> photos show where they were taken." with a check icon, in `--gold-ink`).
6. Each photo is a row: a 64 × 64 px thumbnail (AC 7), the file name, the date taken, the camera ("Apple iPhone 15 Pro"), and the **location** column:
   - with GPS: the coordinates as `48.85837° N, 2.29448° E` (5 decimals, hemisphere letters, `Intl.NumberFormat`), the altitude when present ("35 m" or "115 ft" by the units control), and the badge **Location** in `--coral-ink` on `--coral` at 15 %;
   - without GPS: "No location" in `--ink-muted`.
     Rows with a location come first, then those without, each group in date-taken order (oldest first; no date → after, by name).
7. The thumbnail is the photo's **embedded EXIF thumbnail** (IFD1 `JPEGInterchangeFormat` / `JPEGInterchangeFormatLength`) when present, turned by the photo's EXIF Orientation (CSS transform from `orientationTransform(orientation)`). Otherwise it's the photo itself via an object URL (`<img loading="lazy" decoding="async">`, `object-fit: cover`), which the browser orients by itself. Every thumbnail has `alt=""`: the row's name and text carry the meaning. Object URLs are revoked when the list is cleared or the page hides.
8. The date taken comes from `DateTimeOriginal` (else `DateTimeDigitized`, else `DateTime`), shown with `Intl.DateTimeFormat` (date and time, `timeStyle: 'short'`). When `OffsetTimeOriginal` exists, the time is shown in that offset with its label ("14:05 UTC+02:00"); otherwise it is shown as written, without an offset.

**Map (opt-in)**

9. A button **Show photos on a map** appears when at least one photo has a location, with the hint "Loads map tiles from OpenFreeMap for the places your photos were taken." Only after it is pressed is MapLibre loaded and the map shown (360 px tall below 1024 px, 520 px from 1024 px), framing every located photo. Each photo is a round 36 px pin showing its thumbnail with a 2 px `--route-casing` ring; pressing a pin (or its list row's **Show on map** link) opens a popup with the thumbnail, name, date and coordinates, and highlights the row. Pins closer than 24 px cluster into a gold count bubble that zooms in when pressed. **Hide map** removes the map.

**Cleaning**

10. **What to remove** is a `GpxSegmented` radio group, default **Location only**:
    - **Location only** — removes GPS data and location written elsewhere in the file (AC 12). Keeps date, camera, lens, exposure and orientation. Hint: "The safest choice for sharing that keeps your photo details."
    - **All hidden data** — removes all EXIF, XMP, IPTC and comments, and keeps only what the picture needs to look the same: the colour profile, the JFIF/Adobe colour markers, and the orientation. Hint: "Also removes the date, camera and everything else."
11. Each row with a location has a checkbox (checked by default, labelled "Include <name>"); rows without a location are unchecked by default, but can be checked for **All hidden data**. The action button reads **Download 1 cleaned photo** / **Download <k> cleaned photos**, with the count of checked rows.
12. **Location only** writes a copy in which:
    - every entry of the GPS IFD is gone: the GPS IFD's entry count and next-IFD offset are set to 0, and all bytes it used (its entries and their out-of-line values) are set to 0, **in place**, so no other offset in the file moves;
    - every XMP block (APP1 `http://ns.adobe.com/xap/1.0/` and extended XMP APP1 `http://ns.adobe.com/xmp/extension/`) is removed (XMP can hold `exif:GPSLatitude` and place names);
    - every Photoshop IRB/IPTC block (APP13 `Photoshop 3.0`) is removed (IPTC can hold city, region and country);
    - everything else, including the image data after SOS, is byte-identical to the original.
13. **All hidden data** writes a copy with: SOI; the original APP0 (JFIF) if any; every APP2 `ICC_PROFILE` segment in order; APP14 `Adobe` if any; a new minimal EXIF APP1 holding only `Orientation` **if** the original orientation is not 1; then every remaining segment from the first DQT onwards (DQT, SOF, DHT, DRI, SOS and the image data), byte-identical. COM, APP1–APP15 others, and everything else are left out.
14. File names: one photo downloads as the **original file name** (the copy replaces nothing on disk; browsers add "(1)" if needed). Several photos download as `photos-without-location.zip` (Location only) or `photos-without-metadata.zip` (All hidden data) via `zipStore`, with original names (duplicates get " (2)", " (3)" before the extension). Total over 1 GB: "These photos add up to more than 1 GB. Uncheck some to download them in smaller batches." and the button is disabled.
15. Where `navigator.canShare({ files })` is true (iPhone, iPad, Android), a second button **Save or share…** opens the system share sheet with the cleaned files (so they can be saved back to Photos), limited to 50 files at a time ("Share up to 50 photos at once." otherwise).
16. After cleaning, each cleaned row shows **Cleaned** and the summary adds "<k> cleaned copies made. Your original photos aren't changed."
17. Reading a cleaned copy back with `exif.ts` finds **no** GPS position, and a pixel comparison of the original and the copy (decode both with `createImageBitmap`, draw to canvases, compare `getImageData`) is identical (e2e, on three fixtures).

**Quality**

18. Keyboard: drop zone, rows' checkboxes and links, map toggle, pins (MapLibre markers as `<button>`s with the accessible name "<name>, taken <date>"), options and buttons; focus visible.
19. 375 px: rows show thumbnail, name and the location badge on the first line, details on the second; no sideways scroll at 375 and 1280 px, Night and Paper; axe A/AA clean; 44 px targets.
20. 300 photos of 5 MB each are listed in under 4 s on the e2e desktop project (only 256 KB of each is read), and the page has no long task over 200 ms while listing.
21. **Device check (manual, written into the PR):** photos from an iPhone (JPEG "Most Compatible"), an Android phone, a Sony or Canon camera and a Google Takeout export are listed with the right location, date and orientation, and their cleaned copies show no location in macOS Preview's GPS tab and in `exiftool -gps:all`. Also record, on iPhone Safari, whether photos picked from the Photos library (not Files) arrive as JPEG and whether they still carry GPS. Put the answer in the FAQ "Do photos I pick on iPhone still have their location?" in the same PR.

## Technical Notes

### `src/scripts/photos/jpeg.ts` (Tier 1)

- `readSegments(bytes: Uint8Array): JpegResult` → `{ ok: true, segments: { marker: number; start: number; length: number; id: string | null }[], scanStart: number }` or `{ ok: false, reason: 'not-jpeg' | 'damaged' }`. Walk from SOI (`FFD8`), each segment `FF xx` with a 2-byte big-endian length (which counts itself). Skip fill bytes `FF FF`. Stop at SOS (`FFDA`): everything from there to the end is "scan" data, kept as one block. Markers without length: `D0`–`D7`, `01`. `id` is the APPn identifier string (`Exif\0\0`, `http://ns.adobe.com/xap/1.0/\0`, `ICC_PROFILE\0`, `Photoshop 3.0\0`, `Adobe`, `JFIF\0`).
- `sniffFormat(head: Uint8Array)` → `'jpeg' | 'heic' | 'png' | 'webp' | 'gif' | 'other'` from magic bytes (`FFD8FF`; `....ftyp` + brand; `89 50 4E 47`; `RIFF....WEBP`; `GIF8`).
- `writeJpeg(parts: Uint8Array[])` joins parts into the output.

### `src/scripts/photos/exif.ts` (Tier 1)

- `readExif(app1Payload: Uint8Array)` (payload after `Exif\0\0`) → `{ littleEndian, ifd0, exif, gps, ifd1 }` where each IFD is a map `tag → { type, count, valueOffset, value }`; read through a `DataView` with the TIFF header's byte order (`II` = little, `MM` = big; magic 42). Guard every offset against the payload length (a damaged file must give `damaged`, never throw an unhandled error or loop: track visited IFD offsets).
- Types: BYTE 1, ASCII 2, SHORT 3, LONG 4, RATIONAL 5, SBYTE 6, UNDEFINED 7, SSHORT 8, SLONG 9, SRATIONAL 10; sizes 1, 1, 2, 4, 8, 1, 1, 2, 4, 8; values of 4 bytes or fewer are inline.
- Tags: IFD0 `0x010F` Make, `0x0110` Model, `0x0112` Orientation, `0x0132` DateTime, `0x8769` Exif IFD pointer, `0x8825` GPS IFD pointer; Exif IFD `0x9003` DateTimeOriginal, `0x9004` DateTimeDigitized, `0x9011` OffsetTimeOriginal; GPS IFD `0x0001` LatitudeRef, `0x0002` Latitude (3 RATIONAL), `0x0003` LongitudeRef, `0x0004` Longitude, `0x0005` AltitudeRef (BYTE, 1 = below sea level), `0x0006` Altitude; IFD1 `0x0201`/`0x0202` thumbnail offset/length.
- `photoInfo(bytes)` → `{ format, location: { lat, lon, altitude: number | null } | null, taken: { text, offsetMinutes: number | null } | null, camera: string | null, orientation: 1..8, thumbnail: { start, length } | null }`. A position with a 0/0 denominator, out of range, or exactly 0,0 counts as **no location** (some cameras write zeros).
- `stripGps(bytes): Uint8Array` — copy of the file; inside the Exif APP1, zero the GPS IFD as AC 12 says (the IFD's `2 + 12·n + 4` bytes, then every out-of-line value it pointed to); then drop XMP and APP13 segments. Leave the IFD0 pointer to the (now empty) GPS IFD: an empty IFD is valid TIFF.
- `minimalExif(orientation, littleEndian)` → an APP1 payload: `Exif\0\0`, TIFF header, IFD0 with one SHORT entry `0x0112`, next IFD 0.
- `stripAll(bytes)` per AC 13.
- `orientationTransform(o)` → CSS transform for 1–8 (e.g. 6 → `rotate(90deg)`, 8 → `rotate(-90deg)`, 3 → `rotate(180deg)`, 2 → `scaleX(-1)`, 5 → `rotate(90deg) scaleX(-1)`, 7 → `rotate(-90deg) scaleX(-1)`).
- `formatCoordinate(lat, lon, locale)` → `48.85837° N, 2.29448° E`.

### Page

- `src/components/tools/PhotoLocations.astro` + `src/scripts/tools/photos/page.ts` (Tier 3). Read heads in a small pool (4 at a time) with `file.slice(0, 262144).arrayBuffer()`, then `photoInfo` on the main thread (fast: no image decoding). Build rows with `createElement` and `textContent` (file names and EXIF strings are untrusted).
- Cleaning runs in `src/scripts/tools/photos/worker.ts` (Tier 3), one file at a time (`file.arrayBuffer()` transferred in, cleaned bytes transferred out), so a 50 MB photo doesn't block the page.
- **Preview map** `src/scripts/tools/previewMap.ts` (Tier 3): `createPreviewMap(container, { reducedMotion })` → `{ setLines(lines), setPins(pins), setMarkers(start, finish), onPress(handler), fit(bounds), destroy() }`, on `loadMapLibre`/`webglWorks` from `src/scripts/map/maplibre.ts`, with the viewer's theme switching (`setStyle`, then re-add sources and layers), `cooperativeGestures: true`, colours read via `ui/palette.ts`, and the viewer's no-WebGL note.
- Map pins: `createPreviewMap` plus `maplibregl.Marker` elements; clustering via a GeoJSON source with `cluster: true` and a symbol layer for counts.

### Tests

- Fixtures in `tests/fixtures/photos/` (small, made with a script `tests/fixtures/photos/make.mjs` from a 64 × 48 px base JPEG, committed together with the script): `gps-le.jpg` (little-endian, GPS N/E, altitude), `gps-be.jpg` (big-endian, S/W, below sea level), `no-gps.jpg`, `gps-zero.jpg` (0,0), `orientation-6.jpg`, `xmp-gps.jpg` (GPS only in XMP), `iptc-city.jpg`, `icc-p3.jpg` (Display P3 profile), `thumbnail.jpg` (IFD1 thumbnail), `damaged-ifd-loop.jpg` (IFD pointing at itself), `truncated.jpg`, `photo.heic` (header only), `photo.png`. Write the GPS/XMP/IPTC blocks with the test's own builder, so no external tool is needed to create them.
- `tests/photos/jpeg.test.ts`, `tests/photos/exif.test.ts`: every tag read in both byte orders; rationals → decimal degrees with refs; zero and bad positions; IFD loop and out-of-bounds offsets give `damaged`; `stripGps` leaves every byte outside the GPS IFD, XMP and APP13 unchanged (compare arrays with those ranges masked); `stripAll` keeps ICC, APP0, APP14 and scan bytes, adds orientation only when not 1; `orientationTransform` for 1–8; `formatCoordinate` hemispheres and rounding.
- `e2e/photo-location-remover.spec.ts`: add fixtures; summary count; ordering; map stays unloaded until the button (no MapLibre or tile requests before); clean both ways and read the downloads back; ZIP contents; unsupported files' notes; pixel identity (AC 17); axe both themes and widths.

## Content and SEO

- URL: `/photo-location-remover/`. Title: "Remove Location From Photos, Free and Private | Traceata" (56 characters). Description: "See which photos show where they were taken and remove the GPS location before you share them. In your browser: photos are never uploaded." (138 characters).
- Kicker **Free photo location remover**; `h1` **See where a photo was taken, and remove it.**; dek: "Phones write the place into every photo. Check your photos before you post or send them, and make copies without the location. Your photos are read here in your browser and never leave your device."
- How-to `h2` **How to remove location from photos**: **Add the photos.** "Drop JPEG photos above, or choose them." / **See which ones give you away.** "Photos with a location are listed first. Open the map to see the places." / **Choose what to remove.** "Location only keeps the date and camera; All hidden data removes everything." / **Download the copies.** "Your originals aren't changed. On iPhone, Save or share puts the copies back in Photos."
- Privacy paragraphs: "Your photos are read in your browser. They are never uploaded, stored or sent anywhere." / "The pictures are copied exactly: nothing is re-compressed, so there's no loss of quality." / "The map is off until you open it. When you do, your browser loads map tiles from OpenFreeMap for the places your photos were taken. The tile server sees those areas, never your photos."
- FAQ: "Are my photos uploaded?", "Does removing the location lower the quality?", "Do Instagram, WhatsApp and others remove the location anyway?" (answer carefully, without claims about other services' current behaviour beyond "some do, some don't; files sent as documents, by email or as cloud links usually keep it"), "Do photos I pick on iPhone still have their location?" (from AC 21's device check), "Can it read HEIC photos?" (not yet), "What else is in a photo's hidden data?".
- App section: `h2` **Photos on the route, kept private**; body: "Traceata, our iPhone app, puts the photos you took on the route of each trip, and keeps them on your phone. Nothing is uploaded, and you decide what to share."
- JSON-LD: `toolJsonLd({ name: 'Traceata Photo Location Remover', path: '/photo-location-remover/', description })` + FAQ.
- Registry: `TOOLS` `{ id: 'photo-location-remover', name: 'Photo location remover', summary: 'See where your photos were taken and remove the location.', group: 'photos', featured: true }`; nav/footer **Photo locations**; menu label **Remove location from photos**.
- Privacy page: the `#map-tiles` paragraph (as reworded in WEB-003) gets: "The photo location tool loads map tiles only when you open its map."

## Out of Scope

- HEIC, PNG, WebP, RAW and video files.
- Editing a location (moving a pin); writing one from a track (WEB-016).
- Blurring faces, or anything else that changes pixels.
- Reverse geocoding (place names from coordinates): it needs a third-party service.
- Reading location from file names or sidecar files.
