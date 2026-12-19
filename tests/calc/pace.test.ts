import { describe, expect, it } from 'vitest';
import {
  KNOT,
  MI,
  NM,
  formatClock,
  fromPace,
  fromSpeed,
  parseClock,
  solve,
  speedFormatter,
  splits,
  toPace,
  toSpeed,
  type PaceUnit,
  type SpeedUnit,
} from '../../src/lib/calc/pace';

const SPEED_UNITS: SpeedUnit[] = ['kmh', 'mph', 'knots', 'mps'];
const PACE_UNITS: PaceUnit[] = ['km', 'mi', '500m'];

/** A small seeded generator (mulberry32) so the property test is repeatable. */
function seeded(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('constants', () => {
  it('uses the exact metre sizes', () => {
    expect(MI).toBe(1609.344);
    expect(NM).toBe(1852);
    expect(KNOT).toBeCloseTo(0.514444, 5);
  });
});

describe('speed conversion', () => {
  it('reads and writes every unit', () => {
    expect(fromSpeed(36, 'kmh')).toBeCloseTo(10, 9);
    expect(fromSpeed(10, 'mps')).toBe(10);
    expect(toSpeed(10, 'kmh')).toBeCloseTo(36, 9);
    expect(toSpeed(10, 'mps')).toBe(10);
  });
  it('10 knots is 18.5 km/h', () => {
    expect(toSpeed(fromSpeed(10, 'knots'), 'kmh')).toBeCloseTo(18.52, 9);
  });
  it('6:00/km is 10.0 km/h and 6.2 mph', () => {
    const mps = fromPace(360, 'km');
    expect(speedFormatter('en')(toSpeed(mps, 'kmh'), 'kmh')).toBe('10.0');
    expect(speedFormatter('en')(toSpeed(mps, 'mph'), 'mph')).toBe('6.2');
  });
  it('formats m/s with two decimals and the others with one', () => {
    const f = speedFormatter('en');
    expect(f(2.777, 'mps')).toBe('2.78');
    expect(f(12.04, 'knots')).toBe('12.0');
  });
  it('formats in the visitor’s locale', () => {
    expect(speedFormatter('de')(12.5, 'kmh')).toBe('12,5');
  });
});

describe('pace conversion', () => {
  it('6:00/km is 9:39/mi', () => {
    expect(formatClock(toPace(fromPace(360, 'km'), 'mi'))).toBe('9:39');
  });
  it('12 km/h is 5:00/km', () => {
    expect(formatClock(toPace(fromSpeed(12, 'kmh'), 'km'))).toBe('5:00');
  });
  it('2:00 per 500 m is 15.0 km/h', () => {
    expect(speedFormatter('en')(toSpeed(fromPace(120, '500m'), 'kmh'), 'kmh')).toBe('15.0');
  });
});

describe('round trips (1,000 seeded speeds from 0.5 to 300 km/h)', () => {
  const random = seeded(14);
  const speeds = Array.from({ length: 1000 }, () => 0.5 + random() * 299.5);
  it.each(SPEED_UNITS)('speed in %s gives back the same km/h at display precision', (unit) => {
    for (const kmh of speeds) {
      const back = toSpeed(fromSpeed(toSpeed(fromSpeed(kmh, 'kmh'), unit), unit), 'kmh');
      expect(back.toFixed(1)).toBe(kmh.toFixed(1));
    }
  });
  it.each(PACE_UNITS)('pace per %s gives back the same km/h at display precision', (per) => {
    for (const kmh of speeds) {
      const back = toSpeed(fromPace(toPace(fromSpeed(kmh, 'kmh'), per), per), 'kmh');
      expect(back.toFixed(1)).toBe(kmh.toFixed(1));
    }
  });
  it('a pace to the second gives back the same second', () => {
    for (const kmh of speeds) {
      const seconds = Math.round(toPace(fromSpeed(kmh, 'kmh'), 'km'));
      expect(Math.round(toPace(fromPace(seconds, 'km'), 'km'))).toBe(seconds);
    }
  });
});

describe('parseClock', () => {
  it.each([
    ['5:30', 330],
    ['1:05:00', 3900],
    ['5.5', 330],
    ['5,5', 330],
    ['25:00', 1500],
    ['0:45', 45],
    ['  6:00 ', 360],
    ['90', 5400],
    ['100:00', 6000],
  ])('reads %s as %d s', (text, seconds) => {
    expect(parseClock(text)).toEqual({ ok: true, seconds });
  });
  it.each(['5:60', '1:60:00', '-1:00', '5:5', '1:2:3:4', 'abc', '5:3a', '1:5:00', ':30', '5.5.5'])(
    'refuses %s',
    (text) => {
      expect(parseClock(text)).toEqual({ ok: false, reason: 'invalid' });
    },
  );
  it('treats blank text as empty', () => {
    expect(parseClock('  ')).toEqual({ ok: false, reason: 'empty' });
  });
});

describe('formatClock', () => {
  it.each([
    [330, '5:30'],
    [3900, '1:05:00'],
    [3599.6, '1:00:00'],
    [59.6, '1:00'],
    [5, '0:05'],
    [12659, '3:30:59'],
    [0, '0:00'],
  ])('%d s is %s', (seconds, text) => {
    expect(formatClock(seconds)).toBe(text);
  });
});

describe('solve', () => {
  it('5 km in 25:00 is 5:00/km', () => {
    expect(solve({ distanceM: 5000, timeS: 1500 }, 'pace')).toBeCloseTo(300, 9);
  });
  it('a marathon at 5:00/km takes 3:30:59', () => {
    expect(formatClock(solve({ distanceM: 42195, paceSPerKm: 300 }, 'time') ?? NaN)).toBe('3:30:59');
  });
  it('a half marathon at 5:00/km takes 1:45:29', () => {
    expect(formatClock(solve({ distanceM: 21097.5, paceSPerKm: 300 }, 'time') ?? NaN)).toBe('1:45:29');
  });
  it('works out the distance from time and pace', () => {
    expect(solve({ timeS: 1500, paceSPerKm: 300 }, 'distance')).toBeCloseTo(5000, 9);
  });
  it.each([
    [{ timeS: 1500 }, 'time'],
    [{ distanceM: 5000 }, 'pace'],
    [{ distanceM: 0, timeS: 100 }, 'pace'],
    [{ distanceM: 5000, timeS: 0 }, 'pace'],
    [{ distanceM: 5000, paceSPerKm: -1 }, 'time'],
    [{ timeS: 100, paceSPerKm: Number.NaN }, 'distance'],
  ] as const)('is null when an input is missing or not positive (%j → %s)', (given, target) => {
    expect(solve(given, target)).toBeNull();
  });
});

describe('splits', () => {
  it('one row per whole unit and the exact end', () => {
    const rows = splits(2500, 300, 1000);
    expect(rows).toEqual([
      { atM: 1000, timeS: 300 },
      { atM: 2000, timeS: 600 },
      { atM: 2500, timeS: 750 },
    ]);
  });
  it('does not repeat the end when the distance is a whole number of units', () => {
    expect(splits(2000, 300, 1000)).toEqual([
      { atM: 1000, timeS: 300 },
      { atM: 2000, timeS: 600 },
    ]);
  });
  it('is a single row under one unit', () => {
    expect(splits(400, 300, 1000)).toEqual([{ atM: 400, timeS: 120 }]);
  });
  it('keeps the exact distance for a half marathon', () => {
    const rows = splits(21097.5, 300, 1000);
    expect(rows).toHaveLength(22);
    expect(rows.at(-1)).toEqual({ atM: 21097.5, timeS: 6329.25 });
  });
  it('counts miles by their size', () => {
    expect(splits(MI * 2, 480, MI)).toEqual([
      { atM: MI, timeS: 480 },
      { atM: MI * 2, timeS: 960 },
    ]);
  });
  it('is empty for no distance', () => {
    expect(splits(0, 300, 1000)).toEqual([]);
  });
});
