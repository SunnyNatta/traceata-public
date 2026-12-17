// Reads a GPX file the way the Traceata app imports one (GPXKMLImportFormat.swift), so the
// website and the app agree on which points a file holds. Runs without a DOM, inside a Web Worker.

export type Fix = { lat: number; lon: number; ele: number | null; time: number | null };
export type Line = { kind: 'track' | 'route'; name: string; fixes: Fix[] };
export type Waypoint = { name: string; desc: string; lat: number; lon: number; ele: number | null };

export type ParsedGpx = {
  /** The file's title: its first track name, else its metadata name, else the file name. */
  title: string;
  /** Each track segment and route on its own, for drawing. */
  lines: Line[];
  /** Every point in the order the app joins them into one trip. */
  fixes: Fix[];
  waypoints: Waypoint[];
  /** UTC offset in minutes of the first and last point time that names a zone; null when none does. */
  startOffsetMinutes: number | null;
  endOffsetMinutes: number | null;
};

export class GpxError extends Error {
  readonly reason: 'not-gpx' | 'unreadable' | 'empty';
  constructor(reason: 'not-gpx' | 'unreadable' | 'empty') {
    super(reason);
    this.reason = reason;
  }
}

type Open = { lat: number | null; lon: number | null; ele: number | null; time: number | null; valid: boolean };
type OpenRoutePoint = Open & { shape: Fix[]; sawInvalidShape: boolean };

const TOKEN =
  /<!\[CDATA\[([\s\S]*?)\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>|<(\/?)([A-Za-z_][\w:.-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;
const ATTR = /([A-Za-z_][\w:.-]*)\s*=\s*("([^"]*)"|'([^']*)')/g;

/** Local name: the app reads GPX with namespaces processed, so `gpxx:rpt` is `rpt`. */
const local = (name: string) => name.slice(name.indexOf(':') + 1);

function decode(text: string): string {
  if (!text.includes('&')) return text;
  return text.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (_, e: string) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    }
    return ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" } as Record<string, string>)[e];
  });
}

function attributes(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of raw.matchAll(ATTR)) out[local(m[1])] = decode(m[3] ?? m[4] ?? '');
  return out;
}

/** The app's Double(String): a plain decimal number, nothing else around it. */
function number(raw: string | undefined): number | null {
  if (raw === undefined) return null;
  const t = raw.trim();
  if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

const validPosition = (lat: number, lon: number) => lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;

function openPoint(attrs: Record<string, string>): Open {
  const lat = number(attrs.lat);
  const lon = number(attrs.lon);
  return { lat, lon, ele: null, time: null, valid: lat !== null && lon !== null && validPosition(lat, lon) };
}

const ZONED = /^(\d{4,})-(\d{2})-(\d{2})[Tt](\d{2}):(\d{2}):(\d{2})(\.\d+)?([Zz]|[+-]\d{2}:?\d{2})$/;
const ZONELESS = /^(\d{4,})-(\d{2})-(\d{2})[Tt](\d{2}):(\d{2}):(\d{2})(\.\d+)?$/;

/** ISO 8601, like TripImportTime: a zoned time is absolute, a zoneless one is in this device's time zone. */
export function parseTime(raw: string): number | null {
  const t = raw.trim();
  let m = ZONED.exec(t);
  if (m) {
    let zone = m[8];
    if (zone !== 'Z' && zone !== 'z' && !zone.includes(':')) zone = `${zone.slice(0, 3)}:${zone.slice(3)}`;
    if (zone === 'z') zone = 'Z';
    const ms = Date.parse(`${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:${m[6]}${m[7] ?? ''}${zone}`);
    return Number.isFinite(ms) ? ms : null;
  }
  m = ZONELESS.exec(t);
  if (m) {
    const [, y, mo, d, h, mi, s, frac] = m;
    const date = new Date(+y, +mo - 1, +d, +h, +mi, +s);
    if (date.getMonth() !== +mo - 1 || date.getDate() !== +d) return null;
    return date.getTime() + (frac ? Number(`0${frac}`) * 1000 : 0);
  }
  return null;
}

/** The UTC offset in minutes a zoned ISO time names (`Z` is 0), or null for a zoneless or unreadable time. */
export function timeOffsetMinutes(raw: string): number | null {
  const m = ZONED.exec(raw.trim());
  if (!m) return null;
  const zone = m[8];
  if (zone === 'Z' || zone === 'z') return 0;
  const sign = zone[0] === '-' ? -1 : 1;
  const digits = zone.slice(1).replace(':', '');
  return sign * (Number(digits.slice(0, 2)) * 60 + Number(digits.slice(2, 4)));
}

function haversine(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const r = Math.PI / 180;
  const dLat = (b.lat - a.lat) * r;
  const dLon = (b.lon - a.lon) * r;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) ** 2;
  return 2 * 6_371_000 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

/** A route with times only at some points gets the rest filled by distance, like RouteEndpointTimes. */
function timedRoute(fixes: Fix[]): Fix[] {
  const result: Fix[] = [];
  for (const f of fixes) {
    const last = result[result.length - 1];
    if (last && last.lat === f.lat && last.lon === f.lon) last.time = f.time ?? last.time;
    else result.push({ ...f });
  }
  if (result.length < 2 || result[0].time === null || result[result.length - 1].time === null) return result;
  if (!result.some((f) => f.time === null)) return result;
  const anchors = result.flatMap((f, i) => (f.time !== null ? [i] : []));
  for (let k = 0; k + 1 < anchors.length; k++) {
    const left = anchors[k];
    const right = anchors[k + 1];
    if (right <= left + 1) continue;
    const start = result[left].time ?? 0;
    const span = (result[right].time ?? 0) - start;
    const steps = right - left;
    const cumulative = [0];
    let total = 0;
    for (let o = 0; o < steps; o++) {
      total += haversine(result[left + o], result[left + o + 1]);
      cumulative.push(total);
    }
    for (let o = 1; o < steps; o++) {
      const fraction = total > 0 ? cumulative[o] / total : o / steps;
      result[left + o].time = start + span * fraction;
    }
  }
  return result;
}

export function titleFromFilename(filename: string): string {
  const base = filename
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .trim();
  return base || 'GPX file';
}

export function parseGpx(text: string, filename: string): ParsedGpx {
  const stack: string[] = [];
  let root: string | null = null;
  let buffer = '';

  const fixes: Fix[] = [];
  const lines: Line[] = [];
  const waypoints: Waypoint[] = [];
  let trackName: string | null = null;
  let metadataName: string | null = null;
  let currentTrackName = '';
  let trackFirstLine = 0;

  let segment: Line | null = null;
  let route: (Line & { raw: Fix[] }) | null = null;
  let point: Open | null = null;
  let routePoint: OpenRoutePoint | null = null;
  let shape: Open | null = null;
  let wpt: (Open & { name: string; desc: string }) | null = null;

  let startOffset: number | null = null;
  let endOffset: number | null = null;

  const toFix = (o: Open): Fix => ({ lat: o.lat ?? 0, lon: o.lon ?? 0, ele: o.ele, time: o.time });

  function start(name: string, attrs: Record<string, string>) {
    if (root === null) root = name;
    const inside = (n: string) => stack.includes(n);
    switch (name) {
      case 'trk':
        currentTrackName = '';
        trackFirstLine = lines.length;
        break;
      case 'trkseg':
        segment = { kind: 'track', name: '', fixes: [] };
        break;
      case 'rte':
        route = { kind: 'route', name: '', fixes: [], raw: [] };
        break;
      case 'trkpt':
        if (inside('trkseg') && segment) point = openPoint(attrs);
        break;
      case 'rtept':
        if (inside('rte') && route) routePoint = { ...openPoint(attrs), shape: [], sawInvalidShape: false };
        break;
      case 'rpt':
        if (inside('rtept') && routePoint) shape = openPoint(attrs);
        break;
      case 'wpt':
        wpt = { ...openPoint(attrs), name: '', desc: '' };
        break;
    }
    stack.push(name);
    buffer = '';
  }

  function end(name: string) {
    const text = buffer;
    buffer = '';
    const inside = (n: string) => stack.includes(n);
    switch (name) {
      case 'name': {
        const t = text.trim();
        if (inside('wpt')) {
          if (wpt) wpt.name = t;
        } else if (inside('trkpt') || inside('rtept')) {
          // A point's own name is not the track's.
        } else if (t) {
          if (inside('metadata')) metadataName ??= t;
          else if (inside('rte') && route && !inside('rtept')) route.name ||= t;
          else if (inside('trk')) {
            trackName ??= t;
            currentTrackName ||= t;
          }
        }
        break;
      }
      case 'desc':
      case 'cmt':
        if (inside('wpt') && wpt && !wpt.desc) wpt.desc = text.trim();
        break;
      case 'ele': {
        const v = number(text);
        if (shape) shape.ele = v;
        else if (point) point.ele = v;
        else if (routePoint) routePoint.ele = v;
        else if (wpt) wpt.ele = v;
        break;
      }
      case 'time': {
        const v = parseTime(text);
        if (v !== null && (shape || point || routePoint)) {
          const offset = timeOffsetMinutes(text);
          if (offset !== null) {
            startOffset ??= offset;
            endOffset = offset;
          }
        }
        if (shape) shape.time = v;
        else if (point) point.time = v;
        else if (routePoint) routePoint.time = v;
        else if (wpt) wpt.time = v;
        break;
      }
      case 'trkpt':
        if (point && segment) {
          if (point.valid) {
            const f = toFix(point);
            fixes.push(f);
            segment.fixes.push(f);
          }
          point = null;
        }
        break;
      case 'rpt':
        if (shape && routePoint) {
          if (shape.valid) routePoint.shape.push(toFix(shape));
          else routePoint.sawInvalidShape = true;
        }
        shape = null;
        break;
      case 'rtept':
        if (routePoint && route) {
          const anchor = routePoint.valid ? toFix(routePoint) : null;
          const legShape = routePoint.shape;
          let leg: Fix[];
          if (legShape.length === 0) leg = anchor ? [anchor] : [];
          else if (!anchor) leg = legShape;
          else if (legShape[0].lat !== anchor.lat || legShape[0].lon !== anchor.lon) leg = [anchor, ...legShape];
          else {
            leg = legShape;
            if (leg[0].time === null) leg[0].time = anchor.time;
          }
          route.raw.push(...leg);
          routePoint = null;
        }
        break;
      case 'wpt':
        if (wpt) {
          if (wpt.valid)
            waypoints.push({ name: wpt.name, desc: wpt.desc, lat: wpt.lat ?? 0, lon: wpt.lon ?? 0, ele: wpt.ele });
          wpt = null;
        }
        break;
      case 'trkseg':
        if (segment) {
          segment.name = currentTrackName;
          if (segment.fixes.length) lines.push(segment);
          segment = null;
        }
        break;
      case 'trk':
        for (const l of lines.slice(trackFirstLine)) if (!l.name) l.name = currentTrackName;
        break;
      case 'rte':
        if (route) {
          const timed = timedRoute(route.raw);
          fixes.push(...timed);
          if (timed.length) lines.push({ kind: 'route', name: route.name, fixes: timed });
          route = null;
        }
        break;
    }
  }

  let last = 0;
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(text); m; m = TOKEN.exec(text)) {
    if (m.index > last) buffer += decode(text.slice(last, m.index));
    last = TOKEN.lastIndex;
    if (m[1] !== undefined) {
      buffer += m[1];
      continue;
    }
    if (m[3] === undefined) continue; // comment, declaration or doctype
    const name = local(m[3]);
    if (m[2] === '/') {
      if (stack[stack.length - 1] !== name) throw new GpxError('unreadable');
      stack.pop();
      end(name);
    } else {
      start(name, attributes(m[4]));
      if (m[5] === '/') {
        stack.pop();
        end(name);
      }
    }
  }
  if (root !== 'gpx') throw new GpxError('not-gpx');
  if (stack.length) throw new GpxError('unreadable');
  if (!fixes.length && !waypoints.length) throw new GpxError('empty');

  lines.forEach((l, i) => {
    if (!l.name) l.name = l.kind === 'route' ? `Route ${i + 1}` : `Track ${i + 1}`;
  });
  return {
    title: trackName ?? metadataName ?? titleFromFilename(filename),
    lines,
    fixes,
    waypoints,
    startOffsetMinutes: startOffset,
    endOffsetMinutes: endOffset,
  };
}
