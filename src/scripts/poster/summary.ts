// What the poster keeps of one GPX file, and how it is made. Each file is reduced at once to this small summary (a
// simplified line, its stats, its first time, the days it covers and its countries); the file's text is then dropped,
// so a thousand files stay small. Pure: the worker feeds it text, the borders and a random source.
import { countriesOf, type Country } from '../../data/countries';
import { GpxError, parseGpx } from '../gpx/parse';
import { simplifyIndices } from '../gpx/simplify';
import { tripStats } from '../gpx/stats';
import { zoneOffset, type ZoneOffset } from '../gpx/trim';
import { localDay, type DeviceOffset } from './totals';

/** Points kept per file after simplification. */
export const POINT_BUDGET = 2000;

export type LineShape = {
  lon: Float32Array;
  lat: Float32Array;
  /** Where the privacy zones of this line's first and last point sit, drawn once so redraws don't move them. */
  startOffset: ZoneOffset;
  endOffset: ZoneOffset;
};

export type CountryVisit = { code: string; name: string; count: number; firstTime: number | null };

export type FileSummary = {
  name: string;
  lines: LineShape[];
  distanceMeters: number;
  elevationGainMeters: number;
  /** Zero when the file has no times. */
  movingSeconds: number;
  hasTime: boolean;
  hasElevation: boolean;
  /** The first point's time (ms since the epoch), or null when the file has none. */
  startMs: number | null;
  /** UTC offset in minutes named by the file's times, or null when they name none. */
  offsetMinutes: number | null;
  /** Distinct local calendar days with points, as days since 1970-01-01, ascending. */
  days: number[];
  countries: CountryVisit[];
};

export type SummaryDeps = {
  countries: readonly Country[];
  random: () => number;
  deviceOffset: DeviceOffset;
};

export type SummaryResult =
  { ok: true; summary: FileSummary } | { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' | 'no-track' };

/** Reads one GPX text into its summary, or says why it can't. */
export function summarizeGpx(text: string, name: string, deps: SummaryDeps): SummaryResult {
  let parsed;
  try {
    parsed = parseGpx(text, name);
  } catch (error) {
    if (error instanceof GpxError) return { ok: false, reason: error.reason };
    return { ok: false, reason: 'unreadable' };
  }
  const drawable = parsed.lines.filter((l) => l.fixes.length >= 2);
  if (parsed.fixes.length === 0) return { ok: false, reason: 'no-track' };

  const kept = simplifyIndices(
    drawable.map((l) => l.fixes),
    POINT_BUDGET,
  );
  const lines: LineShape[] = [];
  const visited: { lon: number; lat: number; time: number | null }[] = [];
  drawable.forEach((line, i) => {
    const picks = kept[i].map((k) => line.fixes[k]);
    lines.push({
      lon: Float32Array.from(picks, (f) => f.lon),
      lat: Float32Array.from(picks, (f) => f.lat),
      startOffset: zoneOffset(deps.random),
      endOffset: zoneOffset(deps.random),
    });
    for (const f of picks) visited.push({ lon: f.lon, lat: f.lat, time: f.time });
  });

  const stats = tripStats(parsed.fixes);
  const start = parsed.fixes.find((f) => f.time !== null)?.time ?? null;
  const days = new Set<number>();
  for (const f of parsed.fixes) {
    if (f.time !== null) days.add(localDay(f.time, parsed.startOffsetMinutes, deps.deviceOffset));
  }
  const names = new Map(deps.countries.map((c) => [c.code, c.name]));
  const countries = countriesOf(visited, deps.countries, 1).map((hit) => ({
    code: hit.code,
    name: names.get(hit.code) ?? hit.code,
    count: hit.count,
    firstTime: hit.firstTime,
  }));

  return {
    ok: true,
    summary: {
      name,
      lines,
      distanceMeters: stats.distanceMeters,
      elevationGainMeters: stats.hasElevation ? stats.elevationGainMeters : 0,
      movingSeconds: stats.hasTime ? stats.movingSeconds : 0,
      hasTime: stats.hasTime,
      hasElevation: stats.hasElevation,
      startMs: start,
      offsetMinutes: parsed.startOffsetMinutes,
      days: [...days].sort((a, b) => a - b),
      countries,
    },
  };
}
