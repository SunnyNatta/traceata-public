// The track points of a document as flat arrays, and the one edit that tools share: keep some points, drop the rest.
import type { DocPoint, DocSegment, DocTrack, GpxDoc } from './document';
import { haversineMeters } from './geo';

export type TrackPoints = {
  count: number;
  lon: Float64Array;
  lat: Float64Array;
  /** Milliseconds; NaN where a point has no time. */
  time: Float64Array;
  /** Metres; NaN where a point has no elevation. */
  ele: Float64Array;
  /** Metres along the joined track from the first point; the hop between two segments counts, like the viewer's distance. */
  cumulative: Float64Array;
  /** Index of the first point of each segment (segments with points only). */
  segmentStarts: number[];
  hasTimes: boolean;
  hasElevation: boolean;
};

/** Every `trkpt` of every `trk` and `trkseg`, joined in file order. */
export function trackPoints(doc: GpxDoc): TrackPoints {
  let count = 0;
  for (const t of doc.tracks) for (const s of t.segments) count += s.points.length;
  const lon = new Float64Array(count);
  const lat = new Float64Array(count);
  const time = new Float64Array(count);
  const ele = new Float64Array(count);
  const cumulative = new Float64Array(count);
  const segmentStarts: number[] = [];
  let i = 0;
  let hasTimes = count > 0;
  let hasElevation = count > 0;
  for (const t of doc.tracks) {
    for (const s of t.segments) {
      if (s.points.length > 0) segmentStarts.push(i);
      for (const p of s.points) {
        lon[i] = p.lon;
        lat[i] = p.lat;
        time[i] = p.time ?? NaN;
        ele[i] = p.ele ?? NaN;
        if (p.time === null) hasTimes = false;
        if (p.ele === null) hasElevation = false;
        if (i > 0) cumulative[i] = cumulative[i - 1] + haversineMeters({ lat: lat[i - 1], lon: lon[i - 1] }, p);
        i++;
      }
    }
  }
  return { count, lon, lat, time, ele, cumulative, segmentStarts, hasTimes, hasElevation };
}

/**
 * A new document keeping the track points whose mask entry is 1, in the order of `trackPoints`. Point objects are
 * shared with the input, never copied. With `splitOnGaps`, removed points in the middle of a segment start a new
 * `trkseg`, so no straight line crosses the gap. Empty segments and tracks are dropped; everything else is shared.
 */
export function applyMask(doc: GpxDoc, mask: Uint8Array, options: { splitOnGaps: boolean }): GpxDoc {
  let i = 0;
  const tracks: DocTrack[] = [];
  for (const track of doc.tracks) {
    const segments: DocSegment[] = [];
    for (const segment of track.segments) {
      let run: DocPoint[] = [];
      let pending = segment.extra;
      const flush = () => {
        if (run.length > 0) {
          segments.push({ points: run, extra: pending });
          pending = '';
        }
        run = [];
      };
      for (const point of segment.points) {
        if (mask[i++] === 1) run.push(point);
        else if (options.splitOnGaps) flush();
      }
      flush();
    }
    if (segments.length > 0) tracks.push({ ...track, segments });
  }
  return { ...doc, tracks };
}
