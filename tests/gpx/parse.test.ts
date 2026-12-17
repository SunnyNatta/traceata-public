import { describe, expect, it } from 'vitest';
import { GpxError, parseGpx, parseTime, timeOffsetMinutes, titleFromFilename } from '../../src/scripts/gpx/parse';
import { fixture, GPX_FIXTURES } from './fixtures';

describe('parseGpx fixtures (pinned so the viewer rework cannot move a result)', () => {
  it.each(GPX_FIXTURES)('%s reads the same lines, points and waypoints', (name) => {
    const gpx = parseGpx(fixture(name), name);
    expect({
      title: gpx.title,
      lines: gpx.lines.map((l) => ({ kind: l.kind, name: l.name, points: l.fixes.length })),
      fixes: gpx.fixes.length,
      waypoints: gpx.waypoints.map((w) => w.name),
    }).toMatchSnapshot();
  });
});

describe('parseGpx titles', () => {
  it('uses the first track name before the metadata name', () => {
    expect(parseGpx(fixture('day-hike.gpx'), 'x.gpx').title).toBe('Morning hike');
  });
  it('falls back to the file name without the extension', () => {
    expect(titleFromFilename('my_big-day.gpx')).toBe('my big day');
    expect(titleFromFilename('.gpx')).toBe('GPX file');
  });
});

describe('parseGpx failures', () => {
  it('rejects a file that is not GPX', () => {
    expect(() => parseGpx(fixture('not-gpx.kml'), 'a.kml')).toThrow(GpxError);
    try {
      parseGpx(fixture('not-gpx.kml'), 'a.kml');
    } catch (e) {
      expect((e as GpxError).reason).toBe('not-gpx');
    }
  });
  it('rejects cut-short XML as unreadable', () => {
    try {
      parseGpx(fixture('broken.gpx'), 'b.gpx');
      expect.unreachable();
    } catch (e) {
      expect((e as GpxError).reason).toBe('unreadable');
    }
  });
  it('rejects a GPX with nothing to show as empty', () => {
    try {
      parseGpx('<gpx></gpx>', 'e.gpx');
      expect.unreachable();
    } catch (e) {
      expect((e as GpxError).reason).toBe('empty');
    }
  });
});

describe('time zones', () => {
  it.each([
    ['2026-06-03T08:00:00Z', 0],
    ['2026-06-03T08:00:00+02:00', 120],
    ['2026-06-03T08:00:00-0530', -330],
    ['2026-06-03T08:00:00', null],
    ['nonsense', null],
  ])('timeOffsetMinutes(%s) is %s', (raw, expected) => {
    expect(timeOffsetMinutes(raw)).toBe(expected);
  });

  it('parses a zoned time as an absolute instant', () => {
    expect(parseTime('2026-06-03T08:00:00+02:00')).toBe(Date.UTC(2026, 5, 3, 6, 0, 0));
  });

  it('reports the offset of the first and last timed point', () => {
    const text = `<gpx><trk><trkseg>
      <trkpt lat="1" lon="1"><time>2026-06-03T08:00:00+02:00</time></trkpt>
      <trkpt lat="1.001" lon="1"><time>2026-06-03T09:00:00+03:00</time></trkpt>
    </trkseg></trk></gpx>`;
    const gpx = parseGpx(text, 'z.gpx');
    expect(gpx.startOffsetMinutes).toBe(120);
    expect(gpx.endOffsetMinutes).toBe(180);
  });

  it('has no offset when the times name no zone', () => {
    const text = `<gpx><trk><trkseg><trkpt lat="1" lon="1"><time>2026-06-03T08:00:00</time></trkpt></trkseg></trk></gpx>`;
    expect(parseGpx(text, 'z.gpx').startOffsetMinutes).toBeNull();
  });
});
