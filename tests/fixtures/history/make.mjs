// Writes the three synthetic fixtures (semantic-object.json, semantic-array.json, records.json) next to this file.
// Run: node tests/fixtures/history/make.mjs. Everything is invented: a home and a work place in Munich and a trip to
// Verona (Italy) and Salzburg (Austria), 12-19 May 2024, all times UTC. Same data, three shapes.
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const HOME = [48.1371, 11.5754];
const WORK = [48.15, 11.55];
const VERONA = [45.4384, 10.9916];
const INNSBRUCK = [47.8095, 13.055];
const iso = (ms) => new Date(ms).toISOString().replace('Z', '+00:00');
const at = (day, hour, minute = 0) => Date.UTC(2024, 4, day, hour, minute);

/** Neutral description of the story: nights, work days, a drive, a flight, a path. */
const visits = [];
for (let day = 1; day <= 25; day++) {
  const place = day >= 13 && day <= 16 ? VERONA : day >= 17 && day <= 19 ? INNSBRUCK : HOME;
  // The night that is "at 03:00 on <day>": from 20:00 the evening before to 07:00.
  visits.push({
    start: at(day - 1, 20),
    end: at(day, 7),
    at: place,
    kind: place === HOME ? 'HOME' : 'UNKNOWN',
    id: place === HOME ? 'home-id' : `hotel-${place === VERONA ? 'v' : 'i'}`,
  });
  const weekday = new Date(at(day, 9)).getUTCDay();
  if (weekday >= 1 && weekday <= 5 && (day < 12 || day > 19))
    visits.push({ start: at(day, 9), end: at(day, 17), at: WORK, kind: 'WORK', id: 'work-id' });
}
const moves = [
  { start: at(12, 8), end: at(12, 9), type: 'IN_PASSENGER_VEHICLE', meters: 23000, from: HOME, to: [48.35, 11.78] },
  { start: at(12, 10), end: at(12, 12), type: 'FLYING', meters: 330000, from: [48.35, 11.78], to: VERONA },
  { start: at(18, 9), end: at(18, 12), type: 'IN_TRAIN', meters: 220000, from: VERONA, to: INNSBRUCK },
  { start: at(19, 9), end: at(19, 11), type: 'IN_PASSENGER_VEHICLE', meters: 180000, from: INNSBRUCK, to: HOME },
];
const path = [0, 1, 2, 3].map((i) => ({ t: at(14, 10, i * 10), p: [VERONA[0] + i * 0.002, VERONA[1] + i * 0.002] }));
const bad = { lat: 95, lon: 10, t: at(5, 12) };
const oldTime = Date.UTC(1999, 0, 1);

const deg = (p) => `${p[0].toFixed(4)}°, ${p[1].toFixed(4)}°`;
const geo = (p) => `geo:${p[0].toFixed(6)},${p[1].toFixed(6)}`;

const semanticObject = {
  semanticSegments: [
    ...visits.map((v) => ({
      startTime: iso(v.start),
      endTime: iso(v.end),
      visit: {
        probability: 0.9,
        topCandidate: { semanticType: v.kind, placeId: v.id, placeLocation: { latLng: deg(v.at) } },
      },
    })),
    ...moves.map((m) => ({
      startTime: iso(m.start),
      endTime: iso(m.end),
      activity: {
        start: { latLng: deg(m.from) },
        end: { latLng: deg(m.to) },
        distanceMeters: m.meters,
        topCandidate: { type: m.type },
      },
    })),
    {
      startTime: iso(path[0].t),
      endTime: iso(path[3].t),
      timelinePath: path.map(({ t, p }) => ({ point: deg(p), time: iso(t) })),
    },
    {
      startTime: iso(bad.t),
      endTime: iso(bad.t + 60000),
      visit: { topCandidate: { placeLocation: { latLng: deg([bad.lat, bad.lon]) } } },
    },
    { startTime: iso(oldTime), endTime: iso(oldTime + 1000), timelinePath: [{ point: deg(HOME), time: iso(oldTime) }] },
  ],
  rawSignals: [{ position: { LatLng: deg([1, 1]) } }],
  userLocationProfile: { frequentPlaces: [{ placeLocation: geo(HOME) }] },
};

const semanticArray = [
  ...visits.map((v) => ({
    startTime: iso(v.start),
    endTime: iso(v.end),
    visit: {
      hierarchyLevel: '0',
      probability: '0.9',
      topCandidate: { placeId: v.id, semanticType: v.kind, placeLocation: geo(v.at) },
    },
  })),
  ...moves.map((m) => ({
    startTime: iso(m.start),
    endTime: iso(m.end),
    activity: { start: geo(m.from), end: geo(m.to), distanceMeters: String(m.meters), topCandidate: { type: m.type } },
  })),
  {
    startTime: iso(path[0].t),
    endTime: iso(path[3].t),
    timelinePath: path.map(({ t, p }) => ({
      point: geo(p),
      durationMinutesOffsetFromStartTime: String((t - path[0].t) / 60000),
    })),
  },
  {
    startTime: iso(bad.t),
    endTime: iso(bad.t + 60000),
    visit: { topCandidate: { placeLocation: geo([bad.lat, bad.lon]) } },
  },
];

const e7 = (n) => Math.round(n * 1e7);
const locations = [];
// 2014: a morning commute point each day in March, in the two timestamp forms.
for (let day = 1; day <= 10; day++) {
  const t = Date.UTC(2014, 2, day, 8);
  const [lat, lon] = day % 2 ? HOME : WORK;
  locations.push(
    day % 2
      ? { latitudeE7: e7(lat), longitudeE7: e7(lon), timestampMs: String(t), accuracy: 20 }
      : { latitudeE7: e7(lat), longitudeE7: e7(lon), timestamp: new Date(t).toISOString(), accuracy: 12 },
  );
}
// A path in Verona, one point a minute, then a teleport to Salzburg a minute later (speed over 1,000 km/h).
for (let i = 0; i < 5; i++)
  locations.push({
    latitudeE7: e7(VERONA[0] + i * 0.001),
    longitudeE7: e7(VERONA[1]),
    timestampMs: String(Date.UTC(2015, 5, 1, 10, i)),
  });
locations.push({
  latitudeE7: e7(INNSBRUCK[0]),
  longitudeE7: e7(INNSBRUCK[1]),
  timestampMs: String(Date.UTC(2015, 5, 1, 10, 5)),
});
// Bad records: null island, out of range, a time before 2005.
locations.push({ latitudeE7: 0, longitudeE7: 0, timestampMs: String(Date.UTC(2015, 5, 2)) });
locations.push({ latitudeE7: e7(95), longitudeE7: e7(10), timestampMs: String(Date.UTC(2015, 5, 2)) });
locations.push({ latitudeE7: e7(HOME[0]), longitudeE7: e7(HOME[1]), timestampMs: String(oldTime) });

const write = (name, value) => writeFileSync(join(dir, name), `${JSON.stringify(value, null, 1)}\n`);
write('semantic-object.json', semanticObject);
write('semantic-array.json', semanticArray);
write('records.json', { locations });
