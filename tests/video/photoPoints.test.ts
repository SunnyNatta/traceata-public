import { describe, expect, it } from 'vitest';
import type { PhotoInfo } from '../../src/scripts/photos/exif';
import { photoPoints } from '../../src/scripts/video/photoPoints';

const T0 = Date.UTC(2026, 5, 3, 8, 0, 0);
const track = {
  lon: Float64Array.from([0, 1, 2, 3]),
  lat: Float64Array.from([0, 0, 0, 0]),
  time: Float64Array.from([0, 60, 120, 180].map((s) => T0 + s * 1000)),
  ele: new Float64Array(4).fill(NaN),
  cumulative: Float64Array.from([0, 100, 200, 300]),
};
const taken = (clock: string) => ({ text: clock, offsetMinutes: 0 as number | null });
const photo = (clock: string | null, location: { lat: number; lon: number } | null = null): PhotoInfo => ({
  ok: true,
  format: 'jpeg',
  location: location ? { ...location, altitude: null } : null,
  taken: clock ? taken(clock) : null,
  camera: null,
  orientation: 1,
  thumbnail: null,
});
const clock = { zone: 0, correction: 0 };

describe('photoPoints', () => {
  it('puts a photo at the track point its time falls on', () => {
    const points = photoPoints([{ id: 'a', info: photo('2026:06:03 08:02:01') }], clock, track, true);
    expect(points).toEqual([{ id: 'a', index: 2 }]);
  });
  it('applies the camera clock correction', () => {
    const points = photoPoints(
      [{ id: 'a', info: photo('2026:06:03 08:00:01') }],
      { zone: 0, correction: -120 },
      track,
      true,
    );
    expect(points).toEqual([{ id: 'a', index: 2 }]);
  });
  it('keeps a photo with its own position that also has a time on the track', () => {
    const points = photoPoints(
      [{ id: 'own', info: photo('2026:06:03 08:01:00', { lat: 50, lon: 50 }) }],
      clock,
      track,
      true,
    );
    expect(points).toEqual([{ id: 'own', index: 1 }]);
  });
  it('leaves out photos with no time, unreadable ones, and everything without track times', () => {
    expect(photoPoints([{ id: 'x', info: photo(null) }], clock, track, true)).toEqual([]);
    expect(photoPoints([{ id: 'x', info: photo(null, { lat: 1, lon: 1 }) }], clock, track, true)).toEqual([]);
    expect(photoPoints([{ id: 'x', info: { ok: false, format: 'heic', reason: 'heic' } }], clock, track, true)).toEqual(
      [],
    );
    expect(photoPoints([{ id: 'a', info: photo('2026:06:03 08:02:01') }], clock, track, false)).toEqual([]);
  });
});
