# WEB-013: Motorcycle fuel range calculator

**Epic:** Tools
**Priority:** Should Have
**Status:** Completed
**Depends on:** WEB-002, WEB-003, WEB-006, WEB-012

## Story

As a rider planning a long ride or a trip through empty country,
I want to know how far my tank takes me, and where on my route I need to fill up,
So that I don't run dry between fuel stations.

## Context

Riders plan fuel stops on remote roads (Iceland, the Alps' high passes, the American West, Patagonia). This story adds `/motorcycle-fuel-range-calculator/`: tank size, consumption and reserve give the range, and a GPX route gives the refuel points along the way. The maths works for any vehicle, but the page speaks to riders, who are a core Traceata audience (`/motorcycle-ride-tracker/`).

It reuses WEB-012's calculator kit (`CalcField`, `form.ts`, `parseNumberInput`, the no-JS reference table rule) and, for the route, WEB-003's drop zone and document model, and WEB-006's `createPreviewMap`. It is not a workspace mode: the visitor plans with numbers first, and the route file is optional.

This story owns **the fuel range page and fuel logic**.

Product law: the GPX is read in the browser. The map (only after a GPX is dropped) loads OpenFreeMap tiles, as on every tool with a map. Nothing is stored. The page gives estimates and says plainly that it doesn't know where fuel stations are.

## Acceptance Criteria

**Inputs**

1. **Tank size** with unit **L / US gal / UK gal** (default by locale: `en-US` → US gal, `en-GB` → L, others → L), range 1–60 L equivalent.
2. **Consumption** with unit **L/100 km / km/L / mpg (US) / mpg (UK)** (default: L/100 km, or mpg (US) for `en-US`), range equivalent to 1–30 L/100 km.
3. **Reserve**: `GpxSegmented` **Percent** (default, 15 %) or **Amount** (in the tank unit), with a number field. Hint: "What you keep in the tank as a safety margin. Many riders keep the reserve for emergencies."
4. **Extra margin for hard riding**: select None (default) / +10 % / +20 % / +30 % consumption. Hint: "Fast riding, headwind, a passenger, luggage or mountains use more fuel."
5. **Distance units** for results: **km / mi** (default by locale).
6. **Route** (optional): **Route distance** number field, or a compact `FileDropZone` **Drop a GPX of your route**. With a GPX, the distance comes from `tripStats` and the field becomes read-only ("From <title>", **Clear file**). With a GPX that has several tracks or routes, they are joined in file order as the viewer joins them.
7. **Starting with**: select **A full tank** (default), **3/4**, **1/2**, **1/4**.
8. Validation as WEB-012 AC 6.

**Results** (live, `aria-live="polite"`)

9. **Full-tank range** = tank ÷ consumption (with margin). **Range before reserve** = (tank − reserve) ÷ consumption. Both in the chosen distance unit, rounded to the nearest 5 km / 5 mi (the rounding is shown: "about 285 km").
10. With a route distance: **Fuel stops**: the number of refuels needed so that you never go below the reserve, given the starting level. Shown as "2 fuel stops" or "No fuel stop needed". Plus **Fuel for the trip**: consumption × distance, in the tank unit, to 1 decimal.
11. With a GPX, a list **Fill up by**: for each stop k, the latest point to refuel: the distance at which the tank reaches the reserve (starting level, then full tanks), e.g. "Stop 1 · by km 255", "Stop 2 · by km 535". **MVP:** "by" means "at the latest". The page recommends filling up at the last station **before** each point: "Fill up at the last station before each point. This calculator doesn't know where stations are."
12. With a GPX, the preview map shows the route in gold (start ring, finish flag) and each "fill up by" point as a numbered coral marker (24 px circle, `--coral` with a `--route-casing` ring, white number, accessible name "Fill up by km 255"). **MVP:** no shading of stretches between markers.
13. Without a route, the results show the two ranges and the line "Add a route distance or a GPX to plan your fuel stops."

**Without JavaScript**

14. A note as WEB-012 AC 11 and a **reference table** "Range on a full tank, 15 % reserve kept", rows tank sizes 10, 13, 15, 18, 20, 25, 30 L and columns consumption 3.5, 4.5, 5.5, 6.5, 8 L/100 km, values in km (built at build time with `rangeKm`), with a `<caption>` and `scope` headers.

**Quality**

15. Keyboard, labels, focus, 44 px targets, 375/1280 px, Night/Paper, axe A/AA clean.
16. Unit conversions are exact constants and tested (Technical Notes); the worked examples below show the same results on the page (e2e).

## Technical Notes

- **Logic** `src/lib/calc/fuel.ts` (Tier 1):
  - Constants: `L_PER_US_GAL = 3.785411784`, `L_PER_UK_GAL = 4.54609`, `KM_PER_MI = 1.609344`.
  - `toLitres(value, unit)`, `fromLitres`; `toLPer100(value, unit)` with `km/L → 100 / v`, `mpg US → 100 · L_PER_US_GAL / (KM_PER_MI · v)` (= 235.214583… / v), `mpg UK → 282.480936… / v`; and the reverse.
  - `rangeKm({ tankL, lPer100, reserveL, marginPct, startFraction })`, `reserveLitres(reserve, tankL)`.
  - `fuelStops({ routeKm, tankL, lPer100, reserveL, marginPct, startFraction })` → `{ stops: number; fillBy: number[] }` (km from start), where the first stop is at `(start·tank − reserve) / burn` and each next one `(tank − reserve) / burn` later, while that point is before the route's end.
  - `roundTo(value, step)`.
  - Worked examples to test, exactly: 17 L, 5 L/100 km, 15 % reserve, no margin, full → full range 340 km, before reserve 289 km (rounded 290); route 600 km → 2 stops, fill by 289 and 578 km; same with "1/2" start → first fill by 119 km, then 408 km → 2 stops; 4.2 US gal at 45 mpg (US) → 4.2 × 45 = 189 mi full range; 50 mpg (UK) ⇔ 5.649… L/100 km.
- **Page**: `src/pages/motorcycle-fuel-range-calculator.astro` on `ToolPage`; `src/components/tools/FuelRange.astro` + `src/scripts/calc/fuel/page.ts` (Tier 3). Fill-by points on the GPX come from WEB-003's `trackPoints(doc).cumulative` (or the viewer's joined distances) with `pointAtDistance(cumulative, lon, lat, km)` (Tier 1, in `fuel.ts`, linear interpolation between points).
- **Tests**: `tests/calc/fuel.test.ts` (every conversion both ways, every worked example, start levels, reserve as amount above tank → validation error, a route shorter than the first stop → 0 stops); `e2e/motorcycle-fuel-range-calculator.spec.ts` (worked examples, locale defaults with `locale: 'en-US'` and `'de-DE'` contexts, GPX markers count, no-JS view, axe).

## Content and SEO

- URL: `/motorcycle-fuel-range-calculator/`. Title: "Motorcycle Fuel Range Calculator | Traceata" (43 characters). Description: "How far will your tank take you? Work out your bike's range and where to fill up on a GPX route. Litres, gallons, mpg and L/100 km." (131 characters).
- Kicker **Free fuel range calculator**; `h1` **How far will this tank take you?**; dek: "Enter your tank, consumption and reserve to see your range, and drop a GPX of your route to see where you need to fill up."
- How-to `h2` **How the range is worked out**: **Usable fuel.** "The tank minus the reserve you keep." / **Real consumption.** "Your average, plus a margin for hard riding." / **Range.** "Usable fuel divided by consumption." / **Fuel stops.** "Where the tank reaches the reserve along your route."
- `reference` slot: AC 14 table.
- Privacy paragraph: "The calculator runs in your browser. A GPX you drop is read on your device and never uploaded. The map loads tiles from OpenFreeMap; the tile server sees the area, never your route file."
- FAQ: "How much reserve should I keep?", "How do I find my real consumption?" (fill to full, ride, fill again, divide), "Why is my range lower than the manual's?", "Does it know where fuel stations are?" (no), "Is my GPX uploaded?", "Does it work for cars and vans?" (the maths is the same).
- App section: `h2` **Ride it, then keep it**; body: "Traceata, our iPhone app, records your rides on your phone with speed, distance and your photos on the route, and turns them into short videos. No account."
- JSON-LD: `toolJsonLd({ name: 'Traceata Fuel Range Calculator', path: '/motorcycle-fuel-range-calculator/', description })` + FAQ.
- Registry: `TOOLS` `{ id: 'motorcycle-fuel-range-calculator', name: 'Fuel range calculator', summary: "Your bike's range and where to fill up on a route.", group: 'plan' }`; nav/footer **Fuel range**.
- Link from `/motorcycle-ride-tracker/` (one sentence where it talks about planning rides).

## Out of Scope

- Fuel station data, prices or opening hours (needs a third party).
- Cost of the trip in a currency (maybe later; currency handling needs care).
- Consumption by speed, elevation profile or load model beyond the flat margin.
- Electric motorcycles (kWh) — could be a follow-up.
