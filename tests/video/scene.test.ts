import { describe, expect, it } from 'vitest';
import { distanceMeasure, heightMeasure } from '../../src/scripts/gpx/format';
import { createEngine } from '../../src/scripts/workspace/engine';
import { frameLayout } from '../../src/scripts/video/layout';
import {
  buildRoute,
  distanceFraction,
  elapsedMeasure,
  boundsOfPoints,
  fractionOfPoint,
  plateFlags,
  tooShort,
  unwrapLongitudes,
  positionAt,
  profile,
  statsAt,
  stillWindow,
  toFrame,
} from '../../src/scripts/video/scene';
import { buildSeries, type Series } from '../../src/scripts/video/series';
import { frameSize, PUSH } from '../../src/scripts/video/spec';
import { fixture } from '../gpx/fixtures';

const series = (pace: number[], extra: Partial<Series> = {}): Series => ({
  distance: Float64Array.from(pace.map((p) => p * 10)),
  elapsed: null,
  climb: null,
  pace: Float64Array.from(pace),
  ...extra,
});

describe('buildRoute', () => {
  it('keeps every point of a short segment, tagged with its fraction', () => {
    const route = buildRoute([0, 10, 20, 30], [0, 0, 0, 0], [0, 10, 20, 40], [0]);
    expect(route.segments).toHaveLength(1);
    expect([...route.segments[0].frac]).toEqual([0, 0.25, 0.5, 1]);
    expect([...route.segments[0].x]).toEqual([0, 10, 20, 30]);
  });
  it('splits at the segment starts and never joins across a break', () => {
    const route = buildRoute([0, 1, 100, 101], [0, 0, 0, 0], [0, 1, 1, 2], [0, 2]);
    expect(route.segments.map((s) => s.x.length)).toEqual([2, 2]);
  });
  it('thins a long segment to the budget, keeping its ends and its fractions', () => {
    const n = 20_000;
    const xs = Array.from({ length: n }, (_, i) => i);
    const ys = Array.from({ length: n }, (_, i) => 40 * Math.sin(i / 300));
    const pace = Array.from({ length: n }, (_, i) => i);
    const route = buildRoute(xs, ys, pace, [0], 5000);
    const seg = route.segments[0];
    expect(seg.x.length).toBeLessThanOrEqual(5000);
    expect(seg.x.length).toBeGreaterThan(100);
    expect(seg.x[0]).toBe(0);
    expect(seg.x[seg.x.length - 1]).toBe(n - 1);
    expect(seg.frac[seg.frac.length - 1]).toBe(1);
  });
  it('is empty for no points and tolerates a zero-length route', () => {
    expect(buildRoute([], [], [], [0]).segments).toEqual([]);
    expect(buildRoute([5], [5], [0], [0]).segments[0].frac[0]).toBe(0);
  });
});

describe('positionAt', () => {
  const route = buildRoute([0, 100, 200, 300], [0, 0, 100, 100], [0, 10, 20, 40], [0, 2]);
  it('starts at the first point', () => {
    expect(positionAt(route, 0)).toEqual({ segment: 0, through: 0, x: 0, y: 0 });
  });
  it('interpolates between neighbours', () => {
    const p = positionAt(route, 0.125);
    expect(p).toMatchObject({ segment: 0, through: 1 });
    expect(p?.x).toBeCloseTo(50);
  });
  it('ends at the last point of the last segment', () => {
    expect(positionAt(route, 1)).toMatchObject({ segment: 1, x: 300, y: 100 });
  });
  it('moves into the next segment after a break without crossing the gap', () => {
    const at = positionAt(route, 0.75);
    expect(at?.segment).toBe(1);
    expect(at?.x).toBeCloseTo(250);
  });
  it('stops at the end of a segment while the fraction sits on the gap', () => {
    const gapped = buildRoute([0, 10, 500, 510], [0, 0, 0, 0], [0, 10, 10, 20], [0, 2]);
    const at = positionAt(gapped, 0.5);
    expect(at).toMatchObject({ segment: 0, x: 10 });
  });
  it('clamps outside 0-1 and is null for an empty route', () => {
    expect(positionAt(route, -1)).toEqual(positionAt(route, 0));
    expect(positionAt(route, 7)).toEqual(positionAt(route, 1));
    expect(positionAt({ segments: [] }, 0.5)).toBeNull();
  });
});

describe('elapsedMeasure', () => {
  it('reads m:ss under an hour and h:mm from an hour', () => {
    expect(elapsedMeasure(0)).toEqual({ value: '0:00', unit: 'min' });
    expect(elapsedMeasure(754)).toEqual({ value: '12:34', unit: 'min' });
    expect(elapsedMeasure(3599)).toEqual({ value: '59:59', unit: 'min' });
    expect(elapsedMeasure(3600)).toEqual({ value: '1:00', unit: 'h' });
    expect(elapsedMeasure(18_720)).toEqual({ value: '5:12', unit: 'h' });
  });
});

describe('statsAt', () => {
  function open(name: string) {
    const text = fixture(name);
    const result = createEngine().open(name, text, text.length);
    if (!result.ok) throw new Error(result.reason);
    return { track: result.value.track, viewer: result.value.viewer };
  }
  it('equals the panel figures on the last frame', () => {
    const { track } = open('day-hike.gpx');
    const s = buildSeries(track);
    const cells = statsAt(s, 1, 'metric');
    expect(cells.map((c) => c.id)).toEqual(['distance', 'time', 'climb']);
    const d = distanceMeasure(s.distance.at(-1) ?? 0, 'metric', 'en');
    expect(cells[0]).toMatchObject({ value: d.value, unit: d.unit });
    const c = heightMeasure(s.climb?.at(-1) ?? 0, 'metric', 'en');
    expect(cells[2]).toMatchObject({ value: c.value, unit: c.unit });
  });
  it('starts at zero and counts up', () => {
    const s = buildSeries(open('day-hike.gpx').track);
    const start = statsAt(s, 0, 'metric');
    expect(start[0].value).toBe('0');
    expect(start[1]).toMatchObject({ value: '0:00', unit: 'min' });
    const half = statsAt(s, 0.5, 'metric');
    expect(parseFloat(half[0].value)).toBeGreaterThan(0);
    expect(parseFloat(half[0].value)).toBeLessThan(parseFloat(statsAt(s, 1, 'metric')[0].value));
  });
  it('leaves out time without times and climb without elevation', () => {
    expect(statsAt(buildSeries(open('no-times.gpx').track), 1, 'metric').map((c) => c.id)).not.toContain('time');
    expect(statsAt(buildSeries(open('no-elevation.gpx').track), 1, 'metric').map((c) => c.id)).not.toContain('climb');
  });
  it('uses the visitor units', () => {
    const s = buildSeries(open('day-hike.gpx').track);
    expect(statsAt(s, 1, 'imperial')[0].unit).toBe('mi');
    expect(statsAt(s, 1, 'imperial')[2].unit).toBe('ft');
  });
});

describe('fractionOfPoint and distanceFraction', () => {
  const s = series([0, 10, 10, 40]);
  it('gives the fraction a point is reached at', () => {
    expect(fractionOfPoint(s, 0)).toBe(0);
    expect(fractionOfPoint(s, 1)).toBe(0.25);
    expect(fractionOfPoint(s, 3)).toBe(1);
    expect(fractionOfPoint(s, 99)).toBe(1);
  });
  it('is 0 for a route with no length', () => {
    expect(fractionOfPoint(series([0, 0]), 1)).toBe(0);
  });
  it('maps a fraction of the route to a fraction of the distance', () => {
    expect(distanceFraction(s, 0)).toBe(0);
    expect(distanceFraction(s, 1)).toBe(1);
    expect(distanceFraction(s, 0.125)).toBeCloseTo(0.125, 6);
    expect(distanceFraction(s, 0.625)).toBeCloseTo(0.25 + 0.5 * 0.75, 6);
    expect(distanceFraction(series([0, 0]), 0.5)).toBe(0);
  });
});

describe('profile', () => {
  it('normalises both axes to 0-1', () => {
    const p = profile([0, 100, 200], [10, 30, 20]);
    expect([...(p?.x ?? [])]).toEqual([0, 0.5, 1]);
    expect([...(p?.y ?? [])]).toEqual([0, 1, 0.5]);
  });
  it('keeps the peaks of a long track within 240 columns', () => {
    const n = 5000;
    const distance = Array.from({ length: n }, (_, i) => i);
    const ele = Array.from({ length: n }, (_, i) => (i === 2500 ? 900 : 100));
    const p = profile(distance, ele);
    expect(p?.x.length).toBeLessThanOrEqual(240);
    expect(Math.max(...(p?.y ?? []))).toBe(1);
  });
  it('holds the elevation across a missing one and is null without any', () => {
    expect([...(profile([0, 1, 2], [5, NaN, 15])?.y ?? [])]).toEqual([0, 0, 1]);
    expect(profile([0, 1, 2], [NaN, NaN, NaN])).toBeNull();
    expect(profile([0], [1])).toBeNull();
    expect(profile([0, 0], [1, 2])).toBeNull();
  });
  it('is flat, not NaN, for a constant elevation', () => {
    expect([...(profile([0, 1], [7, 7])?.y ?? [])]).toEqual([0, 0]);
  });
});

describe('toFrame', () => {
  const { width: w, height: h } = frameSize('tall', 720);
  it('shows the whole still squeezed into the frame at zoom 0', () => {
    expect(toFrame(0, 0, 0, w, h)).toEqual({ x: 0, y: 0 });
    const far = toFrame(w * PUSH, h * PUSH, 0, w, h);
    expect(far.x).toBeCloseTo(w);
    expect(far.y).toBeCloseTo(h);
  });
  it('shows the still centre at full size at zoom 1', () => {
    const inset = ((PUSH - 1) / 2) * w;
    expect(toFrame(inset, ((PUSH - 1) / 2) * h, 1, w, h)).toEqual({ x: expect.closeTo(0, 6), y: expect.closeTo(0, 6) });
    expect(toFrame(w * PUSH - inset, h * PUSH - ((PUSH - 1) / 2) * h, 1, w, h).x).toBeCloseTo(w);
  });
  it('keeps the centre fixed at every zoom', () => {
    for (const zoom of [0, 0.3, 1]) {
      const c = toFrame((w * PUSH) / 2, (h * PUSH) / 2, zoom, w, h);
      expect(c.x).toBeCloseTo(w / 2);
      expect(c.y).toBeCloseTo(h / 2);
    }
  });
  it('puts the safe area corners on the frame safe rect at zoom 1', () => {
    const layout = frameLayout(
      w,
      h,
      { title: true, titleText: true, date: true, stats: true, elevation: true },
      { titleWidth: 200 },
    );
    const pad = ((PUSH - 1) / 2) * w;
    const padY = ((PUSH - 1) / 2) * h;
    const corner = toFrame(pad + layout.safe.x, padY + layout.safe.y, 1, w, h);
    expect(corner.x).toBeCloseTo(layout.safe.x, 6);
    expect(corner.y).toBeCloseTo(layout.safe.y, 6);
  });
  it('clamps the zoom to 0-1', () => {
    expect(toFrame(100, 100, 5, w, h)).toEqual(toFrame(100, 100, 1, w, h));
    expect(toFrame(100, 100, -5, w, h)).toEqual(toFrame(100, 100, 0, w, h));
  });
});

describe('stillWindow', () => {
  it('is the whole still at zoom 0 and the centre at zoom 1', () => {
    expect(stillWindow(0, 720, 1280)).toEqual({ sx: 0, sy: 0, sw: 720 * PUSH, sh: 1280 * PUSH });
    const end = stillWindow(1, 720, 1280);
    expect(end.sw).toBeCloseTo(720);
    expect(end.sx).toBeCloseTo(((PUSH - 1) / 2) * 720);
  });
});

describe('unwrapLongitudes', () => {
  it('leaves a track that does not cross the antimeridian alone', () => {
    expect([...unwrapLongitudes([10, 11, 12])]).toEqual([10, 11, 12]);
  });
  it('keeps a track that crosses east in one piece', () => {
    expect([...unwrapLongitudes([179, 179.5, -179.5, -179])]).toEqual([179, 179.5, 180.5, 181]);
  });
  it('keeps a track that crosses west in one piece, and one that crosses back', () => {
    expect([...unwrapLongitudes([-179, -179.5, 179.5, 179])]).toEqual([-179, -179.5, -180.5, -181]);
    expect([...unwrapLongitudes([179, -179, 179])]).toEqual([179, 181, 179]);
  });
  it('is empty for no points', () => {
    expect(unwrapLongitudes([]).length).toBe(0);
  });
  it('frames the date-line fixture narrowly, not across the world', () => {
    const text = fixture('date-line.gpx');
    const result = createEngine().open('date-line.gpx', text, text.length);
    if (!result.ok) throw new Error(result.reason);
    const { lon, lat } = result.value.track;
    const bounds = boundsOfPoints(unwrapLongitudes(lon), lat);
    expect((bounds?.[2] ?? 0) - (bounds?.[0] ?? 0)).toBeLessThan(30);
  });
});

describe('boundsOfPoints', () => {
  it('gives west, south, east, north, and null for nothing', () => {
    expect(boundsOfPoints([3, 1, 2], [10, 30, 20])).toEqual([1, 10, 3, 30]);
    expect(boundsOfPoints([], [])).toBeNull();
  });
});

describe('tooShort', () => {
  it('is true for no points, one point and zero length', () => {
    expect(tooShort([])).toBe(true);
    expect(tooShort([0])).toBe(true);
    expect(tooShort([0, 0, 0])).toBe(true);
    expect(tooShort([0, 0.5])).toBe(false);
  });
});

describe('plateFlags', () => {
  const on = { title: 'Loop', showTitle: true, showStats: true, showElevation: true };
  it('shows everything the track has', () => {
    expect(plateFlags(on, { hasTimes: true, hasElevation: true })).toEqual({
      title: true,
      titleText: true,
      date: true,
      stats: true,
      elevation: true,
    });
  });
  it('drops the date without times and the strip without elevation', () => {
    expect(plateFlags(on, { hasTimes: false, hasElevation: false })).toMatchObject({ date: false, elevation: false });
  });
  it('has no title plate with an empty title and no date, but keeps one for the date alone', () => {
    expect(plateFlags({ ...on, title: '  ' }, { hasTimes: false, hasElevation: true }).title).toBe(false);
    expect(plateFlags({ ...on, title: '' }, { hasTimes: true, hasElevation: true })).toMatchObject({
      title: true,
      titleText: false,
      date: true,
    });
  });
  it('shows nothing of the title when the switch is off', () => {
    expect(plateFlags({ ...on, showTitle: false }, { hasTimes: true, hasElevation: true })).toMatchObject({
      title: false,
      titleText: false,
      date: false,
    });
  });
});
