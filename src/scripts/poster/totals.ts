// The numbers on the poster: which files belong to a year, the totals, the countries and regions, and the text
// description.
// Pure. Words that are labels live here once; the page and the drawing take them from these exports.
import { distanceAxisUnit, heightMeasure, number, type Units } from '../gpx/format';
import { MIN_REGION_POINTS } from '../../data/regions';
import type { CountryVisit, FileSummary } from './summary';

/** Minutes east of UTC at a moment, for the device's own time zone. */
export type DeviceOffset = (ms: number) => number;

/** The device's zone, read from the browser. Kept apart so everything else can be tested with a fixed zone. */
export const deviceZoneOffset: DeviceOffset = (ms) => -new Date(ms).getTimezoneOffset();

const MS_PER_MINUTE = 60_000;
const MS_PER_DAY = 86_400_000;
/** A country counts when at least this many points of the simplified tracks fall inside it. */
export const MIN_COUNTRY_POINTS = 3;
export const TITLE_MAX = 40;
export const SUBTITLE_MAX = 60;

/** The calendar year at `ms`, in the file's own UTC offset when it names one, else the device's zone. */
export function yearOf(ms: number, offsetMinutes: number | null, device: DeviceOffset): number {
  const offset = offsetMinutes ?? device(ms);
  return new Date(ms + offset * MS_PER_MINUTE).getUTCFullYear();
}

/** The local calendar day at `ms`, as days since 1970-01-01. */
export function localDay(ms: number, offsetMinutes: number | null, device: DeviceOffset): number {
  const offset = offsetMinutes ?? device(ms);
  return Math.floor((ms + offset * MS_PER_MINUTE) / MS_PER_DAY);
}

export type Selection = number | 'all';

const fileYear = (f: FileSummary, device: DeviceOffset): number | null =>
  f.startMs === null ? null : yearOf(f.startMs, f.offsetMinutes, device);

export type YearChoices = {
  /** Every year with at least one file, newest first. */
  years: number[];
  /** The year with the most files (the newest when tied), or null when no file has a time. */
  mostFiles: number | null;
  /** Files without times: they only appear on All years. */
  untimed: number;
};

export function yearsOf(files: readonly FileSummary[], device: DeviceOffset): YearChoices {
  const counts = new Map<number, number>();
  let untimed = 0;
  for (const f of files) {
    const year = fileYear(f, device);
    if (year === null) untimed++;
    else counts.set(year, (counts.get(year) ?? 0) + 1);
  }
  const years = [...counts.keys()].sort((a, b) => b - a);
  let mostFiles: number | null = null;
  for (const y of years) if (mostFiles === null || (counts.get(y) ?? 0) > (counts.get(mostFiles) ?? 0)) mostFiles = y;
  return { years, mostFiles, untimed };
}

/** The files of one year, or all of them. A file without times is only on All years. */
export function filesForYear(files: readonly FileSummary[], year: Selection, device: DeviceOffset): FileSummary[] {
  return year === 'all' ? [...files] : files.filter((f) => fileYear(f, device) === year);
}

/** "My 2026 in motion", or "My trips" for all years. */
export const defaultTitle = (year: Selection): string => (year === 'all' ? 'My trips' : `My ${year} in motion`);

/** Cuts text to `max` characters (by code point, so an emoji is not split). */
export function clampText(text: string, max: number): string {
  const chars = Array.from(text);
  return chars.length <= max ? text : chars.slice(0, max).join('');
}

/** Distinct local days with points across the files. */
export function daysOnTheMove(files: readonly FileSummary[]): number {
  const days = new Set<number>();
  for (const f of files) for (const d of f.days) days.add(d);
  return days.size;
}

export type VisitedCountry = { code: string; name: string };
export type VisitedRegion = { code: string; name: string; country: string };

/**
 * Places with at least `minPoints` points counted across all the files, ordered by first visit (earliest point time;
 * those without a time come after, by name).
 */
function visited<T extends CountryVisit>(lists: readonly (readonly T[])[], minPoints: number): T[] {
  const all = new Map<string, T>();
  for (const list of lists) {
    for (const place of list) {
      const seen = all.get(place.code);
      if (!seen) {
        all.set(place.code, { ...place });
        continue;
      }
      seen.count += place.count;
      if (place.firstTime !== null && (seen.firstTime === null || place.firstTime < seen.firstTime))
        seen.firstTime = place.firstTime;
    }
  }
  return [...all.values()]
    .filter((v) => v.count >= minPoints)
    .sort((a, b) => {
      if (a.firstTime !== null && b.firstTime !== null && a.firstTime !== b.firstTime) return a.firstTime - b.firstTime;
      if (a.firstTime !== null && b.firstTime === null) return -1;
      if (a.firstTime === null && b.firstTime !== null) return 1;
      return a.name.localeCompare(b.name, 'en');
    });
}

/**
 * The countries the files crossed: each needs at least 3 points of the simplified tracks inside, counted across all
 * the files, ordered by first visit (earliest point time; those without a time come after, by name).
 */
export function countriesVisited(files: readonly FileSummary[]): VisitedCountry[] {
  return visited(
    files.map((f) => f.countries),
    MIN_COUNTRY_POINTS,
  ).map(({ code, name }) => ({ code, name }));
}

/** The regions (states, provinces, counties) the files crossed, by the same 3-point rule and order as countries. */
export function regionsVisited(files: readonly FileSummary[]): VisitedRegion[] {
  return visited(
    files.map((f) => f.regions),
    MIN_REGION_POINTS,
  ).map(({ code, name, country }) => ({ code, name, country }));
}

/** Which places the poster names under the totals: regions when the year stays in one country, else countries. */
export type Places = { kind: 'countries' | 'regions'; names: string[] };

export function placesOf(files: readonly FileSummary[]): Places {
  const countries = countriesVisited(files);
  if (countries.length === 1) {
    const regions = regionsVisited(files);
    if (regions.length > 0) return { kind: 'regions', names: regions.map((r) => r.name) };
  }
  return { kind: 'countries', names: countries.map((c) => c.name) };
}

export type TotalId = 'distance' | 'climb' | 'moving' | 'days' | 'trips' | 'countries' | 'regions';
export type PosterTotal = {
  id: TotalId;
  /** The overline above the number. */
  label: string;
  value: string;
  unit: string;
  /** The plain amount behind the text, for plurals. */
  amount: number;
};

export const TOTAL_LABELS: Record<TotalId, string> = {
  distance: 'Distance',
  climb: 'Climb',
  moving: 'Moving time',
  days: 'Days on the move',
  trips: 'Trips',
  countries: 'Countries',
  regions: 'Regions',
};

function distanceText(meters: number, units: Units): { value: string; unit: string } {
  const { unit, meters: per } = distanceAxisUnit(units);
  const v = meters / per;
  return { value: number(v, v < 100 ? 1 : 0, 'en'), unit };
}

function movingText(seconds: number): { value: string; unit: string } {
  const hours = seconds / 3600;
  return hours >= 1
    ? { value: number(Math.round(hours), 0, 'en'), unit: 'h' }
    : { value: number(Math.round(seconds / 60), 0, 'en'), unit: 'min' };
}

const countTotal = (id: 'countries' | 'regions', amount: number): PosterTotal | null =>
  amount > 0 ? { id, value: number(amount, 0, 'en'), unit: '', label: TOTAL_LABELS[id], amount } : null;

/**
 * The totals to print, in poster order. A total that is zero because the files lack the data (no times, no
 * elevation, no track) is left out rather than shown as 0. Regions follow Countries; when the year stays in one
 * country, Regions takes its place (one country says little, its regions say more).
 */
export function posterTotals(files: readonly FileSummary[], units: Units): PosterTotal[] {
  const distance = files.reduce((n, f) => n + f.distanceMeters, 0);
  const climb = files.reduce((n, f) => n + f.elevationGainMeters, 0);
  const moving = files.reduce((n, f) => n + f.movingSeconds, 0);
  const days = daysOnTheMove(files);
  const countries = countriesVisited(files).length;
  const regions = regionsVisited(files).length;
  const oneCountry = countries === 1 && regions > 0;
  const items: (PosterTotal | null)[] = [
    distance > 0
      ? { id: 'distance', ...distanceText(distance, units), label: TOTAL_LABELS.distance, amount: distance }
      : null,
    climb > 0
      ? {
          id: 'climb',
          value: heightMeasure(climb, units, 'en').value,
          unit: heightMeasure(climb, units, 'en').unit,
          label: TOTAL_LABELS.climb,
          amount: climb,
        }
      : null,
    moving > 0 ? { id: 'moving', ...movingText(moving), label: TOTAL_LABELS.moving, amount: moving } : null,
    days > 0 ? { id: 'days', value: number(days, 0, 'en'), unit: '', label: TOTAL_LABELS.days, amount: days } : null,
    files.length > 0
      ? { id: 'trips', value: number(files.length, 0, 'en'), unit: '', label: TOTAL_LABELS.trips, amount: files.length }
      : null,
    oneCountry ? null : countTotal('countries', countries),
    countries > 0 ? countTotal('regions', regions) : null,
  ];
  return items.filter((t): t is PosterTotal => t !== null);
}

const plural = new Intl.PluralRules('en');
const word = (amount: number, one: string, many: string) => (plural.select(amount) === 'one' ? one : many);

function phrase(t: PosterTotal): string {
  switch (t.id) {
    case 'distance':
      return `${t.value} ${t.unit}`;
    case 'climb':
      return `${t.value} ${t.unit} of climb`;
    case 'moving':
      return `${t.value} ${t.unit} moving`;
    case 'days':
      return `${t.value} ${word(t.amount, 'day', 'days')} on the move`;
    case 'trips':
      return `${t.value} ${word(t.amount, 'trip', 'trips')}`;
    case 'countries':
      return `${t.value} ${word(t.amount, 'country', 'countries')}`;
    case 'regions':
      return `${t.value} ${word(t.amount, 'region', 'regions')}`;
    default: {
      const never: never = t.id;
      return never;
    }
  }
}

/**
 * The poster as text, for the canvas's `aria-label`:
 * "Poster: My 2026 in motion. 4,210 km, 38,400 m of climb, 41 days on the move, 23 trips, 6 countries: Germany, Austria."
 * The names follow the total they belong to: Countries, or Regions when it stands in for Countries.
 */
export function posterDescription(title: string, totals: readonly PosterTotal[], names: readonly string[]): string {
  const parts = totals.map(phrase);
  const owner = totals.some((t) => t.id === 'countries') ? 'countries' : 'regions';
  const at = totals.findIndex((t) => t.id === owner);
  if (names.length > 0 && at >= 0) parts[at] = `${parts[at]}: ${names.join(', ')}`;
  const head = `Poster: ${title.trim() || 'untitled'}.`;
  return parts.length === 0 ? head : `${head} ${parts.join(', ')}.`;
}
