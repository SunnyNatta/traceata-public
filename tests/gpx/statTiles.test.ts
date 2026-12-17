import { describe, expect, it } from 'vitest';
import { parseGpx } from '../../src/scripts/gpx/parse';
import { statGroups, statRows, STAT_LABELS, tileContent, tileRows } from '../../src/scripts/gpx/statTiles';
import { tripStats } from '../../src/scripts/gpx/stats';
import { fixture } from './fixtures';

const statsOf = (name: string) => tripStats(parseGpx(fixture(name), name).fixes);

describe('tileRows', () => {
  it('starts each group on a new row and fills two columns', () => {
    expect(
      tileRows([
        ['a', 'b', 'c', 'd', 'e'],
        ['f', 'g', 'h', 'i'],
      ]),
    ).toEqual([
      ['a', 'b'],
      ['c', 'd'],
      ['e', null],
      ['f', 'g'],
      ['h', 'i'],
    ]);
  });
  it('adds no rows for an empty group', () => {
    expect(tileRows([[], ['a']])).toEqual([['a', null]]);
  });
  it('treats a column count under 1 as 1', () => {
    expect(tileRows([['a', 'b']], 0)).toEqual([['a'], ['b']]);
  });
});

describe('statGroups', () => {
  it('has the elevation group only when the file has elevation', () => {
    expect(statGroups(true)).toHaveLength(2);
    expect(statGroups(false)).toEqual([['elapsed', 'moving', 'distance', 'averageSpeed', 'maxSpeed']]);
  });
});

describe('labels', () => {
  it('are exactly the app words', () => {
    expect(Object.values(STAT_LABELS)).toEqual([
      'Elapsed',
      'Moving',
      'Distance',
      'Avg speed',
      'Max speed',
      'Gain',
      'Loss',
      'Max elevation',
      'Min elevation',
    ]);
  });
});

describe('a file with times and elevation', () => {
  const rows = statRows(statsOf('day-hike.gpx'), 'metric', 'en');
  it('has ten tiles in five rows plus the filler', () => {
    expect(rows.map((r) => r.map((c) => c?.key ?? null))).toEqual([
      ['elapsed', 'moving'],
      ['distance', 'averageSpeed'],
      ['maxSpeed', null],
      ['gain', 'loss'],
      ['maxElevation', 'minElevation'],
    ]);
  });
  it('shows values and units', () => {
    const distance = rows[1][0];
    expect(distance?.kind).toBe('measurement');
    if (distance?.kind === 'measurement') expect(distance.unit).toBe('km');
    expect(rows[0][0]?.kind).toBe('text');
  });
});

describe('a file without times', () => {
  const rows = statRows(statsOf('no-times.gpx'), 'metric', 'en');
  it('marks the time tiles timeless and Max speed none', () => {
    expect(rows[0].map((c) => c?.kind)).toEqual(['timeless', 'timeless']);
    expect(rows[1][1]?.kind).toBe('timeless');
    expect(rows[2][0]?.kind).toBe('none');
  });
  it('still shows the distance', () => {
    expect(rows[1][0]?.kind).toBe('measurement');
  });
});

describe('a file without elevation', () => {
  it('has no elevation group', () => {
    const rows = statRows(statsOf('no-elevation.gpx'), 'metric', 'en');
    expect(rows).toHaveLength(3);
  });
});

describe('a file of waypoints only', () => {
  it('shows no distance', () => {
    expect(tileContent('distance', statsOf('waypoints-only.gpx'), 'metric', 'en').kind).toBe('none');
  });
});

describe('tileContent', () => {
  it('shows none for an elevation extreme the file lacks', () => {
    const stats = { ...statsOf('day-hike.gpx'), highestMeters: null, lowestMeters: null };
    expect(tileContent('maxElevation', stats, 'metric').kind).toBe('none');
    expect(tileContent('minElevation', stats, 'metric').kind).toBe('none');
  });
  it('converts units', () => {
    const stats = statsOf('day-hike.gpx');
    const metric = tileContent('gain', stats, 'metric', 'en');
    const imperial = tileContent('gain', stats, 'imperial', 'en');
    if (metric.kind === 'measurement' && imperial.kind === 'measurement') {
      expect(metric.unit).toBe('m');
      expect(imperial.unit).toBe('ft');
    } else expect.unreachable();
  });
});
