import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { kmlColor, plainText, readKml, writeKml } from '../../src/scripts/formats/kml';
import { writeGpx } from '../../src/scripts/gpx/write';
import { docOf, expectSamePoints, formatFixture, trackPointsOf } from './helpers';
import { fixture } from '../gpx/fixtures';

const read = (name: string) => docOf(readKml(formatFixture(name), name));

describe('kmlColor', () => {
  it('turns an RRGGBB hex into KML aabbggrr, opaque', () => {
    expect(kmlColor('#f0c26b')).toBe('ff6bc2f0');
    expect(kmlColor('#000000')).toBe('ff000000');
    expect(kmlColor('#ff0080')).toBe('ff8000ff');
  });
  it('accepts no hash and upper case', () => {
    expect(kmlColor('F0C26B')).toBe('ff6bc2f0');
  });
  it('falls back to opaque white for something that is not a six digit colour', () => {
    expect(kmlColor('gold')).toBe('ffffffff');
    expect(kmlColor('#fff')).toBe('ffffffff');
  });
});

describe('plainText', () => {
  it('drops tags and keeps the words, with line breaks for <br>', () => {
    expect(plainText('<b>Best</b> espresso<br>on the coast')).toBe('Best espresso\non the coast');
  });
  it('never leaves a tag behind, even a rebuilt one', () => {
    expect(plainText('<<b>script>alert(1)<</b>/script>')).not.toContain('<script');
  });
  it('keeps text that was escaped as text', () => {
    expect(plainText('1 &lt; 2 &amp; 3')).toBe('1 < 2 & 3');
  });
  it('collapses spaces and trims', () => {
    expect(plainText('  a   b \n\n\n\n c ')).toBe('a b\n\nc');
  });
});

describe('readKml', () => {
  it('reads a LineString Placemark as a one-segment track named by its <name>', () => {
    const doc = read('google-my-maps.kml');
    const track = doc.tracks[0];
    expect(track.name).toBe('Morning ride');
    expect(track.segments).toHaveLength(1);
    expect(track.segments[0].points.map((p) => [p.lon, p.lat])).toEqual([
      [-122.4194, 37.7749],
      [-122.4294, 37.7849],
      [-122.4394, 37.7949],
    ]);
  });
  it('flattens Folders and Documents in document order', () => {
    const doc = read('google-my-maps.kml');
    expect(doc.tracks.map((t) => t.name)).toEqual(['Morning ride', 'Two parts', 'Park (outline)']);
    expect(doc.waypoints.map((w) => w.name)).toEqual(['Café stop']);
  });
  it('reads a MultiGeometry of LineStrings as one track with a segment each', () => {
    const track = read('google-my-maps.kml').tracks[1];
    expect(track.segments.map((s) => s.points.length)).toEqual([2, 2]);
    expect(track.segments[1].points[0].ele).toBe(120);
  });
  it('reads a Point as a waypoint whose description is plain text', () => {
    const [cafe] = read('google-my-maps.kml').waypoints;
    expect(cafe).toMatchObject({ lon: -122.4294, lat: 37.7849, ele: 12.5 });
    expect(cafe.desc).toBe('Best espresso\non the coast alert(1)');
  });
  it('reads a Polygon outer ring as a track named "<name> (outline)"', () => {
    const outline = read('google-my-maps.kml').tracks[2];
    expect(outline.segments[0].points).toHaveLength(4);
  });
  it('names a nameless polygon outline "Outline"', () => {
    const doc = docOf(
      readKml(
        '<kml><Placemark><Polygon><outerBoundaryIs><LinearRing><coordinates>1,1 1,2 2,2 1,1</coordinates></LinearRing></outerBoundaryIs></Polygon></Placemark></kml>',
        'x.kml',
      ),
    );
    expect(doc.tracks[0].name).toBe('Outline');
  });
  it('ignores altitudes written under clampToGround, and keeps them otherwise', () => {
    const clamped = docOf(
      readKml(
        '<kml><Placemark><LineString><altitudeMode>clampToGround</altitudeMode><coordinates>1,1,5 1,2,6</coordinates></LineString></Placemark></kml>',
        'x.kml',
      ),
    );
    expect(trackPointsOf(clamped).map((p) => p.ele)).toEqual([null, null]);
    const plain = docOf(
      readKml(
        '<kml><Placemark><LineString><coordinates>1,1,5 1,2,6</coordinates></LineString></Placemark></kml>',
        'x.kml',
      ),
    );
    expect(trackPointsOf(plain).map((p) => p.ele)).toEqual([5, 6]);
  });
  it('parses coordinates separated by any whitespace and drops tuples that are out of range or not numbers', () => {
    const doc = docOf(
      readKml(
        '<kml><Placemark><LineString><coordinates>\n1,1,0\t2,2 , 0\n999,1,0 x,y 3,3</coordinates></LineString></Placemark></kml>',
        'x.kml',
      ),
    );
    expect(trackPointsOf(doc).map((p) => [p.lon, p.lat])).toEqual([
      [1, 1],
      [2, 2],
      [3, 3],
    ]);
  });
  it('reads a gx:Track with its times and elevations', () => {
    const doc = read('gx-track.kml');
    const points = doc.tracks[0].segments[0].points;
    expect(points.map((p) => p.time)).toEqual([
      Date.parse('2026-05-14T08:00:00Z'),
      Date.parse('2026-05-14T08:00:10Z'),
      Date.parse('2026-05-14T08:00:20Z'),
    ]);
    expect(points.map((p) => p.ele)).toEqual([400.5, 401.25, 402]);
    expect(points[1]).toMatchObject({ lon: 6.501, lat: 46.501 });
  });
  it('reads a gx:MultiTrack as one track with a segment per gx:Track', () => {
    const track = read('gx-track.kml').tracks[1];
    expect(track.name).toBe('Two legs');
    expect(track.segments.map((s) => s.points.length)).toEqual([2, 1]);
    expect(track.segments[1].points[0].time).toBe(Date.parse('2026-05-15T09:00:00Z'));
  });
  it('leaves a gx:coord without a <when> untimed', () => {
    const doc = docOf(
      readKml(
        '<kml xmlns:gx="g"><Placemark><gx:Track><when>2026-05-14T08:00:00Z</when><gx:coord>1 1 0</gx:coord><gx:coord>2 2 0</gx:coord></gx:Track></Placemark></kml>',
        'x.kml',
      ),
    );
    expect(trackPointsOf(doc).map((p) => p.time)).toEqual([Date.parse('2026-05-14T08:00:00Z'), null]);
  });
  it('titles the file by the Document name when no track is named', () => {
    const doc = docOf(
      readKml(
        '<kml><Document><name>Trip</name><Placemark><LineString><coordinates>1,1 2,2</coordinates></LineString></Placemark></Document></kml>',
        'x.kml',
      ),
    );
    expect(doc.title).toBe('Trip');
  });
  it('titles the file by the first track name, else by the file name', () => {
    expect(read('google-my-maps.kml').title).toBe('Morning ride');
    const doc = docOf(
      readKml(
        '<kml><Placemark><LineString><coordinates>1,1 2,2</coordinates></LineString></Placemark></kml>',
        'my_day-out.kml',
      ),
    );
    expect(doc.title).toBe('my day out');
  });
  it('says empty for a KML with no lines or points', () => {
    expect(readKml('<kml><Document><name>x</name></Document></kml>', 'x.kml')).toEqual({ ok: false, reason: 'empty' });
  });
  it.each([['<kml><Document>'], ['not xml'], ['<gpx/>']])('says damaged for %j', (text) => {
    expect(readKml(text, 'x.kml')).toEqual({ ok: false, reason: 'damaged' });
  });
});

describe('writeKml', () => {
  const gpx = (name: string) => {
    const parsed = parseGpxDocument(fixture(name), name);
    if (!parsed.ok) throw new Error(parsed.reason);
    return parsed.doc;
  };

  it('writes KML 2.2 with the gx namespace, one Document named by the title and a shared track style', () => {
    const kml = writeKml(gpx('day-hike.gpx'));
    expect(kml).toContain('<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:gx="http://www.google.com/kml/ext/2.2">');
    expect(kml.match(/<Document>/g)).toHaveLength(1);
    expect(kml).toMatch(/<Document>\s*<name>[^<]+<\/name>/);
    expect(kml).toContain('<Style id="track"><LineStyle><color>ff6bc2f0</color><width>4</width></LineStyle></Style>');
  });
  it('writes a gx:Track when every point has a time, with absolute altitude when there are elevations', () => {
    const kml = writeKml(gpx('day-hike.gpx'));
    expect(kml).toContain('<gx:Track>');
    expect(kml).toContain('<altitudeMode>absolute</altitudeMode>');
    expect(kml).not.toContain('<LineString>');
  });
  it('writes a LineString clamped to the ground when there are no times and no elevations', () => {
    const bare = gpx('no-times.gpx');
    for (const p of trackPointsOf(bare)) p.ele = null;
    const kml = writeKml(bare);
    expect(kml).toContain('<LineString>');
    expect(kml).toContain('<altitudeMode>clampToGround</altitudeMode>');
    expect(kml).not.toContain('<gx:Track>');
    expect(kml).not.toContain('absolute');
  });
  it('writes several untimed segments as a MultiGeometry and several timed ones as a gx:MultiTrack', () => {
    const untimed = writeKml(read('google-my-maps.kml'));
    expect(untimed).toContain('<MultiGeometry>');
    const timed = writeKml(read('gx-track.kml'));
    expect(timed).toContain('<gx:MultiTrack>');
  });
  it('writes routes as LineString Placemarks and waypoints as Point Placemarks', () => {
    const kml = writeKml(gpx('multi-track-and-route.gpx'));
    expect(kml).toMatch(/<Placemark>[\s\S]*?<LineString>/);
    const waypointKml = writeKml(gpx('waypoints-only.gpx'));
    expect(waypointKml).toMatch(/<Point>\s*<coordinates>/);
  });
  it('escapes names and descriptions', () => {
    const kml = writeKml(read('hostile.kml'));
    expect(kml).not.toContain('<script>');
    expect(kml).toContain('&lt;script&gt;');
    expect(kml).not.toContain('<img');
  });
  it('drops characters XML cannot carry', () => {
    const base = gpx('day-hike.gpx');
    base.title = 'Ride\u0001 one';
    expect(writeKml(base)).toContain('<name>Ride one</name>');
  });
  it('is well formed: it reads back', () => {
    for (const name of ['day-hike.gpx', 'no-times.gpx', 'waypoints-only.gpx', 'multi-track-and-route.gpx']) {
      expect(readKml(writeKml(gpx(name)), 'x.kml').ok, name).toBe(true);
    }
  });
});

describe('KML round trips', () => {
  const gpx = (name: string) => {
    const parsed = parseGpxDocument(fixture(name), name);
    if (!parsed.ok) throw new Error(parsed.reason);
    return parsed.doc;
  };
  it('GPX to KML to GPX keeps positions, elevations and times of a timed track', () => {
    const original = gpx('day-hike.gpx');
    const back = docOf(readKml(writeKml(original), 'x.kml'));
    expectSamePoints(trackPointsOf(back), trackPointsOf(original), expect);
  });
  it('GPX to KML to GPX keeps positions of an untimed track without inventing elevations', () => {
    const original = gpx('no-times.gpx');
    const back = docOf(readKml(writeKml(original), 'x.kml'));
    expectSamePoints(trackPointsOf(back), trackPointsOf(original), expect);
  });
  it('KML gx:Track to GPX to KML to GPX keeps the points', () => {
    const first = read('gx-track.kml');
    const viaGpx = parseGpxDocument(writeGpx(first, { creator: 't' }), 'x.gpx');
    if (!viaGpx.ok) throw new Error(viaGpx.reason);
    const again = docOf(readKml(writeKml(viaGpx.doc), 'x.kml'));
    expectSamePoints(trackPointsOf(again), trackPointsOf(first), expect);
    expect(again.tracks.map((t) => t.segments.length)).toEqual(first.tracks.map((t) => t.segments.length));
  });
});
