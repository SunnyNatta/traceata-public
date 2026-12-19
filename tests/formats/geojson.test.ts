import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { readGeoJson, writeGeoJson } from '../../src/scripts/formats/geojson';
import { docOf, expectSamePoints, formatFixture, trackPointsOf } from './helpers';
import { fixture } from '../gpx/fixtures';

type Feat = {
  geometry: { type: string; coordinates: unknown[] };
  properties: { name?: unknown; kind?: string; desc?: unknown; coordinateProperties?: { times: unknown[] } };
};
const read = (name: string) => docOf(readGeoJson(formatFixture(name), name));
const gpx = (name: string) => {
  const parsed = parseGpxDocument(fixture(name), name);
  if (!parsed.ok) throw new Error(parsed.reason);
  return parsed.doc;
};
const written = (name: string) => JSON.parse(writeGeoJson(gpx(name))) as Record<string, unknown>;

describe('readGeoJson', () => {
  it('reads a LineString as a one-segment track named by properties.name, with elevation from the third value', () => {
    const track = read('featurecollection.geojson').tracks[0];
    expect(track.name).toBe('Single line');
    expect(track.segments[0].points.map((p) => p.ele)).toEqual([100, 101.5, 103]);
    expect(track.segments[0].points[0]).toMatchObject({ lon: 10, lat: 50 });
  });
  it('reads a MultiLineString as one track with a segment per line, named by properties.title when there is no name', () => {
    const track = read('featurecollection.geojson').tracks[1];
    expect(track.name).toBe('Two lines');
    expect(track.segments.map((s) => s.points.length)).toEqual([2, 2]);
  });
  it('reads Point and MultiPoint as waypoints', () => {
    const { waypoints } = read('featurecollection.geojson');
    expect(waypoints.map((w) => w.name)).toEqual(['Summit', 'Pair', 'Pair']);
    expect(waypoints[0]).toMatchObject({ desc: 'Top', ele: 800 });
  });
  it('reads a polygon as an outline track', () => {
    const outline = read('featurecollection.geojson').tracks[2];
    expect(outline.name).toBe('Field (outline)');
    expect(outline.segments[0].points).toHaveLength(4);
  });
  it('drops out-of-range coordinates', () => {
    const track = read('featurecollection.geojson').tracks[3];
    expect(track.segments[0].points.map((p) => p.lon)).toEqual([14, 14.002]);
  });
  it('reads times from coordinateProperties.times', () => {
    const points = read('coordtimes.geojson').tracks[0].segments[0].points;
    expect(points.map((p) => p.time)).toEqual([
      Date.parse('2026-05-14T08:00:00Z'),
      Date.parse('2026-05-14T08:00:10Z'),
      Date.parse('2026-05-14T08:00:20Z'),
    ]);
  });
  it('reads times from coordTimes, per line for a MultiLineString, and keeps them with the right points when one is dropped', () => {
    const text = JSON.stringify({
      type: 'Feature',
      properties: { coordTimes: [['2026-05-14T08:00:00Z', '2026-05-14T08:00:10Z'], ['2026-05-14T09:00:00Z']] },
      geometry: {
        type: 'MultiLineString',
        coordinates: [
          [
            [1, 1],
            [999, 1],
          ],
          [[2, 2]],
        ],
      },
    });
    const doc = docOf(readGeoJson(text, 'x.geojson'));
    expect(doc.tracks[0].segments.map((s) => s.points.map((p) => p.time))).toEqual([
      [Date.parse('2026-05-14T08:00:00Z')],
      [Date.parse('2026-05-14T09:00:00Z')],
    ]);
  });
  it('reads a bare geometry and a lone Feature', () => {
    expect(
      trackPointsOf(docOf(readGeoJson('{"type":"LineString","coordinates":[[1,1],[2,2]]}', 'x.json'))),
    ).toHaveLength(2);
    const feature = '{"type":"Feature","properties":null,"geometry":{"type":"Point","coordinates":[1,2]}}';
    expect(docOf(readGeoJson(feature, 'x.json')).waypoints).toHaveLength(1);
  });
  it('reads the members of a GeometryCollection', () => {
    const text =
      '{"type":"GeometryCollection","geometries":[{"type":"LineString","coordinates":[[1,1],[2,2]]},{"type":"Point","coordinates":[3,3]}]}';
    const doc = docOf(readGeoJson(text, 'x.json'));
    expect([doc.tracks.length, doc.waypoints.length]).toEqual([1, 1]);
  });
  it('reads a LineString with kind route as a route', () => {
    const text =
      '{"type":"Feature","properties":{"name":"Plan","kind":"route"},"geometry":{"type":"LineString","coordinates":[[1,1],[2,2]]}}';
    const doc = docOf(readGeoJson(text, 'x.json'));
    expect(doc.routes.map((r) => r.name)).toEqual(['Plan']);
    expect(doc.tracks).toEqual([]);
  });
  it('ignores features without a usable geometry and says empty when nothing is left', () => {
    const text =
      '{"type":"FeatureCollection","features":[{"type":"Feature","properties":{},"geometry":null},{"type":"Feature"}]}';
    expect(readGeoJson(text, 'x.json')).toEqual({ ok: false, reason: 'empty' });
  });
  it.each([['{"type":"FeatureCollection","features":'], ['[1,2]'], ['{"hello":1}'], ['null']])(
    'says damaged for %j',
    (text) => {
      expect(readGeoJson(text, 'x.json')).toEqual({ ok: false, reason: 'damaged' });
    },
  );
  it('keeps a hostile name as text', () => {
    expect(read('hostile.geojson').tracks[0].name).toBe("<script>alert('track')</script>");
  });
});

describe('writeGeoJson', () => {
  it('writes a FeatureCollection', () => {
    expect(written('day-hike.gpx').type).toBe('FeatureCollection');
  });
  it('writes a one-segment track as a LineString with its name, kind and complete times', () => {
    const [feature] = written('day-hike.gpx').features as Feat[];
    expect(feature.geometry.type).toBe('LineString');
    expect(feature.properties.kind).toBe('track');
    expect(feature.properties.name).toBeTypeOf('string');
    expect(feature.properties.coordinateProperties?.times).toHaveLength(feature.geometry.coordinates.length);
  });
  it('writes several segments as a MultiLineString, without times when the file has none', () => {
    const doc = read('featurecollection.geojson');
    const text = JSON.parse(writeGeoJson(doc)) as { features: Feat[] };
    expect(text.features[1].geometry.type).toBe('MultiLineString');
    expect(text.features[1].properties.coordinateProperties).toBeUndefined();
  });
  it('leaves times out when they are not complete', () => {
    const doc = gpx('day-hike.gpx');
    trackPointsOf(doc)[2].time = null;
    const [feature] = (JSON.parse(writeGeoJson(doc)) as { features: Feat[] }).features;
    expect(feature.properties.coordinateProperties).toBeUndefined();
  });
  it('writes routes as LineStrings with kind route and waypoints as Points with name, desc and kind', () => {
    const features = written('multi-track-and-route.gpx').features as Feat[];
    expect(features.find((f) => f.properties.kind === 'route')?.geometry.type).toBe('LineString');
    const waypoints = written('waypoints-only.gpx').features as Feat[];
    expect(waypoints[0]).toMatchObject({ geometry: { type: 'Point' }, properties: { kind: 'waypoint' } });
    expect(waypoints[0].properties).toHaveProperty('desc');
  });
  it('rounds coordinates to 7 decimals and elevation to 2', () => {
    const doc = gpx('day-hike.gpx');
    const p = trackPointsOf(doc)[0];
    p.lat = 46.123456789;
    p.lon = 7.987654321;
    p.ele = 1234.56789;
    const [feature] = (JSON.parse(writeGeoJson(doc)) as { features: Feat[] }).features;
    expect(feature.geometry.coordinates[0]).toEqual([7.9876543, 46.1234568, 1234.57]);
  });
  it('writes two values when there is no elevation', () => {
    const doc = gpx('day-hike.gpx');
    for (const p of trackPointsOf(doc)) p.ele = null;
    const [feature] = (JSON.parse(writeGeoJson(doc)) as { features: Feat[] }).features;
    expect(feature.geometry.coordinates[0]).toHaveLength(2);
  });
  it('keeps hostile names as JSON strings', () => {
    const text = writeGeoJson(read('hostile.geojson'));
    expect(JSON.parse(text).features[0].properties.name).toBe("<script>alert('track')</script>");
  });
});

describe('GeoJSON round trip', () => {
  it('GPX to GeoJSON to GPX keeps positions, elevations and times', () => {
    const original = gpx('day-hike.gpx');
    const back = docOf(readGeoJson(writeGeoJson(original), 'x.geojson'));
    expectSamePoints(trackPointsOf(back), trackPointsOf(original), expect);
    expect(back.tracks[0].name).toBe(original.tracks[0].name);
  });
  it('keeps routes as routes and waypoints as waypoints', () => {
    const original = gpx('multi-track-and-route.gpx');
    const back = docOf(readGeoJson(writeGeoJson(original), 'x.geojson'));
    expect(back.routes.map((r) => r.name)).toEqual(original.routes.map((r) => r.name));
    expect(back.waypoints).toHaveLength(original.waypoints.length);
    expect(back.tracks.map((t) => t.segments.length)).toEqual(original.tracks.map((t) => t.segments.length));
  });
});
