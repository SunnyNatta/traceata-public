// Reads the older Takeout `Records.json` (`{ locations: [...] }`): one position per record, E7 degrees. Pure.
import { HistoryBuilder, type HistoryData } from './model';
import { parseEpoch, parseIsoTime } from './time';

const E7 = 1e7;

export function readRecords(locations: readonly unknown[], now: number): HistoryData {
  const b = new HistoryBuilder(now);
  for (const item of locations) {
    if (typeof item !== 'object' || item === null) {
      b.skip();
      continue;
    }
    const r = item as Record<string, unknown>;
    const t = parseIsoTime(r.timestamp) ?? parseEpoch(r.timestampMs);
    const lat = typeof r.latitudeE7 === 'number' ? r.latitudeE7 / E7 : Number.NaN;
    const lon = typeof r.longitudeE7 === 'number' ? r.longitudeE7 / E7 : Number.NaN;
    if (t === null) b.skip();
    else b.addPoint(t, lat, lon);
  }
  return b.finish();
}
