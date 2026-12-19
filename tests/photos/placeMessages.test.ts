import { describe, expect, it } from 'vitest';
import type { Placement } from '../../src/scripts/photos/match';
import {
  formatDuration,
  placementNote,
  placementSummaryLine,
  waypointsLabel,
} from '../../src/scripts/photos/placeMessages';

const MIN = 60_000;
const base: Placement = { index: 0, lon: 0, lat: 0, ele: null, along: 0, offsetMs: 0, context: 'within' };

describe('formatDuration', () => {
  it.each([
    [0, '0 sec'],
    [45_000, '45 sec'],
    [59_400, '59 sec'],
    [MIN, '1 min'],
    [90 * 1000, '2 min'],
    [45 * MIN, '45 min'],
    [60 * MIN, '1 hr'],
    [65 * MIN, '1 hr 5 min'],
    [26 * 60 * MIN + 30 * MIN, '1 day 2 hr'],
  ])('writes %s ms as %s', (ms, text) => {
    expect(formatDuration(ms)).toBe(text);
  });
  it('ignores the sign', () => {
    expect(formatDuration(-5 * MIN)).toBe('5 min');
  });
});

describe('placementNote', () => {
  it('has no note for a photo near the track in time', () => {
    expect(placementNote(base)).toBeNull();
  });
  it('says how long before the track started', () => {
    expect(placementNote({ ...base, context: 'before', offsetMs: -55 * MIN })).toBe(
      'Taken 55 min before the track starts',
    );
  });
  it('says how long after the track ended', () => {
    expect(placementNote({ ...base, context: 'after', offsetMs: 90 * MIN })).toBe(
      'Taken 1 hr 30 min after the track ends',
    );
  });
  it('names the length of the gap a photo falls in', () => {
    expect(placementNote({ ...base, context: 'gap', offsetMs: 100 * MIN, gapMs: 240 * MIN })).toBe(
      'Taken during a 4 hr gap in the track',
    );
  });
  it('leaves out the length of a gap that is not known', () => {
    expect(placementNote({ ...base, context: 'gap' })).toBe('Taken during a gap in the track');
  });
});

describe('placementSummaryLine', () => {
  it('lists photos on the track, with their own location and without a time', () => {
    expect(placementSummaryLine({ onTrack: 3, own: 2, withoutTime: 1 })).toBe(
      '3 photos on the track · 2 with their own location · 1 without a time',
    );
  });
  it('says photo for one', () => {
    expect(placementSummaryLine({ onTrack: 1, own: 0, withoutTime: 0 })).toBe('1 photo on the track');
  });
  it('leaves out a group with no photos, but always gives the ones on the track', () => {
    expect(placementSummaryLine({ onTrack: 0, own: 0, withoutTime: 2 })).toBe(
      '0 photos on the track · 2 without a time',
    );
    expect(placementSummaryLine({ onTrack: 0, own: 1, withoutTime: 0 })).toBe(
      '0 photos on the track · 1 with their own location',
    );
  });
  it('groups thousands', () => {
    expect(placementSummaryLine({ onTrack: 1200, own: 0, withoutTime: 0 })).toBe('1,200 photos on the track');
  });
});

describe('waypointsLabel', () => {
  it('counts the waypoints the step adds', () => {
    expect(waypointsLabel(12)).toBe('Added 12 photo waypoints');
    expect(waypointsLabel(1)).toBe('Added 1 photo waypoint');
    expect(waypointsLabel(1500)).toBe('Added 1,500 photo waypoints');
  });
});
