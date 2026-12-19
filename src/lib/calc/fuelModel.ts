// The fuel range calculator's model: reads the form's text into numbers (with the unit conversions), says what is
// wrong with a field, and works out the ranges and stops. No DOM; the page owns the markup and the words.
import { defaultUnits } from '../../scripts/gpx/format';
import {
  KM_PER_MI,
  fromLPer100,
  fromLitres,
  fuelForTripL,
  fuelStops,
  rangeKm,
  reserveLitres,
  roundTo,
  toLPer100,
  toLitres,
  type ConsumptionUnit,
  type TankUnit,
} from './fuel';
import { checkRange, parseNumberInput } from './parse';

export type DistanceUnit = 'km' | 'mi';
export type FieldId = 'tank' | 'consumption' | 'reserve' | 'route';
export type FieldError = 'empty' | 'nan' | 'range' | 'over-tank';
export type ReserveMode = 'percent' | 'amount';

/** The biggest GPX the calculator reads, as in the viewer. */
export { MAX_GPX_BYTES } from './hikingModel';

const LIMITS = {
  tankL: { min: 1, max: 60 },
  lPer100: { min: 1, max: 30 },
  reservePct: { min: 0, max: 50 },
  routeKm: { min: 1, max: 30_000 },
} as const;

const MARGINS = [0, 10, 20, 30] as const;
const STARTS = [1, 0.75, 0.5, 0.25] as const;
/** Range figures are shown to the nearest 5 km or 5 mi: an estimate, not a promise. */
const RANGE_STEP = 5;

export const TANK_UNITS: readonly TankUnit[] = ['l', 'usgal', 'ukgal'];
export const CONSUMPTION_UNITS: readonly ConsumptionUnit[] = ['l100', 'kml', 'mpgus', 'mpguk'];

export const TANK_UNIT_LABEL: Record<TankUnit, string> = { l: 'L', usgal: 'US gal', ukgal: 'UK gal' };
export const CONSUMPTION_UNIT_LABEL: Record<ConsumptionUnit, string> = {
  l100: 'L/100 km',
  kml: 'km/L',
  mpgus: 'mpg (US)',
  mpguk: 'mpg (UK)',
};

/** US visitors get gallons, mpg and miles; everyone else litres, L/100 km and kilometres. */
export function defaultsFor(language: string): {
  tankUnit: TankUnit;
  consumptionUnit: ConsumptionUnit;
  distanceUnit: DistanceUnit;
} {
  const us = /-US$/i.test(language);
  return {
    tankUnit: us ? 'usgal' : 'l',
    consumptionUnit: us ? 'mpgus' : 'l100',
    distanceUnit: defaultUnits(language) === 'imperial' ? 'mi' : 'km',
  };
}

/** The form's fields as text, straight from the page. */
export type FuelRaw = {
  tank: string;
  tankUnit: TankUnit;
  consumption: string;
  consumptionUnit: ConsumptionUnit;
  reserveMode: ReserveMode;
  reserve: string;
  margin: string;
  distanceUnit: DistanceUnit;
  /** Empty when the visitor has no route. */
  route: string;
  start: string;
};

export type FuelInput = {
  tankL: number;
  tankUnit: TankUnit;
  lPer100: number;
  reserveL: number;
  marginPct: number;
  startFraction: number;
  distanceUnit: DistanceUnit;
  routeKm: number | null;
};

const pick = <T extends number>(options: readonly T[], text: string, fallback: T): T =>
  options.find((o) => String(o) === text) ?? fallback;

/** The model's input from the form text, or the fields that cannot be used and why. */
export function parseFuelForm(
  form: FuelRaw,
  locale: string,
): { ok: true; input: FuelInput } | { ok: false; errors: Partial<Record<FieldId, FieldError>> } {
  const errors: Partial<Record<FieldId, FieldError>> = {};
  const number = (text: string, id: FieldId, min: number, max: number, toBase = (n: number) => n): number => {
    const parsed = parseNumberInput(text, locale);
    const checked = parsed.ok ? checkRange(toBase(parsed.value), min, max) : parsed;
    if (checked.ok) return checked.value;
    errors[id] = checked.reason;
    return NaN;
  };

  const tankL = number(form.tank, 'tank', LIMITS.tankL.min, LIMITS.tankL.max, (n) => toLitres(n, form.tankUnit));
  // A consumption in mpg is the reciprocal of L/100 km, so its range is checked after the conversion.
  const lPer100 = number(form.consumption, 'consumption', LIMITS.lPer100.min, LIMITS.lPer100.max, (n) =>
    toLPer100(n, form.consumptionUnit),
  );

  let reserveL: number;
  if (form.reserveMode === 'percent') {
    const pct = number(form.reserve, 'reserve', LIMITS.reservePct.min, LIMITS.reservePct.max);
    reserveL = reserveLitres({ kind: 'percent', value: pct }, tankL);
  } else {
    const litres = number(form.reserve, 'reserve', 0, Infinity, (n) => toLitres(n, form.tankUnit));
    if (!errors.reserve && !Number.isNaN(tankL) && litres >= tankL) errors.reserve = 'over-tank';
    reserveL = litres;
  }

  let routeKm: number | null = null;
  if (form.route.trim() !== '') {
    const toKm = (n: number) => (form.distanceUnit === 'mi' ? n * KM_PER_MI : n);
    const km = number(form.route, 'route', LIMITS.routeKm.min, LIMITS.routeKm.max, toKm);
    routeKm = Number.isNaN(km) ? null : km;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return {
    ok: true,
    input: {
      tankL,
      tankUnit: form.tankUnit,
      lPer100,
      reserveL,
      marginPct: pick(MARGINS, form.margin, 0),
      startFraction: pick(STARTS, form.start, 1),
      distanceUnit: form.distanceUnit,
      routeKm,
    },
  };
}

export type FuelPlan = {
  rangeUnit: DistanceUnit;
  /** Full-tank range in the visitor's unit, to the nearest 5. */
  fullRange: number;
  /** Range before the reserve, same unit and rounding. */
  beforeReserve: number;
  route: null | {
    stops: number;
    /** Each fill-by point in the visitor's unit, rounded down (it is "at the latest"). */
    fillBy: number[];
    /** The same points in km, for finding them on the route. */
    fillByKm: number[];
    /** Litres or gallons, in the tank unit. */
    fuelForTrip: number;
  };
};

const KM_TOLERANCE = 1e-6;

/** Everything the results show, for a valid form. */
export function planFuel(input: FuelInput): FuelPlan {
  const perUnit = input.distanceUnit === 'mi' ? KM_PER_MI : 1;
  const { fullKm, beforeReserveKm } = rangeKm(input);
  const plan: FuelPlan = {
    rangeUnit: input.distanceUnit,
    fullRange: roundTo(fullKm / perUnit, RANGE_STEP),
    beforeReserve: roundTo(beforeReserveKm / perUnit, RANGE_STEP),
    route: null,
  };
  if (input.routeKm === null) return plan;
  const { stops, fillBy } = fuelStops({ ...input, routeKm: input.routeKm });
  return {
    ...plan,
    route: {
      stops,
      fillBy: fillBy.map((km) => Math.floor(km / perUnit + KM_TOLERANCE)),
      fillByKm: fillBy,
      fuelForTrip: fromLitres(fuelForTripL(input.routeKm, input.lPer100, input.marginPct), input.tankUnit),
    },
  };
}

const rounded = (value: number, digits: number): string => String(Math.round(value * 10 ** digits) / 10 ** digits);

function convertText(text: string, locale: string, convert: (n: number) => number, digits: number): string {
  const parsed = parseNumberInput(text, locale);
  if (!parsed.ok) return text;
  const out = convert(parsed.value);
  return Number.isFinite(out) ? rounded(out, digits) : text;
}

/** The tank field's text after the unit changes, so the size stays the same tank. */
export const convertTank = (text: string, from: TankUnit, to: TankUnit, locale: string): string =>
  convertText(text, locale, (n) => fromLitres(toLitres(n, from), to), 1);

/** The consumption field's text after the unit changes. */
export const convertConsumption = (text: string, from: ConsumptionUnit, to: ConsumptionUnit, locale: string): string =>
  convertText(text, locale, (n) => fromLPer100(toLPer100(n, from), to), 1);

/** The route distance field's text after km becomes mi or back. */
export const convertDistance = (text: string, from: DistanceUnit, to: DistanceUnit, locale: string): string =>
  convertText(text, locale, (n) => (from === to ? n : from === 'km' ? n / KM_PER_MI : n * KM_PER_MI), 2);

/** A route's length, in the visitor's unit, as the text of the distance field. */
export function fillRouteDistance(distanceMeters: number, unit: DistanceUnit): string {
  return rounded(distanceMeters / 1000 / (unit === 'mi' ? KM_PER_MI : 1), 2);
}

export type MessageContext = {
  tankUnit: TankUnit;
  consumptionUnit: ConsumptionUnit;
  distanceUnit: DistanceUnit;
  reserveMode: ReserveMode;
};

const plain = new Intl.NumberFormat('en', { maximumFractionDigits: 1 });
const between = (a: number, b: number) => `between ${plain.format(Math.min(a, b))} and ${plain.format(Math.max(a, b))}`;

/** The message under a field, for the way it went wrong. */
export function fieldMessage(field: FieldId, error: FieldError, ctx: MessageContext): string {
  switch (field) {
    case 'tank': {
      const { min, max } = LIMITS.tankL;
      const unit = ctx.tankUnit;
      return `Enter a tank size ${between(fromLitres(min, unit), fromLitres(max, unit))} ${TANK_UNIT_LABEL[unit]}.`;
    }
    case 'consumption': {
      const { min, max } = LIMITS.lPer100;
      const unit = ctx.consumptionUnit;
      return `Enter a consumption ${between(fromLPer100(min, unit), fromLPer100(max, unit))} ${CONSUMPTION_UNIT_LABEL[unit]}.`;
    }
    case 'reserve':
      if (error === 'over-tank') return 'The reserve must be smaller than the tank.';
      if (ctx.reserveMode === 'amount')
        return `Enter a reserve amount in ${TANK_UNIT_LABEL[ctx.tankUnit]}, smaller than the tank.`;
      return `Enter a reserve ${between(LIMITS.reservePct.min, LIMITS.reservePct.max)} %.`;
    case 'route': {
      const { min, max } = LIMITS.routeKm;
      const per = ctx.distanceUnit === 'mi' ? KM_PER_MI : 1;
      return `Enter a distance ${between(min / per, max / per)} ${ctx.distanceUnit}, or leave it empty.`;
    }
    default:
      return field satisfies never;
  }
}

/**
 * The reserve field's text when the visitor switches between a percentage and an amount: 15 % (or the same share of
 * the tank, in the tank's unit) so the reserve stays the same size. An unreadable tank gives an empty amount.
 */
export function reserveTextFor(mode: ReserveMode, tankText: string, locale: string): string {
  const DEFAULT_PCT = 15;
  if (mode === 'percent') return String(DEFAULT_PCT);
  const tank = parseNumberInput(tankText, locale);
  return tank.ok ? rounded((tank.value * DEFAULT_PCT) / 100, 1) : '';
}

export type FileFailure = 'too-big' | 'not-gpx' | 'unreadable' | 'empty' | 'no-route';

/** What the route card says for each way a file can fail. */
export const FILE_MESSAGES: Record<FileFailure, string> = {
  'too-big': 'This file is over 100 MB, which is more than the calculator can read.',
  'not-gpx': "That doesn't look like a GPX file. Choose a .gpx file.",
  unreadable: "This file couldn't be read. It may be damaged.",
  empty: 'This file has no points in it.',
  'no-route': 'This file has no route in it, only single places.',
};
