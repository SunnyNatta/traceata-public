// GeoJSON (RFC 7946): read into a GpxDoc, write from one. Everything read from the file is `unknown` until a guard
// has looked at it. Pure; runs in the worker.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/gpx';
import { blankPoint, type DocPoint, type DocRoute, type DocSegment, type DocTrack, type GpxDoc } from '../gpx/document';
import { parseTime, validPosition } from '../gpx/xml';
import { buildDoc, emptyTrack } from './build';
import { coord7, ele2, isoTime } from './text';
import type { ReadOutcome } from './types';

type Json = Record<string, unknown>;
const isRecord = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v);
const text = (v: unknown): string | null => (typeof v === 'string' && v.trim() ? v.trim() : null);
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** A position `[lon, lat, ele?]`, or null when it is not one or is out of range. */
function position(v: unknown, time: number | null): DocPoint | null {
  if (!Array.isArray(v) || !finite(v[0]) || !finite(v[1]) || !validPosition(v[1], v[0])) return null;
  const p = blankPoint(v[1], v[0]);
  p.ele = finite(v[2]) ? v[2] : null;
  p.time = time;
  return p;
}

/** The time of each position, paired by index before any position is dropped. */
function timesOf(properties: Json): unknown {
  const props = properties.coordinateProperties;
  if (isRecord(props) && Array.isArray(props.times)) return props.times;
  return Array.isArray(properties.coordTimes) ? properties.coordTimes : null;
}

function line(coordinates: unknown, times: unknown): DocSegment {
  const points: DocPoint[] = [];
  if (Array.isArray(coordinates)) {
    coordinates.forEach((c, i) => {
      const raw = Array.isArray(times) ? times[i] : null;
      const p = position(c, typeof raw === 'string' ? parseTime(raw) : null);
      if (p) points.push(p);
    });
  }
  return { points, extra: '' };
}

type Found = { tracks: DocTrack[]; routes: DocRoute[]; waypoints: DocPoint[] };

function geometry(g: unknown, properties: Json, found: Found) {
  if (!isRecord(g)) return;
  const name = text(properties.name) ?? text(properties.title);
  const desc = text(properties.desc) ?? text(properties.description);
  const times = timesOf(properties);
  const waypoint = (coordinates: unknown) => {
    const p = position(coordinates, null);
    if (p) found.waypoints.push({ ...p, name, desc });
  };
  const outline = (rings: unknown) => {
    if (!Array.isArray(rings)) return;
    const track = emptyTrack(name ? fill(ui.names.namedOutline, { name }) : ui.names.outline);
    track.segments = [line(rings[0], null)];
    found.tracks.push(track);
  };
  switch (g.type) {
    case 'LineString': {
      const segment = line(g.coordinates, times);
      if (properties.kind === 'route') found.routes.push({ name, points: segment.points, extra: '' });
      else found.tracks.push({ ...emptyTrack(name), desc, segments: [segment] });
      break;
    }
    case 'MultiLineString':
      if (Array.isArray(g.coordinates)) {
        const track = { ...emptyTrack(name), desc };
        track.segments = g.coordinates.map((c, i) => line(c, Array.isArray(times) ? times[i] : null));
        found.tracks.push(track);
      }
      break;
    case 'Point':
      waypoint(g.coordinates);
      break;
    case 'MultiPoint':
      if (Array.isArray(g.coordinates)) g.coordinates.forEach(waypoint);
      break;
    case 'Polygon':
      outline(g.coordinates);
      break;
    case 'MultiPolygon':
      if (Array.isArray(g.coordinates)) g.coordinates.forEach(outline);
      break;
    case 'GeometryCollection':
      if (Array.isArray(g.geometries)) for (const member of g.geometries) geometry(member, properties, found);
      break;
  }
}

function visit(node: unknown, found: Found): boolean {
  if (!isRecord(node)) return false;
  if (node.type === 'FeatureCollection') {
    if (!Array.isArray(node.features)) return false;
    for (const f of node.features) visit(f, found);
    return true;
  }
  if (node.type === 'Feature') {
    geometry(node.geometry, isRecord(node.properties) ? node.properties : {}, found);
    return true;
  }
  geometry(node, {}, found);
  return typeof node.type === 'string';
}

export function readGeoJson(source: string, filename: string): ReadOutcome {
  let parsed: unknown;
  try {
    parsed = JSON.parse(source);
  } catch {
    return { ok: false, reason: 'damaged' };
  }
  const found: Found = { tracks: [], routes: [], waypoints: [] };
  if (!visit(parsed, found)) return { ok: false, reason: 'damaged' };
  return buildDoc({ ...found, name: null, filename });
}

// ---- Writing --------------------------------------------------------------------------------------------------

const position3 = (p: DocPoint): number[] => {
  const lonLat = [Number(coord7(p.lon)), Number(coord7(p.lat))];
  return p.ele === null ? lonLat : [...lonLat, Number(ele2(p.ele))];
};
const complete = (points: readonly DocPoint[]) => points.length > 0 && points.every((p) => p.time !== null);

/** A FeatureCollection: tracks, routes and waypoints, each with a `kind` so it reads back as it was. */
export function writeGeoJson(doc: GpxDoc): string {
  const features: Json[] = [];
  for (const track of doc.tracks) {
    const segments = track.segments.filter((s) => s.points.length > 0);
    if (segments.length === 0) continue;
    const timed = segments.every((s) => complete(s.points));
    const single = segments.length === 1;
    const properties: Json = { name: track.name, kind: 'track' };
    if (track.desc !== null) properties.desc = track.desc;
    if (timed) {
      const times = segments.map((s) => s.points.map((p) => isoTime(p.time ?? 0)));
      properties.coordinateProperties = { times: single ? times[0] : times };
    }
    features.push({
      type: 'Feature',
      properties,
      geometry: single
        ? { type: 'LineString', coordinates: segments[0].points.map(position3) }
        : { type: 'MultiLineString', coordinates: segments.map((s) => s.points.map(position3)) },
    });
  }
  for (const route of doc.routes) {
    if (route.points.length === 0) continue;
    features.push({
      type: 'Feature',
      properties: { name: route.name, kind: 'route' },
      geometry: { type: 'LineString', coordinates: route.points.map(position3) },
    });
  }
  for (const w of doc.waypoints) {
    features.push({
      type: 'Feature',
      properties: { name: w.name, desc: w.desc, kind: 'waypoint' },
      geometry: { type: 'Point', coordinates: position3(w) },
    });
  }
  return JSON.stringify({ type: 'FeatureCollection', features }, null, 2);
}
