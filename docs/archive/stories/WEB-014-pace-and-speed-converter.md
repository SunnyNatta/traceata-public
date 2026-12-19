# WEB-014: Pace and speed converter

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-002, WEB-012

## Story

As a walker, runner, rider or paddler reading speeds in one unit and thinking in another,
I want to convert between pace and speed (min/km, min/mi, km/h, mph, knots, m/s) and work out time, distance or pace from the other two,
So that I can compare my numbers with a guide, a friend's app or a race plan.

## Context

Pace ↔ speed conversion is searched constantly. Traceata's own numbers come in km/h, mph and knots (the viewer's units: metric, imperial, nautical), so the page fits the site. This story adds `/pace-speed-converter/` with two parts:

1. **Converter**: type in any one of six fields and the other five update.
2. **Time, distance, pace**: give any two and get the third.

It reuses WEB-012's calculator kit (`CalcField`, `form.ts`, `parseNumberInput`, the no-JS table rule) and the viewer's `format.ts` (`duration`, speed units).

This story owns **the pace and speed page and its logic**.

Product law: no network requests beyond the site's usual ones. Nothing is stored.

## Acceptance Criteria

**Converter**

1. Seven labelled fields in two groups. **Pace**: **min/km**, **min/mi**, **min/500 m** (rowing and paddling split). **Speed**: **km/h**, **mph**, **knots**, and **m/s** inside a disclosure **More units** (closed by default).
2. Pace fields take `m:ss` or `h:mm:ss` text (`inputmode="numeric"`, pattern hint "e.g. 5:30"), also plain minutes with decimals ("5.5" = 5:30). Speed fields take decimals (locale-aware via `parseNumberInput`).
3. Typing a valid value in any field updates all the others immediately. The field being typed in is never rewritten while it has focus. When it loses focus, it's normalised (e.g. "5.5" → "5:30", "12,50" → "12.5" in an `en` locale).
4. Display precision: pace to the second (`5:30`, `1:05:00` above an hour); km/h, mph, knots to 1 decimal; m/s to 2 decimals; formatted with `Intl.NumberFormat`.
5. Speeds of 0, or paces slower than 99:59 per km, show "—" in the other fields and the note "Too slow to convert." Speeds over 1,000 km/h show "Over 1,000 km/h: that's faster than a passenger plane."
6. **Quick picks** under the converter set every field from a common speed, as buttons: **Walking 5 km/h**, **Brisk walk 6 km/h**, **Easy run 6:00/km**, **Cycling 20 km/h**, **Paddling 6 km/h**, **Motorway 120 km/h**. They're `<button>`s; pressing one announces "Set to <name>." politely.

**Time, distance, pace**

7. Three fields: **Distance** (number with **km / mi / nm** select, plus presets in a select: 5 km, 10 km, Half marathon 21.0975 km, Marathon 42.195 km, 100 km, Custom), **Time** (`h:mm:ss`), **Pace** (`m:ss` with **/km / /mi** select). A radio group **Work out** — **Time** / **Distance** / **Pace** (default **Time**) — makes that field the read-only result.
8. Results update live. The result is shown with the speed too: e.g. Distance 21.0975 km, Pace 5:00 /km → Time **1:45:29** · 12.0 km/h.
9. **Splits** (disclosure **Show splits**): a table of the time at every whole km (or mi) and at the end, for distances up to 200 km (or mi), with `<caption>` "Splits at an even pace" and `scope` headers.

**Without JavaScript**

10. Note as WEB-012 AC 11, and a **reference table** with rows min/km from 3:00 to 12:00 in 30 s steps and columns min/km, min/mi, km/h, mph, built at build time with the same functions.

**Quality**

11. Labels, keyboard, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean. The converter's fields form a `<fieldset>` per group with a `<legend>`.
12. Every conversion round-trips: converting X → unit → X gives back X at display precision (property test over 1,000 random speeds 0.5–300 km/h).

## Technical Notes

- **Logic** `src/lib/calc/pace.ts` (Tier 1):
  - All internal values in **metres per second**. Constants: `KM = 1000`, `MI = 1609.344`, `NM = 1852`, `KNOT = 1852 / 3600`.
  - `fromSpeed(value, unit)`, `toSpeed(mps, unit)` for `kmh | mph | knots | mps`; `fromPace(seconds, per: 'km' | 'mi' | '500m')`, `toPace(mps, per)`.
  - `parseClock(text)` → seconds (`"5:30"` → 330, `"1:05:00"` → 3900, `"5.5"` → 330, `"5:60"` → invalid, `"-1:00"` → invalid); `formatClock(seconds)` → `"5:30"` / `"1:05:00"` (rounding to the nearest second, carrying 60 s).
  - `solve({ distanceM?, timeS?, paceSPerKm? }, target)` → the missing value.
  - `splits(distanceM, paceSPerUnit, unitM)` → `[{ atM, timeS }]`, ending with the exact distance.
  - Worked examples to test, exactly: 6:00/km = 10.0 km/h = 6.2 mph = 9:39/mi; 12 km/h = 5:00/km; 10 knots = 18.5 km/h; 5 km in 25:00 → 5:00/km; marathon at 5:00/km → 3:30:59; half at 5:00/km → 1:45:29; 2:00/500 m = 15.0 km/h.
- **Page**: `src/pages/pace-speed-converter.astro` on `ToolPage`; `src/components/tools/PaceSpeed.astro` + `src/scripts/calc/pace/page.ts` (Tier 3). Keep the "which field was typed last" state in the page script; the logic stays pure.
- **Tests**: `tests/calc/pace.test.ts` (every conversion, the worked examples, parse/format edge cases, solve for each target, splits ends, the round-trip property with a seeded generator); `e2e/pace-speed-converter.spec.ts` (typing in each field updates the others; focus not rewritten; quick picks; solve modes; splits table; no-JS table; axe).

## Content and SEO

- URL: `/pace-speed-converter/`. Title: "Pace and Speed Converter: min/km, mph, km/h | Traceata" (54 characters). Description: "Convert pace and speed between min/km, min/mi, km/h, mph and knots, and work out time, distance or pace from the other two. Free and instant." (141 characters).
- Kicker **Free pace converter**; `h1` **Convert pace and speed.**; dek: "Minutes per kilometre or mile, kilometres or miles an hour, knots: type in one and see the rest. Then work out your time, distance or pace."
- How-to `h2` **How pace and speed relate**: **Pace is time per distance.** "5:00 per km means five minutes for every kilometre." / **Speed is distance per time.** "12 km/h means twelve kilometres in an hour." / **One is the other turned over.** "60 divided by the pace in minutes gives the speed." / **Knots are nautical miles an hour.** "One knot is 1.852 km/h."
- `reference` slot: AC 10 table.
- Privacy paragraph: "The converter runs in your browser. Nothing you type is sent anywhere."
- FAQ: "How do I convert min/km to km/h?", "What is a good walking pace?" (typical ranges, no health claims), "What is a knot?", "How fast is 10 km/h in min/mi?", "What's a 500 m split?".
- App section: `h2` **See your real pace on every trip**; body: "Traceata, our iPhone app, records your walks, rides and paddles with speed, distance and time, and keeps them on your phone with your photos. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Pace and Speed Converter', path: '/pace-speed-converter/', description })` + FAQ.
- Registry: `TOOLS` `{ id: 'pace-speed-converter', name: 'Pace and speed converter', summary: 'Convert min/km, min/mi, km/h, mph and knots, and solve for time.', group: 'plan' }`; nav/footer **Pace converter**.

## Out of Scope

- Race time predictions (Riegel and similar).
- Heart rate zones, training plans.
- Saving or sharing values in the URL.
