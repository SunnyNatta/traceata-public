// Splits a speed line into runs of one band (TrackProfileChartStyle.speedRuns), so each run gets its colour.
import type { SpeedBand } from './speedBands';

export type SpeedRun = { band: SpeedBand; from: number; to: number };

/**
 * Runs over sample indices, both ends inclusive. A run changes where the band changes and neighbouring runs
 * share their boundary sample, so the drawn line has no gaps. A step between two samples takes the band of
 * the sample it starts from. Fewer than 2 samples draw nothing.
 */
export function speedRuns(bands: readonly SpeedBand[]): SpeedRun[] {
  if (bands.length < 2) return [];
  const runs: SpeedRun[] = [];
  let from = 0;
  for (let i = 1; i < bands.length; i++) {
    if (bands[i] !== bands[i - 1]) {
      runs.push({ band: bands[from], from, to: i });
      from = i;
    }
  }
  const last = bands.length - 1;
  if (from < last) runs.push({ band: bands[from], from, to: last });
  return runs;
}
