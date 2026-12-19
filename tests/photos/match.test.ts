import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { trackPoints } from '../../src/scripts/gpx/points';
import { photoInfo } from '../../src/scripts/photos/exif';
import {
  buildTimeIndex,
  closestByTime,
  correctionFrom,
  defaultZone,
  FAR_MS,
  joinCorrection,
  limitCorrection,
  MAX_CORRECTION_SECONDS,
  photoInstant,
  photoWaypoints,
  placePhoto,
  placement,
  placementSummary,
  splitCorrection,
  toPhotoWaypoints,
  zoneOptions,
  type PlacementTrack,
} from '../../src/scripts/photos/match';
import { fixture } from '../gpx/fixtures';

const MIN = 60_000;
const walk = trackPoints(
  (() => {
    const parsed = parseGpxDocument(fixture('photo-walk.gpx'), 'photo-walk.gpx');
    if (!parsed.ok) throw new Error('fixture');
    return parsed.doc;
  })(),
);
const walkIndex = buildTimeIndex(walk.time);
/** 2026-06-03 10:00:00 at UTC+02:00. */
const START = Date.UTC(2026, 5, 3, 8, 0, 0);

const photo = (name: string) => {
  const info = photoInfo(new Uint8Array(readFileSync(`tests/fixtures/photos/${name}`)));
  if (!info.ok) throw new Error(name);
  return info;
};

/** A small synthetic track: times in minutes from START, one point per entry, 100 m apart. */
function track(minutes: number[]): PlacementTrack {
  const n = minutes.length;
  return {
    lon: Float64Array.from(minutes, (_, i) => 8 + i * 0.001),
    lat: new Float64Array(n).fill(46.5),
    time: Float64Array.from(minutes, (m) => START + m * MIN),
    ele: Float64Array.from(minutes, (_, i) => (i % 2 === 0 ? 1000 + i : NaN)),
    cumulative: Float64Array.from(minutes, (_, i) => i * 100),
  };
}

describe('photoInstant', () => {
  it('reads the camera clock in the chosen zone', () => {
    expect(photoInstant({ text: '2026:06:03 10:03:20', offsetMinutes: null }, 120, 0)).toBe(START + 3 * MIN + 20_000);
  });
  it('lets the photo name its own offset over the zone', () => {
    expect(photoInstant({ text: '2026:06:03 10:00:00', offsetMinutes: 120 }, -300, 0)).toBe(START);
    expect(photoInstant({ text: '2026:06:03 10:00:00', offsetMinutes: null }, -300, 0)).toBe(START + 7 * 60 * MIN);
  });
  it('adds sub-seconds as milliseconds', () => {
    expect(photoInstant({ text: '2026:06:03 10:00:00', offsetMinutes: 120, subSecondMs: 250 }, 0, 0)).toBe(START + 250);
  });
  it('takes the correction off: a clock that was ahead showed a later time than it was', () => {
    const taken = { text: '2026:06:03 10:02:00', offsetMinutes: null };
    expect(photoInstant(taken, 120, 120)).toBe(START);
    expect(photoInstant(taken, 120, -30)).toBe(START + 2 * MIN + 30_000);
  });
  it.each(['', 'not a date', '2026:13:40 10:00:00', '2026:02:30 10:00:00'])('gives null for %j', (text) => {
    expect(photoInstant({ text, offsetMinutes: null }, 0, 0)).toBeNull();
  });
});

describe('zones', () => {
  it('runs from -12:00 to +14:00 in 15-minute steps', () => {
    const zones = zoneOptions();
    expect(zones).toHaveLength(105);
    expect(zones[0]).toEqual({ minutes: -720, label: 'UTC-12:00' });
    expect(zones.at(-1)).toEqual({ minutes: 840, label: 'UTC+14:00' });
    expect(zones.find((z) => z.minutes === 330)?.label).toBe('UTC+05:30');
    expect(zones.find((z) => z.minutes === 0)?.label).toBe('UTC+00:00');
    expect(zones.find((z) => z.minutes === -285)?.label).toBe('UTC-04:45');
  });
  it('starts at the track offset when the file names one, else the device', () => {
    expect(defaultZone(120, -300)).toBe(120);
    expect(defaultZone(0, -300)).toBe(0);
    expect(defaultZone(null, -300)).toBe(-300);
  });
  it('rounds an offset to a step and keeps it in range', () => {
    expect(defaultZone(347, 0)).toBe(345);
    expect(defaultZone(900, 0)).toBe(840);
    expect(defaultZone(null, -800)).toBe(-720);
  });
});

describe('camera clock correction', () => {
  it.each([
    [0, { minutes: 0, seconds: 0, direction: 'ahead' }],
    [150, { minutes: 2, seconds: 30, direction: 'ahead' }],
    [-75, { minutes: 1, seconds: 15, direction: 'behind' }],
    [59, { minutes: 0, seconds: 59, direction: 'ahead' }],
    [3600, { minutes: 60, seconds: 0, direction: 'ahead' }],
  ] as const)('splits %s s', (seconds, parts) => {
    expect(splitCorrection(seconds)).toEqual(parts);
    expect(joinCorrection(parts)).toBe(seconds);
  });
  it('joins what the fields hold, including seconds past 59 and empty fields', () => {
    expect(joinCorrection({ minutes: 1, seconds: 90, direction: 'behind' })).toBe(-150);
    expect(joinCorrection({ minutes: Number.NaN, seconds: Number.NaN, direction: 'ahead' })).toBe(0);
    expect(joinCorrection({ minutes: -2, seconds: 0, direction: 'ahead' })).toBe(-120);
  });
  it('keeps a correction within a week either way', () => {
    expect(MAX_CORRECTION_SECONDS).toBe(604_800);
    expect(limitCorrection(90)).toBe(90);
    expect(limitCorrection(MAX_CORRECTION_SECONDS)).toBe(MAX_CORRECTION_SECONDS);
    expect(limitCorrection(MAX_CORRECTION_SECONDS + 1)).toBe(MAX_CORRECTION_SECONDS);
    expect(limitCorrection(-10_000_000)).toBe(-MAX_CORRECTION_SECONDS);
  });
  it('works out the correction from a photo and the point it was taken at', () => {
    // The camera said 10:03:20, but it was 10:05:00: the camera was 100 s behind.
    const taken = { text: '2026:06:03 10:03:20', offsetMinutes: null };
    expect(correctionFrom(taken, 120, START + 5 * MIN)).toBe(-100);
    expect(correctionFrom(taken, 120, START + 3 * MIN)).toBe(20);
  });
  it('rounds the correction to the second', () => {
    const taken = { text: '2026:06:03 10:00:00', offsetMinutes: 120, subSecondMs: 400 };
    expect(correctionFrom(taken, 0, START)).toBe(0);
    expect(correctionFrom({ ...taken, subSecondMs: 600 }, 0, START)).toBe(1);
  });
  it('is undone by applying it to the photo time', () => {
    const taken = { text: '2026:06:03 10:03:20', offsetMinutes: null };
    const c = correctionFrom(taken, 120, START + 5 * MIN);
    expect(photoInstant(taken, 120, c)).toBe(START + 5 * MIN);
  });
});

describe('buildTimeIndex and closestByTime', () => {
  const times = (minutes: number[]) => Float64Array.from(minutes, (m) => m * MIN);
  const closest = (minutes: number[], at: number) => {
    const t = times(minutes);
    return closestByTime(t, buildTimeIndex(t), at * MIN);
  };

  it('finds the point with the nearest time', () => {
    expect(closest([0, 10, 20, 30], 12)).toBe(1);
    expect(closest([0, 10, 20, 30], 19)).toBe(2);
    expect(closest([0, 10, 20, 30], 10)).toBe(1);
  });
  it('gives the earlier point when two are equally near', () => {
    expect(closest([0, 10, 20, 30], 15)).toBe(1);
    expect(closest([0, 10], 5)).toBe(0);
  });
  it('gives the first point or the last when the time is outside the track', () => {
    expect(closest([10, 20, 30], -500)).toBe(0);
    expect(closest([10, 20, 30], 500)).toBe(2);
  });
  it('takes the earliest of points that share a time', () => {
    expect(closest([0, 10, 10, 10, 20], 10)).toBe(1);
    expect(closest([0, 10, 10, 10, 20], 11)).toBe(1);
  });
  it('gives -1 for a track without times', () => {
    expect(closest([], 5)).toBe(-1);
    expect(closest([Number.NaN, Number.NaN], 5)).toBe(-1);
  });
  it('skips points without a time', () => {
    expect(closest([0, Number.NaN, 20], 12)).toBe(2);
  });
  it('knows whether the file order was already by time', () => {
    expect(buildTimeIndex(times([0, 5, 5, 9])).sorted).toBe(true);
    expect(buildTimeIndex(times([0, 9, 5])).sorted).toBe(false);
  });
  it('matches by sorted time on a track out of order, and returns the file index', () => {
    // File order: 20, 0, 10 minutes.
    expect(closest([20, 0, 10], 1)).toBe(1);
    expect(closest([20, 0, 10], 9)).toBe(2);
    expect(closest([20, 0, 10], 18)).toBe(0);
    // A tie between 0 and 10 at 5 goes to the earlier time, not the earlier index.
    expect(closest([10, 0], 5)).toBe(1);
  });
  it('finds the right point in a long track', () => {
    const many = Array.from({ length: 5000 }, (_, i) => i * 2);
    expect(closest(many, 4001.2)).toBe(2001);
    expect(closest(many, 4000.9)).toBe(2000);
  });
});

describe('placement', () => {
  it('places a time inside the track at its closest point, with the distance along', () => {
    const t = track([0, 10, 20]);
    const index = buildTimeIndex(t.time);
    expect(placement(t, index, START + 11 * MIN)).toEqual({
      index: 1,
      lon: 8.001,
      lat: 46.5,
      ele: null,
      along: 100,
      offsetMs: MIN,
      context: 'within',
    });
  });
  it('gives the elevation of the point when it has one', () => {
    const t = track([0, 10, 20]);
    expect(placement(t, buildTimeIndex(t.time), START + 19 * MIN)?.ele).toBe(1002);
  });
  it('still places a time before the track starts, and says so beyond 30 minutes', () => {
    const t = track([60, 70]);
    const index = buildTimeIndex(t.time);
    const near = placement(t, index, START + 40 * MIN);
    expect(near).toMatchObject({ index: 0, context: 'within' });
    expect(near?.offsetMs).toBe(-20 * MIN);
    const far = placement(t, index, START + 5 * MIN);
    expect(far).toMatchObject({ index: 0, context: 'before', offsetMs: -55 * MIN });
  });
  it('still places a time after the track ends, and says so beyond 30 minutes', () => {
    const t = track([0, 10]);
    const index = buildTimeIndex(t.time);
    expect(placement(t, index, START + 100 * MIN)).toMatchObject({ index: 1, context: 'after', offsetMs: 90 * MIN });
  });
  it('says gap, with its length, for a time far from both neighbours inside the track', () => {
    const t = track([0, 10, 250, 260]);
    const index = buildTimeIndex(t.time);
    const found = placement(t, index, START + 130 * MIN);
    expect(found).toMatchObject({ context: 'gap', gapMs: 240 * MIN });
    expect(found?.index).toBe(1);
  });
  it('treats exactly 30 minutes from the closest point as near', () => {
    const t = track([0, 90]);
    const index = buildTimeIndex(t.time);
    expect(FAR_MS).toBe(30 * MIN);
    expect(placement(t, index, START + 30 * MIN)).toMatchObject({ index: 0, context: 'within' });
    expect(placement(t, index, START + 30 * MIN + 1)).toMatchObject({ index: 0, context: 'gap' });
  });
  it('works across the segments of the fixture, with its 20-minute gap', () => {
    const inFirst = placement(walk, walkIndex, START + 3 * MIN + 20_000);
    expect(inFirst).toMatchObject({ index: 3, context: 'within', ele: 1215 });
    const inGap = placement(walk, walkIndex, START + 12 * MIN);
    expect(inGap?.index).toBe(10);
    const nearSecond = placement(walk, walkIndex, START + 28 * MIN);
    expect(nearSecond?.index).toBe(11);
    expect(nearSecond?.along).toBeGreaterThan(placement(walk, walkIndex, START + 10 * MIN)?.along ?? Infinity);
  });
  it('gives null when no point has a time', () => {
    const t = track([0]);
    t.time.fill(Number.NaN);
    expect(placement(t, buildTimeIndex(t.time), START)).toBeNull();
  });
});

describe('placePhoto', () => {
  const settings = { zoneMinutes: 120, correctionSeconds: 0 };

  it('places a camera photo without GPS by its time (big-endian file, no offset)', () => {
    const { taken, location } = photo('camera-no-gps-be.jpg');
    const placed = placePhoto({ taken, location }, settings, walk, walkIndex);
    expect(placed).toMatchObject({ kind: 'time', fromPhotoOffset: false, instant: START + 3 * MIN + 20_000 });
    if (placed.kind === 'time') expect(placed.placement.index).toBe(3);
  });
  it('uses the offset in the photo, and says so, whatever zone is chosen', () => {
    const { taken, location } = photo('camera-offset.jpg');
    const placed = placePhoto({ taken, location }, { zoneMinutes: -480, correctionSeconds: 0 }, walk, walkIndex);
    expect(placed).toMatchObject({ kind: 'time', fromPhotoOffset: true, instant: START + 35 * MIN + 30_250 });
    // 10:35:30.250 is a quarter of a second past the middle of the 10:35 and 10:36 points, in the second segment.
    if (placed.kind === 'time') expect(placed.placement.index).toBe(17);
  });
  it('moves the photo with the zone and with the correction', () => {
    const { taken, location } = photo('camera-no-gps-be.jpg');
    const at = (zoneMinutes: number, correctionSeconds: number) => {
      const placed = placePhoto({ taken, location }, { zoneMinutes, correctionSeconds }, walk, walkIndex);
      return placed.kind === 'time' ? placed.placement.index : -1;
    };
    expect(at(120, 0)).toBe(3);
    expect(at(120, -120)).toBe(5);
    expect(at(120, 120)).toBe(1);
    // An hour out is far from the track: placed at its start, with a note.
    const wrongZone = placePhoto({ taken, location }, { zoneMinutes: 180, correctionSeconds: 0 }, walk, walkIndex);
    expect(wrongZone).toMatchObject({ kind: 'time', placement: { index: 0, context: 'before' } });
  });
  it('keeps a photo with its own location where it says it is, and still finds its place along the track', () => {
    const { taken, location } = photo('phone-gps.jpg');
    const placed = placePhoto({ taken, location }, settings, walk, walkIndex);
    expect(placed.kind).toBe('own');
    if (placed.kind === 'own') {
      expect(placed.lat).toBeCloseTo(46.5085, 5);
      expect(placed.lon).toBeCloseTo(8.0085, 5);
      expect(placed.instant).toBe(START + 7 * MIN);
      expect(placed.placement?.index).toBe(7);
    }
  });
  it('keeps a photo with its own location but no time, without a place along the track', () => {
    const placed = placePhoto({ taken: null, location: { lat: 46.5, lon: 8.1 } }, settings, walk, walkIndex);
    expect(placed).toEqual({
      kind: 'own',
      lat: 46.5,
      lon: 8.1,
      instant: null,
      placement: null,
      fromPhotoOffset: false,
    });
  });
  it('does not place a photo without a time or a location', () => {
    const { taken, location } = photo('no-time.jpg');
    expect(placePhoto({ taken, location }, settings, walk, walkIndex)).toEqual({ kind: 'none' });
  });
  it('does not place a timed photo on a track without times', () => {
    const empty = track([]);
    const { taken, location } = photo('camera-no-gps-be.jpg');
    expect(placePhoto({ taken, location }, settings, empty, buildTimeIndex(empty.time))).toEqual({ kind: 'none' });
  });
});

describe('placementSummary', () => {
  it('counts photos on the track, with their own location, and without a time, each photo once', () => {
    const placed = [
      { kind: 'time' },
      { kind: 'time' },
      { kind: 'own' },
      { kind: 'none' },
      { kind: 'none' },
      { kind: 'none' },
    ] as const;
    expect(placementSummary(placed)).toEqual({ onTrack: 2, own: 1, withoutTime: 3 });
    expect(placementSummary([])).toEqual({ onTrack: 0, own: 0, withoutTime: 0 });
  });
});

describe('photo waypoints', () => {
  it('makes one waypoint per placed photo with a time, named by file, timed in UTC with the track point elevation', () => {
    const points = photoWaypoints([
      { name: 'a.jpg', time: START + 1000, lon: 8, lat: 46.5, ele: 1200 },
      { name: 'b.jpg', time: START, lon: 8.1, lat: 46.6, ele: null },
    ]);
    expect(points).toHaveLength(2);
    expect(points[0]).toMatchObject({ name: 'a.jpg', time: START + 1000, timeText: null, ele: 1200, eleText: null });
    expect(points[1]).toMatchObject({ name: 'b.jpg', ele: null, lat: 46.6, lon: 8.1 });
  });
  it('accepts a request the page built and refuses anything else', () => {
    const good = { waypoints: [{ name: 'a.jpg', time: START, lon: 8, lat: 46.5, ele: null }] };
    expect(toPhotoWaypoints(good)).toEqual(good.waypoints);
    expect(toPhotoWaypoints({ waypoints: [] })).toBeNull();
    expect(toPhotoWaypoints(null)).toBeNull();
    expect(toPhotoWaypoints({ waypoints: 'x' })).toBeNull();
    expect(toPhotoWaypoints({ waypoints: [{ name: 'a', time: 'now', lon: 8, lat: 46, ele: null }] })).toBeNull();
    expect(toPhotoWaypoints({ waypoints: [{ name: 'a', time: 1, lon: 8, lat: 99, ele: null }] })).toBeNull();
    expect(toPhotoWaypoints({ waypoints: [{ name: 'a', time: 1, lon: 8, lat: 46, ele: 'high' }] })).toBeNull();
  });
});
