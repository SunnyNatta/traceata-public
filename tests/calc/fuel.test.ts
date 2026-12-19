import { describe, expect, it } from 'vitest';
import {
  KM_PER_MI,
  L_PER_UK_GAL,
  L_PER_US_GAL,
  fromLPer100,
  fromLitres,
  fuelForTripL,
  fuelStops,
  pointAtDistance,
  rangeKm,
  referenceTable,
  reserveLitres,
  roundTo,
  toLPer100,
  toLitres,
} from '../../src/lib/calc/fuel';

const base = { tankL: 17, lPer100: 5, reserveL: 2.55, marginPct: 0, startFraction: 1 };

describe('volume conversions', () => {
  it('uses the exact gallon constants', () => {
    expect(L_PER_US_GAL).toBe(3.785411784);
    expect(L_PER_UK_GAL).toBe(4.54609);
    expect(KM_PER_MI).toBe(1.609344);
  });
  it.each([
    [10, 'l', 10],
    [1, 'usgal', 3.785411784],
    [1, 'ukgal', 4.54609],
  ] as const)('%d %s is %d L', (value, unit, litres) => {
    expect(toLitres(value, unit)).toBeCloseTo(litres, 9);
    expect(fromLitres(litres, unit)).toBeCloseTo(value, 9);
  });
});

describe('consumption conversions', () => {
  it('keeps L/100 km as it is', () => {
    expect(toLPer100(6.5, 'l100')).toBe(6.5);
    expect(fromLPer100(6.5, 'l100')).toBe(6.5);
  });
  it('turns km/L into L/100 km and back', () => {
    expect(toLPer100(20, 'kml')).toBe(5);
    expect(fromLPer100(5, 'kml')).toBe(20);
  });
  it('turns mpg (US) into L/100 km (235.2146 / mpg) and back', () => {
    expect(toLPer100(1, 'mpgus')).toBeCloseTo(235.214583, 5);
    expect(toLPer100(47.0429, 'mpgus')).toBeCloseTo(5, 3);
    expect(fromLPer100(5, 'mpgus')).toBeCloseTo(47.0429, 3);
  });
  it('turns mpg (UK) into L/100 km (282.4809 / mpg) and back: 50 mpg is 5.649 L/100 km', () => {
    expect(toLPer100(1, 'mpguk')).toBeCloseTo(282.480936, 5);
    expect(toLPer100(50, 'mpguk')).toBeCloseTo(5.6496, 3);
    expect(fromLPer100(toLPer100(50, 'mpguk'), 'mpguk')).toBeCloseTo(50, 9);
  });
  it.each(['l100', 'kml', 'mpgus', 'mpguk'] as const)('%s round trips', (unit) => {
    expect(fromLPer100(toLPer100(7.25, unit), unit)).toBeCloseTo(7.25, 9);
  });
});

describe('reserveLitres', () => {
  it('takes a percentage of the tank', () => {
    expect(reserveLitres({ kind: 'percent', value: 15 }, 17)).toBeCloseTo(2.55, 9);
  });
  it('takes an amount as it is', () => {
    expect(reserveLitres({ kind: 'amount', litres: 3 }, 17)).toBe(3);
  });
});

describe('rangeKm', () => {
  it('17 L at 5 L/100 km with 15 % reserve: 340 km, 289 km before the reserve', () => {
    const r = rangeKm(base);
    expect(r.fullKm).toBeCloseTo(340, 9);
    expect(r.beforeReserveKm).toBeCloseTo(289, 9);
    expect(roundTo(r.beforeReserveKm, 5)).toBe(290);
  });
  it('a margin raises the consumption: +20 % shortens the range', () => {
    const r = rangeKm({ ...base, marginPct: 20 });
    expect(r.fullKm).toBeCloseTo(283.333, 3);
    expect(r.beforeReserveKm).toBeCloseTo(240.833, 3);
  });
  it('4.2 US gal at 45 mpg (US) is 189 mi on a full tank', () => {
    const fullKm = rangeKm({
      ...base,
      tankL: toLitres(4.2, 'usgal'),
      lPer100: toLPer100(45, 'mpgus'),
      reserveL: 0,
    }).fullKm;
    expect(fullKm / KM_PER_MI).toBeCloseTo(189, 6);
  });
  it('a reserve as large as the tank leaves no range', () => {
    expect(rangeKm({ ...base, reserveL: 17 }).beforeReserveKm).toBe(0);
  });
});

describe('roundTo', () => {
  it.each([
    [289, 5, 290],
    [287.4, 5, 285],
    [287.5, 5, 290],
    [2, 5, 0],
    [340, 5, 340],
  ])('%d to the nearest %d is %d', (value, step, expected) => {
    expect(roundTo(value, step)).toBe(expected);
  });
});

describe('fuelStops', () => {
  it('600 km on a full tank: 2 stops, fill by 289 and 578 km', () => {
    const r = fuelStops({ ...base, routeKm: 600 });
    expect(r.stops).toBe(2);
    expect(r.fillBy).toHaveLength(2);
    expect(r.fillBy[0]).toBeCloseTo(289, 9);
    expect(r.fillBy[1]).toBeCloseTo(578, 9);
  });
  it('starting with half a tank: first by 119 km, then 408 km, 2 stops', () => {
    const r = fuelStops({ ...base, routeKm: 600, startFraction: 0.5 });
    expect(r.stops).toBe(2);
    expect(r.fillBy[0]).toBeCloseTo(119, 9);
    expect(r.fillBy[1]).toBeCloseTo(408, 9);
  });
  it.each([
    [0.75, 204],
    [0.25, 34],
  ])('start fraction %d gives a first stop at %d km', (startFraction, km) => {
    expect(fuelStops({ ...base, routeKm: 1000, startFraction }).fillBy[0]).toBeCloseTo(km, 9);
  });
  it('a route shorter than the first stop needs none', () => {
    expect(fuelStops({ ...base, routeKm: 200 })).toEqual({ stops: 0, fillBy: [] });
  });
  it('a route that ends exactly at the first stop needs none', () => {
    expect(fuelStops({ ...base, routeKm: 289 }).stops).toBe(0);
  });
  it('a stop at the very start when the starting fuel is under the reserve', () => {
    const r = fuelStops({ ...base, reserveL: 6, startFraction: 0.25, routeKm: 100 });
    expect(r.fillBy[0]).toBe(0);
    expect(r.stops).toBeGreaterThanOrEqual(1);
  });
  it('a margin brings every stop closer', () => {
    const r = fuelStops({ ...base, marginPct: 30, routeKm: 600 });
    expect(r.fillBy[0]).toBeCloseTo(14.45 / 0.065, 9);
  });
  it('a reserve that leaves no usable fuel gives no stops rather than looping', () => {
    expect(fuelStops({ ...base, reserveL: 17, routeKm: 600 })).toEqual({ stops: 0, fillBy: [] });
  });
});

describe('fuelForTripL', () => {
  it('consumption times distance, with the margin', () => {
    expect(fuelForTripL(600, 5, 0)).toBeCloseTo(30, 9);
    expect(fuelForTripL(600, 5, 20)).toBeCloseTo(36, 9);
  });
});

describe('pointAtDistance', () => {
  const lon = Float64Array.from([0, 1, 1]);
  const lat = Float64Array.from([0, 0, 2]);
  const cumulative = Float64Array.from([0, 100_000, 300_000]);
  it('interpolates linearly between two points', () => {
    expect(pointAtDistance(cumulative, lon, lat, 50)).toEqual({ lon: 0.5, lat: 0 });
    expect(pointAtDistance(cumulative, lon, lat, 200)).toEqual({ lon: 1, lat: 1 });
  });
  it('gives a vertex exactly at its distance', () => {
    expect(pointAtDistance(cumulative, lon, lat, 100)).toEqual({ lon: 1, lat: 0 });
  });
  it('clamps before the start and after the end', () => {
    expect(pointAtDistance(cumulative, lon, lat, -5)).toEqual({ lon: 0, lat: 0 });
    expect(pointAtDistance(cumulative, lon, lat, 900)).toEqual({ lon: 1, lat: 2 });
  });
  it('gives null for an empty route', () => {
    expect(pointAtDistance(new Float64Array(0), new Float64Array(0), new Float64Array(0), 5)).toBeNull();
  });
  it('gives the only point of a one-point route', () => {
    expect(pointAtDistance(Float64Array.from([0]), Float64Array.from([3]), Float64Array.from([4]), 5)).toEqual({
      lon: 3,
      lat: 4,
    });
  });
  it('does not divide by zero across a repeated point', () => {
    const p = pointAtDistance(
      Float64Array.from([0, 0, 1000]),
      Float64Array.from([5, 5, 6]),
      Float64Array.from([5, 5, 6]),
      0,
    );
    expect(p).toEqual({ lon: 5, lat: 5 });
  });
});

describe('referenceTable', () => {
  it('works each cell out with a 15 % reserve kept', () => {
    const rows = referenceTable([10, 17], [5]);
    expect(rows[0].tankL).toBe(10);
    expect(rows[0].km[0]).toBeCloseTo(170, 9);
    expect(rows[1].km[0]).toBeCloseTo(289, 9);
  });
});
