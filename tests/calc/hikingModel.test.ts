import { describe, expect, it } from 'vitest';
import {
  defaultDistanceUnit,
  estimate,
  FILE_MESSAGES,
  fieldMessage,
  fillFromRoute,
  parseClock,
  parseForm,
  type RawForm,
} from '../../src/lib/calc/hikingModel';
import { toblerHoursSimple, toblerKmh } from '../../src/lib/calc/hiking';

const raw = (over: Partial<RawForm> = {}): RawForm => ({
  distance: '10',
  climb: '600',
  descent: '0',
  unit: 'km',
  steepness: 'mixed',
  pace: 'average',
  breakEvery: '0',
  lunch: '0',
  start: '08:00',
  ...over,
});

describe('defaultDistanceUnit', () => {
  it('is miles in the US, Liberia and Myanmar, kilometres elsewhere', () => {
    expect(defaultDistanceUnit('en-US')).toBe('mi');
    expect(defaultDistanceUnit('en-GB')).toBe('km');
    expect(defaultDistanceUnit('de')).toBe('km');
  });
});

describe('parseClock', () => {
  it.each([
    ['08:00', 480],
    ['00:00', 0],
    ['23:59', 1439],
    ['8:05', 485],
  ])('reads %s', (text, minutes) => {
    expect(parseClock(text)).toBe(minutes);
  });
  it.each(['', '24:00', '12:60', 'noon', '12'])('refuses %j', (text) => {
    expect(parseClock(text)).toBeNull();
  });
});

describe('parseForm', () => {
  it('reads kilometres and metres as they are', () => {
    const r = parseForm(raw(), 'en');
    expect(r).toMatchObject({ ok: true, input: { km: 10, climbM: 600, descentM: 0, startMinutes: 480 } });
  });

  it('converts miles and feet', () => {
    const r = parseForm(raw({ unit: 'mi', distance: '10', climb: '1000', descent: '2000' }), 'en');
    if (!r.ok) throw new Error('not ok');
    expect(r.input.km).toBeCloseTo(16.09344, 5);
    expect(r.input.climbM).toBeCloseTo(304.8, 1);
    expect(r.input.descentM).toBeCloseTo(609.6, 1);
  });

  it('reads the pace, steepness and rests', () => {
    const r = parseForm(raw({ pace: 'fit', steepness: 'gentle', breakEvery: '10', lunch: '45' }), 'en');
    expect(r).toMatchObject({
      ok: true,
      input: { pace: 'fit', steepness: 'gentle', rests: { everyHourMin: 10, lunchMin: 45 } },
    });
  });

  it('falls back to the defaults for values it does not know', () => {
    const r = parseForm(raw({ pace: 'sprint', steepness: '?', breakEvery: '7', lunch: 'x' }), 'en');
    expect(r).toMatchObject({
      ok: true,
      input: { pace: 'average', steepness: 'mixed', rests: { everyHourMin: 5, lunchMin: 30 } },
    });
  });

  it('reports each empty, unreadable or out-of-range field', () => {
    const r = parseForm(raw({ distance: '', climb: 'abc', descent: '10001' }), 'en');
    expect(r).toEqual({ ok: false, errors: { distance: 'empty', climb: 'nan', descent: 'range' } });
  });

  it.each([
    ['0.1', true],
    ['0.09', false],
    ['200', true],
    ['200.1', false],
  ])('limits the distance to 0.1 to 200: %s is ok %s', (distance, ok) => {
    expect(parseForm(raw({ distance }), 'en').ok).toBe(ok);
  });

  it.each([
    ['0', true],
    ['10000', true],
    ['-1', false],
    ['10001', false],
  ])('limits the climb to 0 to 10,000: %s is ok %s', (climb, ok) => {
    expect(parseForm(raw({ climb }), 'en').ok).toBe(ok);
  });

  it('reports a start time that is not a time', () => {
    expect(parseForm(raw({ start: '' }), 'en')).toEqual({ ok: false, errors: { start: 'empty' } });
  });

  it('reads a comma decimal in a comma locale', () => {
    expect(parseForm(raw({ distance: '1,5' }), 'de')).toMatchObject({ ok: true, input: { km: 1.5 } });
  });
});

describe('fieldMessage', () => {
  it('names the range and the unit', () => {
    expect(fieldMessage('distance', 'km')).toBe('Enter a distance between 0.1 and 200 km.');
    expect(fieldMessage('distance', 'mi')).toBe('Enter a distance between 0.1 and 200 mi.');
    expect(fieldMessage('climb', 'km')).toBe('Enter a total climb between 0 and 10,000 m.');
    expect(fieldMessage('descent', 'mi')).toBe('Enter a total descent between 0 and 10,000 ft.');
    expect(fieldMessage('start', 'km')).toBe('Enter a start time, like 08:00.');
  });
});

describe('estimate (the worked examples)', () => {
  const run = (over: Partial<RawForm>, profile = null as Parameters<typeof estimate>[1]) => {
    const parsed = parseForm(raw(over), 'en');
    if (!parsed.ok) throw new Error('not ok');
    return estimate(parsed.input, profile);
  };
  const mins = (hours: number) => Math.round(hours * 60);

  it('10 km, 600 m climb, average: Naismith 3 h 0 min', () => {
    expect(mins(run({}).naismith.movingHours)).toBe(180);
  });

  it('20 km, 1,200 m up and down, gentle: Naismith 5 h 20 min', () => {
    const r = run({ distance: '20', climb: '1200', descent: '1200', steepness: 'gentle' });
    expect(mins(r.naismith.movingHours)).toBe(320);
  });

  it('applies the pace factor after the rest of the sum', () => {
    expect(mins(run({ pace: 'relaxed' }).naismith.movingHours)).toBe(225);
    expect(mins(run({ pace: 'fit' }).naismith.movingHours)).toBe(153);
  });

  it('adds breaks and works the back-by time', () => {
    const r = run({ distance: '10', climb: '600', breakEvery: '5', lunch: '30' });
    // 3 h moving: 2 breaks, no lunch (not over 3 h).
    expect(mins(r.naismith.totalHours)).toBe(190);
    expect(r.naismith.back).toEqual({ minutes: 8 * 60 + 190, nextDay: false, days: 0 });
  });

  it('works Tobler without a profile from the simple split', () => {
    const r = run({ distance: '10', climb: '500', descent: '500' });
    expect(r.tobler.movingHours).toBeCloseTo(toblerHoursSimple({ km: 10, climbM: 500, descentM: 500 }), 10);
  });

  it('works Tobler along a profile when one is given', () => {
    const distance = Float64Array.from({ length: 101 }, (_, i) => i * 100);
    const ele = new Float32Array(101);
    const r = run({ distance: '10', climb: '0', descent: '0' }, { distance, ele });
    expect(r.tobler.movingHours).toBeCloseTo(10 / toblerKmh(0), 6);
  });

  it('applies the pace factor to Tobler too', () => {
    const flat = run({ climb: '0', descent: '0' }).tobler.movingHours;
    expect(run({ climb: '0', descent: '0', pace: 'relaxed' }).tobler.movingHours).toBeCloseTo(flat * 1.25, 10);
  });
});

describe('fillFromRoute', () => {
  const route = { distanceMeters: 6027.5, climbMeters: 794.6 as number | null, descentMeters: 12.2 as number | null };

  it('fills kilometres and metres, rounded for the fields', () => {
    expect(fillFromRoute(route, 'km')).toEqual({ distance: '6.03', climb: '795', descent: '12' });
  });

  it('fills miles and feet', () => {
    expect(fillFromRoute(route, 'mi')).toEqual({ distance: '3.75', climb: '2607', descent: '40' });
  });

  it('fills only the distance when the file has no elevation', () => {
    expect(fillFromRoute({ distanceMeters: 5000, climbMeters: null, descentMeters: null }, 'km')).toEqual({
      distance: '5',
      climb: null,
      descent: null,
    });
  });
});

describe('FILE_MESSAGES', () => {
  it('has words for every failure', () => {
    for (const reason of ['too-big', 'not-gpx', 'unreadable', 'empty', 'no-route'] as const)
      expect(FILE_MESSAGES[reason].length).toBeGreaterThan(10);
  });
});
