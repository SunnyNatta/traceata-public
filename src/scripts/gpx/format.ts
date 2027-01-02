// Numbers, units and dates for the viewer. Pure, so every unit system is tested.
// Words for the page live in the components; these return values and unit symbols. Numbers and dates are in the
// page's language unless a caller names another; the few words here (units of time, the kicker) come from `ui`.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/format';

export type Units = 'metric' | 'imperial' | 'nautical';
export const UNITS = ['metric', 'imperial', 'nautical'] as const satisfies readonly Units[];

/** A number with its unit, kept apart so a tile can style them differently. */
export type Measure = { value: string; unit: string };

const METERS_PER_MILE = 1609.344;
const METERS_PER_NAUTICAL_MILE = 1852;
const FEET_PER_METER = 3.28084;
const MPH_PER_MPS = 2.236936;
const KNOTS_PER_MPS = 1.943844;

/** Imperial for the regions that drive in miles (US, Liberia, Myanmar), else metric. */
export function defaultUnits(language: string): Units {
  return /-(US|LR|MM)$/i.test(language) ? 'imperial' : 'metric';
}

/** A set of plural forms for one phrase: English needs `one` and `other`; other languages add `few`, `many` and so on. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

/** The form of `forms` that `n` takes in `locale` (the page's language by default), with `{n}` filled in. */
export function plural(forms: PluralForms, n: number, locale: string = intlTag()): string {
  return fill(forms[new Intl.PluralRules(locale).select(n)] ?? forms.other, { n: number(n, 0, locale) });
}

export function number(n: number, digits: number, locale: string = intlTag()): string {
  return n.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

/** Below 1 km in m (metric); 2 decimals under 10 km / mi / nm, 1 above. */
export function distanceMeasure(meters: number, units: Units, locale?: string): Measure {
  if (units === 'metric') {
    if (meters < 1000) return { value: number(meters, 0, locale), unit: 'm' };
    return { value: number(meters / 1000, meters < 10_000 ? 2 : 1, locale), unit: 'km' };
  }
  const per = units === 'imperial' ? METERS_PER_MILE : METERS_PER_NAUTICAL_MILE;
  const v = meters / per;
  return { value: number(v, v < 10 ? 2 : 1, locale), unit: units === 'imperial' ? 'mi' : 'nm' };
}

/** Metres to the height unit: nautical uses feet, as pilots do. */
export function heightUnit(units: Units): 'm' | 'ft' {
  return units === 'metric' ? 'm' : 'ft';
}
export function heightIn(meters: number, units: Units): number {
  return units === 'metric' ? meters : meters * FEET_PER_METER;
}
export function heightMeasure(meters: number, units: Units, locale?: string): Measure {
  return { value: number(heightIn(meters, units), 0, locale), unit: heightUnit(units) };
}

export function speedUnit(units: Units): 'km/h' | 'mph' | 'kn' {
  return units === 'imperial' ? 'mph' : units === 'nautical' ? 'kn' : 'km/h';
}
export function speedIn(metersPerSecond: number, units: Units): number {
  if (units === 'imperial') return metersPerSecond * MPH_PER_MPS;
  if (units === 'nautical') return metersPerSecond * KNOTS_PER_MPS;
  return metersPerSecond * 3.6;
}
export function speedMeasure(metersPerSecond: number, units: Units, locale?: string): Measure {
  return { value: number(speedIn(metersPerSecond, units), 1, locale), unit: speedUnit(units) };
}

/** The unit of the distance axis and its size in metres. */
export function distanceAxisUnit(units: Units): { unit: 'km' | 'mi' | 'nm'; meters: number } {
  if (units === 'imperial') return { unit: 'mi', meters: METERS_PER_MILE };
  if (units === 'nautical') return { unit: 'nm', meters: METERS_PER_NAUTICAL_MILE };
  return { unit: 'km', meters: 1000 };
}

export const joinMeasure = (m: Measure) => `${m.value} ${m.unit}`;

/** `5 s`, `12 min 04 s`, `2 h 05 min`, `3 d 4 h`. Only the minute and second fields are padded. */
export function duration(seconds: number, locale?: string): string {
  const s = Math.max(0, Math.round(seconds));
  const d = Math.floor(s / 86_400);
  const h = Math.floor((s % 86_400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const pad = (n: number) => number(n, 0, locale).padStart(2, '0');
  const words = ui.duration;
  if (d > 0) return fill(words.days, { d: number(d, 0, locale), h: number(h, 0, locale) });
  if (h > 0) return fill(words.hours, { h: number(h, 0, locale), m: pad(m) });
  if (m > 0) return fill(words.minutes, { m: number(m, 0, locale), s: pad(s % 60) });
  return fill(words.seconds, { s: number(s, 0, locale) });
}

/** `GMT`, `GMT+2`, `GMT-3:30`. */
export function utcOffsetLabel(offsetMinutes: number): string {
  if (offsetMinutes === 0) return 'GMT';
  const sign = offsetMinutes < 0 ? '-' : '+';
  const abs = Math.abs(offsetMinutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `GMT${sign}${h}${m ? `:${String(m).padStart(2, '0')}` : ''}`;
}

/**
 * Date and time of a point. With the file's UTC offset the clock is the one on the wall where it was recorded,
 * and the offset is added when it differs from the visitor's. Without one it is the visitor's local time.
 * `visitorOffsetMinutes` is east of UTC, like the file's.
 */
export function wallClock(
  ms: number,
  offsetMinutes: number | null,
  visitorOffsetMinutes: number,
  locale?: string,
): string {
  const options: Intl.DateTimeFormatOptions = { dateStyle: 'medium', timeStyle: 'short' };
  const tag = locale ?? intlTag();
  if (offsetMinutes === null) return new Date(ms).toLocaleString(tag, options);
  const text = new Date(ms + offsetMinutes * 60_000).toLocaleString(tag, { ...options, timeZone: 'UTC' });
  return offsetMinutes === visitorOffsetMinutes ? text : `${text} ${utcOffsetLabel(offsetMinutes)}`;
}

/** The clock time of a point for the scrub callout, in the file's offset when it has one. */
export function clockTime(ms: number, offsetMinutes: number | null, locale: string = intlTag()): string {
  const options: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12: false };
  return offsetMinutes === null
    ? new Date(ms).toLocaleTimeString(locale, options)
    : new Date(ms + offsetMinutes * 60_000).toLocaleTimeString(locale, { ...options, timeZone: 'UTC' });
}

/** `3 Jun 2026`, for the panel's kicker. */
export function kickerDate(ms: number, locale: string = intlTag()): string {
  return new Date(ms).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** The visitor's offset (minutes east of UTC) at an instant. */
export const visitorOffset = (ms: number) => -new Date(ms).getTimezoneOffset();

/**
 * The panel kicker: "GPX · 3 Jun 2026" (or the name of another format, "KML · 14 May 2026"), with "· Edited (2 steps)"
 * once a step has been applied.
 */
export function kickerLine(
  startMs: number | null,
  steps: number,
  locale: string = intlTag(),
  formatName = 'GPX',
): string {
  const words = ui.kicker;
  const base =
    startMs === null
      ? fill(words.undated, { format: formatName })
      : fill(words.dated, { format: formatName, date: kickerDate(startMs, locale) });
  if (steps <= 0) return base;
  return fill(words.edited, { base, steps: plural(words.steps, steps, locale) });
}
