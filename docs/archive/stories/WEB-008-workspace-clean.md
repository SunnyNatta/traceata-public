# WEB-008: Workspace Clean mode: remove GPS spikes and reduce points

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-003

## Story

As someone whose GPX track has GPS jumps, a tangle of points from a long stop, or too many points for my device or a website,
I want to remove the spikes and stop clusters and bring the track down to a point count I choose, right where I'm viewing it,
So that the track looks right, its distance is believable, and it loads on my GPS unit, without uploading it anywhere.

## Context

Phone and watch tracks often have **spikes**: single points hundreds of metres off, usually in cities, tunnels and canyons. They add phantom distance and a sky-high max speed. Stops leave **clusters** of points. Older GPS units and some sites cap a track's point count.

This story adds the **Clean** mode to the GPX workspace (WEB-003) and its landing page `/gpx-cleaner/`. It adds `src/scripts/gpx/clean.ts` and reuses WEB-003's `trackPoints`/`applyMask` and the viewer's `simplifyIndices`. The workspace's View tab already shows the numbers, so after Apply the visitor sees the new distance and max speed in the usual stat card.

This story owns **the Clean mode, cleaning logic and the cleaner landing page**.

Product law: the file never leaves the device. Only OpenFreeMap tiles are requested. Nothing is stored. The viewer's maths (`stats.ts`) is unchanged.

## Acceptance Criteria

**Rules** (checkboxes, each with its count, applied in this order)

1. The **Clean** tab (label **Clean**, hash `#clean`, needs a track) lists the rules below.
2. **Remove GPS spikes** (on by default). A point is a spike when **either**:
   - **Speed rule** (between timed points): reaching it from the previous kept point, and leaving it to the next point, both need a speed above the **activity's limit**, while going straight from the previous kept point to the next doesn't. **Activity** select, default from the viewer's `guessScale`: **On foot** 30 km/h, **Cycling** 120 km/h, **Driving** 300 km/h, **Boat, snow or air** 1,000 km/h;
   - **Out-and-back rule** (no times needed): the point is more than **50 m** from both neighbours, and both those distances are more than **4 ×** the distance between the neighbours.
     Spikes are searched again after removals (at most 3 passes), so two spikes in a row are both found. A segment's first or last point is a spike only by the edge rule: it is more than 500 m from its one neighbour, and that neighbour is within 50 m of the next point.
3. **Merge stop clusters** (off; **Radius** 5, 10 (default) or 25 m): a run of consecutive points all within the radius of the run's first point, lasting at least 60 s with times (at least 5 points without), keeps only its first and last points (time and extensions kept), so the stop's duration stays in the file.
4. **Remove duplicate points** (on): a point with the same lat, lon and time (or lat and lon, without times) as the one before.
5. **Reduce to at most** (off; 500, 1,000, 2,000, 5,000, 10,000 points): `simplifyIndices` after the rules above; segment ends always kept. The hint shows the tolerance used: "Keeps every turn wider than about <n> m." (or "<1 m").
6. Waypoints and routes are never changed.

**Preview**

7. Each rule shows its count: "<k> spikes", "<k> points in <m> stops", "<k> duplicates", "<before> → <after> points".
8. A **Before / After** table: Points, Distance, Max speed (with times), Climb (with elevation), worked out with `tripStats` and the workspace's units. Changes over 1 % are in `--gold-ink` with the difference ("−12.4 km").
9. Overlay: the cleaned track gold; removed spikes as 6 px `--coral` dots with a `--route-casing` ring (WEB-003 overlay `points` of kind `removed`); merged stops as hollow gold rings (kind `stop`). **Show removed points** (checkbox, on) toggles them. Pressing a spike dot opens a popup: "Spike removed · <distance> off the track · <time>". The dots are buttons named "Spike removed at <time or distance>".
10. Changing a rule updates counts, table and overlay within 300 ms for a 200,000-point file. The work runs in the worker, and the summary shows "Updating…" when it takes over 150 ms.
11. With every rule off, or with rules that find nothing, Apply is disabled: "Nothing to clean with these settings."

**Apply**

12. **Apply** makes the cleaned version (step label e.g. "Removed 6 spikes, 412 duplicates"). The View tab then shows the new numbers. Every kept point keeps its original text and extensions.

**Landing page `/gpx-cleaner/`**

13. `ToolPage` with `<GpxWorkspace initialTool="clean" dropTitle="Drop a GPX file to clean" />`.

**Quality**

14. Keyboard, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean.
15. The `city-spikes.gpx` fixture's cleaned distance is within 0.5 % of its known clean distance, and its max speed is under the activity's limit.

## Technical Notes

- **Logic** `src/scripts/gpx/clean.ts` (Tier 1): `isSpeedSpike`, `isOutAndBack`, `isEdgeSpike`, `findSpikes(points, { limitMps, passes = 3 })`, `findStops(points, { radius, minSeconds = 60, minPoints = 5 })`, `findDuplicates`, `cleanMask(points, settings)`, `reduceMask(points, mask, budget)` → mask + tolerance, `beforeAfter(...)`, `cleanLabel(counts)`. To report the tolerance, add `simplifyWithTolerance(lines, budget)` to `simplify.ts`, returning `{ indices, epsilon }`. `simplifyIndices` keeps its signature and output (its tests unchanged) and calls it.
- **Worker**: `clean {settings}` → `{ mask (transferred), counts, tolerance, before, after, removed points for the overlay }`; the `apply` handler for `clean` uses `applyMask(doc, mask, { splitOnGaps: false })`.
- **Mode UI** `src/scripts/workspace/modes/clean.ts` (Tier 3); register `clean` with `landing: 'gpx-cleaner'`, verb "clean".
- **Tests**: `tests/gpx/clean.test.ts` — a straight walk with one 400 m spike (both rules), two consecutive spikes (two passes), a fast real bike stretch (not a spike for Cycling, a spike for On foot), a pier U-turn (not out-and-back), edge spikes, a 20-minute café stop of 1,200 points (one cluster, duration kept), duplicates with and without times, reduce budgets and tolerance. Fixtures `city-spikes.gpx`, `long-stop.gpx`. `e2e/workspace-clean.spec.ts`: counts, table, toggle, Apply → View numbers change, Download parsed, Undo, landing page, axe both themes and widths.

## Content and SEO

- `/gpx-viewer/`: add Clean to the how-to step 5 and FAQ; description stays ≤ 160.
- **Landing** URL: `/gpx-cleaner/`. Title: "GPX Cleaner: Fix GPS Spikes, Reduce Points | Traceata" (53 characters). Description: "Remove GPS spikes and stop clusters from a GPX track and cut it to 500, 2,000 or 10,000 points. Free, in your browser: never uploaded." (134 characters).
- Kicker **Free GPX cleaner**; `h1` **Clean up a GPX track.**; dek: "Remove GPS jumps and the tangle of points from long stops, and bring the track down to the points your device can take. Your file is read here in your browser and never leaves your device."
- How-to `h2` **How to clean a GPX file**: **Pick the file.** / **Check what's removed.** "Spikes show as red dots on the map." / **Reduce if needed.** "Choose a point limit for older GPS units or websites." / **Apply and download.**
- `reference` slot table **What each rule does**, in plain words from AC 2–5.
- FAQ: "Is my file uploaded?", "Why does my track have spikes?", "Will cleaning change my distance?", "How many points does my GPS unit take?" (check the device's manual; no model numbers), "Does it keep heart rate data?", "Can it fill in missing elevation?" (no; it would need an elevation service).
- App section: `h2` **Tracks that look right from the start**; body: "Traceata, our iPhone app, records your trips on your phone and keeps them there, with your photos and notes. It imports GPX, KML and FIT files too."
- JSON-LD: `toolJsonLd({ name: 'Traceata GPX Cleaner', path: '/gpx-cleaner/', description, requirements: 'Requires a browser with WebGL for the map' })` + FAQ.
- Registry: `PAGES` nav/footer **GPX cleaner**; `TOOLS` `{ id: 'gpx-cleaner', name: 'GPX cleaner', summary: 'Remove GPS spikes and stop clusters, and reduce the points.', group: 'gpx' }`.

## Out of Scope

- Smoothing positions or elevations; elevation from a terrain model.
- Fixing timestamps.
- Cleaning planned routes or waypoints.
