// The pace and speed converter's rules apart from the page: what each field accepts, what they show, the limits and
// the reasons behind a refusal, the time-distance-pace solver, splits, presets and the no-script reference table.
// The words come from the page's language file (src/i18n/ui/pace).
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/pace';
import {
  KM,
  MI,
  NM,
  fromPace,
  fromSpeed,
  formatClock,
  parseClock,
  solve,
  speedFormatter,
  splits,
  toPace,
  toSpeed,
  type PaceUnit,
  type SpeedUnit,
} from './pace';
import { parseNumberInput } from './parse';

// ---- the converter ----

export const CONVERTER_FIELDS = [
  'pace-km',
  'pace-mi',
  'pace-500m',
  'speed-kmh',
  'speed-mph',
  'speed-knots',
  'speed-mps',
] as const;
export type ConverterField = (typeof CONVERTER_FIELDS)[number];

type Kind = { kind: 'pace'; per: PaceUnit } | { kind: 'speed'; unit: SpeedUnit };
const KINDS: Record<ConverterField, Kind> = {
  'pace-km': { kind: 'pace', per: 'km' },
  'pace-mi': { kind: 'pace', per: 'mi' },
  'pace-500m': { kind: 'pace', per: '500m' },
  'speed-kmh': { kind: 'speed', unit: 'kmh' },
  'speed-mph': { kind: 'speed', unit: 'mph' },
  'speed-knots': { kind: 'speed', unit: 'knots' },
  'speed-mps': { kind: 'speed', unit: 'mps' },
};

/** Slower than 99:59 per km is too slow to convert; faster than this speed is not a trip. */
const SLOWEST_SECONDS_PER_KM = 99 * 60 + 59;
const FASTEST_KMH = 1000;
const EPSILON = 1e-9;

export type ConvertFailure = 'empty' | 'invalid' | 'slow' | 'fast';
export type ConvertResult =
  { ok: true; values: Record<ConverterField, string> } | { ok: false; reason: ConvertFailure };

/**
 * Every field's text from what was typed in `field`. A speed takes a comma or a dot as the decimal mark whatever the
 * visitor's locale, because the dot is a thousands mark in some locales and nobody types a thousands mark here.
 * `locale` styles the numbers that come back.
 */
export function convertFrom(field: ConverterField, text: string, locale: string): ConvertResult {
  const kind = KINDS[field];
  let mps: number;
  if (kind.kind === 'pace') {
    const clock = parseClock(text);
    if (!clock.ok) return clock;
    mps = clock.seconds === 0 ? Infinity : fromPace(clock.seconds, kind.per);
  } else {
    const t = text.replace(/[\s\u00a0\u202f]/g, '');
    if (t === '') return { ok: false, reason: 'empty' };
    if (!/^\d+([.,]\d+)?$/.test(t)) return { ok: false, reason: 'invalid' };
    mps = fromSpeed(Number(t.replace(',', '.')), kind.unit);
  }
  if (toSpeed(mps, 'kmh') > FASTEST_KMH + EPSILON) return { ok: false, reason: 'fast' };
  if (mps <= 0 || toPace(mps, 'km') > SLOWEST_SECONDS_PER_KM + EPSILON) return { ok: false, reason: 'slow' };
  const format = speedFormatter(locale);
  const values = Object.fromEntries(
    CONVERTER_FIELDS.map((id) => {
      const k = KINDS[id];
      return [id, k.kind === 'pace' ? formatClock(toPace(mps, k.per)) : format(toSpeed(mps, k.unit), k.unit)];
    }),
  ) as Record<ConverterField, string>;
  return { ok: true, values };
}

/** The line under the converter for a refusal, or null when nothing needs saying (the field is just empty). */
export function convertMessage(reason: ConvertFailure, field: ConverterField): string | null {
  switch (reason) {
    case 'empty':
      return null;
    case 'invalid':
      return KINDS[field].kind === 'pace' ? ui.convert.invalidPace : ui.convert.invalidSpeed;
    case 'slow':
      return ui.convert.slow;
    case 'fast':
      return ui.convert.fast;
    default: {
      const never: never = reason;
      return never;
    }
  }
}

export type QuickPickId = keyof typeof ui.picks;
export type QuickPick = { id: QuickPickId; name: string; label: string; field: ConverterField; value: string };

const pick = (id: QuickPickId, field: ConverterField, value: string): QuickPick => ({
  id,
  ...ui.picks[id],
  field,
  value,
});

/** Common speeds that set every field at once, named in the page's language. */
export const QUICK_PICKS: readonly QuickPick[] = [
  pick('walking', 'speed-kmh', '5'),
  pick('brisk', 'speed-kmh', '6'),
  pick('run', 'pace-km', '6:00'),
  pick('cycling', 'speed-kmh', '20'),
  pick('paddling', 'speed-kmh', '6'),
  pick('motorway', 'speed-kmh', '120'),
];

/** The line read out after a quick pick. */
export const pickedMessage = (pickName: string): string => fill(ui.pickedLive, { name: pickName });

// ---- time, distance, pace ----

export type SolveTarget = 'time' | 'distance' | 'pace';
export type DistanceUnit = 'km' | 'mi' | 'nm';
export type PaceBasis = 'km' | 'mi';
export type SolveError = 'empty' | 'invalid' | 'range';

export const DISTANCE_UNITS = ['km', 'mi', 'nm'] as const satisfies readonly DistanceUnit[];
export const PACE_BASES = ['km', 'mi'] as const satisfies readonly PaceBasis[];

const UNIT_METRES: Record<DistanceUnit, number> = { km: KM, mi: MI, nm: NM };
const DISTANCE_LIMITS = { min: 0.01, max: 10_000 };
const PACE_LIMITS = { min: 1, max: SLOWEST_SECONDS_PER_KM };
const MAX_SPLIT_UNITS = 200;
const DISTANCE_DIGITS = 4;

export type SolveRaw = {
  target: SolveTarget;
  distance: string;
  distanceUnit: DistanceUnit;
  time: string;
  pace: string;
  paceUnit: PaceBasis;
};

export type SolveOk = {
  ok: true;
  target: SolveTarget;
  /** The worked-out value as it goes in its field: a clock, a dot-decimal distance in the chosen unit, or a pace. */
  fieldText: string;
  /** The speed, with its unit: km/h for a pace per km, mph for a pace per mile. */
  speed: string;
  /** The result and the speed on one line: `1:45:29 · 12.0 km/h`. */
  summary: string;
  distanceM: number;
  paceSPerKm: number;
  distanceUnit: DistanceUnit;
};
export type SolveResult = SolveOk | { ok: false; errors: Partial<Record<SolveTarget, SolveError>> };

const roundTo = (value: number, digits: number): number => Math.round(value * 10 ** digits) / 10 ** digits;

/** Works out the field chosen in `target` from the other two, or says which of them cannot be used. */
export function solveForm(raw: SolveRaw, locale: string): SolveResult {
  const errors: Partial<Record<SolveTarget, SolveError>> = {};
  let distanceM: number | undefined;
  let timeS: number | undefined;
  let paceSPerKm: number | undefined;

  if (raw.target !== 'distance') {
    const parsed = parseNumberInput(raw.distance, 'en');
    if (!parsed.ok) errors.distance = parsed.reason === 'empty' ? 'empty' : 'invalid';
    else if (parsed.value < DISTANCE_LIMITS.min || parsed.value > DISTANCE_LIMITS.max) errors.distance = 'range';
    else distanceM = parsed.value * UNIT_METRES[raw.distanceUnit];
  }
  if (raw.target !== 'time') {
    const clock = parseClock(raw.time);
    if (!clock.ok) errors.time = clock.reason;
    else if (clock.seconds <= 0) errors.time = 'range';
    else timeS = clock.seconds;
  }
  if (raw.target !== 'pace') {
    const clock = parseClock(raw.pace);
    if (!clock.ok) errors.pace = clock.reason;
    else if (clock.seconds < PACE_LIMITS.min || clock.seconds > PACE_LIMITS.max) errors.pace = 'range';
    else paceSPerKm = (clock.seconds * KM) / (raw.paceUnit === 'mi' ? MI : KM);
  }
  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const value = solve({ distanceM, timeS, paceSPerKm }, raw.target);
  if (value === null) return { ok: false, errors: { [raw.target]: 'invalid' } };
  const solvedDistanceM = raw.target === 'distance' ? value : distanceM;
  const solvedTimeS = raw.target === 'time' ? value : timeS;
  const solvedPace = raw.target === 'pace' ? value : paceSPerKm;
  if (solvedDistanceM === undefined || solvedTimeS === undefined || solvedPace === undefined)
    return { ok: false, errors: { [raw.target]: 'invalid' } };

  const speedUnit: SpeedUnit = raw.paceUnit === 'mi' ? 'mph' : 'kmh';
  const speed = `${speedFormatter(locale)(toSpeed(solvedDistanceM / solvedTimeS, speedUnit), speedUnit)} ${
    raw.paceUnit === 'mi' ? 'mph' : 'km/h'
  }`;

  let fieldText: string;
  let label: string;
  if (raw.target === 'time') {
    fieldText = formatClock(value);
    label = fieldText;
  } else if (raw.target === 'distance') {
    const inUnit = value / UNIT_METRES[raw.distanceUnit];
    fieldText = String(roundTo(inUnit, DISTANCE_DIGITS));
    label = `${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(inUnit)} ${raw.distanceUnit}`;
  } else {
    fieldText = formatClock((value * (raw.paceUnit === 'mi' ? MI : KM)) / KM);
    label = `${fieldText} /${raw.paceUnit}`;
  }
  return {
    ok: true,
    target: raw.target,
    fieldText,
    speed,
    summary: fill(ui.solve.summary, { result: label, speed }),
    distanceM: solvedDistanceM,
    paceSPerKm: solvedPace,
    distanceUnit: raw.distanceUnit,
  };
}

/** The line under a field for a refusal. */
export function solveMessage(field: SolveTarget, error: SolveError): string {
  if (error === 'range') {
    if (field === 'time') return ui.solve.timeRange;
    if (field === 'pace') return ui.solve.paceRange;
  }
  return ui.solve[field];
}

export type SplitRow = { label: string; time: string };

/**
 * The time at every whole km (or mile, or nautical mile) and at the end, at an even pace; null above 200 of them,
 * where the table would be a wall.
 */
export function splitRows(result: SolveOk, locale: string): SplitRow[] | null {
  const unitM = UNIT_METRES[result.distanceUnit];
  if (result.distanceM / unitM > MAX_SPLIT_UNITS + EPSILON) return null;
  const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  return splits(result.distanceM, (result.paceSPerKm * unitM) / KM, unitM).map((s) => ({
    label: `${nf.format(s.atM / unitM)} ${result.distanceUnit}`,
    time: formatClock(s.timeS),
  }));
}

// ---- distance presets ----

export type DistancePresetId = keyof typeof ui.presets;
export type DistancePreset = { id: DistancePresetId; label: string; km: number | null };

const preset = (id: DistancePresetId, km: number | null): DistancePreset => ({ id, label: ui.presets[id], km });

/** The solver's distance presets, named in the page's language. */
export const DISTANCE_PRESETS: readonly DistancePreset[] = [
  preset('5k', 5),
  preset('10k', 10),
  preset('half', 21.0975),
  preset('marathon', 42.195),
  preset('100k', 100),
  preset('custom', null),
];

/** The preset a distance in km matches, else `custom`. */
export function presetFor(text: string, unit: DistanceUnit): string {
  const parsed = parseNumberInput(text, 'en');
  if (unit !== 'km' || !parsed.ok) return 'custom';
  return DISTANCE_PRESETS.find((p) => p.km !== null && Math.abs(p.km - parsed.value) < EPSILON)?.id ?? 'custom';
}

/** The distance text in another unit (dot-decimal, 4 decimals); text that is not a number stays as it is. */
export function convertDistanceText(text: string, from: DistanceUnit, to: DistanceUnit): string {
  const parsed = parseNumberInput(text, 'en');
  if (from === to || !parsed.ok) return text;
  return String(roundTo((parsed.value * UNIT_METRES[from]) / UNIT_METRES[to], DISTANCE_DIGITS));
}

/** The pace text per mile or per km after the unit changes; text that is not a pace stays as it is. */
export function convertPaceText(text: string, from: PaceBasis, to: PaceBasis): string {
  const clock = parseClock(text);
  if (from === to || !clock.ok) return text;
  return formatClock(toPace(fromPace(clock.seconds, from), to));
}

// ---- the table for visitors without scripts ----

export type ReferenceRow = { pacePerKm: string; pacePerMi: string; kmh: string; mph: string };

function referenceRow(mps: number, locale: string): ReferenceRow {
  const format = speedFormatter(locale);
  return {
    pacePerKm: formatClock(toPace(mps, 'km')),
    pacePerMi: formatClock(toPace(mps, 'mi')),
    kmh: format(toSpeed(mps, 'kmh'), 'kmh'),
    mph: format(toSpeed(mps, 'mph'), 'mph'),
  };
}

/** min/km from 3:00 to 12:00 in 30 s steps, with the same conversions the converter makes, numbers in `locale`. */
export function referenceRows(locale = 'en'): ReferenceRow[] {
  return Array.from({ length: 19 }, (_, i) => referenceRow(fromPace(180 + i * 30, 'km'), locale));
}

/** Every whole speed `from`-`to` (both included) in `unit`, for the tables that start from a speed. */
export function speedRows(unit: 'kmh' | 'mph', from: number, to: number, locale = 'en'): ReferenceRow[] {
  return Array.from({ length: to - from + 1 }, (_, i) => referenceRow(fromSpeed(from + i, unit), locale));
}
