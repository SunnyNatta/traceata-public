import { describe, expect, it } from 'vitest';
import {
  ALL,
  clock,
  dateKey,
  dayNumber,
  dayOfKey,
  dayStart,
  rangeOf,
  utcZone,
  ymd,
  type Zone,
} from '../../src/scripts/history/zone';
import { evenSample } from '../../src/scripts/history/sample';
import { Clusters } from '../../src/scripts/history/cluster';

const plus2: Zone = () => 120;
const T = Date.UTC(2024, 4, 12, 23, 30);

describe('days and keys', () => {
  it('counts local days by the zone offset', () => {
    expect(dateKey(dayNumber(T, utcZone))).toBe('2024-05-12');
    expect(dateKey(dayNumber(T, plus2))).toBe('2024-05-13');
  });
  it('finds where a local day starts', () => {
    expect(dayStart(dayNumber(T, plus2), plus2)).toBe(Date.UTC(2024, 4, 12, 22));
  });
  it('follows an offset change on the day (daylight saving)', () => {
    const springForward: Zone = (t) => (t >= Date.UTC(2024, 2, 31, 1) ? 120 : 60);
    const day = dayOfKey('2024-03-31');
    expect(day).not.toBeNull();
    expect(dayStart(day ?? 0, springForward)).toBe(Date.UTC(2024, 2, 30, 23));
  });
  it('round-trips a key and rejects impossible dates', () => {
    expect(dayOfKey('2024-02-29')).not.toBeNull();
    expect(dayOfKey('2023-02-29')).toBeNull();
    expect(dayOfKey('12 May')).toBeNull();
    expect(ymd(dayOfKey('2024-05-12') ?? 0)).toEqual({ year: 2024, month: 5, day: 12 });
  });
  it('reads the local clock', () => expect(clock(T, plus2)).toEqual({ hour: 1, minute: 30 }));
});

describe('rangeOf', () => {
  it('is everything without a year', () => expect(rangeOf({}, utcZone)).toBe(ALL));
  it('covers a year, half open', () =>
    expect(rangeOf({ year: 2024 }, utcZone)).toEqual({ from: Date.UTC(2024, 0, 1), to: Date.UTC(2025, 0, 1) }));
  it('covers a month and rolls December into the next year', () => {
    expect(rangeOf({ year: 2024, month: 2 }, utcZone)).toEqual({
      from: Date.UTC(2024, 1, 1),
      to: Date.UTC(2024, 2, 1),
    });
    expect(rangeOf({ year: 2024, month: 12 }, utcZone).to).toBe(Date.UTC(2025, 0, 1));
  });
});

describe('evenSample', () => {
  it('keeps everything when it fits', () => expect(evenSample(3, 5)).toEqual([0, 1, 2]));
  it('keeps exactly max, evenly, starting at the first', () => {
    const s = evenSample(10, 5);
    expect(s).toEqual([0, 2, 4, 6, 8]);
  });
  it('is empty for nothing', () => expect(evenSample(0, 5)).toEqual([]));
});

describe('Clusters', () => {
  it('joins positions within the radius and counts them', () => {
    const c = new Clusters(100);
    c.add(48.1371, 11.5754);
    c.add(48.1375, 11.5755); // about 45 m
    c.add(48.15, 11.55);
    expect(c.list.map((x) => x.count)).toEqual([2, 1]);
  });
  it('keeps positions just over the radius apart', () => {
    const c = new Clusters(100);
    c.add(48.0, 11.0);
    c.add(48.0011, 11.0); // about 122 m
    expect(c.list).toHaveLength(2);
  });
});
