// The words the daylight calculator shows, with times through Intl in the chosen zone. The model returns codes and
// instants; this turns them into text with the page's language file (src/i18n/ui/daylight). Pure and tested.
import { fill } from '../../i18n/copy';
import { ui as calcUi } from '../../i18n/ui/calc';
import type { CalcUi } from '../../i18n/ui/calc/en';
import { ui } from '../../i18n/ui/daylight';
import { number } from '../../scripts/gpx/format';
import type { BackCheck, FieldError, GeoFailure, PlaceField, YearRow } from './daylightModel';
import { durationLabel } from './format';
import { fixedOffsetMinutes, type DayTimes, type Moment, type Span, type Twilight } from './sun';

export const NONE = ui.none;
export const WAITING = ui.waiting;

export const FIELD_MESSAGES: Record<PlaceField, Record<FieldError, string>> = ui.fields;

export const GEO_MESSAGES: Record<GeoFailure, string> = ui.geo;

export const FILE_MESSAGES = ui.files;

export const ZONE_HINT = ui.zoneHint;
export const POLAR_MESSAGES = ui.polar;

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
  if (moment.day === 1) return fill(ui.times.nextDay, { time });
  return moment.day === -1 ? fill(ui.times.previousDay, { time }) : time;
}

/** An instant's label relative to the local day of `day`. */
export function instantLabel(ms: number, day: DayTimes, zone: string, locale?: string): string {
  return momentLabel({ ms, day: ms < day.startMs ? -1 : ms >= day.endMs ? 1 : 0 }, zone, locale);
}

/**
 * `10 h 42 min`; `24 h` for the midnight sun; `0 h` for polar night. A page built at build time passes its own
 * `words` (`uiFor(locale).duration` from src/i18n/ui/calc).
 */
export function dayLengthLabel(minutes: number, locale?: string, words: CalcUi['duration'] = calcUi.duration): string {
  if (minutes >= 1440) return fill(words.wholeHours, { h: number(24, 0, locale) });
  if (minutes <= 0) return fill(words.wholeHours, { h: number(0, 0, locale) });
  return durationLabel(minutes / 60, locale, words);
}

const spanLabel = (span: Span | null, zone: string, locale?: string): string | null =>
  span
    ? fill(ui.times.span, { start: momentLabel(span.start, zone, locale), end: momentLabel(span.end, zone, locale) })
    : null;

function twilightLabel(t: Twilight, zone: string, locale?: string): string {
  if (!t.dawn && !t.dusk) return NONE;
  const first = t.dawn ? momentLabel(t.dawn, zone, locale) : NONE;
  const last = t.dusk ? momentLabel(t.dusk, zone, locale) : NONE;
  return fill(ui.times.twilight, { first, last });
}

function pairLabel(morning: Span | null, evening: Span | null, zone: string, locale?: string): string {
  const m = spanLabel(morning, zone, locale);
  const e = spanLabel(evening, zone, locale);
  if (!m && !e) return NONE;
  return fill(ui.times.pair, { morning: m ?? NONE, evening: e ?? NONE });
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
      return { tone: 'info', text: ui.back.waiting };
    case 'bad-start':
      return { tone: 'error', text: ui.back.badStart };
    case 'bad-duration':
      return { tone: 'error', text: ui.back.badDuration };
    case 'no-dark':
      return { tone: 'info', text: ui.back.noDark };
    case 'no-light':
      return { tone: 'info', text: ui.back.noLight };
    case 'result': {
      const back = instantLabel(check.result.backAt, day, zone, locale);
      const last = instantLabel(check.lastLight, day, zone, locale);
      const margin = durationLabel(Math.abs(check.result.marginMin) / 60, locale);
      if (check.result.marginMin === 0) return { tone: 'ok', text: fill(ui.back.atLastLight, { back, last }) };
      if (check.before) return { tone: 'ok', text: fill(ui.back.before, { back, margin, last }) };
      const latest = instantLabel(check.result.latestStart, day, zone, locale);
      return { tone: 'late', text: fill(ui.back.after, { back, margin, latest }) };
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
    sunrise: day.sunrise ? momentLabel(day.sunrise, zone, locale) : ui.year.noSunrise,
    sunset: day.sunset ? momentLabel(day.sunset, zone, locale) : ui.year.noSunset,
    length: dayLengthLabel(day.dayLengthMin, locale),
  };
}

/** The year table's caption: `year` and the chosen zone's name. */
export const yearCaption = (year: number, zone: string): string => fill(ui.year.caption, { year: String(year), zone });
