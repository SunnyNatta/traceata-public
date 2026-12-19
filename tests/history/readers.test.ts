import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { detectShape } from '../../src/scripts/history/detect';
import { parseHistory } from '../../src/scripts/history/parse';
import type { HistoryData } from '../../src/scripts/history/model';

const NOW = Date.UTC(2026, 11, 1);
const fixture = (name: string) => readFileSync(`tests/fixtures/history/${name}`, 'utf8');
const read = (name: string): HistoryData => {
  const r = parseHistory(fixture(name), NOW);
  if (!r.ok) throw new Error(`fixture ${name} failed: ${r.reason}`);
  return r.data;
};

describe('detectShape', () => {
  it('knows the object form from semanticSegments', () =>
    expect(detectShape({ semanticSegments: [] })).toBe('semantic-object'));
  it('knows the array form from timeline-like items', () =>
    expect(detectShape([{ startTime: 'x', endTime: 'y', visit: {} }])).toBe('semantic-array'));
  it('knows Records.json from locations', () => expect(detectShape({ locations: [] })).toBe('records'));
  it.each([
    [null],
    [5],
    ['text'],
    [{}],
    [{ semanticSegments: 'no' }],
    [[]],
    [[1, 2]],
    [[{ a: 1 }]],
    [{ timelineObjects: [] }],
  ])('says unknown for %j', (v) => expect(detectShape(v)).toBe('unknown'));
});

describe('parseHistory errors', () => {
  it('rejects text that is not JSON', () =>
    expect(parseHistory('<gpx/>', NOW)).toEqual({ ok: false, reason: 'not-json' }));
  it('rejects JSON of another shape', () =>
    expect(parseHistory('{"a":1}', NOW)).toEqual({ ok: false, reason: 'unknown-shape' }));
  it('accepts an empty, valid export with nothing in it', () => {
    const r = parseHistory('{"semanticSegments":[]}', NOW);
    expect(r.ok && r.data.points.t.length).toBe(0);
  });
});

describe('semantic object form', () => {
  const d = read('semantic-object.json');
  it('reads visits with place ids and kinds', () => {
    const home = d.visits.find((v) => v.placeId === 'home-id');
    expect(home).toMatchObject({ kind: 'HOME', lat: 48.1371, lon: 11.5754 });
  });
  it('reads activities with distance and type', () => {
    expect(d.moves).toHaveLength(4);
    const flight = d.moves.find((m) => m.type === 'flying');
    expect(flight?.meters).toBe(330000);
    expect(flight?.toLat).toBeCloseTo(45.4384, 4);
  });
  it('reads timelinePath points with their own times', () => {
    expect(d.points.t.length).toBe(4);
    expect(d.points.t[0]).toBe(Date.UTC(2024, 4, 14, 10));
  });
  it('drops and counts a bad visit and a 1999 path point', () => expect(d.skipped).toBe(2));
  it('ignores rawSignals and userLocationProfile', () => expect(d.points.t.length).toBe(4));
});

describe('semantic array form', () => {
  const d = read('semantic-array.json');
  it('reads geo: positions for visits and activities', () => {
    expect(d.visits.find((v) => v.placeId === 'home-id')).toMatchObject({ kind: 'HOME', lat: 48.1371, lon: 11.5754 });
    expect(d.moves.map((m) => m.type)).toEqual(['driving', 'flying', 'rail', 'driving']);
  });
  it('reads distanceMeters given as a string', () => expect(d.moves[1].meters).toBe(330000));
  it('adds durationMinutesOffsetFromStartTime to the segment start', () => {
    expect(Array.from(d.points.t)).toEqual([0, 10, 20, 30].map((m) => Date.UTC(2024, 4, 14, 10, m)));
  });
  it('drops and counts the bad visit', () => expect(d.skipped).toBe(1));
  it('has the same visits and moves as the object form', () => {
    const o = read('semantic-object.json');
    expect(d.visits.length).toBe(o.visits.length);
    expect(d.moves.map((m) => m.meters)).toEqual(o.moves.map((m) => m.meters));
  });
});

describe('Records.json', () => {
  const d = read('records.json');
  it('reads E7 positions with timestamp or timestampMs', () => {
    expect(d.points.t.length).toBe(16);
    expect(d.points.t[0]).toBe(Date.UTC(2014, 2, 1, 8));
    expect(d.points.t[1]).toBe(Date.UTC(2014, 2, 2, 8));
    expect(d.points.lat[0]).toBeCloseTo(48.1371, 3);
  });
  it('has no visits or moves', () => {
    expect(d.visits).toEqual([]);
    expect(d.moves).toEqual([]);
  });
  it('drops null island, an impossible latitude and a 1999 time', () => expect(d.skipped).toBe(3));
});

describe('parseHistory progress', () => {
  it('reports how many records it found before reading them', () => {
    let seen = -1;
    parseHistory(fixture('records.json'), NOW, (n) => (seen = n));
    expect(seen).toBe(19);
  });
});
