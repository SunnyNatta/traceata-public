import { describe, expect, it } from 'vitest';
import { parseGpxDocument, type GpxDoc } from '../../src/scripts/gpx/document';
import { haversineMeters } from '../../src/scripts/gpx/geo';
import { trackPoints } from '../../src/scripts/gpx/points';
import {
  clampRange,
  keepMask,
  sliderText,
  toTrimRequest,
  applyTrim,
  trimRuns,
  summaryLine,
  trimDocument,
  trimLabel,
  trimStatus,
  trimSummary,
  zoneCentre,
  zoneOptions,
  zoneOffset,
  offsetCentre,
  type Zone,
} from '../../src/scripts/gpx/trim';
import { writeGpx } from '../../src/scripts/gpx/write';
import { fixture } from './fixtures';

function doc(name: string): GpxDoc {
  const r = parseGpxDocument(fixture(name), name);
  if (!r.ok) throw new Error(name);
  return r.doc;
}
const NONE = { removeTimes: false, removeSensorData: false, zones: [] as Zone[] };

describe('clampRange', () => {
  it('keeps a valid range', () => {
    expect(clampRange(2, 8, 'from', 10)).toEqual([2, 8]);
  });
  it('stops "from" one point short of "to"', () => {
    expect(clampRange(9, 5, 'from', 10)).toEqual([4, 5]);
  });
  it('stops "to" one point after "from"', () => {
    expect(clampRange(5, 2, 'to', 10)).toEqual([5, 6]);
  });
  it('clamps into the track', () => {
    expect(clampRange(-3, 50, 'from', 10)).toEqual([0, 9]);
    expect(clampRange(0, 50, 'to', 10)).toEqual([0, 9]);
  });
  it('handles a track of two points', () => {
    expect(clampRange(1, 1, 'from', 2)).toEqual([0, 1]);
  });
});

describe('privacy zones', () => {
  it('moves the centre by 25 to 50 percent of the radius, in a random direction, over 1000 seeds', () => {
    let seed = 7;
    const random = () => {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
    const home = { lat: 46.5, lon: 8 };
    const radius = 500;
    const bearings = new Set<number>();
    for (let i = 0; i < 1000; i++) {
      const c = zoneCentre(home, radius, random);
      const d = haversineMeters(home, c);
      expect(d).toBeGreaterThanOrEqual(radius * 0.25 - 0.01);
      expect(d).toBeLessThanOrEqual(radius * 0.5 + 0.01);
      bearings.add(Math.round(Math.atan2(c.lon - home.lon, c.lat - home.lat) * 10));
    }
    expect(bearings.size).toBeGreaterThan(20);
  });
  it('draws the offset once and applies it to a moved base point', () => {
    const offset = zoneOffset(() => 0.5);
    expect(offset.factor).toBeCloseTo(0.375);
    expect(offset.bearing).toBe(180);
    const a = offsetCentre({ lat: 10, lon: 10 }, 400, offset);
    expect(haversineMeters({ lat: 10, lon: 10 }, a)).toBeCloseTo(150, 1);
    expect(a.lat).toBeLessThan(10);
  });
  it('offers the zone radii in each unit system', () => {
    expect(zoneOptions('metric').map((o) => o.label)).toEqual(['Off', '100 m', '200 m', '500 m', '1 km']);
    expect(zoneOptions('imperial').map((o) => o.label)).toEqual(['Off', '0.1 mi', '0.25 mi', '0.5 mi', '1 mi']);
    expect(zoneOptions('nautical').map((o) => o.label)).toEqual(['Off', '0.1 nm', '0.25 nm', '0.5 nm']);
    expect(zoneOptions('imperial')[2].meters).toBeCloseTo(402.336, 2);
    expect(zoneOptions('metric')[0].meters).toBe(0);
  });
});

describe('keepMask', () => {
  const p = trackPoints(doc('home-loop.gpx'));
  const base = { points: p, from: 0, to: p.count - 1, startZone: null, endZone: null };
  it('keeps the chosen range and nothing outside it', () => {
    const m = keepMask({ ...base, from: 3, to: 10 });
    expect(Array.from(m).filter(Boolean)).toHaveLength(8);
    expect(m[2]).toBe(0);
    expect(m[3]).toBe(1);
    expect(m[10]).toBe(1);
    expect(m[11]).toBe(0);
  });
  it('keeps everything with the sliders at the ends and no zones', () => {
    expect(Array.from(keepMask(base)).every((v) => v === 1)).toBe(true);
  });
  it('removes every point near the zone centre anywhere in the track, not just at the start', () => {
    const home: Zone = { centre: { lat: p.lat[0], lon: p.lon[0] }, radiusMeters: 150 };
    const m = keepMask({ ...base, startZone: home });
    const removed = Array.from(m).flatMap((v, i) => (v === 0 ? [i] : []));
    expect(removed.some((i) => i > 5 && i < p.count - 5)).toBe(true);
    for (let i = 0; i < p.count; i++) {
      const near = haversineMeters(home.centre, { lat: p.lat[i], lon: p.lon[i] }) <= 150;
      expect(m[i] === 0).toBe(near);
    }
  });
  it('removes points near either zone', () => {
    const a: Zone = { centre: { lat: p.lat[0], lon: p.lon[0] }, radiusMeters: 50 };
    const b: Zone = { centre: { lat: p.lat[20], lon: p.lon[20] }, radiusMeters: 50 };
    const m = keepMask({ ...base, startZone: a, endZone: b });
    expect(m[0]).toBe(0);
    expect(m[20]).toBe(0);
  });
});

describe('trimSummary and status', () => {
  const p = trackPoints(doc('home-loop.gpx'));
  it('reports the kept and total distance and points', () => {
    const all = trimSummary(p, keepMask({ points: p, from: 0, to: p.count - 1, startZone: null, endZone: null }));
    expect(all.keptPoints).toBe(p.count);
    expect(all.keptMeters).toBeCloseTo(all.totalMeters, 3);
    expect(all.removedMeters).toBeCloseTo(0, 3);
    const half = trimSummary(p, keepMask({ points: p, from: 10, to: 20, startZone: null, endZone: null }));
    expect(half.keptPoints).toBe(11);
    expect(half.keptMeters).toBeCloseTo(p.cumulative[20] - p.cumulative[10], 3);
    expect(half.removedMeters).toBeCloseTo(half.totalMeters - half.keptMeters, 6);
  });
  it('does not count the jump across a removed gap', () => {
    const mask = Uint8Array.from({ length: p.count }, (_, i) => (i === 5 || i === 6 ? 0 : 1));
    const s = trimSummary(p, mask);
    expect(s.keptMeters).toBeCloseTo(s.totalMeters - (p.cumulative[7] - p.cumulative[4]), 3);
  });
  it('says unchanged, nothing-left or ok', () => {
    const settings = {
      from: 0,
      to: p.count - 1,
      startRadius: 0,
      endRadius: 0,
      removeTimes: false,
      removeSensorData: false,
    };
    const full = trimSummary(p, keepMask({ points: p, from: 0, to: p.count - 1, startZone: null, endZone: null }));
    expect(trimStatus(full, settings, p.count)).toBe('unchanged');
    expect(trimStatus(full, { ...settings, removeTimes: true }, p.count)).toBe('ok');
    expect(trimStatus(full, { ...settings, startRadius: 100 }, p.count)).toBe('ok');
    const one = trimSummary(p, keepMask({ points: p, from: 4, to: 5, startZone: null, endZone: null }));
    expect(trimStatus(one, { ...settings, from: 4, to: 5 }, p.count)).toBe('ok');
    const none = trimSummary(p, new Uint8Array(p.count));
    expect(trimStatus(none, { ...settings, from: 4, to: 5 }, p.count)).toBe('nothing-left');
    const few = trimSummary(
      p,
      Uint8Array.from({ length: p.count }, (_, i) => (i === 3 ? 1 : 0)),
    );
    expect(trimStatus(few, { ...settings, from: 3, to: 3 }, p.count)).toBe('nothing-left');
  });
});

describe('labels', () => {
  it('names the removed distance in the visitor units', () => {
    const base = { removedPoints: 5, removedMeters: 2100, removeTimes: false, removeSensorData: false };
    expect(trimLabel(base, 'metric')).toBe('Trimmed 2.10 km');
    expect(trimLabel({ ...base, removedMeters: 420 }, 'metric')).toBe('Trimmed 420 m');
    expect(trimLabel(base, 'imperial')).toBe('Trimmed 1.30 mi');
  });
  it('joins what was removed', () => {
    expect(
      trimLabel({ removedPoints: 0, removedMeters: 0, removeTimes: true, removeSensorData: false }, 'metric'),
    ).toBe('Removed times');
    expect(
      trimLabel({ removedPoints: 0, removedMeters: 0, removeTimes: false, removeSensorData: true }, 'metric'),
    ).toBe('Removed sensor data');
    expect(
      trimLabel({ removedPoints: 3, removedMeters: 100, removeTimes: true, removeSensorData: true }, 'metric'),
    ).toBe('Trimmed 100 m, removed times, removed sensor data');
  });
});

describe('sliderText', () => {
  const p = trackPoints(doc('home-loop.gpx'));
  it('reads distance and clock time', () => {
    expect(sliderText(p, 0, 'metric', 0)).toBe('0 m · 08:00');
    expect(sliderText(p, 20, 'metric', 0)).toMatch(/^\d[\d.,]* (m|km) · 08:10$/);
  });
  it('reads the distance only without times', () => {
    const q = trackPoints(doc('no-times.gpx'));
    expect(sliderText(q, 0, 'metric', null)).toBe('0 m');
  });
});

describe('trimDocument', () => {
  it('returns points, waypoints and routes equal to the input with nothing removed', () => {
    for (const name of ['home-loop.gpx', 'with-extensions.gpx', 'gpx10.gpx', 'multi-track-and-route.gpx']) {
      const d = doc(name);
      const p = trackPoints(d);
      const mask = keepMask({ points: p, from: 0, to: p.count - 1, startZone: null, endZone: null });
      const out = trimDocument(d, mask, NONE);
      expect(out.tracks).toEqual(d.tracks);
      expect(out.waypoints).toEqual(d.waypoints);
      expect(out.routes).toEqual(d.routes);
    }
  });
  it('cuts the track to the range', () => {
    const d = doc('home-loop.gpx');
    const p = trackPoints(d);
    const out = trimDocument(d, keepMask({ points: p, from: 5, to: 9, startZone: null, endZone: null }), NONE);
    expect(trackPoints(out).count).toBe(5);
  });
  it('starts a new segment where a zone cuts through the track', () => {
    const d = doc('home-loop.gpx');
    const p = trackPoints(d);
    const zone: Zone = { centre: { lat: p.lat[0], lon: p.lon[0] }, radiusMeters: 60 };
    const out = trimDocument(d, keepMask({ points: p, from: 0, to: p.count - 1, startZone: zone, endZone: null }), {
      ...NONE,
      zones: [zone],
    });
    expect(out.tracks[0].segments.length).toBeGreaterThan(1);
  });
  it('removes waypoints inside a zone and keeps the rest', () => {
    const d = doc('home-loop.gpx');
    const p = trackPoints(d);
    const zone: Zone = { centre: { lat: 46.5, lon: 8 }, radiusMeters: 100 };
    const out = trimDocument(d, keepMask({ points: p, from: 0, to: p.count - 1, startZone: zone, endZone: null }), {
      ...NONE,
      zones: [zone],
    });
    expect(out.waypoints.map((w) => w.name)).toEqual(['Far point']);
  });
  it('leaves routes untouched even inside a zone', () => {
    const d = doc('with-extensions.gpx');
    const p = trackPoints(d);
    const zone: Zone = { centre: { lat: 46.5, lon: 8 }, radiusMeters: 5000 };
    const out = trimDocument(d, keepMask({ points: p, from: 0, to: p.count - 1, startZone: zone, endZone: null }), {
      ...NONE,
      zones: [zone],
    });
    expect(out.routes).toBe(d.routes);
  });
  it('removes every time from points, waypoints and metadata', () => {
    const d = doc('with-extensions.gpx');
    const p = trackPoints(d);
    const mask = keepMask({ points: p, from: 0, to: p.count - 1, startZone: null, endZone: null });
    const text = writeGpx(trimDocument(d, mask, { ...NONE, removeTimes: true }), { creator: 'x' });
    expect(text).not.toContain('<time>');
    expect(text).toContain('<extensions>');
    expect(text).toContain('<ele>500.25</ele>');
  });
  it('removes extensions, hdop, vdop, pdop, sat and fix but keeps other point children', () => {
    const d = doc('with-extensions.gpx');
    const p = trackPoints(d);
    const mask = keepMask({ points: p, from: 0, to: p.count - 1, startZone: null, endZone: null });
    const text = writeGpx(trimDocument(d, mask, { ...NONE, removeSensorData: true }), { creator: 'x' });
    const track = text.slice(text.indexOf('<trk>'), text.indexOf('</trk>'));
    expect(track).not.toContain('<extensions>');
    expect(track).not.toContain('<hdop>');
    expect(track).not.toContain('<sat>');
    expect(track).toContain('<time>2026-06-03T08:00:00Z</time>');
    expect(track).toContain('<name>Bench</name>');
  });
  it('strips only top-level sensor elements and keeps other unknown children', () => {
    const r = parseGpxDocument(
      '<gpx><trk><trkseg><trkpt lat="1" lon="2"><cmt>hi</cmt><fix>3d</fix><link href="a"><text>t</text></link><pdop>2</pdop><vdop>1</vdop></trkpt></trkseg></trk></gpx>',
      'x.gpx',
    );
    if (!r.ok) throw new Error();
    const p = trackPoints(r.doc);
    const out = trimDocument(r.doc, Uint8Array.of(1), { ...NONE, removeSensorData: true });
    expect(p.count).toBe(1);
    expect(out.tracks[0].segments[0].points[0].extra).toBe('<cmt>hi</cmt><link href="a"><text>t</text></link>');
  });
  it('returns nothing when nothing is kept', () => {
    const d = doc('home-loop.gpx');
    const out = trimDocument(d, new Uint8Array(trackPoints(d).count), NONE);
    expect(out.tracks).toEqual([]);
  });
});

describe('toTrimRequest', () => {
  const ok = { from: 1, to: 5, startZone: null, endZone: null, removeTimes: false, removeSensorData: true };
  it('accepts a well-formed request', () => {
    expect(toTrimRequest(ok)).toEqual(ok);
    const zone = { centre: { lat: 1, lon: 2 }, radiusMeters: 100 };
    expect(toTrimRequest({ ...ok, startZone: zone })?.startZone).toEqual(zone);
  });
  it.each([
    [null],
    ['x'],
    [{ ...ok, from: 'a' }],
    [{ ...ok, to: NaN }],
    [{ ...ok, removeTimes: 1 }],
    [{ ...ok, removeSensorData: undefined }],
    [{ ...ok, startZone: { centre: { lat: 1 }, radiusMeters: 5 } }],
    [{ ...ok, endZone: { centre: { lat: 1, lon: 2 }, radiusMeters: 0 } }],
    [{ ...ok, endZone: 'zone' }],
  ])('rejects %j', (v) => {
    expect(toTrimRequest(v)).toBeNull();
  });
});

describe('applyTrim', () => {
  it('rejects ranges that do not fit the track', () => {
    const d = doc('home-loop.gpx');
    const p = trackPoints(d);
    const base = {
      from: 0,
      to: p.count - 1,
      startZone: null,
      endZone: null,
      removeTimes: false,
      removeSensorData: false,
    };
    expect(applyTrim(d, { ...base, from: -1 }, p)).toBeNull();
    expect(applyTrim(d, { ...base, to: p.count }, p)).toBeNull();
    expect(applyTrim(d, { ...base, from: 3, to: 3 }, p)).toBeNull();
    expect(applyTrim(d, { ...base, from: 0.5 }, p)).toBeNull();
    expect(applyTrim(d, base, p)).not.toBeNull();
  });
});

describe('trimRuns', () => {
  const p = trackPoints(doc('home-loop.gpx'));
  const from = (a: number, b: number) => Uint8Array.from({ length: p.count }, (_, i) => (i >= a && i <= b ? 1 : 0));
  it('splits the track into removed, kept and removed stretches', () => {
    const r = trimRuns(p, from(10, 20));
    expect(r.removed.map((x) => x.length)).toEqual([10, p.count - 21]);
    expect(r.kept.map((x) => x.length)).toEqual([11]);
    expect(r.kept[0][0]).toEqual([p.lon[10], p.lat[10]]);
  });
  it('has no removed stretches when everything is kept', () => {
    expect(trimRuns(p, from(0, p.count)).removed).toEqual([]);
  });
  it('breaks a stretch where a new segment starts', () => {
    const two = trackPoints(doc('multi-track-and-route.gpx'));
    const all = new Uint8Array(two.count).fill(1);
    expect(trimRuns(two, all).kept.length).toBe(two.segmentStarts.length);
  });
  it('thins long stretches but keeps their first and last point', () => {
    const r = trimRuns(p, from(0, p.count), 10);
    expect(r.kept[0].length).toBeLessThan(p.count);
    expect(r.kept[0][0]).toEqual([p.lon[0], p.lat[0]]);
    expect(r.kept[0].at(-1)).toEqual([p.lon[p.count - 1], p.lat[p.count - 1]]);
  });
});

describe('summaryLine', () => {
  it('reads the kept and total distance and points', () => {
    const s = {
      totalMeters: 3400,
      keptMeters: 1200,
      removedMeters: 2200,
      totalPoints: 340,
      keptPoints: 120,
      removedPoints: 220,
    };
    expect(summaryLine(s, 'metric')).toBe('Keeps 1.20 km of 3.40 km · 120 of 340 points');
    expect(summaryLine({ ...s, totalPoints: 12000, keptPoints: 1000 }, 'metric')).toContain('1,000 of 12,000 points');
  });
});
