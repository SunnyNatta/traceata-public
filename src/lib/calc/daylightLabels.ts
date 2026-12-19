// The words the daylight calculator shows, with times through Intl in the chosen zone. The model returns codes and
// instants; this turns them into text. Pure and tested.
import { number } from '../../scripts/gpx/format';
import type { BackCheck, FieldError, GeoFailure, PlaceField, YearRow } from './daylightModel';
import { durationLabel } from './format';
import { fixedOffsetMinutes, type DayTimes, type Moment, type Span, type Twilight } from './sun';

export const NONE = "Doesn't happen on this day";
export const WAITING = 'Choose a place to see daylight times.';

export const FIELD_MESSAGES: Record<PlaceField, Record<FieldError, string>> = {
  lat: {
    empty: 'Enter a latitude, or use the map.',
    invalid: 'Enter a latitude from -90 to 90, like 48.8584 or 48.8584 N.',
  },
  lon: {
    empty: 'Enter a longitude, or use the map.',
    invalid: 'Enter a longitude from -180 to 180, like 2.2945 or 2.2945 E.',
  },
  date: { empty: 'Choose a date.', invalid: 'Choose a date between 1900 and 2100.' },
};

export const GEO_MESSAGES: Record<GeoFailure, string> = {
  denied: 'Location access was not allowed. Type the coordinates or pick the place on the map.',
  unavailable: "Your location couldn't be found. Type the coordinates or pick the place on the map.",
};

export const FILE_MESSAGES = {
  'too-big': 'This file is over 100 MB. Pick a smaller GPX.',
  'not-gpx': "This doesn't look like a GPX file. Pick a .gpx file.",
  unreadable: "This file couldn't be read. Try another GPX.",
  empty: 'This GPX has no points in it.',
  'no-points': 'This GPX has no points to start from.',
} as const;

export const ZONE_HINT = 'This time zone looks far from the place. Is it the right one?';
export const POLAR_MESSAGES = {
  day: "The sun doesn't set on this day (midnight sun).",
  night: "The sun doesn't rise on this day (polar night).",
} as const;

/** A clock time in `zone` (an IANA name or a fixed "+02:00"), in the visitor's style. */
export function timeLabel(ms: number, zone: string, locale?: string): string {
  const fixed = fixedOffsetMinutes(zone);
  const format = (instant: number, timeZone: string) =>
    new Intl.DateTimeFormat(locale, { timeStyle: 'short', timeZone }).format(new Date(instant));
  return fixed === null ? format(ms, zone) : format(ms + fixed * 60_000, 'UTC');
}

/** The time, with "(next day)" or "(previous day)" when it falls outside the day asked for. */
export function momentLabel(moment: Moment, zone: string, locale?: string): string {
  const time = timeLabel(moment.ms, zone, locale);
  return moment.day === 1 ? `${time} (next day)` : moment.day === -1 ? `${time} (previous day)` : time;
}

/** An instant's label relative to the local day of `day`. */
export function instantLabel(ms: number, day: DayTimes, zone: string, locale?: string): string {
  return momentLabel({ ms, day: ms < day.startMs ? -1 : ms >= day.endMs ? 1 : 0 }, zone, locale);
}

/** `10 h 42 min`; `24 h` for the midnight sun; `0 h` for polar night. */
export function dayLengthLabel(minutes: number, locale?: string): string {
  if (minutes >= 1440) return `${number(24, 0, locale)} h`;
  if (minutes <= 0) return `${number(0, 0, locale)} h`;
  return durationLabel(minutes / 60, locale);
}

const spanLabel = (span: Span | null, zone: string, locale?: string): string | null =>
  span ? `${momentLabel(span.start, zone, locale)}–${momentLabel(span.end, zone, locale)}` : null;

function twilightLabel(t: Twilight, zone: string, locale?: string): string {
  if (!t.dawn && !t.dusk) return NONE;
  const first = t.dawn ? momentLabel(t.dawn, zone, locale) : NONE;
  const last = t.dusk ? momentLabel(t.dusk, zone, locale) : NONE;
  return `First light ${first} · Last light ${last}`;
}

function pairLabel(morning: Span | null, evening: Span | null, zone: string, locale?: string): string {
  const m = spanLabel(morning, zone, locale);
  const e = spanLabel(evening, zone, locale);
  if (!m && !e) return NONE;
  return `Morning ${m ?? NONE} · Evening ${e ?? NONE}`;
}

export type DaylightView = {
  polarNote: string | null;
  sunrise: string;
  sunset: string;
  dayLength: string;
  solarNoon: string;
  /** The planning headline: "First light 07:02 · Last light 18:51". */
  civil: string;
  nautical: string;
  astronomical: string;
  golden: string;
  blue: string;
};

/** Every line of the results for a day, in `zone`. */
export function daylightView(day: DayTimes, zone: string, locale?: string): DaylightView {
  return {
    polarNote: day.polar ? POLAR_MESSAGES[day.polar] : null,
    sunrise: day.sunrise ? momentLabel(day.sunrise, zone, locale) : NONE,
    sunset: day.sunset ? momentLabel(day.sunset, zone, locale) : NONE,
    dayLength: dayLengthLabel(day.dayLengthMin, locale),
    solarNoon: momentLabel(day.solarNoon, zone, locale),
    civil: twilightLabel(day.civil, zone, locale),
    nautical: twilightLabel(day.nautical, zone, locale),
    astronomical: twilightLabel(day.astronomical, zone, locale),
    golden: pairLabel(day.golden.morning, day.golden.evening, zone, locale),
    blue: pairLabel(day.blue.morning, day.blue.evening, zone, locale),
  };
}

export type BackMessage = { tone: 'ok' | 'late' | 'info' | 'error'; text: string };

/** The answer to "Will I be back before dark?" in words. */
export function backMessage(check: BackCheck, day: DayTimes, zone: string, locale?: string): BackMessage {
  switch (check.kind) {
    case 'waiting':
      return { tone: 'info', text: "Enter a start time and how long you'll be out." };
    case 'bad-start':
      return { tone: 'error', text: 'Enter a start time, like 08:30.' };
    case 'bad-duration':
      return { tone: 'error', text: "Enter how long you'll be out as hours and minutes, like 5:30, up to 48 hours." };
    case 'no-dark':
      return { tone: 'info', text: "It doesn't get dark enough for a last light on this day." };
    case 'no-light':
      return { tone: 'info', text: "There is no daylight on this day, so there's no last light." };
    case 'result': {
      const back = instantLabel(check.result.backAt, day, zone, locale);
      const last = instantLabel(check.lastLight, day, zone, locale);
      const margin = durationLabel(Math.abs(check.result.marginMin) / 60, locale);
      if (check.result.marginMin === 0) return { tone: 'ok', text: `Back at ${back}, right at last light (${last}).` };
      if (check.before) return { tone: 'ok', text: `Back at ${back}, ${margin} before last light (${last}).` };
      const latest = instantLabel(check.result.latestStart, day, zone, locale);
      return {
        tone: 'late',
        text: `Back at ${back}, ${margin} after last light. Start by ${latest} to be back with light.`,
      };
    }
    default: {
      const never: never = check;
      return never;
    }
  }
}

/** `21 Jun`, for the year table. */
export function shortDateLabel(dateIso: string, locale?: string): string {
  const [y = 1970, m = 1, d = 1] = dateIso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** `June`, for the reference table's month column (0 is January). */
export function monthLabel(month: number, locale?: string): string {
  return new Intl.DateTimeFormat(locale, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, month, 1)));
}

export type YearLabels = { date: string; sunrise: string; sunset: string; length: string };

/** One row of the year table in words: a polar day has no sunrise or no sunset to show. */
export function yearRowLabels(row: YearRow, zone: string, locale?: string): YearLabels {
  const { day } = row;
  return {
    date: shortDateLabel(row.dateIso, locale),
    sunrise: day.sunrise ? momentLabel(day.sunrise, zone, locale) : 'No sunrise',
    sunset: day.sunset ? momentLabel(day.sunset, zone, locale) : 'No sunset',
    length: dayLengthLabel(day.dayLengthMin, locale),
  };
}
