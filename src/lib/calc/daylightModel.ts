// The daylight calculator's form: what a visitor typed becomes a place, a day and a zone (or a reason it can't); the
// zone list; the day bar; the "back before dark" check; the year view; and the build-time reference table. Returns
// codes and numbers, not sentences: daylightLabels.ts has the words. Pure and tested.
import { ui } from '../../i18n/ui/daylight';
import { parseClock } from './pace';
import {
  backBeforeDark,
  dayTimes,
  localInstantUtc,
  parseCoordinate,
  geometricElevationDeg,
  zoneLooksWrong,
  zoneOffsetMinutes,
  ASTRONOMICAL_DEG,
  CIVIL_DEG,
  NAUTICAL_DEG,
  SUNRISE_DEG,
  type BackBeforeDark,
  type DayTimes,
} from './sun';

export type DaylightRaw = { lat: string; lon: string; date: string; zone: string };
export type PlaceField = 'lat' | 'lon' | 'date';
export type FieldError = 'empty' | 'invalid';
export type DaylightInput = { lat: number; lon: number; dateIso: string; zone: string };
export type DaylightForm =
  { ok: true; input: DaylightInput } | { ok: false; empty: boolean; errors: Partial<Record<PlaceField, FieldError>> };

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** True for a real calendar date between 1900 and 2100 in YYYY-MM-DD form. */
export function validDate(dateIso: string): boolean {
  const m = DATE.exec(dateIso);
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  if (y < 1900 || y > 2100) return false;
  const probe = new Date(Date.UTC(y, mo - 1, d));
  return probe.getUTCFullYear() === y && probe.getUTCMonth() === mo - 1 && probe.getUTCDate() === d;
}

/** The place, day and zone from the form's text. Both coordinates empty is the waiting state, not an error. */
export function parseDaylightForm(raw: DaylightRaw): DaylightForm {
  const lat = raw.lat.trim() === '' ? null : parseCoordinate(raw.lat, 'lat');
  const lon = raw.lon.trim() === '' ? null : parseCoordinate(raw.lon, 'lon');
  const empty = raw.lat.trim() === '' && raw.lon.trim() === '';
  if (empty) return { ok: false, empty: true, errors: {} };
  const errors: Partial<Record<PlaceField, FieldError>> = {};
  if (lat === null) errors.lat = raw.lat.trim() === '' ? 'empty' : 'invalid';
  if (lon === null) errors.lon = raw.lon.trim() === '' ? 'empty' : 'invalid';
  if (!validDate(raw.date)) errors.date = raw.date.trim() === '' ? 'empty' : 'invalid';
  if (lat === null || lon === null || errors.date) return { ok: false, empty: false, errors };
  return { ok: true, input: { lat, lon, dateIso: raw.date, zone: raw.zone } };
}

/** A coordinate to 3 decimals (about 100 m, enough for sun times), as the text for a field. */
export function coordinateText(value: number): string {
  return String(Math.round(value * 1000) / 1000);
}

export type GeoFailure = 'denied' | 'unavailable';
/** The reason for a Geolocation error code: 1 is PERMISSION_DENIED; everything else (position, timeout) is unavailable. */
export function geoFailure(code: number): GeoFailure {
  return code === 1 ? 'denied' : 'unavailable';
}

// ---- zones ----

/** Zones offered when the browser can't list its own (`Intl.supportedValuesOf('timeZone')` is missing). */
export const FALLBACK_ZONES: readonly string[] = [
  'Africa/Cairo',
  'Africa/Johannesburg',
  'Africa/Lagos',
  'Africa/Nairobi',
  'America/Anchorage',
  'America/Argentina/Buenos_Aires',
  'America/Bogota',
  'America/Chicago',
  'America/Denver',
  'America/Halifax',
  'America/Los_Angeles',
  'America/Mexico_City',
  'America/New_York',
  'America/Sao_Paulo',
  'America/Toronto',
  'America/Vancouver',
  'Asia/Bangkok',
  'Asia/Dubai',
  'Asia/Hong_Kong',
  'Asia/Jakarta',
  'Asia/Karachi',
  'Asia/Kathmandu',
  'Asia/Kolkata',
  'Asia/Manila',
  'Asia/Seoul',
  'Asia/Shanghai',
  'Asia/Singapore',
  'Asia/Tehran',
  'Asia/Tokyo',
  'Atlantic/Reykjavik',
  'Australia/Adelaide',
  'Australia/Perth',
  'Australia/Sydney',
  'Europe/Athens',
  'Europe/Berlin',
  'Europe/Istanbul',
  'Europe/London',
  'Europe/Madrid',
  'Europe/Moscow',
  'Europe/Oslo',
  'Pacific/Auckland',
  'Pacific/Fiji',
  'Pacific/Honolulu',
];

export type ZoneGroup = { label: string; zones: string[] };

/** Zones grouped by the part before the first "/" (sorted), with "UTC" and other unslashed names last in a group of their own (named in the page's language). */
export function zoneGroups(zones: readonly string[]): ZoneGroup[] {
  const groups = new Map<string, string[]>();
  const other: string[] = [];
  for (const zone of [...new Set(zones)].toSorted()) {
    if (zone === 'UTC') continue;
    const slash = zone.indexOf('/');
    if (slash < 0) {
      other.push(zone);
      continue;
    }
    const key = zone.slice(0, slash);
    groups.set(key, [...(groups.get(key) ?? []), zone]);
  }
  const result = [...groups].map(([label, list]) => ({ label, zones: list }));
  if (other.length > 0) result.push({ label: ui.zones.other, zones: other });
  return result;
}

/** The label for a UTC offset in minutes: `UTC+02:00`, `UTC-03:30`, `UTC+00:00`. */
export function offsetLabel(minutes: number): string {
  const sign = minutes < 0 ? '-' : '+';
  const abs = Math.abs(minutes);
  const two = (n: number) => String(n).padStart(2, '0');
  return `UTC${sign}${two(Math.floor(abs / 60))}:${two(abs % 60)}`;
}

/** The zone name for a file's offset (minutes east): `+02:00`. */
export function fixedZoneFor(minutes: number): string {
  return offsetLabel(minutes).slice(3);
}

/** The offset (minutes east of UTC) of a chosen zone on a given day, at the middle of that day. */
export function zoneOffsetOnDay(dateIso: string, zone: string): number {
  return zoneOffsetMinutes(localInstantUtc(dateIso, 12 * 60, zone), zone);
}

/** True when the chosen zone is far (over 3 hours) from the place's solar time on that day: the page asks, kindly. */
export function zoneWarning(input: DaylightInput): boolean {
  return zoneLooksWrong(zoneOffsetOnDay(input.dateIso, input.zone), input.lon);
}

// ---- the day bar ----

export type BarKind = 'night' | 'astronomical' | 'nautical' | 'civil' | 'day';
export type BarSegment = { kind: BarKind; from: number; to: number };

const STEP_MIN = 10;
function kindAt(elevationDeg: number): BarKind {
  if (elevationDeg >= SUNRISE_DEG) return 'day';
  if (elevationDeg >= CIVIL_DEG) return 'civil';
  if (elevationDeg >= NAUTICAL_DEG) return 'nautical';
  if (elevationDeg >= ASTRONOMICAL_DEG) return 'astronomical';
  return 'night';
}

/** The local day split into runs of one kind of light, as fractions (0 to 1) of the day. */
export function dayBar(day: DayTimes, lat: number, lon: number): BarSegment[] {
  const length = day.endMs - day.startMs;
  const steps = Math.max(1, Math.round(length / (STEP_MIN * 60_000)));
  const segments: BarSegment[] = [];
  for (let i = 0; i < steps; i++) {
    const mid = day.startMs + ((i + 0.5) / steps) * length;
    const kind = kindAt(geometricElevationDeg(mid, lat, lon));
    const last = segments[segments.length - 1];
    if (last?.kind === kind) last.to = (i + 1) / steps;
    else segments.push({ kind, from: i / steps, to: (i + 1) / steps });
  }
  return segments;
}

// ---- back before dark ----

export type ClockResult = { ok: true; minutes: number } | { ok: false; reason: 'empty' | 'invalid' };

/** Minutes after midnight from an `<input type="time">` value ("08:30", "08:30:15" read to the minute). */
export function parseStartTime(text: string): ClockResult {
  const t = text.trim();
  if (t === '') return { ok: false, reason: 'empty' };
  const m = /^([01]\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/.exec(t);
  return m ? { ok: true, minutes: Number(m[1]) * 60 + Number(m[2]) } : { ok: false, reason: 'invalid' };
}

/** The longest plan the check accepts: two days. */
export const MAX_DURATION_MIN = 48 * 60;

/**
 * Minutes from a duration typed as `h:mm` ("5:30"), or hours as a number ("5.5", "5,5"). It reads text with
 * `parseClock` and takes its first field as hours; a third field, a zero or more than 48 h is invalid.
 */
export function parseDurationMinutes(text: string): ClockResult {
  if (text.includes(':') && text.split(':').length > 2) return { ok: false, reason: 'invalid' };
  const parsed = parseClock(text);
  if (!parsed.ok) return parsed;
  // parseClock reads "5:30" as 5 minutes 30 seconds = 330 s; read as hours and minutes that is 330 minutes.
  const minutes = parsed.seconds;
  if (minutes <= 0 || minutes > MAX_DURATION_MIN) return { ok: false, reason: 'invalid' };
  return { ok: true, minutes: Math.round(minutes) };
}

export type BackCheck =
  | { kind: 'waiting' }
  | { kind: 'bad-start' }
  | { kind: 'bad-duration' }
  /** The Sun doesn't set (or twilight lasts all night): there's no last light to be back before. */
  | { kind: 'no-dark' }
  /** No civil twilight at all that day (polar night): there's no light to be back in. */
  | { kind: 'no-light' }
  | { kind: 'result'; result: BackBeforeDark; lastLight: number; before: boolean };

/** Checks a start time and duration against the last light of the day. */
export function backCheck(day: DayTimes, input: DaylightInput, startText: string, durationText: string): BackCheck {
  if (startText.trim() === '' && durationText.trim() === '') return { kind: 'waiting' };
  const start = parseStartTime(startText);
  if (!start.ok) return { kind: 'bad-start' };
  const duration = parseDurationMinutes(durationText);
  if (!duration.ok) return { kind: 'bad-duration' };
  const lastLight = day.civil.dusk;
  if (!lastLight) return { kind: day.polar === 'night' ? 'no-light' : 'no-dark' };
  // Clock times show whole minutes (the seconds are cut), so the check works on the minute the visitor reads.
  const shownLastLight = Math.floor(lastLight.ms / 60_000) * 60_000;
  const result = backBeforeDark({
    start: localInstantUtc(input.dateIso, start.minutes, input.zone),
    durationMin: duration.minutes,
    lastLight: shownLastLight,
  });
  return { kind: 'result', result, lastLight: shownLastLight, before: result.marginMin >= 0 };
}

// ---- the year view ----

export type YearRow = { dateIso: string; day: DayTimes };

/** The 1st and 15th of every month of `year`, with the day's sun times at the place. */
export function yearRows(year: number, lat: number, lon: number, zone: string): YearRow[] {
  const rows: YearRow[] = [];
  for (let month = 1; month <= 12; month++) {
    for (const d of [1, 15]) {
      const dateIso = `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      rows.push({ dateIso, day: dayTimes(dateIso, lat, lon, zone) });
    }
  }
  return rows;
}

// ---- the reference table (built at build time) ----

export const REFERENCE_LATITUDES = [0, 20, 40, 50, 60, 70] as const;

/** Day length in minutes on the 21st of each month for each reference latitude (Northern Hemisphere), on the prime meridian. */
export function referenceRows(year = 2026): { month: number; minutes: number[] }[] {
  return Array.from({ length: 12 }, (_, i) => {
    const dateIso = `${year}-${String(i + 1).padStart(2, '0')}-21`;
    return {
      month: i,
      minutes: REFERENCE_LATITUDES.map((lat) => dayTimes(dateIso, lat, 0, 'UTC').dayLengthMin),
    };
  });
}

/** Today's date on the device as YYYY-MM-DD (the clock is passed in, so the rule is testable). */
export function todayIso(now: Date): string {
  const two = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}`;
}
