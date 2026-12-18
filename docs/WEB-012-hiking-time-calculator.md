# WEB-012: Hiking time calculator

**Epic:** Tools
**Priority:** Should Have
**Status:** New
**Depends on:** WEB-002, WEB-003

## Story

As a hiker planning a day on a trail,
I want to know how long the hike will take from its distance and climb, or straight from a GPX of the route, and when I need to start,
So that I can plan breaks and get back before dark.

## Context

"Hiking time calculator" and "Naismith's rule" are searched year-round. This story adds `/hiking-time-calculator/` with two well-known methods:

- **Naismith's rule with Langmuir's corrections**: walking time from distance plus climb, with descent adjustments.
- **Tobler's hiking function**: a walking speed for each slope, summed along the route.

A visitor can type the distance and climb, or drop a GPX (WEB-003's drop zone and the viewer's `parseGpx`/`tripStats`). With a GPX, Tobler's rule is applied **point by point** along the real profile.

It is the first **calculator** page, so it also builds the small calculator kit that WEB-013 to WEB-015 reuse:

- `src/components/tools/CalcField.astro` — a label, a number input and an optional unit select;
- `src/scripts/calc/form.ts` — reads and validates fields and updates `<output>` elements;
- the rule that **calculators work without JavaScript as reading material**: each one shows a table of common cases, worked out at build time by the same pure module.

This story owns **the hiking time page, the hiking-time logic and the calculator kit**.

Product law: no network requests beyond the site's usual ones (no map in this story). A dropped GPX is read in the browser. Nothing is stored. Results are estimates, and the page says so plainly, with no safety promises.

## Acceptance Criteria

**Inputs**

1. **Distance** (number, 0.1–200, step 0.1) with a unit select **km / mi** (default from `defaultUnits(navigator.language)` as in `format.ts`: imperial → mi). **Total climb** and **Total descent** (number, 0–10,000, step 10) with **m / ft** following the distance unit. **Descent** defaults to the climb value until the visitor edits it (a round trip), and the hint says so: "Same as the climb unless you change it (most hikes end where they start)."
2. **Pace** `GpxSegmented`: **Relaxed** (×1.25 time), **Average** (×1.0, default), **Fit** (×0.85). Hint: "Average is Naismith's 5 km/h on the flat."
3. **Breaks**: select **None**, **5 min every hour** (default), **10 min every hour**, **15 min every hour**, plus **Lunch break** select None / 30 min (default) / 45 min / 60 min.
4. **Start time** (`<input type="time">`, default 08:00).
5. **Or use a GPX file**: a compact WEB-003 `FileDropZone` (title **Drop a GPX of the route**, button **Choose a GPX file**). When read, Distance, Total climb and Total descent are filled from `tripStats` (`distanceMeters`, `elevationGainMeters`, `elevationLossMeters`) and become read-only with the note "From <file title>" and a **Clear file** button. A GPX without elevation fills only Distance and says "This file has no elevation, so enter the climb by hand."
6. Validation: an empty or out-of-range field shows its message under the field (e.g. "Enter a distance between 0.1 and 200 km."), marks it `aria-invalid="true"`, linked with `aria-describedby`, and the results show "—". No alerts and no blocking.

**Results** (live, as the visitor types; an `<output>` region with `aria-live="polite"`, announced at most once per 500 ms)

7. **Naismith** (headline result): moving time = `distance_km / 5 h + climb_m / 600 h`, plus Langmuir for descent: for descent on a **Steepness of the way down** select — **Gentle (5–12°)**: −10 min per 300 m of descent; **Steep (over 12°)**: +10 min per 300 m; **Mixed** (default): no correction. Gentle descent can never make moving time lower than the flat-distance time. Then × pace factor.
8. **Tobler**: speed `6 · e^(−3.5 · |s + 0.05|)` km/h, where `s` is the slope (rise over run). **Without a GPX**: time on the way up = (distance × climb/(climb+descent)) at the up-slope `s = climb / (that distance)`, and likewise down with a negative slope (when climb and descent are 0: flat at 5.04 km/h). **With a GPX**: the sum over consecutive points of `step_distance / tobler(step_slope)`, with slopes taken over a moving window of 50 m of distance (so GPS elevation noise doesn't explode the result), steps with no elevation counted as flat. Then × pace factor.
9. The results show, for each method: **Moving time** ("5 h 40 min", via the viewer's `duration`), **With breaks** (moving time + breaks: one break per **full** hour of moving time, not after the last hour, plus lunch when the moving time is over 3 h), **Back by** (start + with breaks, as a clock time with `Intl.DateTimeFormat` `timeStyle: 'short'`, plus "+1 day" when past midnight).
10. Under the results: "Estimates for a fit adult on a good path. Rough ground, snow, heat, heavy packs and groups take longer. Check the weather and daylight before you go." with a link to the daylight calculator (WEB-015) once it exists. Until then, there's no link (a `TOOLS` lookup decides; no dead link).

**Without JavaScript**

11. The form is inside a `<noscript>`-aware wrapper: without JS, the inputs are hidden and a note says "The calculator needs JavaScript. The table below shows Naismith times for common hikes." The **reference table** (always shown, below the calculator) gives Naismith moving times (Average pace, no breaks) for distances 5, 10, 15, 20, 25 km and climbs 0, 250, 500, 1,000, 1,500 m (metric table), computed at build time with the same `naismithHours` function, with a `<caption>` and `scope` headers. In imperial pages it's the same table. MVP: the table is metric only, with a note "1 km = 0.62 mi, 100 m = 328 ft".

**Quality**

12. Keyboard order follows the visual order; every field has a visible label; focus visible; 44 px targets; 375/1280 px, Night/Paper: no sideways scroll, axe A/AA clean.
13. The results for the worked examples in the Technical Notes are what the unit tests assert, and the page shows the same values for them (e2e fills the form and reads the outputs).

## Technical Notes

- **Logic** `src/lib/calc/hiking.ts` (Tier 1):
  - `naismithHours({ km, climbM })`;
  - `langmuirHours({ descentM, steepness: 'gentle' | 'steep' | 'mixed' })` (signed), and `naismithWithLangmuir(...)` applying the floor from AC 7;
  - `toblerKmh(slope)`;
  - `toblerHoursSimple({ km, climbM, descentM })` (AC 8 without GPX);
  - `toblerHoursProfile(distance: Float64Array, ele: Float32Array, windowM = 50)`;
  - `withBreaks(movingHours, { everyHourMin, lunchMin })`;
  - `backBy(startMinutes, totalHours)` → `{ minutes, nextDay: boolean }`;
  - `PACE_FACTOR = { relaxed: 1.25, average: 1, fit: 0.85 }`.
    Worked examples to test, exactly: 10 km, 600 m climb, no descent correction, Average → Naismith 3 h 0 min; 20 km, 1,200 m climb, 1,200 m descent, Gentle → 6 h − 40 min = 5 h 20 min; 4 km, 0 m, Steep 0 m → 48 min; `toblerKmh(-0.05)` = 6, `toblerKmh(0)` ≈ 5.04, `toblerKmh(0.2)` ≈ 2.50 (to 2 decimals); breaks: 3 h 30 min moving + 5 min/h + 30 min lunch = 3 × 5 + 30 → 4 h 15 min; exactly 3 h 0 min moving → 2 breaks (none after the last hour) + lunch not added (not over 3 h) → 3 h 10 min; 2 h 59 min moving → no lunch; `backBy(08:00, 17.5 h)` → 01:30 next day.
- **Kit** (reused by WEB-013–015):
  - `src/components/tools/CalcField.astro` — props `id`, `label`, `min`, `max`, `step`, `value`, `units?: { value, label }[]`, `hint?`; renders the label, the `<input type="number" inputmode="decimal">`, an optional unit `<select>` (with a visually hidden label "<label> unit"), the hint and an empty error element wired with `aria-describedby`;
  - `src/scripts/calc/form.ts` (Tier 3 wiring) and `src/lib/calc/parse.ts` (Tier 1): `parseNumberInput(raw, locale)` accepts "1,5" in comma-decimal locales and "1,500" as 1500 in dot-decimal ones (decide by `Intl.NumberFormat(locale).formatToParts(1.1)`), returns `{ ok, value } | { ok: false, reason: 'empty' | 'nan' | 'range' }`; `checkRange(value, min, max)`.
- **GPX**: reuse WEB-003's `FileDropZone`/`attachDropZone`/`readBytes` and the viewer's worker (`gpx/worker.ts` → `readGpx`) for stats; for the Tobler profile, extend nothing in the viewer: post the joined distance/elevation arrays from a tiny `src/scripts/calc/gpxProfileWorker.ts` that calls `parseGpx` + a `profileArrays(fixes)` helper (Tier 1, in `hiking.ts`).
- **Page**: `src/pages/hiking-time-calculator.astro` on `ToolPage`; `src/components/tools/HikingTime.astro` + `src/scripts/calc/hiking/page.ts`.
- **Tests**: `tests/calc/hiking.test.ts`, `tests/calc/parse.test.ts`; `e2e/hiking-time-calculator.spec.ts` (worked examples, validation messages, GPX fill with `day-hike.gpx` and `no-elevation.gpx`, no-JS view with `javaScriptEnabled: false`, axe).

## Content and SEO

- URL: `/hiking-time-calculator/`. Title: "Hiking Time Calculator: Naismith and Tobler | Traceata" (54 characters). Description: "Work out how long a hike takes from distance and climb, or from a GPX of the route, with breaks and a back-by time. Naismith and Tobler rules." (142 characters).
- Kicker **Free hiking time calculator**; `h1` **How long will this hike take?**; dek: "Enter the distance and the climb, or drop a GPX of the route, and see your walking time, breaks included, and when you'll be back."
- How-to `h2` **How the hiking time is worked out**: steps **Naismith's rule.** "5 km an hour on the flat, plus an hour for every 600 m of climb." / **Langmuir's corrections.** "Gentle descents are a little faster, steep ones slower." / **Tobler's function.** "A walking speed for every slope, fastest on a slight downhill." / **Your pace and breaks.** "Adjust for how you walk and how often you stop."
- `reference` slot: the AC 11 table, `<caption>` "Naismith walking time, average pace, no breaks".
- Privacy paragraph: "The calculator runs in your browser. A GPX file you drop is read on your device and never uploaded."
- FAQ: "What is Naismith's rule?", "Which is more accurate, Naismith or Tobler?" (they differ; Tobler with a GPX follows the real slopes), "How do I count climb from a map?", "Why does a GPX give a different climb than my map?" (GPS elevation noise; the 3 m filter, as the viewer explains), "Does it work for trail running?" (no; it's for walking), "Is my GPX uploaded?".
- App section: `h2` **Keep the hike, not just the plan**; body: "Traceata, our iPhone app, records your hike on your phone with distance, time and climb, and puts your photos on the route. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Hiking Time Calculator', path: '/hiking-time-calculator/', description })` + FAQ.
- Registry: `TOOLS` `{ id: 'hiking-time-calculator', name: 'Hiking time calculator', summary: 'How long a hike takes, from distance and climb or a GPX.', group: 'plan' }`; nav/footer **Hiking time**.
- Link from `/hiking-journal/` (one sentence in its planning or FAQ content: "Planning a day hike? Try the [hiking time calculator](/hiking-time-calculator/).").

## Out of Scope

- Route planning or a map.
- Weather, terrain types, altitude sickness, pack weight formulas.
- Trail running and Munter's method (could be added later as another method).
- Saving or sharing a calculation.
