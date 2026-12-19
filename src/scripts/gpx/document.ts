// The GPX document as an edit model: everything the viewer's parser drops (extensions, point names, hdop, sat,
// metadata, namespaces) is kept as the exact source text, so a tool can change a file and write it back without
// losing what it didn't touch. Pure and DOM-free; runs in the worker.
import { titleFromFilename } from './parse';
import { attributes, ATTR, decode, local, number, parseTime, TOKEN, validPosition } from './xml';

export type DocPoint = {
  lat: number;
  lon: number;
  ele: number | null;
  /** The original `<ele>` text, written back unchanged; null once a tool changes the elevation. */
  eleText: string | null;
  /** Milliseconds, and the original `<time>` text (null once a tool changes the time). */
  time: number | null;
  timeText: string | null;
  name: string | null;
  desc: string | null;
  /** Every other child element, as exact source text ('<hdop>1.2</hdop><extensions>…</extensions>'). */
  extra: string;
};
export type DocSegment = { points: DocPoint[]; extra: string };
export type DocTrack = {
  name: string | null;
  desc: string | null;
  type: string | null;
  segments: DocSegment[];
  extra: string;
};
export type DocRoute = { name: string | null; points: DocPoint[]; extra: string };
export type GpxDoc = {
  version: '1.0' | '1.1';
  /** xmlns, xmlns:*, xsi:schemaLocation and any other root attribute but version and creator, in source order. */
  rootAttributes: [string, string][];
  metadata: { raw: string | null; time: number | null; name: string | null; hasBounds: boolean };
  waypoints: DocPoint[];
  routes: DocRoute[];
  tracks: DocTrack[];
  /** The root `<extensions>` and any other unknown root element, as source text. */
  extra: string;
  /** Same rule as the viewer's title: first track name, else the metadata name, else the file name. */
  title: string;
};
export type GpxDocResult = { ok: true; doc: GpxDoc } | { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' };

type PointKind = 'wpt' | 'rtept' | 'trkpt';
type Skip = { start: number; depth: number; done: (source: string) => void };

/** GPX 1.0 put the file's own name, time and so on at the root; in 1.1 they belong to `<metadata>`. */
const LEGACY_METADATA = new Set(['name', 'desc', 'time', 'keywords', 'bounds']);

export const blankPoint = (lat: number, lon: number): DocPoint => ({
  lat,
  lon,
  ele: null,
  eleText: null,
  time: null,
  timeText: null,
  name: null,
  desc: null,
  extra: '',
});

function firstText(raw: string, tag: string): string | null {
  const m = new RegExp(`<(?:[\\w.-]+:)?${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[\\w.-]+:)?${tag}>`).exec(raw);
  return m ? decode(m[1]).trim() : null;
}

export function parseGpxDocument(text: string, filename: string): GpxDocResult {
  const stack: string[] = [];
  let root: string | null = null;
  let buffer = '';
  let skip: Skip | null = null;

  const doc: GpxDoc = {
    version: '1.1',
    rootAttributes: [],
    metadata: { raw: null, time: null, name: null, hasBounds: false },
    waypoints: [],
    routes: [],
    tracks: [],
    extra: '',
    title: '',
  };
  let legacyMetadata = '';
  let metadataRaw = '';

  let point: { kind: PointKind; value: DocPoint; valid: boolean } | null = null;
  let track: DocTrack | null = null;
  let segment: DocSegment | null = null;
  let route: DocRoute | null = null;

  /** Starts skipping an element nobody interprets; its source text goes to `done` when it closes. */
  const beginSkip = (index: number, selfClosing: boolean, done: (source: string) => void) => {
    if (selfClosing) {
      done(text.slice(index, TOKEN.lastIndex));
      return false;
    }
    skip = { start: index, depth: 1, done };
    return true;
  };

  function openChild(parent: string | undefined, name: string, index: number, selfClosing: boolean): boolean {
    // Returns true when the element's end tag will pop the stack as usual (we push it); false when it was fully handled.
    switch (parent) {
      case undefined:
        return true;
      case 'gpx':
        if (name === 'wpt') return true;
        if (name === 'trk') {
          track = { name: null, desc: null, type: null, segments: [], extra: '' };
          return true;
        }
        if (name === 'rte') {
          route = { name: null, points: [], extra: '' };
          return true;
        }
        if (name === 'metadata') {
          beginSkip(index, selfClosing, (src) => (metadataRaw = src));
          return false;
        }
        beginSkip(index, selfClosing, (src) => {
          if (doc.version === '1.0' && LEGACY_METADATA.has(name)) legacyMetadata += src;
          else if (doc.version === '1.1' || name === 'extensions') doc.extra += src;
        });
        return false;
      case 'trk':
        if (name === 'trkseg') {
          segment = { points: [], extra: '' };
          return true;
        }
        if (name === 'name' || name === 'desc' || name === 'type') return true;
        beginSkip(index, selfClosing, (src) => track && (track.extra += src));
        return false;
      case 'trkseg':
        if (name === 'trkpt') return true;
        beginSkip(index, selfClosing, (src) => segment && (segment.extra += src));
        return false;
      case 'rte':
        if (name === 'rtept' || name === 'name') return true;
        beginSkip(index, selfClosing, (src) => route && (route.extra += src));
        return false;
      case 'wpt':
      case 'rtept':
      case 'trkpt':
        if (name === 'ele' || name === 'time' || name === 'name' || name === 'desc') return true;
        beginSkip(index, selfClosing, (src) => point && (point.value.extra += src));
        return false;
      default:
        return true;
    }
  }

  function start(name: string, attrs: Record<string, string>) {
    switch (name) {
      case 'wpt':
      case 'trkpt':
      case 'rtept': {
        const lat = number(attrs.lat);
        const lon = number(attrs.lon);
        const valid = lat !== null && lon !== null && validPosition(lat, lon);
        point = { kind: name, value: blankPoint(lat ?? 0, lon ?? 0), valid };
        break;
      }
    }
    buffer = '';
  }

  function end(name: string, parent: string | undefined) {
    const content = buffer;
    buffer = '';
    switch (name) {
      case 'ele':
        if (point) {
          const v = number(content);
          point.value.ele = v;
          point.value.eleText = v === null ? null : content.trim();
        }
        break;
      case 'time':
        if (point) {
          const v = parseTime(content);
          point.value.time = v;
          point.value.timeText = v === null ? null : content.trim();
        }
        break;
      case 'name': {
        const t = content.trim();
        if (point && (parent === 'wpt' || parent === 'rtept' || parent === 'trkpt')) point.value.name = t || null;
        else if (parent === 'trk' && track) track.name = t || null;
        else if (parent === 'rte' && route) route.name = t || null;
        break;
      }
      case 'desc': {
        const t = content.trim();
        if (point && (parent === 'wpt' || parent === 'rtept' || parent === 'trkpt')) point.value.desc = t || null;
        else if (parent === 'trk' && track) track.desc = t || null;
        break;
      }
      case 'type':
        if (parent === 'trk' && track) track.type = content.trim() || null;
        break;
      case 'wpt':
      case 'trkpt':
      case 'rtept':
        if (point) {
          if (point.valid) {
            if (name === 'wpt') doc.waypoints.push(point.value);
            else if (name === 'trkpt') segment?.points.push(point.value);
            else route?.points.push(point.value);
          }
          point = null;
        }
        break;
      case 'trkseg':
        if (segment && track) track.segments.push(segment);
        segment = null;
        break;
      case 'trk':
        if (track) doc.tracks.push(track);
        track = null;
        break;
      case 'rte':
        if (route) doc.routes.push(route);
        route = null;
        break;
    }
  }

  let last = 0;
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(text); m; m = TOKEN.exec(text)) {
    const between = m.index > last ? text.slice(last, m.index) : '';
    last = TOKEN.lastIndex;
    const active = skip as Skip | null;
    if (active) {
      if (m[3] === undefined) continue;
      if (m[2] === '/') {
        active.depth--;
        if (active.depth === 0) {
          skip = null;
          // Unknown elements close in order too, so the stack check below keeps working for the known ones.
          active.done(text.slice(active.start, TOKEN.lastIndex));
        }
      } else if (m[5] !== '/') active.depth++;
      continue;
    }
    if (between) buffer += decode(between);
    if (m[1] !== undefined) {
      buffer += m[1];
      continue;
    }
    if (m[3] === undefined) continue;
    const name = local(m[3]);
    const selfClosing = m[5] === '/';
    if (m[2] === '/') {
      if (stack[stack.length - 1] !== name) return { ok: false, reason: 'unreadable' };
      end(name, stack[stack.length - 2]);
      stack.pop();
      continue;
    }
    if (root === null) {
      root = name;
      if (name === 'gpx') {
        doc.version = attributes(m[4]).version === '1.0' ? '1.0' : '1.1';
        doc.rootAttributes = [...m[4].matchAll(ATTR)]
          .map((a): [string, string] => [a[1], decode(a[3] ?? a[4] ?? '')])
          .filter(([k]) => k !== 'version' && k !== 'creator');
      }
    }
    const handled = openChild(stack[stack.length - 1], name, m.index, selfClosing);
    if (!handled) continue;
    start(name, attributes(m[4]));
    if (selfClosing) end(name, stack[stack.length - 1]);
    else stack.push(name);
  }
  if (root !== 'gpx') return { ok: false, reason: 'not-gpx' };
  if (stack.length || skip) return { ok: false, reason: 'unreadable' };

  const pointCount =
    doc.tracks.reduce((n, t) => n + t.segments.reduce((k, s) => k + s.points.length, 0), 0) +
    doc.routes.reduce((n, r) => n + r.points.length, 0);
  if (pointCount === 0 && doc.waypoints.length === 0) return { ok: false, reason: 'empty' };

  const raw = metadataRaw || (legacyMetadata ? `<metadata>${legacyMetadata}</metadata>` : '');
  if (raw) {
    const time = firstText(raw, 'time');
    doc.metadata = {
      raw,
      time: time === null ? null : parseTime(time),
      name: firstText(raw, 'name'),
      hasBounds: /<(?:[\w.-]+:)?bounds[\s/>]/.test(raw),
    };
  }
  doc.title = doc.tracks.find((t) => t.name)?.name ?? doc.metadata.name ?? titleFromFilename(filename);
  return { ok: true, doc };
}
