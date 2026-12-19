import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { chooseDelimiter, parseCsv, readCsv, writeCsv } from '../../src/scripts/formats/csv';
import { docOf, expectSamePoints, formatFixture, trackPointsOf } from './helpers';
import { fixture } from '../gpx/fixtures';

const read = (name: string) => docOf(readCsv(formatFixture(name), name));
const gpx = (name: string) => {
  const parsed = parseGpxDocument(fixture(name), name);
  if (!parsed.ok) throw new Error(parsed.reason);
  return parsed.doc;
};

describe('parseCsv', () => {
  it('splits rows and fields', () => {
    expect(parseCsv('a,b\n1,2\n', ',')).toEqual([
      ['a', 'b'],
      ['1', '2'],
    ]);
  });
  it('reads quoted fields with the delimiter, quotes and line breaks inside (RFC 4180)', () => {
    expect(parseCsv('"a,1","say ""hi""","two\nlines"\r\nx,y,z', ',')).toEqual([
      ['a,1', 'say "hi"', 'two\nlines'],
      ['x', 'y', 'z'],
    ]);
  });
  it('accepts CRLF, a missing final newline and a leading BOM, and skips blank lines', () => {
    expect(parseCsv('\uFEFFa;b\r\n\r\n1;2', ';')).toEqual([
      ['a', 'b'],
      ['1', '2'],
    ]);
  });
  it('keeps empty fields', () => {
    expect(parseCsv('a,,c\n,,', ',')).toEqual([
      ['a', '', 'c'],
      ['', '', ''],
    ]);
  });
});

describe('chooseDelimiter', () => {
  it.each([
    ['lat,lon,ele\n1,2,3\n4,5,6', ','],
    ['lat;lon;ele\n1,5;2,5;3\n4,5;5,5;6', ';'],
    ['lat\tlon\tele\n1\t2\t3', '\t'],
  ])('picks the most consistent column count: %j', (text, expected) => {
    expect(chooseDelimiter(text)).toBe(expected);
  });
  it('is not fooled by decimal commas in a semicolon file', () => {
    expect(chooseDelimiter('lat;lon\n48,5;2,25\n48,6;2,26\n')).toBe(';');
  });
  it('defaults to a comma for a single column', () => {
    expect(chooseDelimiter('lat\n1\n2')).toBe(',');
  });
});

describe('readCsv', () => {
  it('reads decimal commas with semicolons, names, elevation and time, and quoted fields with the delimiter', () => {
    const doc = read('semicolon-decimal-comma.csv');
    const points = trackPointsOf(doc);
    expect(points.map((p) => [p.lat, p.lon, p.ele])).toEqual([
      [48.5, 2.25, 35.5],
      [48.6, 2.26, 36.5],
    ]);
    expect(points[0].name).toBe('Start; here');
    expect(points[0].time).toBe(Date.parse('2026-05-14T08:00:00Z'));
  });
  it('reads Unix seconds and milliseconds (above 1e11 is milliseconds)', () => {
    const times = trackPointsOf(read('unix-ms.csv')).map((p) => p.time);
    expect(times).toEqual([
      Date.parse('2026-05-14T08:00:00Z'),
      Date.parse('2026-05-14T08:00:10Z'),
      Date.parse('2026-05-14T08:00:20Z'),
    ]);
  });
  it.each([
    ['LAT,LON\n1,2', [1, 2]],
    ['Latitude,Longitude\n1,2', [1, 2]],
    ['y,x\n1,2', [1, 2]],
    ['lat,lng\n1,2', [1, 2]],
    ['lat,long\n1,2', [1, 2]],
  ])('matches the column names of %j case-insensitively', (text, [lat, lon]) => {
    expect(trackPointsOf(docOf(readCsv(text, 'x.csv')))[0]).toMatchObject({ lat, lon });
  });
  it('matches the other columns by any of their names', () => {
    const text = 'lat,lon,altitude,date_time,title,description\n1,2,30,2026-05-14T08:00:00Z,Hi,There';
    expect(trackPointsOf(docOf(readCsv(text, 'x.csv')))[0]).toMatchObject({
      ele: 30,
      time: Date.parse('2026-05-14T08:00:00Z'),
      name: 'Hi',
      desc: 'There',
    });
  });
  it('makes one track per track value and segments by segment value, in file order', () => {
    const text = 'lat,lon,track,segment\n1,1,A,1\n1,2,A,1\n1,3,A,2\n2,1,B,1\n1,4,A,2';
    const doc = docOf(readCsv(text, 'x.csv'));
    expect(doc.tracks.map((t) => [t.name, t.segments.map((s) => s.points.length)])).toEqual([
      ['A', [2, 2]],
      ['B', [1]],
    ]);
  });
  it('reads type waypoint as waypoints, routepoint as a route and anything else as track points', () => {
    const text =
      'type,track,lat,lon,name\nwaypoint,,1,1,Spot\nroutepoint,Plan,2,2,\nroutepoint,Plan,2,3,\ntrack,T,3,3,\nother,T,3,4,';
    const doc = docOf(readCsv(text, 'x.csv'));
    expect(doc.waypoints.map((w) => w.name)).toEqual(['Spot']);
    expect(doc.routes.map((r) => [r.name, r.points.length])).toEqual([['Plan', 2]]);
    expect(doc.tracks[0].segments[0].points).toHaveLength(2);
  });
  it('drops rows with a missing or out-of-range position', () => {
    const text = 'lat,lon\n1,1\n,5\n91,1\n1,181\nabc,1\n2,2';
    expect(trackPointsOf(docOf(readCsv(text, 'x.csv')))).toHaveLength(2);
  });
  it('leaves an unreadable time or elevation empty', () => {
    const text = 'lat,lon,ele,time\n1,1,high,yesterday';
    expect(trackPointsOf(docOf(readCsv(text, 'x.csv')))[0]).toMatchObject({ ele: null, time: null });
  });
  it('strips the guard quote from text that starts like a formula', () => {
    const text = "lat,lon,name,desc\n1,1,'=SUM(1),'@home";
    expect(trackPointsOf(docOf(readCsv(text, 'x.csv')))[0]).toMatchObject({ name: '=SUM(1)', desc: '@home' });
  });
  it('titles the file by the first track name, else by the file name', () => {
    expect(docOf(readCsv('lat,lon,track\n1,1,Morning', 'x.csv')).title).toBe('Morning');
    expect(docOf(readCsv('lat,lon\n1,1', 'my_ride.csv')).title).toBe('my ride');
  });
  it('says empty when no row has a position, and damaged when there is no latitude and longitude column', () => {
    expect(readCsv('lat,lon\n,\n', 'x.csv')).toEqual({ ok: false, reason: 'empty' });
    expect(readCsv('a,b\n1,2', 'x.csv')).toEqual({ ok: false, reason: 'damaged' });
    expect(readCsv('', 'x.csv')).toEqual({ ok: false, reason: 'damaged' });
  });
});

describe('writeCsv', () => {
  it('starts with a BOM and the header, and uses CRLF line ends', () => {
    const text = writeCsv(gpx('day-hike.gpx'));
    expect(text.startsWith('\uFEFFtype,track,segment,point,lat,lon,ele,time,name,desc\r\n')).toBe(true);
    expect(text.endsWith('\r\n')).toBe(true);
  });
  it('writes track points, route points and waypoints', () => {
    const rows = parseCsv(writeCsv(gpx('multi-track-and-route.gpx')), ',').map((r) => r[0]);
    expect(new Set(rows)).toEqual(new Set(['type', 'track', 'routepoint', 'waypoint']));
  });
  it('writes ISO 8601 UTC times, 7 decimals and 2 decimals of elevation', () => {
    const doc = gpx('day-hike.gpx');
    const p = trackPointsOf(doc)[0];
    p.lat = 46.123456789;
    p.ele = 12.3456;
    p.time = Date.parse('2026-05-14T08:00:00Z');
    const [, first] = parseCsv(writeCsv(doc), ',');
    expect(first[4]).toBe('46.1234568');
    expect(first[6]).toBe('12.35');
    expect(first[7]).toBe('2026-05-14T08:00:00.000Z');
  });
  it('quotes fields with commas, quotes and line breaks', () => {
    const doc = gpx('waypoints-only.gpx');
    doc.waypoints[0].name = 'a,"b"\nc';
    const text = writeCsv(doc);
    expect(text).toContain('"a,""b""\nc"');
    expect(parseCsv(text, ',')[1][8]).toBe('a,"b"\nc');
  });
  it.each(['=1+1', '+1', '@SUM(A1)', '-2+3', '\t=1'])('guards a text cell that starts like a formula: %j', (name) => {
    const doc = gpx('waypoints-only.gpx');
    doc.waypoints[0].name = name;
    const cell = parseCsv(writeCsv(doc), ',')[1][8];
    expect(cell).toBe(`'${name}`);
  });
  it('does not guard an ordinary text cell or a name that is just a negative number', () => {
    const doc = gpx('waypoints-only.gpx');
    doc.waypoints[0].name = '-5';
    doc.waypoints[1].name = 'Lake';
    const rows = parseCsv(writeCsv(doc), ',');
    expect([rows[1][8], rows[2][8]]).toEqual(['-5', 'Lake']);
  });
  it('names a nameless track so tracks stay apart', () => {
    const doc = gpx('multi-track-and-route.gpx');
    for (const t of doc.tracks) t.name = null;
    const names = new Set(
      parseCsv(writeCsv(doc), ',')
        .filter((r) => r[0] === 'track')
        .map((r) => r[1]),
    );
    expect(names.size).toBe(doc.tracks.length);
  });
  it('writes a hostile name as plain text', () => {
    const text = writeCsv(read('hostile.csv'));
    expect(text).toContain('<script>alert(1)</script>');
    expect(text).toContain(`'=HYPERLINK`);
  });
});

describe('CSV round trip', () => {
  it('GPX to CSV to GPX keeps positions, elevations and times, tracks, segments, routes and waypoints', () => {
    for (const name of ['day-hike.gpx', 'multi-track-and-route.gpx', 'no-times.gpx']) {
      const original = gpx(name);
      const back = docOf(readCsv(writeCsv(original), 'x.csv'));
      expectSamePoints(trackPointsOf(back), trackPointsOf(original), expect);
      expect(
        back.tracks.map((t) => t.segments.map((s) => s.points.length)),
        name,
      ).toEqual(original.tracks.map((t) => t.segments.map((s) => s.points.length)));
      expect(
        back.routes.map((r) => r.points.length),
        name,
      ).toEqual(original.routes.map((r) => r.points.length));
      expect(
        back.waypoints.map((w) => w.name),
        name,
      ).toEqual(original.waypoints.map((w) => w.name));
    }
  });
  it('keeps accents', () => {
    const doc = gpx('waypoints-only.gpx');
    doc.waypoints[0].name = "Côte d'Azur: Zürich, naïve";
    expect(docOf(readCsv(writeCsv(doc), 'x.csv')).waypoints[0].name).toBe("Côte d'Azur: Zürich, naïve");
  });
});
