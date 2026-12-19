import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseHistory } from '../../src/scripts/history/parse';
import {
  byActivity,
  dateRange,
  daysRecorded,
  distance,
  hasData,
  monthsWithData,
  placesVisited,
  pointSpan,
  yearsWithData,
} from '../../src/scripts/history/summaries';
import { ALL, rangeOf, utcZone } from '../../src/scripts/history/zone';
import { HistoryBuilder } from '../../src/scripts/history/model';

const NOW = Date.UTC(2026, 11, 1);
const load = (name: string) => {
  const r = parseHistory(readFileSync(`tests/fixtures/history/${name}`, 'utf8'), NOW);
  if (!r.ok) throw new Error(r.reason);
  return r.data;
};
const semantic = load('semantic-object.json');
const records = load('records.json');

describe('overview of an on-device export', () => {
  it('finds the date range', () =>
    expect(dateRange(semantic)).toEqual({ from: Date.UTC(2024, 3, 30, 20), to: Date.UTC(2024, 4, 25, 7) }));
  it('adds up the activities as the distance', () => expect(distance(semantic, ALL)).toBe(753_000));
  it('limits distance to the range', () => {
    expect(distance(semantic, { from: Date.UTC(2024, 4, 18), to: Date.UTC(2024, 4, 20) })).toBe(400_000);
    expect(distance(semantic, rangeOf({ year: 2023 }, utcZone))).toBe(0);
  });
  it('splits distance by type, biggest first', () =>
    expect(byActivity(semantic, ALL)).toEqual([
      { type: 'flying', meters: 330_000 },
      { type: 'rail', meters: 220_000 },
      { type: 'driving', meters: 203_000 },
    ]));
  it('counts distinct place ids as places', () => expect(placesVisited(semantic, ALL)).toBe(4));
  it('counts local days with anything recorded', () => expect(daysRecorded(semantic, ALL, utcZone)).toBe(26));
  it('lists years and months with data', () => {
    expect(yearsWithData(semantic, utcZone)).toEqual([{ year: 2024, meters: 753_000 }]);
    expect(monthsWithData(semantic, 2024, utcZone)).toEqual([4, 5]);
    expect(monthsWithData(semantic, 2023, utcZone)).toEqual([]);
  });
  it('knows an empty period from one with data', () => {
    expect(hasData(semantic, rangeOf({ year: 2024, month: 6 }, utcZone))).toBe(false);
    expect(hasData(semantic, rangeOf({ year: 2024, month: 5 }, utcZone))).toBe(true);
  });
});

describe('Records.json distance', () => {
  it('sums path steps and ignores a jump over 1,000 km/h', () => {
    const d = distance(records, rangeOf({ year: 2015 }, utcZone));
    expect(d).toBeGreaterThan(400);
    expect(d).toBeLessThan(470);
  });
  it('ignores steps between points over an hour apart', () =>
    expect(distance(records, rangeOf({ year: 2014 }, utcZone))).toBe(0));
  it('has no ways of moving', () => expect(byActivity(records, ALL)).toEqual([]));
  it('lists two years', () => expect(yearsWithData(records, utcZone).map((y) => y.year)).toEqual([2014, 2015]));
  it('finds the points of a year by time', () => {
    const [a, b] = pointSpan(records, rangeOf({ year: 2014 }, utcZone));
    expect(b - a).toBe(10);
  });
});

describe('edge cases', () => {
  it('handles an empty history', () => {
    const empty = new HistoryBuilder(NOW).finish();
    expect(dateRange(empty)).toBeNull();
    expect(yearsWithData(empty, utcZone)).toEqual([]);
    expect(distance(empty, ALL)).toBe(0);
  });
  it('clusters visits without a place id at 100 m', () => {
    const b = new HistoryBuilder(NOW);
    const T = Date.UTC(2024, 0, 1);
    for (const [lat, lon] of [
      [48, 11],
      [48.0003, 11],
      [49, 12],
    ])
      b.addVisit({ start: T, end: T + 1000, lat, lon, placeId: null, kind: null });
    expect(placesVisited(b.finish(), ALL)).toBe(2);
  });
  it('measures a move without a distance from its end points', () => {
    const b = new HistoryBuilder(NOW);
    const T = Date.UTC(2024, 0, 1);
    b.addMove({
      start: T,
      end: T + 1000,
      type: 'walking',
      meters: null,
      from: { lat: 48, lon: 11 },
      to: { lat: 48.001, lon: 11 },
    });
    b.addMove({
      start: T,
      end: T + 1000,
      type: 'walking',
      meters: 50,
      from: { lat: 48, lon: 11 },
      to: { lat: 48.001, lon: 11 },
    });
    expect(distance(b.finish(), ALL)).toBeCloseTo(50 + 111.2, 0);
  });
});
