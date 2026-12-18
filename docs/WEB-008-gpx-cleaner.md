# WEB-008: GPX cleaner: remove GPS spikes and reduce points

**Epic:** Tools
**Priority:** Should Have
**Status:** New
**Depends on:** WEB-003

## Story

As someone whose GPX track has GPS jumps, a tangle of points from a long stop, or too many points for my device or a website,
I want to remove the spikes and stop clusters and bring the track down to a point count I choose,
So that the track looks right, its distance is believable, and it loads on my GPS unit, without uploading it anywhere.

## Context

Phone and watch tracks often have **spikes**: single points hundreds of metres off, usually in cities, tunnels and canyons. They add phantom distance and a sky-high max speed. Stops leave **clusters** of points around one spot. Older GPS units and some sites limit a track to a number of points, often 500, 2,000 or 10,000.

This story adds `/gpx-cleaner/`. It reuses WEB-003's kit and the viewer's `simplifyIndices` (Ramer–Douglas–Peucker with a shared tolerance raised until the points fit a budget). It adds the cleaning logic in `src/scripts/gpx/clean.ts`.

This story owns **the cleaner page and cleaning logic**. Trimming and privacy zones are WEB-003.

Product law: the file never leaves the device. Only OpenFreeMap tiles are requested. Nothing is stored. The viewer's numbers (`stats.ts`) are not changed by this story: the cleaner shows before/after with the same maths.

## Acceptance Criteria

**Opening**

1. Same drop zone, reading states and errors as WEB-003 ("cleaner" for "trimmer"; "This GPX file has no recorded track to clean.").

**Rules** (each a checkbox with its own count, applied in this order)

2. **Remove GPS spikes**, on by default. A point is a spike when **either**:
   - **Speed rule** (only between points with times): reaching it from the previous **kept** point, and leaving it to the next point, both need a speed above the **activity's limit**, while going straight from the previous kept point to the next point doesn't. **Activity** select, default from `guessScale` like the viewer: **On foot** 30 km/h, **Cycling** 120 km/h, **Driving** 300 km/h, **Boat, snow or air** 1,000 km/h (the viewer's four `SpeedScale`s, with these limits);
   - **Out-and-back rule** (works without times): the point is more than **50 m** from both neighbours, and both of those distances are more than **4 ×** the distance between the neighbours themselves.
     Spikes are found again after each removal, so two spikes in a row are both found (at most 3 passes).
3. **Merge stop clusters**, off by default, with **Radius** select 5 m, 10 m (default), 25 m. A run of consecutive points all within the radius of the run's first point, lasting at least 60 s when times exist (or at least 5 points without times), becomes **one point**: the run's first point, keeping its time and extensions, plus the last point of the run (so the time spent stopped stays in the file). Moving time and the stop's duration don't change.
4. **Remove duplicate points**, on by default: a point with the same lat, lon and time (or same lat and lon, with no times) as the point before it.
5. **Reduce to at most** select, off by default: **500**, **1,000**, **2,000**, **5,000**, **10,000** points. Uses `simplifyIndices(lines, budget)` after the rules above. The first and last point of each segment are always kept. The hint shows the tolerance it needed: "Keeps every turn wider than about <tolerance> m." (`Intl.NumberFormat`, rounded to 1 m, or "<1 m").
6. Waypoints and routes are never changed. A segment never loses its first or last point to the spike rules unless it's an out-and-back spike with a single neighbour beyond 500 m (rule for edges: compare with the one neighbour and the next point after it).

**Before and after**

7. A **Before / After** table shows, for the original and the cleaned track: Points, Distance, Max speed (when times exist), Climb (when elevation exists). Values use the viewer's `tripStats` and the units control. Changes over 1 % are shown in `--gold-ink` with the difference ("−12.4 km").
8. Each rule shows its count next to its checkbox: "<k> spikes", "<k> points in <m> stops", "<k> duplicates"; reduction shows "<before> → <after> points".
9. The preview map draws the cleaned track in gold, removed spikes as `--coral` dots (6 px, with a `--route-casing` ring), and merged stops as hollow gold rings. **Show removed points** (checkbox, on) toggles the dots and rings. Pressing a spike dot shows a popup: "Spike removed · <distance> off the track · <time>".
10. Changing a rule updates the counts, table and map within 300 ms for a 200,000-point file, without blocking the page (heavy work in the worker; the page shows "Updating…" in the summary when it takes over 150 ms).

**Output**

11. **Download cleaned GPX** saves `outputFileName(name, 'cleaned', 'gpx')` written by WEB-003's `writeGpx`. Every kept point keeps its original text values and extensions. `<metadata><bounds>` is updated when present. Creator: "Traceata GPX cleaner (traceata.com)".
12. With every rule off, the output equals the input (as WEB-003 AC 15).

**Quality**

13. Keyboard: all controls, the map's dots (as buttons with names "Spike removed at <time or distance>"), focus visible. 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean, 44 px targets.
14. The fixture with injected spikes gives back its clean distance within 0.5 % after cleaning, and its max speed under the activity's limit.

## Technical Notes

- **Logic** `src/scripts/gpx/clean.ts` (Tier 1), on WEB-003's `trackPoints` arrays (lon, lat, time, segment index):
  - `findSpikes(points, { limitMps, passes = 3 })` → indices; separate `isSpeedSpike` and `isOutAndBack` predicates, each tested on its own, including the segment edge rule (AC 6);
  - `findStops(points, { radius, minSeconds = 60, minPoints = 5 })` → runs `[start, end]`;
  - `findDuplicates(points)`;
  - `cleanMask(points, settings)` → `Uint8Array` keep mask (spikes → duplicates → stops), then `reduceMask(points, mask, budget)` → mask + tolerance in metres. To report the tolerance, extend `simplifyIndices` to also return the final epsilon (`simplifyWithTolerance`), keeping `simplifyIndices`'s signature and output unchanged (its tests stay as they are);
  - `applyMask(doc, mask)` → `GpxDoc` (WEB-003 has the same shape of helper in `trim.ts`; move it to a shared `src/scripts/gpx/mask.ts` rather than copying it).
- **Worker**: WEB-003's `gpxDocWorker.ts` gains `{ type: 'clean', settings }` → `{ mask (Uint8Array, transferred), counts, tolerance, before, after }` and `{ type: 'export-clean', settings }` → `{ text }`.
- **Page**: `src/components/tools/GpxCleaner.astro` + `src/scripts/tools/cleaner/page.ts` (Tier 3).
- **Tests**: `tests/gpx/clean.test.ts` — a straight walk with one 400 m spike (found by both rules), two consecutive spikes (found in two passes), a fast but real stretch on a bike (not a spike with Cycling, a spike with On foot), a U-turn at the end of a pier (not out-and-back: the neighbours are far apart), a 20-minute café stop with 1,200 points (one cluster, duration kept), duplicates with and without times, reduce budgets and the tolerance, mask application keeps segment ends. Fixtures `city-spikes.gpx` (real-looking city walk with 6 spikes), `long-stop.gpx`. `e2e/gpx-cleaner.spec.ts`: counts, before/after table, map toggle, download parsed and checked, axe both themes and widths.

## Content and SEO

- URL: `/gpx-cleaner/`. Title: "GPX Cleaner: Fix GPS Spikes, Reduce Points | Traceata" (53 characters). Description: "Remove GPS spikes and stop clusters from a GPX track and cut it to 500, 2,000 or 10,000 points. Free, in your browser: never uploaded." (134 characters).
- Kicker **Free GPX cleaner**; `h1` **Clean up a GPX track.**; dek: "Remove GPS jumps and the tangle of points from long stops, and bring the track down to the points your device can take. Your file is read here in your browser and never leaves your device."
- How-to `h2` **How to clean a GPX file**: **Pick the file.** / **Check what's removed.** "Spikes show as red dots on the map." / **Reduce if needed.** "Choose a point limit for older GPS units or websites." / **Download.**
- `reference` table **What each rule does** (spikes, stops, duplicates, reduce), in plain words from AC 2–5.
- FAQ: "Is my file uploaded?", "Why does my track have spikes?", "Will cleaning change my distance?", "How many points does my GPS unit take?" (say to check the device's manual; give no model-specific numbers), "Does it keep heart rate data?", "Can it fill in missing elevation?" (no; it would need an elevation service).
- App section: `h2` **Tracks that look right from the start**; body: "Traceata, our iPhone app, records your trips on your phone and keeps them there, with your photos and notes. It imports GPX, KML and FIT files too."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Cleaner', path: '/gpx-cleaner/', description, requirements: 'Requires a browser with WebGL for the map preview' })` + FAQ.
- Registry: `TOOLS` `{ id: 'gpx-cleaner', name: 'GPX cleaner', summary: 'Remove GPS spikes and stop clusters, and reduce the points.', group: 'gpx' }`; nav/footer **GPX cleaner**.

## Out of Scope

- Smoothing positions (moving points) or elevations; elevation from a terrain model.
- Fixing timestamps (shifting times, filling gaps).
- Cleaning planned routes or waypoints.
- Changing how the viewer counts its stats.
