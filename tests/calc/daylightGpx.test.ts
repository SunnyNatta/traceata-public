import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readGpxStart } from '../../src/lib/calc/daylightGpx';

const fixture = (name: string) => readFileSync(`tests/fixtures/gpx/${name}`, 'utf8');
const gpx = (time: string) =>
  `<?xml version="1.0"?><gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1"><trk><name>Night</name><trkseg>
  <trkpt lat="-33.5" lon="151.25"><time>${time}</time></trkpt><trkpt lat="-33.51" lon="151.26"><time>${time}</time></trkpt></trkseg></trk></gpx>`;

describe('readGpxStart', () => {
  it('takes the first point, its date and the offset the file names', () => {
    expect(readGpxStart(fixture('photo-walk.gpx'), 'photo-walk.gpx')).toMatchObject({
      ok: true,
      lat: 46.5,
      lon: 8,
      dateIso: '2026-06-03',
      zone: '+02:00',
      offsetMinutes: 120,
    });
  });
  it('reads the date in the file offset, not in UTC', () => {
    const r = readGpxStart(gpx('2026-06-03T00:30:00+10:00'), 'n.gpx');
    expect(r).toMatchObject({ ok: true, dateIso: '2026-06-03', zone: '+10:00', lat: -33.5, lon: 151.25 });
  });
  it('treats Z as UTC storage, not as a zone: the date is UTC and no zone is named', () => {
    const r = readGpxStart(fixture('day-hike.gpx'), 'day-hike.gpx');
    expect(r).toMatchObject({ ok: true, dateIso: '2026-06-03', zone: null, offsetMinutes: null });
  });
  it('has a place but no date or zone when the points carry no times', () => {
    const r = readGpxStart(fixture('no-times.gpx'), 'no-times.gpx');
    expect(r).toMatchObject({ ok: true, dateIso: null, zone: null });
  });
  it('refuses a waypoints-only file, a non-GPX file and a broken one with typed reasons', () => {
    expect(readGpxStart(fixture('waypoints-only.gpx'), 'w.gpx')).toEqual({ ok: false, reason: 'no-points' });
    expect(readGpxStart(fixture('not-gpx.kml'), 'k.gpx')).toMatchObject({ ok: false, reason: 'not-gpx' });
    expect(readGpxStart('', 'e.gpx').ok).toBe(false);
  });
});
