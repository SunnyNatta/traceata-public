// KML (and the KML inside a KMZ): read into a GpxDoc, write from one. Pure; runs in the worker.
// What is read: LineString, MultiGeometry, gx:Track, gx:MultiTrack, Point and Polygon outlines, folders flattened.
// Styles, network links, overlays and the folder structure are not kept.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/gpx';
import { blankPoint, type DocPoint, type DocSegment, type DocTrack, type GpxDoc } from '../gpx/document';
import { decode, number, parseTime, validPosition } from '../gpx/xml';
import { buildDoc, emptyTrack } from './build';
import { coord7, ele2, isoTime, xmlText } from './text';
import type { ReadOutcome } from './types';
import { kid, kids, parseXml, textOf, type XmlNode } from './xmltree';

/** Night `--gold` from `tokens.css`: the track line colour in KML. A file format cannot read a CSS variable. */
const TRACK_COLOR = '#f0c26b';
const TRACK_WIDTH = 4;

/** `#RRGGBB` to KML's `aabbggrr`, opaque. Anything that is not a six digit colour gives opaque white. */
export function kmlColor(hex: string): string {
  const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex.trim());
  return m ? `ff${m[3]}${m[2]}${m[1]}`.toLowerCase() : 'ffffffff';
}

/**
 * A KML description as plain text: tags are dropped (a rebuilt tag cannot survive), line breaks kept, entities
 * decoded after the tags are gone so escaped markup stays text. The result is only ever shown with `textContent`.
 */
export function plainText(html: string): string {
  let out = html.replace(/<(?:br|\/p|\/div|\/li|\/h[1-6]|\/tr)\b[^>]*>/gi, '\n');
  for (let previous = ''; previous !== out;) {
    previous = out;
    out = out.replace(/<[^>]*>/g, '');
  }
  return decode(out.replaceAll('&nbsp;', ' '))
    .replace(/[ \t\f\v\u00a0]+/g, ' ')
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function point(lon: number | null, lat: number | null, ele: number | null, time: number | null): DocPoint | null {
  if (lon === null || lat === null || !validPosition(lat, lon)) return null;
  const p = blankPoint(lat, lon);
  p.ele = ele;
  p.time = time;
  return p;
}

/** `lon,lat[,alt]` tuples separated by any whitespace. A bare space after a comma is read as part of the tuple. */
function parseCoordinates(text: string, ignoreAltitude: boolean): DocPoint[] {
  const out: DocPoint[] = [];
  for (const tuple of text.replace(/\s*,\s*/g, ',').split(/\s+/)) {
    if (!tuple) continue;
    const [lon, lat, alt] = tuple.split(',');
    const p = point(number(lon), number(lat), ignoreAltitude ? null : number(alt), null);
    if (p) out.push(p);
  }
  return out;
}

const clamped = (geometry: XmlNode) => textOf(geometry, 'altitudeMode') === 'clampToGround';

function gxTrack(node: XmlNode): DocSegment {
  const times = kids(node, 'when').map((w) => parseTime(w.text));
  const ignoreAltitude = clamped(node);
  const points: DocPoint[] = [];
  kids(node, 'coord').forEach((c, i) => {
    const [lon, lat, alt] = c.text.trim().split(/\s+/);
    const p = point(number(lon), number(lat), ignoreAltitude ? null : number(alt), times[i] ?? null);
    if (p) points.push(p);
  });
  return { points, extra: '' };
}

type Found = { tracks: DocTrack[]; waypoints: DocPoint[] };

/** The geometry of one Placemark (or a MultiGeometry inside it), in document order. */
function geometry(node: XmlNode, name: string | null, desc: string | null, found: Found, into?: DocTrack) {
  for (const g of node.children) {
    switch (g.name) {
      case 'LineString': {
        const segment = { points: parseCoordinates(textOf(g, 'coordinates') ?? '', clamped(g)), extra: '' };
        if (into) into.segments.push(segment);
        else found.tracks.push({ ...emptyTrack(name), segments: [segment] });
        break;
      }
      case 'Track': {
        const segment = gxTrack(g);
        if (into) into.segments.push(segment);
        else found.tracks.push({ ...emptyTrack(name), segments: [segment] });
        break;
      }
      case 'MultiTrack': {
        const track = emptyTrack(name);
        track.segments = kids(g, 'Track').map(gxTrack);
        found.tracks.push(track);
        break;
      }
      case 'MultiGeometry': {
        const track = emptyTrack(name);
        geometry(g, name, desc, found, track);
        if (track.segments.length > 0) found.tracks.push(track);
        break;
      }
      case 'Point': {
        const [p] = parseCoordinates(textOf(g, 'coordinates') ?? '', clamped(g));
        if (p) {
          p.name = name;
          p.desc = desc;
          found.waypoints.push(p);
        }
        break;
      }
      case 'Polygon': {
        const ring = kid(kid(kid(g, 'outerBoundaryIs') ?? g, 'LinearRing') ?? g, 'coordinates');
        const points = parseCoordinates(ring?.text ?? '', clamped(g));
        const track = emptyTrack(name ? fill(ui.names.namedOutline, { name }) : ui.names.outline);
        track.segments = [{ points, extra: '' }];
        found.tracks.push(track);
        break;
      }
    }
  }
}

export function readKml(text: string, filename: string): ReadOutcome {
  const root = parseXml(text);
  if (!root || root.name !== 'kml') return { ok: false, reason: 'damaged' };
  const found: Found = { tracks: [], waypoints: [] };
  let documentName: string | null = null;
  const visit = (node: XmlNode) => {
    for (const child of node.children) {
      if (child.name === 'Placemark') {
        const description = textOf(child, 'description');
        geometry(child, textOf(child, 'name'), description === null ? null : plainText(description) || null, found);
      } else if (child.name === 'Folder' || child.name === 'Document') {
        if (child.name === 'Document') documentName ??= textOf(child, 'name');
        visit(child);
      }
    }
  };
  visit(root);
  return buildDoc({ ...found, routes: [], name: documentName, filename });
}

// ---- Writing --------------------------------------------------------------------------------------------------

const allPoints = (segments: readonly DocSegment[]) => segments.flatMap((s) => s.points);
const everyTime = (points: readonly DocPoint[]) => points.length > 0 && points.every((p) => p.time !== null);
const everyEle = (points: readonly DocPoint[]) => points.length > 0 && points.every((p) => p.ele !== null);

const lonLat = (p: DocPoint, absolute: boolean) =>
  absolute && p.ele !== null ? `${coord7(p.lon)},${coord7(p.lat)},${ele2(p.ele)}` : `${coord7(p.lon)},${coord7(p.lat)}`;

function lineString(points: readonly DocPoint[], indent: string): string {
  const absolute = everyEle(points);
  return [
    `${indent}<LineString>`,
    `${indent}  <tessellate>1</tessellate>`,
    `${indent}  <altitudeMode>${absolute ? 'absolute' : 'clampToGround'}</altitudeMode>`,
    `${indent}  <coordinates>${points.map((p) => lonLat(p, absolute)).join(' ')}</coordinates>`,
    `${indent}</LineString>`,
  ].join('\n');
}

function gxTrackXml(points: readonly DocPoint[], indent: string): string {
  const absolute = everyEle(points);
  const lines = [
    `${indent}<gx:Track>`,
    `${indent}  <altitudeMode>${absolute ? 'absolute' : 'clampToGround'}</altitudeMode>`,
  ];
  for (const p of points) lines.push(`${indent}  <when>${isoTime(p.time ?? 0)}</when>`);
  for (const p of points) {
    lines.push(
      `${indent}  <gx:coord>${coord7(p.lon)} ${coord7(p.lat)} ${absolute && p.ele !== null ? ele2(p.ele) : '0'}</gx:coord>`,
    );
  }
  lines.push(`${indent}</gx:Track>`);
  return lines.join('\n');
}

function trackPlacemark(track: DocTrack): string {
  const segments = track.segments.filter((s) => s.points.length > 0);
  const timed = segments.every((s) => everyTime(s.points));
  const parts =
    segments.length === 1
      ? [timed ? gxTrackXml(segments[0].points, '    ') : lineString(segments[0].points, '    ')]
      : timed
        ? ['    <gx:MultiTrack>', ...segments.map((s) => gxTrackXml(s.points, '      ')), '    </gx:MultiTrack>']
        : ['    <MultiGeometry>', ...segments.map((s) => lineString(s.points, '      ')), '    </MultiGeometry>'];
  return placemark(track.name, track.desc, parts);
}

function placemark(name: string | null, desc: string | null, geometryXml: string[], styled = true): string {
  return [
    '  <Placemark>',
    ...(name === null ? [] : [`    <name>${xmlText(name)}</name>`]),
    ...(desc === null ? [] : [`    <description>${xmlText(desc)}</description>`]),
    ...(styled ? ['    <styleUrl>#track</styleUrl>'] : []),
    ...geometryXml,
    '  </Placemark>',
  ].join('\n');
}

/** KML 2.2 with the `gx` namespace, as one Document named by the title. */
export function writeKml(doc: GpxDoc): string {
  const out = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<kml xmlns="http://www.opengis.net/kml/2.2" xmlns:gx="http://www.google.com/kml/ext/2.2">',
    '<Document>',
    `  <name>${xmlText(doc.title)}</name>`,
    `  <Style id="track"><LineStyle><color>${kmlColor(TRACK_COLOR)}</color><width>${TRACK_WIDTH}</width></LineStyle></Style>`,
  ];
  for (const track of doc.tracks) {
    if (allPoints(track.segments).length > 0) out.push(trackPlacemark(track));
  }
  for (const route of doc.routes) {
    if (route.points.length > 0) out.push(placemark(route.name, null, [lineString(route.points, '    ')]));
  }
  for (const w of doc.waypoints) {
    const point = [
      '    <Point>',
      ...(w.ele === null ? [] : ['      <altitudeMode>absolute</altitudeMode>']),
      `      <coordinates>${lonLat(w, true)}</coordinates>`,
      '    </Point>',
    ];
    out.push(placemark(w.name, w.desc, point, false));
  }
  out.push('</Document>', '</kml>', '');
  return out.join('\n');
}
