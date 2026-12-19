import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import raw from '../../src/data/countries/countries.json';
import { toCountries } from '../../src/data/countries';
import { parseHistory } from '../../src/scripts/history/parse';
import { HistorySession } from '../../src/scripts/history/session';
import { dayOfKey, utcZone } from '../../src/scripts/history/zone';

const NOW = Date.UTC(2026, 11, 1);
const open = (name: string) => {
  const r = parseHistory(readFileSync(`tests/fixtures/history/${name}`, 'utf8'), NOW);
  if (!r.ok) throw new Error(r.reason);
  return new HistorySession(r.data, { countries: toCountries(raw), zone: utcZone, random: () => 0.5 });
};
const km = (m: number) => `${Math.round(m / 1000)} km`;

describe('HistorySession on the on-device export', () => {
  const s = open('semantic-object.json');
  it('overview of everything', () => {
    const o = s.overview({});
    expect(o.distanceMeters).toBe(753_000);
    expect(o.places).toBe(4);
    expect(o.days).toBe(26);
    expect(o.countries.map((c) => c.name)).toEqual(['Austria', 'Italy', 'Germany']); // newest first
    expect(o.activities[0]).toEqual({ type: 'flying', label: 'Flying', meters: 330_000 });
  });
  it('overview of a month without data is empty', () => {
    const o = s.overview({ year: 2023 });
    expect(o).toMatchObject({ distanceMeters: 0, places: 0, days: 0, countries: [], activities: [] });
  });
  it('lists the years and months', () => {
    expect(s.years().map((y) => y.year)).toEqual([2024]);
    expect(s.months(2024)).toEqual([4, 5]);
  });
  it('finds the week away with its nights, distance and countries', () => {
    const [trip, ...rest] = s.trips({ year: 2024 });
    expect(rest).toEqual([]);
    expect(trip.nights).toBe(7);
    expect(trip.from).toEqual({ year: 2024, month: 5, day: 12 });
    expect(trip.to).toEqual({ year: 2024, month: 5, day: 19 });
    expect(trip.distanceMeters).toBe(753_000);
    expect(trip.countries.toSorted()).toEqual(['Austria', 'Germany', 'Italy']);
  });
  it('finds no trips in a month at home', () => expect(s.trips({ year: 2024, month: 4 })).toEqual([]));
  it('returns thinned map points with a frame', () => {
    const m = s.mapPointsFor({});
    expect(m.lon.length).toBe(m.lat.length);
    expect(m.bounds).not.toBeNull();
    expect(s.mapPoints({ from: 0, to: Date.UTC(2030, 0, 1) }, 10).lon.length).toBeLessThanOrEqual(10);
  });
  it('builds a day with lines and a path', () => {
    const d = s.day('2024-05-14', km);
    expect(d?.pointCount).toBe(4);
    expect(d?.paths).toHaveLength(1);
    expect(d?.paths[0]).toHaveLength(4);
    expect(s.day('nope', km)).toBeNull();
  });
  it('saves a day as GPX named for the date', () => {
    const r = s.gpx({ kind: 'day', key: '2024-05-14' }, true);
    expect(r.ok && r.fileName).toBe('2024-05-14-location-history.gpx');
    expect(r.ok && r.text).toContain('<trkpt');
    expect(s.gpx({ kind: 'day', key: 'nope' }, true)).toEqual({ ok: false });
  });
  it('saves a trip as GPX and never writes home', () => {
    const trip = s.trips({ year: 2024 })[0];
    const r = s.gpx({ kind: 'trip', startDay: trip.startDay, endDay: trip.endDay }, true);
    expect(r.ok && r.fileName).toBe('2024-05-12-2024-05-19-location-history.gpx');
    expect(r.ok && r.text).not.toContain('48.1371');
    expect(r.ok && r.text).not.toContain('11.5754');
  });
  it('no part of any answer holds home', () => {
    const trip = s.trips({ year: 2024 })[0];
    const everything = JSON.stringify([s.overview({}), trip, s.day('2024-05-12', km)?.lines]);
    expect(everything).not.toContain('48.1371');
    expect(dayOfKey('2024-05-12')).toBe(trip.startDay);
  });
});

describe('HistorySession on Records.json', () => {
  const s = open('records.json');
  it('has no trips (no nights)', () => expect(s.trips({})).toEqual([]));
  it('counts days and years', () => {
    expect(s.overview({}).days).toBe(11);
    expect(s.years().map((y) => y.year)).toEqual([2014, 2015]);
  });
  it('uses the path for distance', () => expect(s.overview({ year: 2015 }).distanceMeters).toBeGreaterThan(400));
});
