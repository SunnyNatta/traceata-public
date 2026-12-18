import { describe, expect, it } from 'vitest';
import { parseGpxDocument, type GpxDoc } from '../../src/scripts/gpx/document';
import { applyMask, trackPoints } from '../../src/scripts/gpx/points';
import { haversineMeters } from '../../src/scripts/gpx/geo';
import { fixture } from './fixtures';

function doc(text: string): GpxDoc {
  const r = parseGpxDocument(text, 'x.gpx');
  if (!r.ok) throw new Error(r.reason);
  return r.doc;
}
const TWO_SEGMENTS = `<gpx><trk><trkseg>
<trkpt lat="1" lon="1"><time>2026-01-01T00:00:00Z</time></trkpt><trkpt lat="1" lon="1.001"/><trkpt lat="1" lon="1.002"/>
</trkseg><trkseg>
<trkpt lat="2" lon="1"/><trkpt lat="2" lon="1.001"/>
</trkseg></trk><trk><trkseg><trkpt lat="3" lon="1"/></trkseg></trk></gpx>`;

describe('trackPoints', () => {
  it('joins every track point in file order with cumulative distance', () => {
    const p = trackPoints(doc(TWO_SEGMENTS));
    expect(p.count).toBe(6);
    expect(Array.from(p.lat)).toEqual([1, 1, 1, 2, 2, 3]);
    expect(p.cumulative[0]).toBe(0);
    expect(p.cumulative[1]).toBeCloseTo(haversineMeters({ lat: 1, lon: 1 }, { lat: 1, lon: 1.001 }), 3);
    expect(p.cumulative[3]).toBeGreaterThan(p.cumulative[2]);
  });
  it('marks where each segment starts', () => {
    expect(trackPoints(doc(TWO_SEGMENTS)).segmentStarts).toEqual([0, 3, 5]);
  });
  it('reads times as NaN when missing', () => {
    const p = trackPoints(doc(TWO_SEGMENTS));
    expect(p.time[0]).toBe(Date.UTC(2026, 0, 1));
    expect(Number.isNaN(p.time[1])).toBe(true);
    expect(p.hasTimes).toBe(false);
  });
  it('knows whether times and elevations are present on every point', () => {
    const p = trackPoints(doc(fixture('day-hike.gpx')));
    expect(p.hasTimes).toBe(true);
    expect(p.hasElevation).toBe(true);
  });
  it('is empty for a waypoints-only file', () => {
    expect(trackPoints(doc(fixture('waypoints-only.gpx'))).count).toBe(0);
  });
});

describe('applyMask', () => {
  const keep = (...bits: number[]) => Uint8Array.from(bits);
  it('keeps everything with a full mask and shares the point objects', () => {
    const d = doc(TWO_SEGMENTS);
    const out = applyMask(d, keep(1, 1, 1, 1, 1, 1), { splitOnGaps: true });
    expect(out.tracks).toEqual(d.tracks);
    expect(out.tracks[0].segments[0].points[0]).toBe(d.tracks[0].segments[0].points[0]);
  });
  it('removes masked points', () => {
    const out = applyMask(doc(TWO_SEGMENTS), keep(0, 1, 1, 1, 1, 1), { splitOnGaps: true });
    expect(out.tracks[0].segments[0].points).toHaveLength(2);
  });
  it('starts a new segment where removed points cut through one', () => {
    const out = applyMask(doc(TWO_SEGMENTS), keep(1, 0, 1, 1, 1, 1), { splitOnGaps: true });
    expect(out.tracks[0].segments.map((s) => s.points.length)).toEqual([1, 1, 2]);
  });
  it('keeps one segment across a gap when splitOnGaps is off', () => {
    const out = applyMask(doc(TWO_SEGMENTS), keep(1, 0, 1, 1, 1, 1), { splitOnGaps: false });
    expect(out.tracks[0].segments.map((s) => s.points.length)).toEqual([2, 2]);
  });
  it('does not split for removals at the ends of a segment', () => {
    const out = applyMask(doc(TWO_SEGMENTS), keep(0, 1, 0, 1, 1, 1), { splitOnGaps: true });
    expect(out.tracks[0].segments.map((s) => s.points.length)).toEqual([1, 2]);
  });
  it('drops empty segments and tracks', () => {
    const out = applyMask(doc(TWO_SEGMENTS), keep(1, 1, 1, 1, 1, 0), { splitOnGaps: true });
    expect(out.tracks).toHaveLength(1);
    const none = applyMask(doc(TWO_SEGMENTS), keep(0, 0, 0, 0, 0, 0), { splitOnGaps: true });
    expect(none.tracks).toEqual([]);
  });
  it('leaves waypoints, routes and everything else alone', () => {
    const d = doc(fixture('with-extensions.gpx'));
    const out = applyMask(d, keep(1, 0, 1, 0, 1), { splitOnGaps: true });
    expect(out.waypoints).toBe(d.waypoints);
    expect(out.routes).toBe(d.routes);
    expect(out.metadata).toBe(d.metadata);
    expect(out.rootAttributes).toBe(d.rootAttributes);
  });
});
