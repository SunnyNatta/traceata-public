import { describe, expect, it } from 'vitest';
import { HistoryBuilder, moveTypeOf, EARLIEST } from '../../src/scripts/history/model';
import { parseEpoch, parseIsoTime } from '../../src/scripts/history/time';

const NOW = Date.UTC(2026, 11, 1);
const T = Date.UTC(2024, 4, 12, 8);

describe('HistoryBuilder', () => {
  it('sorts points by time and reports typed arrays', () => {
    const b = new HistoryBuilder(NOW);
    b.addPoint(T + 2000, 2, 2);
    b.addPoint(T, 1, 1);
    b.addPoint(T + 1000, 3, 3);
    const d = b.finish();
    expect(Array.from(d.points.t)).toEqual([T, T + 1000, T + 2000]);
    expect(Array.from(d.points.lat)).toEqual([1, 3, 2]);
    expect(d.points.lat).toBeInstanceOf(Float32Array);
    expect(d.skipped).toBe(0);
  });

  it.each([
    ['latitude out of range', T, 91, 10],
    ['longitude out of range', T, 10, 181],
    ['null island', T, 0, 0],
    ['before 2005', EARLIEST - 1, 10, 10],
    ['in the future', NOW + 1, 10, 10],
    ['not a number', Number.NaN, 10, 10],
  ])('drops and counts a point with %s', (_n, t, lat, lon) => {
    const b = new HistoryBuilder(NOW);
    b.addPoint(t, lat, lon);
    b.addPoint(T, 10, 10);
    const d = b.finish();
    expect(d.points.t.length).toBe(1);
    expect(d.skipped).toBe(1);
  });

  it('keeps boundary values: 2005-01-01, now, 90/180', () => {
    const b = new HistoryBuilder(NOW);
    b.addPoint(EARLIEST, 90, 180);
    b.addPoint(NOW, -90, -180);
    expect(b.finish().skipped).toBe(0);
  });

  it('validates visits and moves too, and orders them by start', () => {
    const b = new HistoryBuilder(NOW);
    b.addVisit({ start: T + 10, end: T + 20, lat: 1, lon: 1, placeId: 'p', kind: 'HOME' });
    b.addVisit({ start: T, end: T + 5, lat: 2, lon: 2, placeId: null, kind: null });
    b.addVisit({ start: T, end: T + 5, lat: 0, lon: 0, placeId: null, kind: null });
    b.addMove({ start: T, end: T + 10, type: 'walking', meters: 5, from: { lat: 1, lon: 1 }, to: { lat: 2, lon: 2 } });
    b.addMove({ start: T, end: T + 10, type: 'walking', meters: 5, from: { lat: 1, lon: 1 }, to: { lat: 95, lon: 2 } });
    b.addMove({
      start: T + 20,
      end: T + 10,
      type: 'walking',
      meters: 5,
      from: { lat: 1, lon: 1 },
      to: { lat: 2, lon: 2 },
    });
    const d = b.finish();
    expect(d.visits.map((v) => v.start)).toEqual([T, T + 10]);
    expect(d.moves).toHaveLength(1);
    expect(d.skipped).toBe(3);
  });
});

describe('moveTypeOf', () => {
  it.each([
    ['IN_PASSENGER_VEHICLE', 'driving'],
    ['WALKING', 'walking'],
    ['CYCLING', 'cycling'],
    ['IN_BUS', 'bus'],
    ['IN_TRAIN', 'rail'],
    ['IN_SUBWAY', 'rail'],
    ['IN_TRAM', 'rail'],
    ['FLYING', 'flying'],
    ['IN_FERRY', 'boat'],
    ['SAILING', 'boat'],
    ['RUNNING', 'running'],
    ['MOTORCYCLING', 'motorcycle'],
    ['SKIING', 'other'],
    [undefined, 'other'],
  ])('%s is %s', (raw, id) => expect(moveTypeOf(raw)).toBe(id));
});

describe('times', () => {
  it('reads ISO times with an offset', () => expect(parseIsoTime('2024-05-12T10:00:00.000+02:00')).toBe(T));
  it('reads epoch milliseconds from strings and numbers', () => {
    expect(parseEpoch('1715500800000')).toBe(1715500800000);
    expect(parseEpoch(1715500800000)).toBe(1715500800000);
  });
  it.each([['abc'], [''], [null], [{}], ['12.5x']])('rejects %j', (v) => expect(parseEpoch(v)).toBeNull());
  it('rejects a bad ISO time', () => expect(parseIsoTime('yesterday')).toBeNull());
});
