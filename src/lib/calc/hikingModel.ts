// The hiking time calculator's model: reads the form's text into numbers (with the unit conversions), says what is
// wrong with a field, and works out both methods. No DOM; the page owns the markup.
import { defaultUnits } from '../../scripts/gpx/format';
import {
  PACE_FACTOR,
  naismithWithLangmuir,
  planDay,
  toblerHoursProfile,
  toblerHoursSimple,
  type BackBy,
  type Pace,
  type Rests,
  type Steepness,
} from './hiking';
import { checkRange, parseNumberInput } from './parse';

/** The biggest GPX the calculator reads, as in the viewer. */
export const MAX_GPX_BYTES = 100 * 1024 * 1024;

export type DistanceUnit = 'km' | 'mi';
export type FieldId = 'distance' | 'climb' | 'descent' | 'start';
export type FieldError = 'empty' | 'nan' | 'range';

const METERS_PER_KM = 1000;
const KM_PER_MILE = 1.609344;
const FEET_PER_METER = 3.28084;

const LIMITS = {
  distance: { min: 0.1, max: 200 },
  climb: { min: 0, max: 10_000 },
  descent: { min: 0, max: 10_000 },
} as const;

/** The visitor's units: miles and feet where the app's units are imperial, else kilometres and metres. */
export function defaultDistanceUnit(language: string): DistanceUnit {
  return defaultUnits(language) === 'imperial' ? 'mi' : 'km';
}

/** The form's fields as text, straight from the page. */
export type RawForm = {
  distance: string;
  climb: string;
  descent: string;
  unit: string;
  steepness: string;
  pace: string;
  breakEvery: string;
  lunch: string;
  start: string;
};

export type HikingInput = {
  km: number;
  climbM: number;
  descentM: number;
  steepness: Steepness;
  pace: Pace;
  rests: Rests;
  startMinutes: number;
};

/** `HH:MM` (as an `<input type="time">` gives) to minutes after midnight, or null. */
export function parseClock(text: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(text.trim());
  if (!match) return null;
  const [hours, minutes] = [Number(match[1]), Number(match[2])];
  return hours < 24 && minutes < 60 ? hours * 60 + minutes : null;
}

const STEEPNESS: readonly Steepness[] = ['gentle', 'steep', 'mixed'];
const PACES: readonly Pace[] = ['relaxed', 'average', 'fit'];
const BREAKS = [0, 5, 10, 15];
const LUNCHES = [0, 30, 45, 60];
const DEFAULT_BREAK = 5;
const DEFAULT_LUNCH = 30;

const oneOf = <T extends string>(options: readonly T[], value: string, fallback: T): T =>
  options.find((o) => o === value) ?? fallback;
const minutesOf = (options: readonly number[], value: string, fallback: number): number =>
  options.find((o) => String(o) === value) ?? fallback;

/** The model's input from the form text, or the fields that cannot be used and why. */
export function parseForm(
  form: RawForm,
  locale: string,
): { ok: true; input: HikingInput } | { ok: false; errors: Partial<Record<FieldId, FieldError>> } {
  const miles = form.unit === 'mi';
  const errors: Partial<Record<FieldId, FieldError>> = {};
  const read = (field: 'distance' | 'climb' | 'descent'): number => {
    const parsed = parseNumberInput(form[field], locale);
    const checked = parsed.ok ? checkRange(parsed.value, LIMITS[field].min, LIMITS[field].max) : parsed;
    if (checked.ok) return checked.value;
    errors[field] = checked.reason;
    return NaN;
  };
  const distance = read('distance');
  const climb = read('climb');
  const descent = read('descent');
  const startMinutes = parseClock(form.start);
  if (startMinutes === null) errors.start = 'empty';
  if (Object.keys(errors).length > 0 || startMinutes === null) return { ok: false, errors };
  return {
    ok: true,
    input: {
      km: miles ? distance * KM_PER_MILE : distance,
      climbM: miles ? climb / FEET_PER_METER : climb,
      descentM: miles ? descent / FEET_PER_METER : descent,
      steepness: oneOf(STEEPNESS, form.steepness, 'mixed'),
      pace: oneOf(PACES, form.pace, 'average'),
      rests: {
        everyHourMin: minutesOf(BREAKS, form.breakEvery, DEFAULT_BREAK),
        lunchMin: minutesOf(LUNCHES, form.lunch, DEFAULT_LUNCH),
      },
      startMinutes,
    },
  };
}

/** The message under a field, whatever was wrong with it. */
export function fieldMessage(field: FieldId, unit: DistanceUnit): string {
  if (field === 'start') return 'Enter a start time, like 08:00.';
  const number = new Intl.NumberFormat('en');
  const { min, max } = LIMITS[field];
  const range = `${number.format(min)} and ${number.format(max)}`;
  if (field === 'distance') return `Enter a distance between ${range} ${unit}.`;
  return `Enter a total ${field} between ${range} ${unit === 'mi' ? 'ft' : 'm'}.`;
}

export type MethodPlan = { movingHours: number; totalHours: number; back: BackBy };
export type Estimates = { naismith: MethodPlan; tobler: MethodPlan };

/** The route's profile, when a GPX with elevation was read: Tobler then follows its real slopes. */
export type Profile = { distance: Float64Array; ele: Float32Array };

/** Both methods for one input, with the pace factor, breaks and the clock applied to each. */
export function estimate(input: HikingInput, profile: Profile | null): Estimates {
  const factor = PACE_FACTOR[input.pace];
  const options = { ...input.rests, startMinutes: input.startMinutes };
  const tobler = profile
    ? toblerHoursProfile(profile.distance, profile.ele)
    : toblerHoursSimple({ km: input.km, climbM: input.climbM, descentM: input.descentM });
  return {
    naismith: planDay(naismithWithLangmuir(input) * factor, options),
    tobler: planDay(tobler * factor, options),
  };
}

/** What a GPX puts in the fields, in the visitor's units, as the text of each field (null: leave it to the visitor). */
export function fillFromRoute(
  route: { distanceMeters: number; climbMeters: number | null; descentMeters: number | null },
  unit: DistanceUnit,
): { distance: string; climb: string | null; descent: string | null } {
  const miles = unit === 'mi';
  const distance = route.distanceMeters / METERS_PER_KM / (miles ? KM_PER_MILE : 1);
  const height = (meters: number | null) =>
    meters === null ? null : String(Math.round(miles ? meters * FEET_PER_METER : meters));
  return {
    distance: String(Math.round(distance * 100) / 100),
    climb: height(route.climbMeters),
    descent: height(route.descentMeters),
  };
}

export type FileFailure = 'too-big' | 'not-gpx' | 'unreadable' | 'empty' | 'no-route';

/** What the route card says for each way a file can fail. */
export const FILE_MESSAGES: Record<FileFailure, string> = {
  'too-big': 'This file is over 100 MB, which is more than the calculator can read.',
  'not-gpx': "That doesn't look like a GPX file. Choose a .gpx file.",
  unreadable: "This file couldn't be read. It may be damaged.",
  empty: 'This file has no points in it.',
  'no-route': 'This file has no route to walk, only single places.',
};

export const NO_ELEVATION_NOTE = 'This file has no elevation, so enter the climb by hand.';
