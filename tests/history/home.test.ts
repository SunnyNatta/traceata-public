import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { homeFor, homeOf, nightLocations, nightsIn, type Night } from '../../src/scripts/history/home';
import { HistoryBuilder } from '../../src/scripts/history/model';
import { parseHistory } from '../../src/scripts/history/parse';
import { tripsAwayFrom } from '../../src/scripts/history/trips';
import { dayOfKey, ymd, utcZone, type Zone } from '../../src/scripts/history/zone';

const NOW = Date.UTC(2026, 11, 1);
const load = (name: string) => {
  const r = parseHistory(readFileSync(`tests/fixtures/history/${name}`, 'utf8'), NOW);
  if (!r.ok) throw new Error(r.reason);
  return r.data;
};
const key = (day: number) => {
  const { year, month, day: d } = ymd(day);
  return `${year}-${String(month).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
};
const MUNICH = { lat: 48.1371, lon: 11.5754 };

describe('nightLocations and home', () => {
  const data = load('semantic-object.json');
  const nights = nightLocations(data, utcZone);
  it('takes the visit that covers 03:00 each day', () => {
    expect(nights).toHaveLength(26 - 1);
    expect(nights.find((n) => key(n.day) === '2024-05-14')).toMatchObject({ lat: 45.4384 });
  });
  it('picks the most common night as home', () => {
    const home = homeOf(nights);
    expect(home?.lat).toBeCloseTo(MUNICH.lat, 3);
  });
  it('is null with no nights', () => expect(homeOf([])).toBeNull());
  it('uses the zone for 03:00', () => {
    const b = new HistoryBuilder(NOW);
    const T = Date.UTC(2024, 4, 10);
    // 20:00 to 02:00 UTC covers 03:00 in UTC+2 (01:00..04:00? no: 03:00 local is 01:00 UTC) but not 03:00 UTC.
    b.addVisit({ start: T + 20 * 3600e3 - 86400e3, end: T + 2 * 3600e3, lat: 10, lon: 10, placeId: null, kind: null });
    const east: Zone = () => 120;
    expect(nightLocations(b.finish(), utcZone).some((n) => key(n.day) === '2024-05-10')).toBe(false);
    const b2 = new HistoryBuilder(NOW);
    b2.addVisit({ start: T + 20 * 3600e3 - 86400e3, end: T + 2 * 3600e3, lat: 10, lon: 10, placeId: null, kind: null });
    expect(nightLocations(b2.finish(), east).some((n) => key(n.day) === '2024-05-10')).toBe(true);
  });
  it('falls back to the nearest point within 6 hours, and not further', () => {
    const b = new HistoryBuilder(NOW);
    b.addPoint(Date.UTC(2024, 4, 10, 5), 10, 10); // 2 h after 03:00
    b.addPoint(Date.UTC(2024, 4, 11, 12), 20, 20); // 9 h after 03:00 on the 11th
    const n = nightLocations(b.finish(), utcZone);
    expect(n.map((x) => key(x.day))).toEqual(['2024-05-10']);
  });
});

describe('home in a year', () => {
  const A = { lat: 48, lon: 11 };
  const B = { lat: 52, lon: 13 };
  const nights: Night[] = [];
  const start = dayOfKey('2023-01-01') ?? 0;
  for (let i = 0; i < 400; i++) nights.push({ day: start + i, ...(i < 300 ? A : B) }); // A until Oct 2023, then B
  it('all data: A is the most common', () => expect(homeFor(nights, {})).toEqual(A));
  it('inside 2024 (only B): B wins', () => expect(homeFor(nights, { year: 2024 })).toEqual(B));
  it('a year with no nights falls back to all data', () => expect(homeFor(nights, { year: 2010 })).toEqual(A));
  it('filters nights by month', () => expect(nightsIn(nights, { year: 2023, month: 1 })).toHaveLength(31));
});

describe('trips', () => {
  const nights = nightLocations(load('semantic-object.json'), utcZone);
  it('finds the week away, with the day of departure and the nights', () => {
    const trips = tripsAwayFrom(MUNICH, nights);
    expect(trips).toHaveLength(1);
    expect(key(trips[0].startDay)).toBe('2024-05-12');
    expect(key(trips[0].endDay)).toBe('2024-05-19');
    expect(trips[0].nights).toBe(7);
  });
  it('counts one night away as a trip', () => {
    const away = { lat: 47.8, lon: 13.05 };
    expect(
      tripsAwayFrom(MUNICH, [
        { day: 100, ...MUNICH },
        { day: 101, ...away },
        { day: 102, ...MUNICH },
      ]),
    ).toEqual([{ startDay: 100, endDay: 101, nights: 1 }]);
  });
  it('does not count 90 km away', () => {
    const near = { lat: MUNICH.lat + 0.81, lon: MUNICH.lon }; // about 90 km north
    expect(tripsAwayFrom(MUNICH, [{ day: 1, ...near }])).toEqual([]);
  });
  it('splits trips more than three days apart and joins smaller gaps', () => {
    const far = { lat: 45, lon: 12 };
    const n = (day: number) => ({ day, ...far });
    expect(tripsAwayFrom(MUNICH, [n(10), n(12), n(20)])).toHaveLength(2);
    expect(tripsAwayFrom(MUNICH, [n(10), n(12), n(13)])).toHaveLength(1);
  });
  it('returns nothing without nights', () => expect(tripsAwayFrom(MUNICH, [])).toEqual([]));
});
