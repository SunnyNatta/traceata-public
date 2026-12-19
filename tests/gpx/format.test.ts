import { describe, expect, it } from 'vitest';
import {
  kickerLine,
  clockTime,
  defaultUnits,
  distanceAxisUnit,
  distanceMeasure,
  duration,
  heightMeasure,
  joinMeasure,
  kickerDate,
  speedMeasure,
  utcOffsetLabel,
  visitorOffset,
  wallClock,
} from '../../src/scripts/gpx/format';

describe('defaultUnits', () => {
  it.each([
    ['en-US', 'imperial'],
    ['en-us', 'imperial'],
    ['en-LR', 'imperial'],
    ['my-MM', 'imperial'],
    ['en-GB', 'metric'],
    ['de', 'metric'],
    ['', 'metric'],
  ])('%s is %s', (lang, expected) => {
    expect(defaultUnits(lang)).toBe(expected);
  });
});

describe('distanceMeasure', () => {
  it.each([
    [0, 'metric', '0', 'm'],
    [999.4, 'metric', '999', 'm'],
    [1000, 'metric', '1.00', 'km'],
    [9999, 'metric', '10.00', 'km'],
    [10_000, 'metric', '10.0', 'km'],
    [42_300, 'metric', '42.3', 'km'],
    [1609.344, 'imperial', '1.00', 'mi'],
    [16_094, 'imperial', '10.0', 'mi'],
    [5000, 'imperial', '3.11', 'mi'],
    [1852, 'nautical', '1.00', 'nm'],
    [100, 'nautical', '0.05', 'nm'],
    [37_040, 'nautical', '20.0', 'nm'],
  ] as const)('%s m in %s is %s %s', (m, units, value, unit) => {
    expect(distanceMeasure(m, units, 'en')).toEqual({ value, unit });
  });

  it('groups thousands for the locale', () => {
    expect(distanceMeasure(1_234_000, 'metric', 'en').value).toBe('1,234.0');
  });
});

describe('heightMeasure', () => {
  it('is whole metres in metric', () => {
    expect(heightMeasure(1239.6, 'metric', 'en')).toEqual({ value: '1,240', unit: 'm' });
  });
  it('is whole feet in imperial and nautical', () => {
    expect(heightMeasure(100, 'imperial', 'en')).toEqual({ value: '328', unit: 'ft' });
    expect(heightMeasure(100, 'nautical', 'en')).toEqual({ value: '328', unit: 'ft' });
  });
});

describe('speedMeasure', () => {
  it('is km/h, mph or kn with one decimal', () => {
    expect(speedMeasure(10, 'metric', 'en')).toEqual({ value: '36.0', unit: 'km/h' });
    expect(speedMeasure(10, 'imperial', 'en')).toEqual({ value: '22.4', unit: 'mph' });
    expect(speedMeasure(10, 'nautical', 'en')).toEqual({ value: '19.4', unit: 'kn' });
  });
});

describe('distanceAxisUnit', () => {
  it('names the axis unit and its size', () => {
    expect(distanceAxisUnit('metric')).toEqual({ unit: 'km', meters: 1000 });
    expect(distanceAxisUnit('imperial')).toEqual({ unit: 'mi', meters: 1609.344 });
    expect(distanceAxisUnit('nautical')).toEqual({ unit: 'nm', meters: 1852 });
  });
});

describe('joinMeasure', () => {
  it('puts a space between value and unit', () => {
    expect(joinMeasure({ value: '1.2', unit: 'km' })).toBe('1.2 km');
  });
});

describe('duration', () => {
  it.each([
    [0, '0 s'],
    [5, '5 s'],
    [59.6, '1 min 00 s'],
    [724, '12 min 04 s'],
    [3600, '1 h 00 min'],
    [7500, '2 h 05 min'],
    [86_399, '23 h 59 min'],
    [86_400, '1 d 0 h'],
    [273_600, '3 d 4 h'],
    [-5, '0 s'],
  ])('%s s is %s', (seconds, expected) => {
    expect(duration(seconds, 'en')).toBe(expected);
  });
});

describe('utcOffsetLabel', () => {
  it.each([
    [0, 'GMT'],
    [120, 'GMT+2'],
    [-180, 'GMT-3'],
    [330, 'GMT+5:30'],
    [-210, 'GMT-3:30'],
  ])('%s minutes is %s', (minutes, expected) => {
    expect(utcOffsetLabel(minutes)).toBe(expected);
  });
});

describe('wallClock', () => {
  const ms = Date.UTC(2026, 5, 3, 6, 0, 0);
  it('shows the clock where it was recorded, without a label when it is the visitor offset', () => {
    expect(wallClock(ms, 120, 120, 'en')).toMatch(/^Jun 3, 2026,? at 8:00\s?AM$|^Jun 3, 2026, 8:00\s?AM$/);
  });
  it('adds the offset when it differs from the visitor', () => {
    expect(wallClock(ms, 120, 0, 'en')).toMatch(/8:00\s?AM GMT\+2$/);
  });
  it('is the visitor local time when the file names no zone', () => {
    expect(wallClock(ms, null, 0, 'en')).toBe(
      new Date(ms).toLocaleString('en', { dateStyle: 'medium', timeStyle: 'short' }),
    );
  });
});

describe('clockTime', () => {
  it('is 24-hour in the file offset', () => {
    expect(clockTime(Date.UTC(2026, 5, 3, 12, 32), 120, 'en')).toBe('14:32');
  });
  it('is local without an offset', () => {
    expect(clockTime(Date.UTC(2026, 5, 3, 12, 32), null, 'en')).toMatch(/^\d{2}:\d{2}$/);
  });
});

describe('kickerDate', () => {
  it('is day, short month, year', () => {
    expect(kickerDate(Date.UTC(2026, 5, 3, 12), 'en-GB')).toBe('3 Jun 2026');
  });
});

describe('visitorOffset', () => {
  it('is minutes east of UTC', () => {
    const ms = Date.UTC(2026, 5, 3);
    expect(visitorOffset(ms)).toBe(-new Date(ms).getTimezoneOffset());
  });
});

describe('kickerLine', () => {
  const ms = Date.UTC(2026, 5, 3, 12);
  it('names the date, or just the file without one', () => {
    expect(kickerLine(ms, 0, 'en-GB')).toBe('GPX · 3 Jun 2026');
    expect(kickerLine(null, 0, 'en-GB')).toBe('GPX file');
  });
  it('adds the number of steps once there is one', () => {
    expect(kickerLine(ms, 1, 'en-GB')).toBe('GPX · 3 Jun 2026 · Edited (1 step)');
    expect(kickerLine(ms, 3, 'en-GB')).toBe('GPX · 3 Jun 2026 · Edited (3 steps)');
    expect(kickerLine(null, 2, 'en-GB')).toBe('GPX file · Edited (2 steps)');
  });
  it('names another format', () => {
    expect(kickerLine(ms, 0, 'en-GB', 'KML')).toBe('KML · 3 Jun 2026');
    expect(kickerLine(null, 0, 'en-GB', 'CSV')).toBe('CSV file');
  });
});
