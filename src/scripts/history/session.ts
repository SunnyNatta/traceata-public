// Everything the page asks of an opened history, in one place the worker routes messages to: overview numbers, map
// points, a day, trips and GPX files. Holds the data and the (lazily computed) nights; home stays in here and is
// never returned. Pure apart from the injected zone and random source.
import { countriesOf, type Country, type TimedPoint } from '../../data/countries';
import { countryName } from '../../data/countries/names';
import { intlTag } from '../../i18n/ui';
import { frameBounds, type Box } from './bounds';
import { dayLine, dayTimeline, dayRange, type DayItem } from './day';
import { homeFor, nightLocations, nightsIn, type Night } from './home';
import { MOVE_LABELS } from './labels';
import type { HistoryData, MoveType } from './model';
import { evenSample } from './sample';
import {
  byActivity,
  dateRange,
  daysRecorded,
  distance,
  monthsWithData,
  placesVisited,
  pointSpan,
  yearsWithData,
} from './summaries';
import { gpxFileName, gpxText, pathLines } from './toGpx';
import { tripsAwayFrom } from './trips';
import { dayNumber, dayOfKey, dayStart, rangeOf, ymd, type Range, type Selection, type Zone } from './zone';

export const COUNTRY_SAMPLE = 200_000;
export const HEAT_POINTS = 300_000;
/** A country counts once at least this many sampled positions fall inside it. */
export const COUNTRY_MIN_POINTS = 2;

export type CountryRow = { code: string; name: string; firstTime: number | null };
export type Overview = {
  distanceMeters: number;
  places: number;
  days: number;
  countries: CountryRow[];
  activities: { type: MoveType; label: string; meters: number }[];
};
export type MapPoints = { lon: Float32Array; lat: Float32Array; bounds: Box | null };
export type DayView = {
  items: DayItem[];
  /** Same order as `items`, each as a ready-to-show line when `distance` formats metres. */
  lines: string[];
  paths: [number, number][][];
  visits: { lon: number; lat: number; label: string }[];
  bounds: Box | null;
  pointCount: number;
};
export type TripRow = {
  from: { year: number; month: number; day: number };
  to: { year: number; month: number; day: number };
  nights: number;
  distanceMeters: number;
  countries: string[];
  startDay: number;
  endDay: number;
};
export type GpxRequest = { kind: 'day'; key: string } | { kind: 'trip'; startDay: number; endDay: number };
export type GpxResult = { ok: true; text: string; fileName: string } | { ok: false };

export type SessionOptions = { countries: readonly Country[]; zone: Zone; random: () => number };

export class HistorySession {
  private nights: Night[] | null = null;

  constructor(
    readonly data: HistoryData,
    private readonly options: SessionOptions,
  ) {}

  private allNights(): Night[] {
    return (this.nights ??= nightLocations(this.data, this.options.zone));
  }

  /** The first and last moment anything was recorded. */
  span(): Range | null {
    return dateRange(this.data);
  }
  years(): { year: number; meters: number }[] {
    return yearsWithData(this.data, this.options.zone);
  }
  months(year: number): number[] {
    return monthsWithData(this.data, year, this.options.zone);
  }

  private countriesIn(range: Range): CountryRow[] {
    const { t, lon, lat } = this.data.points;
    const [i0, i1] = pointSpan(this.data, range);
    const sample: TimedPoint[] = evenSample(i1 - i0, COUNTRY_SAMPLE).map((k) => ({
      time: t[i0 + k],
      lon: lon[i0 + k],
      lat: lat[i0 + k],
    }));
    for (const v of this.data.visits)
      if (v.start >= range.from && v.start < range.to) sample.push({ time: v.start, lon: v.lon, lat: v.lat });
    // The ends of movements put a country on the list even when the export holds no path through it.
    for (const m of this.data.moves) {
      if (m.start < range.from || m.start >= range.to) continue;
      sample.push({ time: m.start, lon: m.fromLon, lat: m.fromLat }, { time: m.end, lon: m.toLon, lat: m.toLat });
    }
    return countriesOf(sample, this.options.countries, COUNTRY_MIN_POINTS)
      .map((hit) => ({
        code: hit.code,
        name: countryName(
          hit.code,
          this.options.countries.find((c) => c.code === hit.code)?.name ?? hit.code,
          intlTag(),
        ),
        firstTime: hit.firstTime,
      }))
      .sort((a, b) => (b.firstTime ?? 0) - (a.firstTime ?? 0));
  }

  private overviewOf(range: Range): Overview {
    return {
      distanceMeters: distance(this.data, range),
      places: placesVisited(this.data, range),
      days: daysRecorded(this.data, range, this.options.zone),
      countries: this.countriesIn(range),
      activities: byActivity(this.data, range).map((a) => ({ ...a, label: MOVE_LABELS[a.type] })),
    };
  }

  overview(selection: Selection): Overview {
    return this.overviewOf(rangeOf(selection, this.options.zone));
  }

  /** The points to draw for a range, thinned for the heatmap, with the box that holds the middle 90 % of them. */
  mapPoints(range: Range, max = HEAT_POINTS): MapPoints {
    const { lon, lat } = this.data.points;
    const [i0, i1] = pointSpan(this.data, range);
    const inRange = this.data.visits.filter((v) => v.start >= range.from && v.start < range.to);
    // Visits get at most a tenth of the budget, so a long history of places never crowds out the path.
    const visits = evenSample(inRange.length, Math.floor(max / 10)).map((k) => inRange[k]);
    const keep = evenSample(i1 - i0, Math.max(0, max - visits.length));
    const outLon = new Float32Array(keep.length + visits.length);
    const outLat = new Float32Array(keep.length + visits.length);
    keep.forEach((k, i) => {
      outLon[i] = lon[i0 + k];
      outLat[i] = lat[i0 + k];
    });
    visits.forEach((v, i) => {
      outLon[keep.length + i] = v.lon;
      outLat[keep.length + i] = v.lat;
    });
    return { lon: outLon, lat: outLat, bounds: frameBounds(outLon, outLat) };
  }

  mapPointsFor(selection: Selection): MapPoints {
    return this.mapPoints(rangeOf(selection, this.options.zone));
  }

  /** What to draw and list for one range (a day or a trip): paths, visit markers, a framing box. */
  focus(range: Range): Pick<DayView, 'paths' | 'visits' | 'bounds'> {
    const paths = pathLines(this.data, range).map((l) => l.map((f): [number, number] => [f.lon, f.lat]));
    const visits = this.data.visits
      .filter((v) => v.start >= range.from && v.start < range.to)
      .map((v) => ({ lon: v.lon, lat: v.lat, label: v.kind ?? '' }));
    const lons = [...paths.flat().map((p) => p[0]), ...visits.map((v) => v.lon)];
    const lats = [...paths.flat().map((p) => p[1]), ...visits.map((v) => v.lat)];
    return { paths, visits, bounds: frameBounds(lons, lats) };
  }

  day(key: string, formatDistance: (meters: number) => string): DayView | null {
    const timeline = dayTimeline(this.data, key, this.options.zone);
    if (!timeline) return null;
    return {
      items: timeline.items,
      lines: timeline.items.map((i) => dayLine(i, this.options.zone, formatDistance)),
      pointCount: timeline.pointCount,
      ...this.focus(timeline.range),
    };
  }

  /** Trips in a selection: nights more than 100 km from home, home taken from the selection's year. */
  trips(selection: Selection): TripRow[] {
    const home = homeFor(this.allNights(), selection);
    if (!home) return [];
    const { zone } = this.options;
    return tripsAwayFrom(home, nightsIn(this.allNights(), selection)).map((trip) => {
      const range = { from: dayStart(trip.startDay, zone), to: dayStart(trip.endDay + 1, zone) };
      return {
        from: ymd(trip.startDay),
        to: ymd(trip.endDay),
        nights: trip.nights,
        distanceMeters: distance(this.data, range),
        countries: this.countriesIn(range).map((c) => c.name),
        startDay: trip.startDay,
        endDay: trip.endDay,
      };
    });
  }

  /** A day or a trip as GPX. Home (from the year of the first day) is only used to hide the area around it. */
  gpx(request: GpxRequest, hideHome: boolean): GpxResult {
    const { zone, random } = this.options;
    let range: Range | null;
    let first: number;
    let last: number;
    if (request.kind === 'day') {
      const day = dayOfKey(request.key);
      range = dayRange(request.key, zone);
      if (day === null || !range) return { ok: false };
      first = day;
      last = day;
    } else {
      first = request.startDay;
      last = request.endDay;
      range = { from: dayStart(first, zone), to: dayStart(last + 1, zone) };
    }
    const year = ymd(dayNumber(range.from, zone)).year;
    const home = hideHome ? homeFor(this.allNights(), { year }) : null;
    const text = gpxText(this.data, range, { hideHome, home, zone, random, title: gpxFileName(first, last) });
    return { ok: true, text, fileName: gpxFileName(first, last) };
  }
}
