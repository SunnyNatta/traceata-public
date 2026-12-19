// The fuel range calculator's maths: unit conversions, range, where the tank reaches the reserve along a route, and
// the point on a route at a distance. Pure; the page owns the words.

export const L_PER_US_GAL = 3.785411784;
export const L_PER_UK_GAL = 4.54609;
export const KM_PER_MI = 1.609344;

export type TankUnit = 'l' | 'usgal' | 'ukgal';
export type ConsumptionUnit = 'l100' | 'kml' | 'mpgus' | 'mpguk';

const LITRES_PER: Record<TankUnit, number> = { l: 1, usgal: L_PER_US_GAL, ukgal: L_PER_UK_GAL };
/** mpg x L/100 km is constant: 100 x (litres in a gallon) / (km in a mile). */
const MPG_US_PRODUCT = (100 * L_PER_US_GAL) / KM_PER_MI;
const MPG_UK_PRODUCT = (100 * L_PER_UK_GAL) / KM_PER_MI;

export const toLitres = (value: number, unit: TankUnit): number => value * LITRES_PER[unit];
export const fromLitres = (litres: number, unit: TankUnit): number => litres / LITRES_PER[unit];

/** A consumption in L/100 km. The inverse units (km/L, mpg) are reciprocals of it. */
export function toLPer100(value: number, unit: ConsumptionUnit): number {
  switch (unit) {
    case 'l100':
      return value;
    case 'kml':
      return 100 / value;
    case 'mpgus':
      return MPG_US_PRODUCT / value;
    case 'mpguk':
      return MPG_UK_PRODUCT / value;
    default:
      return unit satisfies never;
  }
}

export function fromLPer100(lPer100: number, unit: ConsumptionUnit): number {
  switch (unit) {
    case 'l100':
      return lPer100;
    case 'kml':
      return 100 / lPer100;
    case 'mpgus':
      return MPG_US_PRODUCT / lPer100;
    case 'mpguk':
      return MPG_UK_PRODUCT / lPer100;
    default:
      return unit satisfies never;
  }
}

export type Reserve = { kind: 'percent'; value: number } | { kind: 'amount'; litres: number };

/** The reserve in litres: a share of the tank, or the amount itself. */
export function reserveLitres(reserve: Reserve, tankL: number): number {
  return reserve.kind === 'percent' ? (tankL * reserve.value) / 100 : reserve.litres;
}

export type FuelBasis = {
  tankL: number;
  lPer100: number;
  reserveL: number;
  /** Extra consumption for hard riding, in percent. */
  marginPct: number;
  /** The share of a full tank the ride starts with (1, 0.75, 0.5, 0.25). */
  startFraction: number;
};

/** Litres burnt per km, margin included. */
const burnPerKm = ({ lPer100, marginPct }: Pick<FuelBasis, 'lPer100' | 'marginPct'>): number =>
  (lPer100 * (1 + marginPct / 100)) / 100;

/** Range on a full tank, and how far of it you can ride before touching the reserve. */
export function rangeKm(basis: Omit<FuelBasis, 'startFraction'>): { fullKm: number; beforeReserveKm: number } {
  const burn = burnPerKm(basis);
  return {
    fullKm: basis.tankL / burn,
    beforeReserveKm: Math.max(0, (basis.tankL - basis.reserveL) / burn),
  };
}

export const roundTo = (value: number, step: number): number => Math.round(value / step) * step;

const MAX_STOPS = 1000;
/** A stop within this of the route's end is the end: floating-point sums must not add a stop at km 289.0000001. */
const EPSILON_KM = 1e-6;

/**
 * The refuels a route needs so the tank never goes below the reserve. `fillBy` holds the latest distance (km from the
 * start) of each: the first where the starting fuel reaches the reserve, each next one a full tank's usable fuel
 * later, while that point is before the route's end. A start already under the reserve means a stop at km 0.
 */
export function fuelStops(basis: FuelBasis & { routeKm: number }): { stops: number; fillBy: number[] } {
  const burn = burnPerKm(basis);
  const usableKm = (basis.tankL - basis.reserveL) / burn;
  const fillBy: number[] = [];
  if (!(usableKm > 0)) return { stops: 0, fillBy };
  let at = Math.max(0, (basis.startFraction * basis.tankL - basis.reserveL) / burn);
  while (at < basis.routeKm - EPSILON_KM && fillBy.length < MAX_STOPS) {
    fillBy.push(at);
    at += usableKm;
  }
  return { stops: fillBy.length, fillBy };
}

/** Fuel the trip burns, in litres, margin included. */
export const fuelForTripL = (routeKm: number, lPer100: number, marginPct: number): number =>
  routeKm * burnPerKm({ lPer100, marginPct });

/**
 * The point `km` along a route, by linear interpolation between its points. `cumulative` is metres from the first
 * point. A distance outside the route gives its first or last point; an empty route gives null.
 */
export function pointAtDistance(
  cumulative: ArrayLike<number>,
  lon: ArrayLike<number>,
  lat: ArrayLike<number>,
  km: number,
): { lon: number; lat: number } | null {
  const last = cumulative.length - 1;
  if (last < 0) return null;
  const meters = km * 1000;
  if (meters <= cumulative[0]) return { lon: lon[0], lat: lat[0] };
  if (meters >= cumulative[last]) return { lon: lon[last], lat: lat[last] };
  let lo = 0;
  let hi = last;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (cumulative[mid] <= meters) lo = mid;
    else hi = mid;
  }
  const span = cumulative[hi] - cumulative[lo];
  const t = span > 0 ? (meters - cumulative[lo]) / span : 0;
  return { lon: lon[lo] + (lon[hi] - lon[lo]) * t, lat: lat[lo] + (lat[hi] - lat[lo]) * t };
}

export const REFERENCE_RESERVE_PCT = 15;

/** Range before the reserve, in km, for each tank size (rows) and consumption in L/100 km (columns). */
export function referenceTable(
  tanksL: readonly number[],
  consumptions: readonly number[],
): { tankL: number; km: number[] }[] {
  return tanksL.map((tankL) => ({
    tankL,
    km: consumptions.map(
      (lPer100) =>
        rangeKm({
          tankL,
          lPer100,
          reserveL: reserveLitres({ kind: 'percent', value: REFERENCE_RESERVE_PCT }, tankL),
          marginPct: 0,
        }).beforeReserveKm,
    ),
  }));
}
