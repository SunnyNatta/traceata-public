import { describe, expect, it } from 'vitest';
import {
  alreadyAdded,
  boundsOfLines,
  duplicatesNote,
  JOIN_HINTS,
  JOIN_LABELS,
  limitMessage,
  movedMessage,
  overlapNote,
  removedMessage,
  summaryLine,
} from '../../src/scripts/gpx/mergeText';
import { JOIN_MODES } from '../../src/scripts/gpx/merge';

const summary = {
  files: 3,
  distance: 12_345,
  points: 1234,
  start: Date.UTC(2026, 5, 3, 12),
  end: Date.UTC(2026, 5, 5, 12),
  duplicateWaypoints: 0,
};

describe('limitMessage', () => {
  it('says nothing when everything fit', () => {
    expect(limitMessage({ accepted: 3, skipped: 0, reason: null })).toBeNull();
  });
  it('words the file limit with the number left out', () => {
    expect(limitMessage({ accepted: 0, skipped: 5, reason: 'count' })).toBe(
      'Only 50 files can be merged at once. 5 files were not added.',
    );
    expect(limitMessage({ accepted: 0, skipped: 1, reason: 'count' })).toBe(
      'Only 50 files can be merged at once. 1 file was not added.',
    );
  });
  it('words the size limit', () => {
    expect(limitMessage({ accepted: 1, skipped: 2, reason: 'bytes' })).toBe(
      'These files add up to more than 200 MB, which is more than the workspace can merge. 2 files were not added.',
    );
  });
});

describe('list messages', () => {
  it('words moves, removals, duplicates and overlaps', () => {
    expect(movedMessage('Day 2', 1, 3)).toBe('Day 2 moved to position 1 of 3.');
    expect(removedMessage('Day 2')).toBe('Day 2 removed.');
    expect(alreadyAdded('day-2.gpx')).toBe('day-2.gpx is already in the list.');
    expect(overlapNote('Day 2')).toBe('Overlaps with Day 2');
  });
  it('has a label and a hint for every way of joining', () => {
    for (const mode of JOIN_MODES) {
      expect(JOIN_LABELS[mode]).not.toBe('');
      expect(JOIN_HINTS[mode]).not.toBe('');
    }
  });
});

describe('summaryLine', () => {
  it('lists files, distance, points and the date range', () => {
    expect(summaryLine(summary, 'metric', 'en-GB')).toBe('3 files · 12.3 km · 1,234 points · 3 Jun 2026 – 5 Jun 2026');
  });
  it('shows one date when both ends are the same day', () => {
    expect(summaryLine({ ...summary, end: summary.start + 3600_000 }, 'metric', 'en-GB')).toContain('· 3 Jun 2026');
    expect(summaryLine({ ...summary, end: summary.start + 3600_000 }, 'metric', 'en-GB')).not.toContain('–');
  });
  it('leaves the dates out without times, and follows the units', () => {
    const line = summaryLine({ ...summary, start: null, end: null }, 'imperial', 'en-GB');
    expect(line).toBe('3 files · 7.67 mi · 1,234 points');
  });
});

describe('duplicatesNote', () => {
  it('is null for none and counts the rest', () => {
    expect(duplicatesNote(summary)).toBeNull();
    expect(duplicatesNote({ ...summary, duplicateWaypoints: 1 })).toBe('1 duplicate waypoint left out');
    expect(duplicatesNote({ ...summary, duplicateWaypoints: 4 })).toBe('4 duplicate waypoints left out');
  });
});

describe('boundsOfLines', () => {
  it('boxes every point of every line', () => {
    expect(
      boundsOfLines([
        [
          [1, 2],
          [3, -4],
        ],
        [[-5, 6]],
      ]),
    ).toEqual([-5, -4, 3, 6]);
  });
  it('is null with no points', () => {
    expect(boundsOfLines([])).toBeNull();
    expect(boundsOfLines([[]])).toBeNull();
  });
});
