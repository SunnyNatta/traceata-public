# WEB-015: Daylight calculator: sunrise, sunset and "back before dark"

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-002, WEB-003, WEB-006, WEB-012, WEB-014

## Story

As someone planning a hike, ride or paddle somewhere and on a date of my choosing,
I want to see sunrise, sunset, twilight and golden hour for that place and day, and whether I'll be back before dark,
So that I start early enough, and don't end up on a trail or a road in the dark.

## Context

Sunrise and sunset times are easy to find for a city today. They're harder to find for a trailhead next October, with twilight, and checked against a plan. This story adds `/daylight-calculator/`. It works the Sun's position out **on the device** with the NOAA solar equations (after Jean Meeus), so no weather or astronomy service is called.

The place comes from: coordinates typed in; a press on a map (OpenFreeMap tiles, already on the privacy page); the start of a dropped GPX (WEB-003's drop zone); or **Use my location** (the browser's Geolocation API, which stays on the device).

**Time zones:** a browser can't tell a place's time zone from its coordinates without a large zone-boundary dataset. So times are shown in a **time zone the visitor picks**: the device's own by default, any IANA zone from `Intl.supportedValuesOf('timeZone')`, or the offset a dropped GPX names. The page says this clearly instead of guessing.

It reuses WEB-012's calculator kit and, for the "back before dark" check, links to WEB-012's numbers (the visitor can paste the hike time).

This story owns **the daylight page and the solar logic**.

Product law: the location never leaves the device. Geolocation is asked only when the visitor presses the button. Map tiles load only when the visitor opens the map (opt-in, as WEB-006). Nothing is stored.

## Acceptance Criteria

**Place**

1. **Latitude** and **Longitude** fields (decimal degrees, −90…90 and −180…180; also accepting "48.8584 N", "2° 17′ 40″ E" and "48°51'30\"N" forms via `parseCoordinate`). Default: empty, with the results showing "Choose a place to see daylight times."
2. **Use my location** button: calls `navigator.geolocation.getCurrentPosition` with `{ enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }`, fills the fields rounded to 3 decimals (about 100 m, enough for sun times), and sets the time zone to the device's. Errors: denied → "Location access was not allowed. Type the coordinates or pick the place on the map."; unavailable/timeout → "Your location couldn't be found. Type the coordinates or pick the place on the map." The button is hidden when `navigator.geolocation` is missing.
3. **Pick on a map** button with the hint "Loads map tiles from OpenFreeMap." Opens a map (via WEB-006's `createPreviewMap`) centred on the current coordinates or the world; pressing the map sets the place and drops a gold pin; an `Escape`/**Done** closes it. Keyboard path: the coordinate fields remain the keyboard way to set the place (the map is an extra).
4. **From a GPX**: a compact drop zone **Drop a GPX to use its start** fills the coordinates with the first point, the date with its first point's date (when timed), and the time zone with the file's offset (shown as "UTC+02:00 (from the file)").

**Date and zone**

5. **Date** (`<input type="date">`, default today on the device).
6. **Time zone** select: first "This device (Europe/Berlin)", then "From the file (UTC+02:00)" when a GPX gave one, then every `Intl.supportedValuesOf('timeZone')` zone grouped by region (`optgroup` by the part before `/`), then "UTC". Hint: "Times are shown in this zone. Pick the zone of the place you're going to."
7. **Zone sanity hint**: when the chosen zone's offset differs from the place's **solar offset** (longitude ÷ 15 hours) by more than 3 hours, show "This time zone looks far from the place. Is it the right one?" (Not an error. Spain and western China are real, legitimate cases of big differences.)

**Results**

8. For the place and date, in the chosen zone (`Intl.DateTimeFormat` with `timeZone`, `timeStyle: 'short'`):
   - **Sunrise**, **Sunset**, **Day length** ("10 h 42 min"), **Solar noon**;
   - **Civil twilight** (Sun 6° below the horizon): "First light 07:02 · Last light 18:51" (a headline for planning: "light enough to walk without a torch");
   - **Nautical twilight** (12°) and **Astronomical twilight** (18°) in a disclosure **More twilight times**;
   - **Golden hour**: Sun between −4° and +6° in the morning and evening ("Morning 07:08–07:52 · Evening 17:59–18:44"); **Blue hour**: −6° to −4°.
     Events on the next or previous local day are marked "(next day)" / "(previous day)".
9. **Polar cases**: when the Sun stays up all day: "The sun doesn't set on this day (midnight sun)." and Day length "24 h"; when it stays down: "The sun doesn't rise on this day (polar night)." plus whichever twilight still happens; each twilight that doesn't happen shows "Doesn't happen on this day".
10. A **day bar** (SVG, full width, 48 px): 24 hours of the local day, with night (`--navy`), astronomical/nautical/civil twilight bands in rising shades, daylight in `--gold-soft`, and tick labels every 6 hours. It is `aria-hidden`: the same facts are in the text results.

**Back before dark**

11. A section **Will I be back before dark?** with **Start time** (time input) and **Duration** (`h:mm`, from WEB-014's `parseClock`). It answers, live:
    - "Back at 17:40, 1 h 11 min before last light (18:51)." in `--gold-ink`; or
    - "Back at 19:20, 29 min after last light. Start by 08:31 to be back with light." in `--coral-ink`.
      "Last light" is the end of civil twilight. The link "Work out your hike time" goes to the hiking time calculator (WEB-012).
12. The **year view** (disclosure **Sunrise and sunset through the year**): a table of the 1st and 15th of each month for the place and zone (sunrise, sunset, day length), built in the browser with the same functions; `<caption>` and `scope` headers.

**Without JavaScript**

13. Note as WEB-012 AC 11, and a build-time **reference table**: day length on the 21st of each month for latitudes 0°, 20°, 40°, 50°, 60° and 70° N (a solstice/equinox overview), with a `<caption>` that says it's for the Northern Hemisphere ("In the south, swap the months: June ↔ December.").

**Quality**

14. Accuracy: sunrise and sunset within **±1 minute** of the NOAA calculator for the test cases in the Technical Notes, for latitudes up to ±65°; within ±5 minutes up to ±72° (refraction near the poles makes exact times uncertain; the FAQ says so).
15. Labels, keyboard, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean. The map and geolocation are never required.
16. No request is made to any server for the calculation (e2e checks the network log: none besides the usual and, only after **Pick on a map**, tiles).

## Technical Notes

- **Logic** `src/lib/calc/sun.ts` (Tier 1), NOAA's spreadsheet equations (Meeus):
  - `julianDay(utcMs)`, `julianCentury(jd)`;
  - `sunPosition(utcMs, lat, lon)` → `{ elevationDeg, azimuthDeg }` (geometric mean longitude/anomaly, equation of centre, apparent longitude, obliquity correction, declination, equation of time, hour angle; refraction correction for elevation as NOAA does);
  - `solarNoon(dateLocalMidnightUtcMs, lon)`;
  - `timeAtElevation(date, lat, lon, elevationDeg, rising: boolean)` → UTC ms | `null`, solved by iterating the hour-angle formula twice around the first estimate (the classic sunrise uses −0.833° for refraction and the solar disc's radius);
  - `dayTimes(dateIso, lat, lon, zone)` → every event of AC 8, with `null` for events that don't happen and a `polar: 'day' | 'night' | null` flag. "The local date" is computed in the chosen zone: find the UTC instant of local midnight for `dateIso` in `zone` with `Intl.DateTimeFormat(…, { timeZone }).formatToParts` (two-pass offset search; test across DST start/end days in Europe/Berlin and America/New_York).
  - `parseCoordinate(text, axis: 'lat' | 'lon')` (decimal, hemisphere letters, D° M′ S″ with ASCII or typographic marks) → number | null.
  - `backBeforeDark({ start, durationMin, lastLight })` → `{ backAt, marginMin, latestStart }`.
  - `solarOffsetHours(lon)`, `zoneLooksWrong(zoneOffsetMin, lon)`.
- **Test cases** (`tests/calc/sun.test.ts`), compared with values from the NOAA Solar Calculator, looked up by the implementer once and written into the test with their source and date: London 2026-06-21, Quito 2026-03-20, Sydney 2026-12-21, Reykjavík 2026-12-21, Tromsø 2026-06-21 (midnight sun) and 2026-12-21 (polar night with civil twilight), Longyearbyen 2026-01-15 (no civil twilight), Honolulu, a date-line place (Suva) in Pacific/Fiji, and a DST day in Berlin. Plus `parseCoordinate` forms, `backBeforeDark` both outcomes and the "next day" mark.
- **Page**: `src/pages/daylight-calculator.astro` on `ToolPage`; `src/components/tools/Daylight.astro` + `src/scripts/calc/daylight/page.ts` (Tier 3). The zone list is built at run time from `Intl.supportedValuesOf` (with a short fallback list of 40 common zones when it's missing).
- **E2E** `e2e/daylight-calculator.spec.ts`: typed coordinates and date give the tested times; `context.grantPermissions(['geolocation'])` + `setGeolocation` fills the place; denied permission shows its message; GPX start fills place, date and zone; polar cases; back-before-dark both outcomes; no tile requests until **Pick on a map**; no-JS table; axe both themes and widths.

## Content and SEO

- URL: `/daylight-calculator/`. Title: "Sunrise, Sunset and Daylight Calculator | Traceata" (50 characters). Description: "Sunrise, sunset, twilight and golden hour for any place and date, and whether you'll be back before dark. Worked out on your device." (132 characters).
- Kicker **Free daylight calculator**; `h1` **Will you be back before dark?**; dek: "Pick a place and a date to see sunrise, sunset, twilight and golden hour, then check your plan against the last light. Everything is worked out on your device."
- How-to `h2` **How to plan with daylight**: **Choose the place.** "Type coordinates, pick it on the map, use your location or drop a GPX." / **Choose the date and time zone.** / **Read the light.** "Last light is the end of civil twilight: after it, you need a torch." / **Check your plan.** "Enter your start time and how long you'll be out."
- `reference` slot: the AC 13 table.
- Privacy paragraph: "Sun times are worked out in your browser; no service is asked. Your location, if you share it, stays on your device. The map is off until you open it; then your browser loads tiles from OpenFreeMap."
- FAQ: "What is civil twilight?", "What's the difference between golden hour and blue hour?", "Why do I have to choose a time zone?", "How accurate are the times?" (AC 14 in plain words; mountains and valleys block the low sun), "Is my location sent anywhere?", "What happens near the poles?".
- App section: `h2` **Keep the day you planned**; body: "Traceata, our iPhone app, records your trip on your phone with its route, times and photos, and keeps it there. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Daylight Calculator', path: '/daylight-calculator/', description })` + FAQ.
- Registry: `TOOLS` `{ id: 'daylight-calculator', name: 'Daylight calculator', summary: 'Sunrise, sunset and twilight, and back before dark.', group: 'plan' }`; nav/footer **Daylight**.
- WEB-012's daylight link (its AC 10) appears once this page is in `TOOLS`.
- Privacy page: the tools paragraph adds "The daylight calculator can use your device's location if you ask it to; the location stays on your device."

## Out of Scope

- Moonrise, moon phase, weather, cloud cover.
- Working out a place's time zone from its coordinates (needs a zone-boundary dataset; maybe later).
- Terrain shading (the sun setting behind a mountain).
- Calendar export of the times.
