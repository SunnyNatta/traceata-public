import { describe, expect, it } from 'vitest';
import { frameBounds } from '../../src/scripts/history/bounds';
import {
  FAILURE_MESSAGES,
  monthName,
  parsingLine,
  rangeLabel,
  readingLine,
  selectionAnnouncement,
  skippedLine,
  tripDates,
} from '../../src/scripts/history/messages';

describe('messages', () => {
  it('has the four written failures', () => {
    expect(FAILURE_MESSAGES['not-json']).toBe("This file isn't a location history export (it isn't JSON).");
    expect(FAILURE_MESSAGES['too-big']).toContain('512 MB');
    expect(FAILURE_MESSAGES['out-of-memory']).toContain('ran out of memory');
    expect(FAILURE_MESSAGES['unknown-shape']).toContain('Records.json');
  });
  it('says reading progress as a percent', () => {
    expect(readingLine('a.json', 0.456)).toBe('Reading a.json\u2026 46%');
    expect(readingLine('a.json', 2)).toBe('Reading a.json\u2026 100%');
  });
  it('says how many records it is making sense of', () =>
    expect(parsingLine(1234567)).toBe('Making sense of 1,234,567 records\u2026'));
  it('says how many records were skipped, with the singular', () => {
    expect(skippedLine(0)).toBeNull();
    expect(skippedLine(1)).toBe('1 unusable record was skipped.');
    expect(skippedLine(12)).toBe('12 unusable records were skipped.');
  });
  it('announces the selection', () => {
    expect(selectionAnnouncement('2024', '12,480 km', 9)).toBe('Showing 2024: 12,480 km, 9 countries.');
    expect(selectionAnnouncement('May 2024', '1 km', 1)).toBe('Showing May 2024: 1 km, 1 country.');
  });
  it('labels a date range by month, in the given zone', () => {
    expect(rangeLabel(Date.UTC(2014, 2, 1, 8), Date.UTC(2026, 9, 5), () => 0)).toBe('March 2014 \u2013 October 2026');
    expect(rangeLabel(Date.UTC(2024, 4, 1), Date.UTC(2024, 4, 20), () => 0)).toBe('May 2024');
    expect(rangeLabel(Date.UTC(2024, 4, 31, 23), Date.UTC(2024, 4, 31, 23), () => 120)).toBe('June 2024');
  });
  it('names months', () => expect(monthName(5)).toBe('May'));
  it('writes trip dates', () => {
    const d = (year: number, month: number, day: number) => ({ year, month, day });
    expect(tripDates(d(2024, 5, 12), d(2024, 5, 19))).toBe('12\u201319 May 2024');
    expect(tripDates(d(2024, 5, 28), d(2024, 6, 3))).toBe('28 May \u2013 3 June 2024');
    expect(tripDates(d(2024, 12, 30), d(2025, 1, 2))).toBe('30 Dec 2024 \u2013 2 Jan 2025');
    expect(tripDates(d(2024, 5, 12), d(2024, 5, 12))).toBe('12 May 2024');
  });
});

describe('frameBounds', () => {
  it('is null with no points', () => expect(frameBounds([], [])).toBeNull());
  it('frames few points whole', () => expect(frameBounds([1, 3, 2], [10, 30, 20])).toEqual([1, 10, 3, 30]));
  it('leaves out a far-away outlier among many points', () => {
    const lon = Array.from({ length: 100 }, (_, i) => 10 + i / 100);
    const lat = Array.from({ length: 100 }, (_, i) => 50 + i / 100);
    lon[0] = -120;
    lat[0] = -40;
    const box = frameBounds(lon, lat);
    expect(box?.[0]).toBeGreaterThan(9);
    expect(box?.[1]).toBeGreaterThan(49);
  });
});
