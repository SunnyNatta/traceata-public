import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { garminExtensions, GARMIN_NS, readTcx, tcxAvailable, writeTcx } from '../../src/scripts/formats/tcx';
import { writeGpx } from '../../src/scripts/gpx/write';
import { docOf, expectSamePoints, formatFixture, trackPointsOf } from './helpers';
import { fixture } from '../gpx/fixtures';

const read = (name: string) => docOf(readTcx(formatFixture(name), name));
const gpx = (name: string) => {
  const parsed = parseGpxDocument(fixture(name), name);
  if (!parsed.ok) throw new Error(parsed.reason);
  return parsed.doc;
};

describe('garminExtensions', () => {
  it('reads heart rate and cadence from a point extension', () => {
    expect(
      garminExtensions(
        '<extensions><gpxtpx:TrackPointExtension><gpxtpx:hr>152</gpxtpx:hr><gpxtpx:cad>80</gpxtpx:cad></gpxtpx:TrackPointExtension></extensions>',
      ),
    ).toEqual({ hr: 152, cad: 80 });
  });
  it('reads either alone, with any prefix', () => {
    expect(garminExtensions('<ns3:hr>99</ns3:hr>')).toEqual({ hr: 99, cad: null });
    expect(garminExtensions('<gpxtpx:cad>70</gpxtpx:cad>')).toEqual({ hr: null, cad: 70 });
  });
  it('gives nothing for other extensions or text that is not a number', () => {
    expect(garminExtensions('<hdop>1.2</hdop>')).toEqual({ hr: null, cad: null });
    expect(garminExtensions('<gpxtpx:hr>fast</gpxtpx:hr>')).toEqual({ hr: null, cad: null });
    expect(garminExtensions('')).toEqual({ hr: null, cad: null });
  });
});

describe('readTcx', () => {
  it('reads an Activity as a track named by Sport and Id, a Lap as a segment', () => {
    const doc = read('garmin-activity.tcx');
    expect(doc.tracks).toHaveLength(1);
    expect(doc.tracks[0].name).toBe('Biking 2026-05-14T08:00:00Z');
    expect(doc.tracks[0].segments.map((s) => s.points.length)).toEqual([2, 1]);
  });
  it('reads position, elevation and time', () => {
    const [first] = trackPointsOf(read('garmin-activity.tcx'));
    expect(first).toMatchObject({ lat: 46.5, lon: 6.5, ele: 400.5, time: Date.parse('2026-05-14T08:00:00Z') });
  });
  it('keeps heart rate and cadence as a Garmin TrackPointExtension, and adds its namespace', () => {
    const doc = read('garmin-activity.tcx');
    const [first, second] = trackPointsOf(doc);
    expect(garminExtensions(first.extra)).toEqual({ hr: 120, cad: 80 });
    expect(garminExtensions(second.extra)).toEqual({ hr: 125, cad: null });
    expect(doc.rootAttributes).toEqual([['xmlns:gpxtpx', GARMIN_NS]]);
    expect(GARMIN_NS).toBe('http://www.garmin.com/xmlschemas/TrackPointExtension/v1');
  });
  it('skips points without a position and counts them', () => {
    const outcome = readTcx(formatFixture('garmin-activity.tcx'), 'x.tcx');
    expect(outcome.ok && outcome.skipped).toBe(1);
  });
  it('adds no namespace when there is no sensor data', () => {
    const text =
      '<TrainingCenterDatabase><Activities><Activity Sport="Running"><Id>x</Id><Lap><Track><Trackpoint><Position><LatitudeDegrees>1</LatitudeDegrees><LongitudeDegrees>2</LongitudeDegrees></Position></Trackpoint></Track></Lap></Activity></Activities></TrainingCenterDatabase>';
    expect(docOf(readTcx(text, 'x.tcx')).rootAttributes).toEqual([]);
  });
  it('reads a Course as a track plus its CoursePoints as waypoints', () => {
    const doc = read('course.tcx');
    expect(doc.tracks[0].name).toBe('Hill repeats');
    expect(doc.tracks[0].segments[0].points).toHaveLength(2);
    expect(doc.waypoints).toHaveLength(1);
    expect(doc.waypoints[0]).toMatchObject({ name: 'Turn', desc: 'Sharp left', lat: 45.0005 });
  });
  it('says empty for activities with no positions at all', () => {
    const text =
      '<TrainingCenterDatabase><Activities><Activity Sport="Other"><Id>x</Id><Lap><Track><Trackpoint><Time>2026-05-14T08:00:00Z</Time></Trackpoint></Track></Lap></Activity></Activities></TrainingCenterDatabase>';
    expect(readTcx(text, 'x.tcx')).toEqual({ ok: false, reason: 'empty' });
  });
  it.each([['<TrainingCenterDatabase>'], ['nope'], ['<kml/>']])('says damaged for %j', (text) => {
    expect(readTcx(text, 'x.tcx')).toEqual({ ok: false, reason: 'damaged' });
  });
});

describe('tcxAvailable', () => {
  it('needs a track point and a time on every one', () => {
    expect(tcxAvailable(gpx('day-hike.gpx'))).toBe(true);
    expect(tcxAvailable(gpx('no-times.gpx'))).toBe(false);
    expect(tcxAvailable(gpx('waypoints-only.gpx'))).toBe(false);
  });
  it('is off when one point has no time', () => {
    const doc = gpx('day-hike.gpx');
    trackPointsOf(doc)[3].time = null;
    expect(tcxAvailable(doc)).toBe(false);
  });
});

describe('writeTcx', () => {
  const xml = (name = 'day-hike.gpx') => writeTcx(gpx(name));

  it('writes one Activity (Sport Other) per track, with Id the first time', () => {
    const doc = gpx('multi-track-and-route.gpx');
    const text = writeTcx(doc);
    expect(text.match(/<Activity Sport="Other">/g)).toHaveLength(doc.tracks.length);
    expect(text).toMatch(/<Id>\d{4}-\d\d-\d\dT[\d:.]+Z<\/Id>/);
  });
  it('writes a Lap per segment with its start, total time, distance, intensity and trigger', () => {
    const text = xml();
    expect(text).toMatch(
      /<Lap StartTime="[^"]+">\s*<TotalTimeSeconds>[\d.]+<\/TotalTimeSeconds>\s*<DistanceMeters>[\d.]+<\/DistanceMeters>\s*<Intensity>Active<\/Intensity>\s*<TriggerMethod>Manual<\/TriggerMethod>/,
    );
  });
  it('writes Trackpoints with Time, Position, AltitudeMeters and a cumulative DistanceMeters', () => {
    const text = xml();
    const distances = [
      ...text.matchAll(/<Trackpoint>[\s\S]*?<DistanceMeters>([\d.]+)<\/DistanceMeters>[\s\S]*?<\/Trackpoint>/g),
    ].map((m) => Number(m[1]));
    expect(distances[0]).toBe(0);
    expect(distances.at(-1)).toBeGreaterThan(0);
    expect(distances).toEqual([...distances].sort((a, b) => a - b));
    expect(text).toMatch(
      /<Position><LatitudeDegrees>[-\d.]+<\/LatitudeDegrees><LongitudeDegrees>[-\d.]+<\/LongitudeDegrees><\/Position>/,
    );
    expect(text).toContain('<AltitudeMeters>');
  });
  it('writes heart rate and cadence from the Garmin extension', () => {
    const doc = read('garmin-activity.tcx');
    const text = writeTcx(doc);
    expect(text).toContain('<HeartRateBpm><Value>120</Value></HeartRateBpm>');
    expect(text).toContain('<Cadence>80</Cadence>');
  });
  it('leaves waypoints and routes out', () => {
    const doc = gpx('multi-track-and-route.gpx');
    const text = writeTcx(doc);
    expect(text).not.toContain('<Course');
    expect(text).not.toContain('CoursePoint');
  });
  it('is the Garmin v2 schema', () => {
    expect(xml()).toContain(
      '<TrainingCenterDatabase xmlns="http://www.garmin.com/xmlschemas/TrainingCenterDatabase/v2"',
    );
  });
  it('reads back', () => {
    expect(readTcx(xml(), 'x.tcx').ok).toBe(true);
  });
});

describe('TCX round trip', () => {
  it('GPX to TCX to GPX keeps positions, elevations and times of a timed track', () => {
    const original = gpx('day-hike.gpx');
    const back = docOf(readTcx(writeTcx(original), 'x.tcx'));
    expectSamePoints(trackPointsOf(back), trackPointsOf(original), expect);
    expect(back.tracks[0].segments.length).toBe(original.tracks[0].segments.length);
  });
  it('keeps heart rate through TCX to GPX to TCX', () => {
    const first = read('garmin-activity.tcx');
    const viaGpx = parseGpxDocument(writeGpx(first, { creator: 't' }), 'x.gpx');
    if (!viaGpx.ok) throw new Error(viaGpx.reason);
    const again = docOf(readTcx(writeTcx(viaGpx.doc), 'x.tcx'));
    expect(trackPointsOf(again).map((p) => garminExtensions(p.extra).hr)).toEqual([120, 125, null]);
  });
});
