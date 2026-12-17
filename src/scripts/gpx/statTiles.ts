// What each tile of the stat card shows (TripInfoStatLayout, TripInfoStatTileGrid, TripInfoStatContent).
import { distanceMeasure, duration, heightMeasure, speedMeasure, type Units } from './format';
import type { TripStats } from './stats';

export type StatKey =
  'elapsed' | 'moving' | 'distance' | 'averageSpeed' | 'maxSpeed' | 'gain' | 'loss' | 'maxElevation' | 'minElevation';

export const STAT_LABELS: Readonly<Record<StatKey, string>> = {
  elapsed: 'Elapsed',
  moving: 'Moving',
  distance: 'Distance',
  averageSpeed: 'Avg speed',
  maxSpeed: 'Max speed',
  gain: 'Gain',
  loss: 'Loss',
  maxElevation: 'Max elevation',
  minElevation: 'Min elevation',
};

const PRIMARY: readonly StatKey[] = ['elapsed', 'moving', 'distance', 'averageSpeed', 'maxSpeed'];
const ELEVATION: readonly StatKey[] = ['gain', 'loss', 'maxElevation', 'minElevation'];
const NEEDS_TIME: ReadonlySet<StatKey> = new Set(['elapsed', 'moving', 'averageSpeed']);

/** `timeless` is a time stat on a file with no times ("No time data"); `none` is a value the file lacks ("—"). */
export type TileContent =
  | { key: StatKey; kind: 'text'; value: string }
  | { key: StatKey; kind: 'measurement'; value: string; unit: string }
  | { key: StatKey; kind: 'none' }
  | { key: StatKey; kind: 'timeless' };

/** Groups of tiles: the second is all or none. */
export function statGroups(showsElevation: boolean): StatKey[][] {
  return showsElevation ? [[...PRIMARY], [...ELEVATION]] : [[...PRIMARY]];
}

/** Each group starts a new row and fills two columns; a short last row gets a `null` filler tile. */
export function tileRows<T>(groups: readonly (readonly T[])[], columns = 2): (T | null)[][] {
  const width = Math.max(1, columns);
  return groups.flatMap((group) => {
    const rows: (T | null)[][] = [];
    for (let start = 0; start < group.length; start += width) {
      const cells: (T | null)[] = group.slice(start, start + width);
      while (cells.length < width) cells.push(null);
      rows.push(cells);
    }
    return rows;
  });
}

export function tileContent(key: StatKey, stats: TripStats, units: Units, locale?: string): TileContent {
  if (NEEDS_TIME.has(key) && !stats.hasTime) return { key, kind: 'timeless' };
  const measurement = (m: { value: string; unit: string }): TileContent => ({ key, kind: 'measurement', ...m });
  switch (key) {
    case 'elapsed':
      return { key, kind: 'text', value: duration(stats.elapsedSeconds, locale) };
    case 'moving':
      return { key, kind: 'text', value: duration(stats.movingSeconds, locale) };
    case 'distance':
      // A file of waypoints only has no route to measure.
      if (stats.pointCount === 0) return { key, kind: 'none' };
      return measurement(distanceMeasure(stats.distanceMeters, units, locale));
    case 'averageSpeed':
      return measurement(speedMeasure(stats.averageSpeedMetersPerSecond, units, locale));
    case 'maxSpeed':
      return stats.hasTime
        ? measurement(speedMeasure(stats.maxSpeedMetersPerSecond, units, locale))
        : { key, kind: 'none' };
    case 'gain':
      return measurement(heightMeasure(stats.elevationGainMeters, units, locale));
    case 'loss':
      return measurement(heightMeasure(stats.elevationLossMeters, units, locale));
    case 'maxElevation':
      return stats.highestMeters === null
        ? { key, kind: 'none' }
        : measurement(heightMeasure(stats.highestMeters, units, locale));
    case 'minElevation':
      return stats.lowestMeters === null
        ? { key, kind: 'none' }
        : measurement(heightMeasure(stats.lowestMeters, units, locale));
    default: {
      const never: never = key;
      return never;
    }
  }
}

/** Every row of the card, filler tiles as null. */
export function statRows(stats: TripStats, units: Units, locale?: string): (TileContent | null)[][] {
  return tileRows(statGroups(stats.hasElevation)).map((row) =>
    row.map((key) => (key === null ? null : tileContent(key, stats, units, locale))),
  );
}
