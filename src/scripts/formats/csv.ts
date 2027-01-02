// CSV: read into a GpxDoc, write from one. RFC 4180 quoting; the delimiter is found from the first lines.
// Text cells that start like a spreadsheet formula get a leading apostrophe on the way out and lose it on the way in.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/gpx';
import { blankPoint, type DocPoint, type DocRoute, type DocTrack, type GpxDoc } from '../gpx/document';
import { number, parseTime, validPosition } from '../gpx/xml';
import { buildDoc, emptyTrack } from './build';
import { coord7, ele2, isoTime } from './text';
import type { ReadOutcome } from './types';

export type Delimiter = ',' | ';' | '\t';
const DELIMITERS: readonly Delimiter[] = [',', ';', '\t'];
const SAMPLE_LINES = 20;
const BOM = '\uFEFF';

/** Rows of fields. Blank lines are skipped; a quoted field may hold the delimiter, quotes and line breaks. */
export function parseCsv(text: string, delimiter: Delimiter): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  let started = false;
  const body = text.startsWith(BOM) ? text.slice(1) : text;
  const endField = () => {
    row.push(field);
    field = '';
  };
  const endRow = () => {
    endField();
    if (row.length > 1 || row[0] !== '') rows.push(row);
    row = [];
    started = false;
  };
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (quoted) {
      if (c !== '"') field += c;
      else if (body[i + 1] === '"') {
        field += '"';
        i++;
      } else quoted = false;
    } else if (c === '"' && field === '') {
      quoted = true;
      started = true;
    } else if (c === delimiter) {
      endField();
      started = true;
    } else if (c === '\n' || c === '\r') {
      if (c === '\r' && body[i + 1] === '\n') i++;
      endRow();
    } else field += c;
  }
  if (started || field !== '' || row.length > 0) endRow();
  return rows;
}

/** The delimiter whose column count is the most consistent over the first 20 lines. */
export function chooseDelimiter(text: string): Delimiter {
  const head = text
    .split(/\r\n|\n|\r/)
    .slice(0, SAMPLE_LINES)
    .join('\n');
  let best: { delimiter: Delimiter; fit: number; columns: number } = { delimiter: ',', fit: -1, columns: 0 };
  for (const delimiter of DELIMITERS) {
    const rows = parseCsv(head, delimiter);
    const columns = rows[0]?.length ?? 0;
    if (columns < 2) continue;
    const fit = rows.filter((r) => r.length === columns).length;
    if (fit > best.fit || (fit === best.fit && columns > best.columns)) best = { delimiter, fit, columns };
  }
  return best.delimiter;
}

const NAMES = {
  lat: ['lat', 'latitude', 'y'],
  lon: ['lon', 'lng', 'long', 'longitude', 'x'],
  ele: ['ele', 'elevation', 'alt', 'altitude'],
  time: ['time', 'timestamp', 'datetime', 'date_time'],
  name: ['name', 'title'],
  desc: ['desc', 'description'],
  track: ['track', 'track_name'],
  segment: ['segment', 'seg'],
  type: ['type'],
} as const;
type Column = keyof typeof NAMES;

/** Which column of the header holds each field, matched case-insensitively. */
export function columnsOf(header: readonly string[]): Partial<Record<Column, number>> {
  const lower = header.map((h) => h.trim().toLowerCase());
  const out: Partial<Record<Column, number>> = {};
  for (const key of Object.keys(NAMES) as Column[]) {
    const at = lower.findIndex((h) => (NAMES[key] as readonly string[]).includes(h));
    if (at >= 0) out[key] = at;
  }
  return out;
}

/** True when the first line of a text names a latitude and a longitude column (format detection). */
export function hasPositionColumns(firstLine: string): boolean {
  for (const delimiter of DELIMITERS) {
    const columns = columnsOf(parseCsv(firstLine, delimiter)[0] ?? []);
    if (columns.lat !== undefined && columns.lon !== undefined) return true;
  }
  return false;
}

/** Text a spreadsheet would run as a formula: it starts with = + @ or a control character, or with - unless it is a plain number. */
const looksLikeFormula = (text: string) =>
  /^[=+@\t\r]/.test(text) || (text.startsWith('-') && !/^-\d+(\.\d+)?$/.test(text));
const guard = (text: string) => (looksLikeFormula(text) ? `'${text}` : text);
const unguard = (text: string) => (text.startsWith("'") && looksLikeFormula(text.slice(1)) ? text.slice(1) : text);

/** A coordinate or elevation; with `;` a comma is the decimal mark. */
function numeric(raw: string | undefined, decimalComma: boolean): number | null {
  if (raw === undefined) return null;
  return number(decimalComma ? raw.trim().replace(',', '.') : raw);
}

/** ISO 8601, or Unix seconds / milliseconds (above 1e11 is milliseconds). */
function timeOf(raw: string | undefined, decimalComma: boolean): number | null {
  const t = raw?.trim();
  if (!t) return null;
  const n = numeric(t, decimalComma);
  if (n !== null) return n > 1e11 ? n : n * 1000;
  return parseTime(t);
}

export function readCsv(source: string, filename: string): ReadOutcome {
  const delimiter = chooseDelimiter(source);
  const rows = parseCsv(source, delimiter);
  const columns = columnsOf(rows[0] ?? []);
  const { lat: latAt, lon: lonAt } = columns;
  if (latAt === undefined || lonAt === undefined) return { ok: false, reason: 'damaged' };
  const decimalComma = delimiter === ';';
  const cell = (row: string[], key: Column) => (columns[key] === undefined ? undefined : row[columns[key]]);
  const textCell = (row: string[], key: Column) => {
    const value = cell(row, key)?.trim();
    return value ? unguard(value) : null;
  };

  const tracks = new Map<string, { track: DocTrack; segments: Map<string, DocTrack['segments'][number]> }>();
  const routes = new Map<string, DocRoute>();
  const waypoints: DocPoint[] = [];
  for (const row of rows.slice(1)) {
    const lat = numeric(row[latAt], decimalComma);
    const lon = numeric(row[lonAt], decimalComma);
    if (lat === null || lon === null || !validPosition(lat, lon)) continue;
    const point = blankPoint(lat, lon);
    point.ele = numeric(cell(row, 'ele'), decimalComma);
    point.time = timeOf(cell(row, 'time'), decimalComma);
    point.name = textCell(row, 'name');
    point.desc = textCell(row, 'desc');
    const trackName = textCell(row, 'track') ?? '';
    const type = cell(row, 'type')?.trim().toLowerCase();
    if (type === 'waypoint') waypoints.push(point);
    else if (type === 'routepoint') {
      let route = routes.get(trackName);
      if (!route) routes.set(trackName, (route = { name: trackName || null, points: [], extra: '' }));
      route.points.push(point);
    } else {
      let entry = tracks.get(trackName);
      if (!entry) tracks.set(trackName, (entry = { track: emptyTrack(trackName || null), segments: new Map() }));
      const segmentKey = cell(row, 'segment')?.trim() ?? '';
      let segment = entry.segments.get(segmentKey);
      if (!segment) {
        segment = { points: [], extra: '' };
        entry.segments.set(segmentKey, segment);
        entry.track.segments.push(segment);
      }
      segment.points.push(point);
    }
  }
  return buildDoc({
    tracks: [...tracks.values()].map((t) => t.track),
    routes: [...routes.values()],
    waypoints,
    name: null,
    filename,
  });
}

// ---- Writing --------------------------------------------------------------------------------------------------

const HEADER = ['type', 'track', 'segment', 'point', 'lat', 'lon', 'ele', 'time', 'name', 'desc'];

const quote = (value: string) => (/[",\r\n]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);

function pointCells(type: string, group: string, segment: string, index: number, p: DocPoint): string[] {
  return [
    type,
    quote(guard(group)),
    segment,
    String(index),
    coord7(p.lat),
    coord7(p.lon),
    p.ele === null ? '' : ele2(p.ele),
    p.time === null ? '' : isoTime(p.time),
    quote(guard(p.name ?? '')),
    quote(guard(p.desc ?? '')),
  ];
}

/** Comma-delimited, UTF-8 with a BOM (so Excel reads accents), CRLF line ends. */
export function writeCsv(doc: GpxDoc): string {
  const lines = [HEADER.join(',')];
  doc.tracks.forEach((track, t) => {
    const group = track.name ?? fill(ui.names.track, { n: t + 1 });
    track.segments
      .filter((s) => s.points.length > 0)
      .forEach((segment, s) => {
        segment.points.forEach((p, i) => lines.push(pointCells('track', group, String(s + 1), i + 1, p).join(',')));
      });
  });
  doc.routes.forEach((route, r) => {
    const group = route.name ?? fill(ui.names.route, { n: r + 1 });
    route.points.forEach((p, i) => lines.push(pointCells('routepoint', group, '', i + 1, p).join(',')));
  });
  doc.waypoints.forEach((p, i) => lines.push(pointCells('waypoint', '', '', i + 1, p).join(',')));
  return `${BOM}${lines.join('\r\n')}\r\n`;
}
