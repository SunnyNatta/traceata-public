import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { haversineMeters } from '../../src/scripts/gpx/geo';
import { dayLine, dayTimeline } from '../../src/scripts/history/day';
import { HistoryBuilder } from '../../src/scripts/history/model';
import { parseHistory } from '../../src/scripts/history/parse';
import { gpxFileName, gpxText, historyToGpxDoc, type GpxOptions } from '../../src/scripts/history/toGpx';
import { dayOfKey, dayStart, utcZone } from '../../src/scripts/history/zone';
import { visitLabel } from '../../src/scripts/history/labels';

const NOW = Date.UTC(2026, 11, 1);
const data = (() => {
  const r = parseHistory(readFileSync('tests/fixtures/history/semantic-object.json', 'utf8'), NOW);
  if (!r.ok) throw new Error(r.reason);
  return r.data;
})();
const MUNICH = { lat: 48.1371, lon: 11.5754 };
const options = (extra: Partial<GpxOptions> = {}): GpxOptions => ({
  hideHome: true,
  home: MUNICH,
  zone: utcZone,
  random: () => 0.5,
  title: 't',
  ...extra,
});
const dayRange = (key: string) => {
  const d = dayOfKey(key) ?? 0;
  return { from: dayStart(d, utcZone), to: dayStart(d + 1, utcZone) };
};

describe('day timeline', () => {
  it('lists the day in time order with words', () => {
    const t = dayTimeline(data, '2024-05-12', utcZone);
    const lines = t?.items.map((i) => dayLine(i, utcZone, (m) => `${m / 1000} km`));
    expect(lines).toEqual([
      '08:00\u201309:00 \u00b7 Driving \u00b7 23 km',
      '10:00\u201312:00 \u00b7 Flying \u00b7 330 km',
      '20:00\u201307:00 \u00b7 Visit \u00b7 Place',
    ]);
  });
  it('gives a visit the semantic type in words', () => {
    const t = dayTimeline(data, '2024-05-06', utcZone);
    expect(t?.items.map((i) => i.label)).toContain('Work');
    expect(t?.items.map((i) => i.label)).toContain('Home');
  });
  it('counts the day’s path points', () => expect(dayTimeline(data, '2024-05-14', utcZone)?.pointCount).toBe(4));
  it('returns null for a key that is not a date', () => expect(dayTimeline(data, 'x', utcZone)).toBeNull());
  it('omits the distance of a move without one', () => {
    expect(
      dayLine({ kind: 'move', start: 0, end: 60000, type: 'other', label: 'Other', meters: null }, utcZone, () => 'x'),
    ).toBe('00:00\u201300:01 \u00b7 Other');
  });
  it('names unknown visit types "Place"', () => {
    expect(visitLabel('SOMETHING_NEW')).toBe('Place');
    expect(visitLabel(null)).toBe('Place');
  });
});

describe('GPX export', () => {
  const week = {
    from: dayStart(dayOfKey('2024-05-12') ?? 0, utcZone),
    to: dayStart((dayOfKey('2024-05-19') ?? 0) + 1, utcZone),
  };
  it('writes one track per day and one segment per continuous path, with times on every point', () => {
    const doc = historyToGpxDoc(data, dayRange('2024-05-14'), options());
    expect(doc.tracks).toHaveLength(1);
    expect(doc.tracks[0].name).toBe('Tuesday, May 14, 2024');
    expect(doc.tracks[0].segments).toHaveLength(1);
    expect(doc.tracks[0].segments[0].points.every((p) => p.time !== null)).toBe(true);
  });
  it('starts a new segment after a gap over 30 minutes', () => {
    const b = new HistoryBuilder(NOW);
    const t = Date.UTC(2024, 4, 14, 10);
    b.addPoint(t, 45, 10);
    b.addPoint(t + 30 * 60_000, 45.001, 10); // exactly 30 min: same segment
    b.addPoint(t + 61 * 60_000, 45.002, 10); // 31 min later: new segment
    const doc = historyToGpxDoc(b.finish(), dayRange('2024-05-14'), options({ home: null }));
    expect(doc.tracks[0].segments.map((s) => s.points.length)).toEqual([2, 1]);
  });
  it('splits tracks by local day', () => {
    const doc = historyToGpxDoc(data, week, options());
    expect(doc.tracks.length).toBeGreaterThanOrEqual(3);
  });
  it('writes visits as waypoints named in plain words, timed at arrival', () => {
    const doc = historyToGpxDoc(data, dayRange('2024-05-06'), options({ hideHome: false }));
    const work = doc.waypoints.find((w) => w.name === 'Work');
    expect(work?.time).toBe(Date.UTC(2024, 4, 6, 9));
  });
  it('turns a movement with no path points into a two-point line', () => {
    const doc = historyToGpxDoc(data, dayRange('2024-05-18'), options());
    expect(doc.tracks[0].segments[0].points).toHaveLength(2);
  });

  it('removes every point and waypoint within 500 m of home when hiding', () => {
    const b = new HistoryBuilder(NOW);
    const t = Date.UTC(2024, 4, 14, 10);
    const near = [0, 100, 300, 499];
    near.forEach((m, i) => b.addPoint(t + i * 60_000, MUNICH.lat + m / 111_195, MUNICH.lon));
    b.addPoint(t + 10 * 60_000, MUNICH.lat + 0.02, MUNICH.lon); // 2.2 km away
    b.addVisit({ start: t, end: t + 1000, lat: MUNICH.lat + 0.001, lon: MUNICH.lon, placeId: null, kind: 'HOME' });
    for (const random of [() => 0, () => 0.5, () => 0.999]) {
      const doc = historyToGpxDoc(b.finish(), dayRange('2024-05-14'), options({ random }));
      const kept = doc.tracks.flatMap((tr) => tr.segments.flatMap((s) => s.points));
      expect(kept).toHaveLength(1);
      expect(doc.waypoints).toHaveLength(0);
      expect(kept.every((p) => haversineMeters(MUNICH, p) > 500)).toBe(true);
    }
  });
  it('keeps those points when hiding is off', () => {
    const b = new HistoryBuilder(NOW);
    b.addPoint(Date.UTC(2024, 4, 14, 10), MUNICH.lat, MUNICH.lon);
    const doc = historyToGpxDoc(b.finish(), dayRange('2024-05-14'), options({ hideHome: false }));
    expect(doc.tracks[0].segments[0].points).toHaveLength(1);
  });
  it('never writes home: the file holds no position near it, and not its coordinates', () => {
    const text = gpxText(data, week, options());
    expect(text).not.toContain('48.1371');
    expect(text).not.toContain('11.5754');
    const parsed = parseGpxDocument(text, 'x.gpx');
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      const all = [...parsed.doc.waypoints, ...parsed.doc.tracks.flatMap((t) => t.segments.flatMap((s) => s.points))];
      expect(all.some((p) => haversineMeters(MUNICH, p) <= 500)).toBe(false);
      expect(JSON.stringify(parsed.doc.metadata)).not.toContain('48.13');
    }
  });
});

describe('gpxFileName', () => {
  const d = (k: string) => dayOfKey(k) ?? 0;
  it('names a range', () =>
    expect(gpxFileName(d('2024-05-12'), d('2024-05-19'))).toBe('2024-05-12-2024-05-19-location-history.gpx'));
  it('names one day', () => {
    expect(gpxFileName(d('2024-05-14'))).toBe('2024-05-14-location-history.gpx');
    expect(gpxFileName(d('2024-05-14'), d('2024-05-14'))).toBe('2024-05-14-location-history.gpx');
  });
});
