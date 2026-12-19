import { describe, expect, it } from 'vitest';
import {
  FALLBACK_ZONES,
  backCheck,
  coordinateText,
  dayBar,
  fixedZoneFor,
  geoFailure,
  offsetLabel,
  parseDaylightForm,
  parseDurationMinutes,
  parseStartTime,
  referenceRows,
  todayIso,
  validDate,
  yearRows,
  zoneGroups,
  zoneOffsetOnDay,
  zoneWarning,
} from '../../src/lib/calc/daylightModel';
import { dayTimes } from '../../src/lib/calc/sun';

const raw = { lat: '51.51', lon: '-0.13', date: '2026-06-21', zone: 'Europe/London' };

describe('validDate', () => {
  it.each(['2026-06-21', '2024-02-29', '1900-01-01', '2100-12-31'])('accepts %s', (d) => {
    expect(validDate(d)).toBe(true);
  });
  it.each(['', '2026-6-21', '2026-02-30', '2025-02-29', '1899-12-31', '2101-01-01', '2026-13-01', 'tomorrow'])(
    'refuses %j',
    (d) => {
      expect(validDate(d)).toBe(false);
    },
  );
});

describe('parseDaylightForm', () => {
  it('reads a place, a day and a zone', () => {
    expect(parseDaylightForm(raw)).toEqual({
      ok: true,
      input: { lat: 51.51, lon: -0.13, dateIso: '2026-06-21', zone: 'Europe/London' },
    });
  });
  it('reads hemisphere letters and DMS', () => {
    const result = parseDaylightForm({ ...raw, lat: '51° 30′ N', lon: '0.13 W' });
    expect(result.ok && result.input.lat).toBeCloseTo(51.5, 9);
    expect(result.ok && result.input.lon).toBeCloseTo(-0.13, 9);
  });
  it('is the waiting state, without errors, when both coordinates are empty', () => {
    expect(parseDaylightForm({ ...raw, lat: ' ', lon: '' })).toEqual({ ok: false, empty: true, errors: {} });
  });
  it('asks for the missing coordinate', () => {
    expect(parseDaylightForm({ ...raw, lon: '' })).toEqual({ ok: false, empty: false, errors: { lon: 'empty' } });
    expect(parseDaylightForm({ ...raw, lat: '' })).toEqual({ ok: false, empty: false, errors: { lat: 'empty' } });
  });
  it('flags out-of-range and unreadable coordinates and a bad date together', () => {
    expect(parseDaylightForm({ lat: '95', lon: 'east', date: '', zone: 'UTC' })).toEqual({
      ok: false,
      empty: false,
      errors: { lat: 'invalid', lon: 'invalid', date: 'empty' },
    });
    expect(parseDaylightForm({ ...raw, date: '2026-02-31' })).toEqual({
      ok: false,
      empty: false,
      errors: { date: 'invalid' },
    });
  });
});

describe('coordinateText', () => {
  it('rounds to 3 decimals', () => {
    expect(coordinateText(48.858372)).toBe('48.858');
    expect(coordinateText(-0.1278)).toBe('-0.128');
    expect(coordinateText(2)).toBe('2');
  });
});

describe('geoFailure', () => {
  it('maps permission denied (1) to denied and the rest to unavailable', () => {
    expect(geoFailure(1)).toBe('denied');
    expect(geoFailure(2)).toBe('unavailable');
    expect(geoFailure(3)).toBe('unavailable');
  });
});

describe('zoneGroups', () => {
  it('groups by the part before the slash, sorted, without duplicates', () => {
    expect(zoneGroups(['Europe/Berlin', 'America/New_York', 'Europe/Athens', 'Europe/Berlin'])).toEqual([
      { label: 'America', zones: ['America/New_York'] },
      { label: 'Europe', zones: ['Europe/Athens', 'Europe/Berlin'] },
    ]);
  });
  it('leaves UTC out (it has its own option) and collects unslashed names under Other', () => {
    expect(zoneGroups(['UTC', 'Etc/UTC', 'CET'])).toEqual([
      { label: 'Etc', zones: ['Etc/UTC'] },
      { label: 'Other', zones: ['CET'] },
    ]);
  });
  it('has a fallback list of about 40 zones that all exist', () => {
    expect(FALLBACK_ZONES.length).toBeGreaterThanOrEqual(40);
    for (const zone of FALLBACK_ZONES) expect(() => new Intl.DateTimeFormat('en', { timeZone: zone })).not.toThrow();
  });
});

describe('offsetLabel and fixedZoneFor', () => {
  it.each([
    [120, 'UTC+02:00', '+02:00'],
    [-210, 'UTC-03:30', '-03:30'],
    [0, 'UTC+00:00', '+00:00'],
  ])('%d minutes', (minutes, label, zone) => {
    expect(offsetLabel(minutes)).toBe(label);
    expect(fixedZoneFor(minutes)).toBe(zone);
  });
});

describe('zoneWarning', () => {
  it('is quiet when the zone matches the place', () => {
    expect(zoneWarning({ lat: 52.5, lon: 13.4, dateIso: '2026-06-21', zone: 'Europe/Berlin' })).toBe(false);
    expect(zoneWarning({ lat: 40, lon: -3.7, dateIso: '2026-06-21', zone: 'Europe/Madrid' })).toBe(false);
  });
  it('flags a zone more than 3 hours from the place', () => {
    expect(zoneWarning({ lat: 52.5, lon: 13.4, dateIso: '2026-06-21', zone: 'Asia/Tokyo' })).toBe(true);
    expect(zoneWarning({ lat: 21.3, lon: -157.9, dateIso: '2026-06-21', zone: '+13:00' })).toBe(true);
  });
  it('reads the offset for the chosen day (daylight saving)', () => {
    expect(zoneOffsetOnDay('2026-01-15', 'Europe/Berlin')).toBe(60);
    expect(zoneOffsetOnDay('2026-07-15', 'Europe/Berlin')).toBe(120);
  });
});

describe('dayBar', () => {
  const lat = 51.51;
  const lon = -0.13;
  it('runs from night through twilight to day and back, covering the whole day', () => {
    const day = dayTimes('2026-03-20', lat, lon, 'Europe/London');
    const bar = dayBar(day, lat, lon);
    expect(bar[0]?.from).toBe(0);
    expect(bar[bar.length - 1]?.to).toBe(1);
    for (let i = 1; i < bar.length; i++) expect(bar[i]?.from).toBeCloseTo(bar[i - 1]?.to ?? -1, 12);
    expect(bar.map((s) => s.kind)).toEqual([
      'night',
      'astronomical',
      'nautical',
      'civil',
      'day',
      'civil',
      'nautical',
      'astronomical',
      'night',
    ]);
  });
  it('puts the day run where the sun is up (around the middle for a place on its zone)', () => {
    const day = dayTimes('2026-03-20', lat, lon, 'Europe/London');
    const run = dayBar(day, lat, lon).find((s) => s.kind === 'day');
    expect(run?.from).toBeGreaterThan(0.2);
    expect(run?.to).toBeLessThan(0.8);
  });
  it('is all day in the midnight sun and all night in polar night', () => {
    const summer = dayTimes('2026-06-21', 78, 15, 'UTC');
    expect(dayBar(summer, 78, 15).map((s) => s.kind)).toEqual(['day']);
    const winter = dayTimes('2026-12-21', 85, 0, 'UTC');
    expect(dayBar(winter, 85, 0).map((s) => s.kind)).toEqual(['night']);
  });
  it('has civil twilight but no daylight in the Tromsø midwinter', () => {
    const day = dayTimes('2026-12-21', 69.65, 18.96, 'Europe/Oslo');
    const kinds = new Set(dayBar(day, 69.65, 18.96).map((s) => s.kind));
    expect(kinds.has('civil')).toBe(true);
    expect(kinds.has('day')).toBe(false);
  });
  it('covers a 23-hour day too', () => {
    const day = dayTimes('2026-03-29', 52.52, 13.4, 'Europe/Berlin');
    const bar = dayBar(day, 52.52, 13.4);
    expect(bar[bar.length - 1]?.to).toBe(1);
  });
});

describe('parseStartTime', () => {
  it.each([
    ['08:30', 510],
    ['00:00', 0],
    ['23:59', 1439],
    ['07:05:30', 425],
  ])('reads %s as %d minutes', (text, minutes) => {
    expect(parseStartTime(text)).toEqual({ ok: true, minutes });
  });
  it('tells empty from invalid', () => {
    expect(parseStartTime('  ')).toEqual({ ok: false, reason: 'empty' });
    for (const bad of ['24:00', '8:30', '08:60', 'noon', '08.30']) {
      expect(parseStartTime(bad)).toEqual({ ok: false, reason: 'invalid' });
    }
  });
});

describe('parseDurationMinutes', () => {
  it.each([
    ['5:30', 330],
    ['0:45', 45],
    ['8:40', 520],
    ['12:00', 720],
    ['5.5', 330],
    ['5,5', 330],
    ['48:00', 2880],
    ['2', 120],
  ])('reads %s as %d minutes', (text, minutes) => {
    expect(parseDurationMinutes(text)).toEqual({ ok: true, minutes });
  });
  it('is empty when nothing is typed', () => {
    expect(parseDurationMinutes('')).toEqual({ ok: false, reason: 'empty' });
  });
  it.each(['0', '0:00', '48:01', '49', '1:2:3', '-1', 'abc', '5:7'])('refuses %j', (text) => {
    expect(parseDurationMinutes(text)).toEqual({ ok: false, reason: 'invalid' });
  });
});

describe('backCheck', () => {
  const input = { lat: 52.52, lon: 13.4, dateIso: '2026-06-21', zone: 'Europe/Berlin' };
  const day = dayTimes(input.dateIso, input.lat, input.lon, input.zone);
  it('waits for the visitor', () => {
    expect(backCheck(day, input, '', '').kind).toBe('waiting');
  });
  it('flags a bad start before a bad duration', () => {
    expect(backCheck(day, input, 'x', 'y').kind).toBe('bad-start');
    expect(backCheck(day, input, '08:00', '').kind).toBe('bad-duration');
    expect(backCheck(day, input, '', '5:00').kind).toBe('bad-start');
  });
  it('is back before last light with a margin', () => {
    const check = backCheck(day, input, '08:00', '5:00');
    expect(check.kind).toBe('result');
    if (check.kind !== 'result') return;
    expect(check.before).toBe(true);
    expect(check.result.marginMin).toBeGreaterThan(0);
    expect(check.lastLight).toBe(Math.floor((day.civil.dusk?.ms ?? 0) / 60_000) * 60_000);
  });
  it('is late, and says the start that would have made it', () => {
    const check = backCheck(day, input, '14:00', '9:00');
    expect(check.kind).toBe('result');
    if (check.kind !== 'result') return;
    expect(check.before).toBe(false);
    expect(check.result.marginMin).toBeLessThan(0);
    expect(check.result.latestStart).toBe(check.lastLight - 9 * 3_600_000);
  });
  it('says there is no last light in the midnight sun', () => {
    const arctic = { lat: 69.65, lon: 18.96, dateIso: '2026-06-21', zone: 'Europe/Oslo' };
    const arcticDay = dayTimes(arctic.dateIso, arctic.lat, arctic.lon, arctic.zone);
    expect(backCheck(arcticDay, arctic, '08:00', '5:00').kind).toBe('no-dark');
  });
  it('says there is no light in the deepest polar night', () => {
    const arctic = { lat: 85, lon: 0, dateIso: '2026-12-21', zone: 'UTC' };
    const arcticDay = dayTimes(arctic.dateIso, arctic.lat, arctic.lon, arctic.zone);
    expect(backCheck(arcticDay, arctic, '08:00', '5:00').kind).toBe('no-light');
  });
});

describe('yearRows', () => {
  it('has the 1st and 15th of every month', () => {
    const rows = yearRows(2026, 51.5, -0.1, 'Europe/London');
    expect(rows).toHaveLength(24);
    expect(rows[0]?.dateIso).toBe('2026-01-01');
    expect(rows[1]?.dateIso).toBe('2026-01-15');
    expect(rows[23]?.dateIso).toBe('2026-12-15');
  });
  it('has the longest day in June and the shortest in December', () => {
    const rows = yearRows(2026, 51.5, -0.1, 'Europe/London');
    const lengths = rows.map((r) => r.day.dayLengthMin);
    expect(rows[lengths.indexOf(Math.max(...lengths))]?.dateIso.startsWith('2026-06')).toBe(true);
    expect(rows[lengths.indexOf(Math.min(...lengths))]?.dateIso.startsWith('2026-12')).toBe(true);
  });
});

describe('referenceRows', () => {
  const rows = referenceRows();
  it('has 12 months and 6 latitudes', () => {
    expect(rows).toHaveLength(12);
    for (const r of rows) expect(r.minutes).toHaveLength(6);
  });
  it('has about 12 hours at the equator all year', () => {
    for (const r of rows) expect(Math.abs((r.minutes[0] ?? 0) - 720)).toBeLessThan(12);
  });
  it('has the midnight sun and polar night at 70 degrees', () => {
    expect(rows[5]?.minutes[5]).toBe(1440);
    expect(rows[11]?.minutes[5]).toBe(0);
  });
  it('has about 16.3 hours at 50 degrees in June and 8.1 in December', () => {
    expect(Math.abs((rows[5]?.minutes[3] ?? 0) - 16.3 * 60)).toBeLessThan(15);
    expect(Math.abs((rows[11]?.minutes[3] ?? 0) - 8.1 * 60)).toBeLessThan(15);
  });
});

describe('todayIso', () => {
  it('is the device date, padded', () => {
    expect(todayIso(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    expect(todayIso(new Date(2026, 11, 19, 0, 1))).toBe('2026-12-19');
  });
});
