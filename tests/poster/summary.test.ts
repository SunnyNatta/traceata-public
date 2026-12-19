import { describe, expect, it } from 'vitest';
import raw from '../../src/data/countries/countries.json';
import { toCountries } from '../../src/data/countries';
import { loadRegions } from '../../src/data/regions';
import { POINT_BUDGET, summarizeGpx, type SummaryDeps } from '../../src/scripts/poster/summary';
import { fixture } from '../gpx/fixtures';

const countries = toCountries(raw);
const deps: SummaryDeps = { countries, regionsFor: loadRegions, random: () => 0.5, deviceOffset: () => 0 };

type Pt = { lat: number; lon: number; ele?: number; time?: string };
function gpx(...segments: Pt[][]): string {
  const seg = (points: Pt[]) =>
    `<trkseg>${points
      .map(
        (p) =>
          `<trkpt lat="${p.lat}" lon="${p.lon}">${p.ele === undefined ? '' : `<ele>${p.ele}</ele>`}${
            p.time ? `<time>${p.time}</time>` : ''
          }</trkpt>`,
      )
      .join('')}</trkseg>`;
  return `<?xml version="1.0"?><gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1"><trk>${segments.map(seg).join('')}</trk></gpx>`;
}

/** Points spread along a line going east at `lat`, one per `minutes`. */
function ride(lat: number, lon0: number, n: number, start: string, extra: Partial<Pt> = {}): Pt[] {
  const t0 = Date.parse(start);
  return Array.from({ length: n }, (_, i) => ({
    lat,
    lon: lon0 + i * 0.01,
    time: new Date(t0 + i * 60_000).toISOString().replace('.000', ''),
    ...extra,
  }));
}

async function ok(text: string, name = 'ride.gpx', d: SummaryDeps = deps) {
  const r = await summarizeGpx(text, name, d);
  if (!r.ok) throw new Error(`expected a summary, got ${r.reason}`);
  return r.summary;
}

describe('summarizeGpx', () => {
  it('reduces a timed file to its stats, first time and days', async () => {
    const s = await ok(gpx(ride(52.5, 13.3, 20, '2026-05-01T08:00:00Z', { ele: 100 })));
    expect(s.name).toBe('ride.gpx');
    expect(s.distanceMeters).toBeGreaterThan(10_000);
    expect(s.hasTime).toBe(true);
    expect(s.movingSeconds).toBe(19 * 60);
    expect(s.startMs).toBe(Date.parse('2026-05-01T08:00:00Z'));
    expect(s.days).toEqual([Math.floor(Date.parse('2026-05-01T08:00:00Z') / 86_400_000)]);
    expect(s.offsetMinutes).toBe(0);
  });

  it("counts the days a file spans, in the file's own offset", async () => {
    // 23:30 and 00:30 local at +02:00 are two days locally, though the same day in UTC.
    const text = gpx([
      { lat: 52.5, lon: 13.3, time: '2026-05-01T23:30:00+02:00' },
      { lat: 52.5, lon: 13.4, time: '2026-05-02T00:30:00+02:00' },
    ]);
    const s = await ok(text);
    expect(s.offsetMinutes).toBe(120);
    expect(s.days).toHaveLength(2);
    expect(s.days[1] - s.days[0]).toBe(1);
  });

  it('uses the device zone for times that name none', async () => {
    const text = gpx([
      { lat: 52.5, lon: 13.3, time: '2026-05-01T12:00:00' },
      { lat: 52.5, lon: 13.4, time: '2026-05-01T13:00:00' },
    ]);
    const start = (await ok(text)).startMs ?? 0;
    // A device 13 h east of UTC puts the same instant on a later calendar day than one 13 h west.
    const east = await ok(text, 'a.gpx', { ...deps, deviceOffset: () => 13 * 60 });
    const west = await ok(text, 'a.gpx', { ...deps, deviceOffset: () => -13 * 60 });
    expect(east.offsetMinutes).toBeNull();
    expect(east.days[0]).toBe(Math.floor((start + 13 * 3_600_000) / 86_400_000));
    expect(west.days[0]).toBe(Math.floor((start - 13 * 3_600_000) / 86_400_000));
  });

  it('has zero moving time and no start for a file without times', async () => {
    const s = await ok(
      gpx([
        { lat: 52.5, lon: 13.3 },
        { lat: 52.5, lon: 13.4 },
      ]),
    );
    expect(s).toMatchObject({ hasTime: false, movingSeconds: 0, startMs: null, offsetMinutes: null, days: [] });
  });

  it('counts climb only for files that have elevation', async () => {
    const climb = await ok(
      gpx([
        { lat: 52.5, lon: 13.3, ele: 100 },
        { lat: 52.5, lon: 13.31, ele: 160 },
      ]),
    );
    expect(climb.hasElevation).toBe(true);
    expect(climb.elevationGainMeters).toBe(60);
    const flat = await ok(
      gpx([
        { lat: 52.5, lon: 13.3 },
        { lat: 52.5, lon: 13.4 },
      ]),
    );
    expect(flat).toMatchObject({ hasElevation: false, elevationGainMeters: 0 });
  });

  it('simplifies each file to at most 2,000 points', async () => {
    const wiggle: Pt[] = Array.from({ length: 6000 }, (_, i) => ({
      lat: 52.5 + Math.sin(i / 7) * 0.01 + Math.sin(i * 1.7) * 0.002,
      lon: 13.3 + i * 0.0001,
    }));
    const s = await ok(gpx(wiggle));
    const kept = s.lines.reduce((n, l) => n + l.lon.length, 0);
    expect(kept).toBeLessThanOrEqual(POINT_BUDGET);
    expect(kept).toBeGreaterThan(100);
    expect(s.lines[0].lon).toBeInstanceOf(Float32Array);
    // first and last points are kept
    expect(s.lines[0].lat[0]).toBeCloseTo(wiggle[0].lat, 4);
    expect(s.lines[0].lat.at(-1)).toBeCloseTo(wiggle.at(-1)?.lat ?? 0, 4);
  });

  it('keeps one line per segment and gives each its own privacy zone offsets', async () => {
    let n = 0;
    const s = await ok(
      gpx(ride(52.5, 13.3, 5, '2026-05-01T08:00:00Z'), ride(52.6, 13.3, 5, '2026-05-01T09:00:00Z')),
      'a.gpx',
      { ...deps, random: () => (n++ % 10) / 10 },
    );
    expect(s.lines).toHaveLength(2);
    expect(s.lines[0].startOffset).not.toEqual(s.lines[1].startOffset);
    expect(s.lines[0].startOffset.bearing).toBeGreaterThanOrEqual(0);
    expect(s.lines[0].startOffset.factor).toBeGreaterThanOrEqual(0.25);
    expect(s.lines[0].startOffset.factor).toBeLessThanOrEqual(0.5);
  });

  it('lists the countries the simplified points fall in, with names, counts and first times', async () => {
    const s = await ok(gpx(ride(52.5, 13.0, 8, '2026-05-01T08:00:00Z')));
    expect(s.countries).toHaveLength(1);
    expect(s.countries[0]).toMatchObject({ code: 'DEU', name: 'Germany' });
    expect(s.countries[0].count).toBeGreaterThanOrEqual(2);
    expect(s.countries[0].firstTime).toBe(Date.parse('2026-05-01T08:00:00Z'));
  });

  it('lists the regions of the countries it crosses, with their country', async () => {
    // Munich eastwards: Bavaria only.
    const s = await ok(gpx(ride(48.14, 11.5, 8, '2026-05-01T08:00:00Z')));
    expect(s.regions).toEqual([
      expect.objectContaining({
        code: 'DEU-1591',
        name: 'Bavaria',
        country: 'DEU',
        firstTime: Date.parse('2026-05-01T08:00:00Z'),
      }),
    ]);
  });

  it('asks only for the regions of the countries crossed, and keeps none when they are missing', async () => {
    const asked: string[] = [];
    const s = await ok(gpx(ride(48.14, 11.5, 8, '2026-05-01T08:00:00Z')), 'a.gpx', {
      ...deps,
      regionsFor: (code) => {
        asked.push(code);
        return Promise.resolve([]);
      },
    });
    expect(asked).toEqual(['DEU']);
    expect(s.regions).toEqual([]);
  });

  it('has no regions at sea', async () => {
    const s = await ok(gpx(ride(45, -30, 8, '2026-05-01T08:00:00Z')));
    expect(s.countries).toEqual([]);
    expect(s.regions).toEqual([]);
  });

  it('reads a route as a line too', async () => {
    const s = await ok(fixture('multi-track-and-route.gpx'), 'multi.gpx');
    expect(s.lines.length).toBeGreaterThanOrEqual(2);
  });

  it('survives a file whose points have no times in a timed neighbour', async () => {
    const s = await ok(fixture('day-hike.gpx'), 'hike.gpx');
    expect(s.distanceMeters).toBeGreaterThan(0);
  });

  describe('failures', () => {
    it('says not-gpx for other XML', async () => {
      expect(await summarizeGpx('<kml></kml>', 'a.kml', deps)).toEqual({ ok: false, reason: 'not-gpx' });
    });

    it('says unreadable for broken XML', async () => {
      expect(await summarizeGpx('<gpx><trk></gpx>', 'a.gpx', deps)).toEqual({ ok: false, reason: 'unreadable' });
    });

    it('says empty for a GPX with nothing in it', async () => {
      expect(await summarizeGpx('<gpx version="1.1"></gpx>', 'a.gpx', deps)).toEqual({ ok: false, reason: 'empty' });
    });

    it('says no-track for waypoints only', async () => {
      const r = await summarizeGpx(fixture('waypoints-only.gpx'), 'w.gpx', deps);
      expect(r).toEqual({ ok: false, reason: 'no-track' });
    });
  });

  it('keeps a one-point track in the totals but has no line to draw', async () => {
    const s = await ok(fixture('single-point.gpx'), 'one.gpx');
    expect(s.lines).toEqual([]);
  });
});
