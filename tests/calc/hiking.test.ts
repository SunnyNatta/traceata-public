import { describe, expect, it } from 'vitest';
import {
  PACE_FACTOR,
  backBy,
  langmuirHours,
  naismithHours,
  naismithWithLangmuir,
  planDay,
  profileArrays,
  referenceTable,
  referenceTableMiles,
  toblerHoursProfile,
  toblerHoursSimple,
  toblerKmh,
  withBreaks,
} from '../../src/lib/calc/hiking';

const minutes = (hours: number) => Math.round(hours * 60);

describe('naismithHours', () => {
  it('is 5 km an hour plus an hour per 600 m: 10 km and 600 m take 3 h', () => {
    expect(naismithHours({ km: 10, climbM: 600 })).toBeCloseTo(3, 10);
  });
  it('has no climb term on the flat', () => {
    expect(naismithHours({ km: 4, climbM: 0 })).toBeCloseTo(0.8, 10);
  });
});

describe('langmuirHours', () => {
  it('takes 10 min off per 300 m of gentle descent', () => {
    expect(minutes(langmuirHours({ descentM: 1200, steepness: 'gentle' }))).toBe(-40);
  });
  it('adds 10 min per 300 m of steep descent', () => {
    expect(minutes(langmuirHours({ descentM: 600, steepness: 'steep' }))).toBe(20);
  });
  it('makes no correction for a mixed descent', () => {
    expect(langmuirHours({ descentM: 900, steepness: 'mixed' })).toBe(0);
  });
});

describe('naismithWithLangmuir', () => {
  it('20 km, 1200 m up, 1200 m down, gentle: 6 h less 40 min is 5 h 20 min', () => {
    const hours = naismithWithLangmuir({ km: 20, climbM: 1200, descentM: 1200, steepness: 'gentle' });
    expect(minutes(hours)).toBe(320);
  });
  it('4 km flat with a steep descent of 0 m is 48 min', () => {
    expect(minutes(naismithWithLangmuir({ km: 4, climbM: 0, descentM: 0, steepness: 'steep' }))).toBe(48);
  });
  it('10 km, 600 m, mixed, is 3 h 0 min', () => {
    expect(minutes(naismithWithLangmuir({ km: 10, climbM: 600, descentM: 0, steepness: 'mixed' }))).toBe(180);
  });
  it('never lets a gentle descent bring the time below the flat-distance time', () => {
    // 10 km flat time is 2 h; a huge gentle descent would otherwise take it below.
    const hours = naismithWithLangmuir({ km: 10, climbM: 0, descentM: 10_000, steepness: 'gentle' });
    expect(hours).toBeCloseTo(2, 10);
  });
  it('does not floor a steep descent', () => {
    const hours = naismithWithLangmuir({ km: 10, climbM: 0, descentM: 300, steepness: 'steep' });
    expect(minutes(hours)).toBe(130);
  });
});

describe('PACE_FACTOR', () => {
  it('is 1.25, 1 and 0.85', () => {
    expect(PACE_FACTOR).toEqual({ relaxed: 1.25, average: 1, fit: 0.85 });
  });
});

describe('toblerKmh', () => {
  it('peaks at 6 km/h on a 5% downhill', () => {
    expect(toblerKmh(-0.05)).toBeCloseTo(6, 2);
  });
  it('is 5.04 km/h on the flat', () => {
    expect(toblerKmh(0)).toBeCloseTo(5.04, 2);
  });
  it('is 2.50 km/h on a 20% climb', () => {
    expect(toblerKmh(0.2)).toBeCloseTo(2.5, 2);
  });
  it('stays positive and finite on an absurdly steep slope', () => {
    expect(toblerKmh(500)).toBeGreaterThan(0);
    expect(toblerKmh(-500)).toBeGreaterThan(0);
    expect(toblerKmh(500)).toBe(toblerKmh(1));
  });
});

describe('toblerHoursSimple', () => {
  it('is the flat time at 5.04 km/h when there is no climb or descent', () => {
    expect(toblerHoursSimple({ km: 10, climbM: 0, descentM: 0 })).toBeCloseTo(10 / toblerKmh(0), 10);
  });
  it('splits the distance in proportion to climb and descent', () => {
    // 10 km, 500 m up, 500 m down: 5 km at +10%, 5 km at -10%.
    const expected = 5 / toblerKmh(0.1) + 5 / toblerKmh(-0.1);
    expect(toblerHoursSimple({ km: 10, climbM: 500, descentM: 500 })).toBeCloseTo(expected, 10);
  });
  it('handles a climb with no descent', () => {
    expect(toblerHoursSimple({ km: 5, climbM: 500, descentM: 0 })).toBeCloseTo(5 / toblerKmh(0.1), 10);
  });
  it('handles a descent with no climb', () => {
    expect(toblerHoursSimple({ km: 5, climbM: 0, descentM: 250 })).toBeCloseTo(5 / toblerKmh(-0.05), 10);
  });
});

describe('profileArrays', () => {
  it('accumulates distance along the fixes and keeps missing elevations as NaN', () => {
    const { distance, ele } = profileArrays([
      { lat: 0, lon: 0, ele: 10, time: null },
      { lat: 0, lon: 0.001, ele: null, time: null },
      { lat: 0, lon: 0.002, ele: 30, time: null },
    ]);
    expect(distance[0]).toBe(0);
    expect(distance[1]).toBeCloseTo(111.19, 1);
    expect(distance[2]).toBeCloseTo(222.39, 1);
    expect(ele[0]).toBe(10);
    expect(ele[1]).toBeNaN();
    expect(ele[2]).toBe(30);
  });
});

describe('toblerHoursProfile', () => {
  const line = (n: number, step: number, rise: (i: number) => number) => ({
    distance: Float64Array.from({ length: n }, (_, i) => i * step),
    ele: Float32Array.from({ length: n }, (_, i) => rise(i)),
  });

  it('on a flat line of 10 km is the flat Tobler time', () => {
    const { distance, ele } = line(101, 100, () => 100);
    expect(toblerHoursProfile(distance, ele)).toBeCloseTo(10 / toblerKmh(0), 6);
  });

  it('on a steady 10% climb uses the 10% speed', () => {
    const { distance, ele } = line(101, 100, (i) => i * 10);
    expect(toblerHoursProfile(distance, ele)).toBeCloseTo(10 / toblerKmh(0.1), 4);
  });

  it('counts steps with no elevation as flat', () => {
    const { distance } = line(101, 100, () => 0);
    const ele = new Float32Array(101).fill(NaN);
    expect(toblerHoursProfile(distance, ele)).toBeCloseTo(10 / toblerKmh(0), 6);
  });

  it('is zero for fewer than two points', () => {
    expect(toblerHoursProfile(new Float64Array([0]), new Float32Array([5]))).toBe(0);
    expect(toblerHoursProfile(new Float64Array(), new Float32Array())).toBe(0);
  });

  it('ignores steps that go nowhere', () => {
    const distance = Float64Array.from([0, 0, 0, 1000]);
    const ele = Float32Array.from([0, 0, 0, 0]);
    expect(toblerHoursProfile(distance, ele)).toBeCloseTo(1 / toblerKmh(0), 6);
  });

  it('smooths GPS elevation noise over the 50 m window', () => {
    // Points every 10 m on level ground, elevation jittering by 2 m: every single step looks like a 20% slope.
    const noisy = line(201, 10, (i) => (i % 2 === 0 ? 0 : 2));
    const flat = toblerHoursProfile(noisy.distance, new Float32Array(201));
    expect(toblerHoursProfile(noisy.distance, noisy.ele)).toBeLessThan(flat * 1.05);
    // Taking the slope step by step lets the noise through.
    expect(toblerHoursProfile(noisy.distance, noisy.ele, 10)).toBeGreaterThan(flat * 1.3);
  });
});

describe('withBreaks', () => {
  const rest = { everyHourMin: 5, lunchMin: 30 };
  it('3 h 30 min moving with 5 min every hour and a 30 min lunch is 4 h 15 min', () => {
    expect(minutes(withBreaks(3.5, rest))).toBe(255);
  });
  it('gives no break after the last full hour: exactly 3 h has 2 breaks and no lunch', () => {
    expect(minutes(withBreaks(3, rest))).toBe(190);
  });
  it('adds no lunch under 3 h: 2 h 59 min', () => {
    expect(minutes(withBreaks(2 + 59 / 60, rest))).toBe(179 + 10);
  });
  it('adds lunch one minute over 3 h', () => {
    expect(minutes(withBreaks(3 + 1 / 60, rest))).toBe(181 + 15 + 30);
  });
  it('gives no break to a walk under an hour', () => {
    expect(minutes(withBreaks(0.5, rest))).toBe(30);
    expect(minutes(withBreaks(1, rest))).toBe(60);
  });
  it('adds nothing with no breaks and no lunch', () => {
    expect(withBreaks(5.5, { everyHourMin: 0, lunchMin: 0 })).toBeCloseTo(5.5, 10);
  });
  it('is not thrown by floating point just above a whole hour', () => {
    expect(minutes(withBreaks(2.0000000001, { everyHourMin: 10, lunchMin: 0 }))).toBe(120 + 10);
  });
});

describe('backBy', () => {
  it('adds the time to the start on the same day', () => {
    expect(backBy(8 * 60, 4.25)).toEqual({ minutes: 12 * 60 + 15, nextDay: false, days: 0 });
  });
  it('08:00 plus 17.5 h is 01:30 the next day', () => {
    expect(backBy(8 * 60, 17.5)).toEqual({ minutes: 90, nextDay: true, days: 1 });
  });
  it('counts a landing exactly at midnight as the next day', () => {
    expect(backBy(8 * 60, 16)).toEqual({ minutes: 0, nextDay: true, days: 1 });
  });
  it('counts whole days for a very long walk', () => {
    expect(backBy(0, 50).days).toBe(2);
  });
});

describe('planDay', () => {
  it('puts moving time, breaks and the clock together', () => {
    const plan = planDay(3.5, { everyHourMin: 5, lunchMin: 30, startMinutes: 8 * 60 });
    expect(minutes(plan.movingHours)).toBe(210);
    expect(minutes(plan.totalHours)).toBe(255);
    expect(plan.back).toEqual({ minutes: 12 * 60 + 15, nextDay: false, days: 0 });
  });
});

describe('referenceTable', () => {
  it('works each distance against each climb with the same Naismith function', () => {
    const table = referenceTable([5, 10], [0, 600]);
    expect(table).toEqual([
      { km: 5, hours: [1, 2] },
      { km: 10, hours: [2, 3] },
    ]);
  });
});

describe('referenceTableMiles', () => {
  it('converts miles and feet, then uses the same Naismith function', () => {
    const [two, five] = referenceTableMiles([2, 5], [0, 1000]);
    expect(two.miles).toBe(2);
    expect(two.hours.map(minutes)).toEqual([39, 69]);
    // The 5 mile times are quoted in the page's description and FAQ.
    expect(five.miles).toBe(5);
    expect(five.hours.map(minutes)).toEqual([97, 127]);
  });
});
