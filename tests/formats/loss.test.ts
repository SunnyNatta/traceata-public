import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { lossNotes, NOTHING_LOST, readNotice } from '../../src/scripts/formats/loss';
import { fixture } from '../gpx/fixtures';
import { trackPointsOf } from './helpers';

const gpx = (name: string) => {
  const parsed = parseGpxDocument(fixture(name), name);
  if (!parsed.ok) throw new Error(parsed.reason);
  return parsed.doc;
};

describe('lossNotes', () => {
  it('says everything carries over for a plain GPX written as GPX', () => {
    expect(lossNotes('gpx', 'gpx', gpx('no-times.gpx'))).toEqual([NOTHING_LOST]);
    expect(NOTHING_LOST).toBe('Everything in the file carries over.');
  });
  it('says what a KML source loses, for any target', () => {
    expect(lossNotes('kml', 'gpx', gpx('no-times.gpx'))).toContain("KML styles and folders aren't kept.");
    expect(lossNotes('kml', 'geojson', gpx('no-times.gpx'))).toContain("KML styles and folders aren't kept.");
  });
  it.each([
    ['kmz', "KMZ styles, folders and images aren't kept."],
    ['geojson', "GeoJSON properties other than names, descriptions and times aren't kept."],
    ['tcx', "TCX calories and other summary data aren't kept."],
    ['csv', "CSV columns other than position, elevation, time and names aren't kept."],
  ] as const)('says what a %s source loses', (source, note) => {
    expect(lossNotes(source, 'gpx', gpx('no-times.gpx'))).toContain(note);
  });
  it('says sensor data is not kept in KML, KMZ and GeoJSON when the file has some', () => {
    const doc = gpx('with-extensions.gpx');
    expect(trackPointsOf(doc).some((p) => p.extra)).toBe(true);
    expect(lossNotes('gpx', 'kml', doc)).toContain("Heart rate, cadence and other sensor data aren't kept in KML.");
    expect(lossNotes('gpx', 'kmz', doc)).toContain("Heart rate, cadence and other sensor data aren't kept in KMZ.");
    expect(lossNotes('gpx', 'geojson', doc)).toContain(
      "Heart rate, cadence and other sensor data aren't kept in GeoJSON.",
    );
  });
  it('says extensions are not kept in CSV, and keeps sensor data in GPX', () => {
    const doc = gpx('with-extensions.gpx');
    expect(lossNotes('gpx', 'csv', doc)).toContain("Extensions aren't kept in CSV.");
    expect(lossNotes('gpx', 'gpx', doc)).toEqual([NOTHING_LOST]);
  });
  it('does not mention sensor data for a file that has none', () => {
    expect(lossNotes('gpx', 'kml', gpx('no-times.gpx')).join(' ')).not.toContain('sensor');
  });
  it('says waypoints and routes are not kept in TCX', () => {
    expect(lossNotes('gpx', 'tcx', gpx('multi-track-and-route.gpx'))).toContain(
      "Waypoints and routes aren't kept in TCX.",
    );
    expect(lossNotes('gpx', 'tcx', gpx('day-hike.gpx'))).not.toContain("Waypoints and routes aren't kept in TCX.");
  });
  it('says times are kept only when every point has one, for KML, KMZ and GeoJSON, when some but not all do', () => {
    const doc = gpx('day-hike.gpx');
    trackPointsOf(doc)[1].time = null;
    expect(lossNotes('gpx', 'kml', doc)).toContain("Times aren't kept in KML unless every point has one.");
    expect(lossNotes('gpx', 'geojson', doc)).toContain("Times aren't kept in GeoJSON unless every point has one.");
    expect(lossNotes('gpx', 'csv', doc).join(' ')).not.toContain('Times');
  });
});

describe('readNotice', () => {
  it('says how a non-GPX file was read and what was not read', () => {
    expect(readNotice('kml', 0)).toBe("Read as KML. Styles and folders aren't kept.");
    expect(readNotice('geojson', 0)).toBe(
      "Read as GeoJSON. Properties other than names, descriptions and times aren't kept.",
    );
  });
  it('adds how many points had no position', () => {
    expect(readNotice('tcx', 3)).toBe(
      "Read as TCX. Calories and other summary data aren't kept. 3 points without a position were skipped.",
    );
    expect(readNotice('tcx', 1)).toContain('1 point without a position was skipped.');
  });
  it('is null for GPX, which is read whole', () => {
    expect(readNotice('gpx', 0)).toBeNull();
  });
});
