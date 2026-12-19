// Writes a GpxDoc as GPX 1.1. Text and attributes are escaped; the unknown children kept in `extra` go back
// verbatim, so a file keeps its extensions and namespaces through an edit. Pure; runs in the worker.
import type { DocPoint, GpxDoc } from './document';
import { escapeAttr, escapeText } from './xml';

const NS = 'http://www.topografix.com/GPX/1/1';
const BOUNDS = /<(?:[\w.-]+:)?bounds\b[^>]*?\/>|<(?:[\w.-]+:)?bounds\b[^>]*>[\s\S]*?<\/(?:[\w.-]+:)?bounds>/;

/** A coordinate as a file format wants it: at most 7 decimals, no trailing zeros (not display, so no `Intl`). */
const coordinate = (n: number) => Number(n.toFixed(7)).toString();

function pointXml(tag: string, p: DocPoint, indent: string): string {
  const inner = indent + '  ';
  const lines: string[] = [];
  if (p.ele !== null || p.eleText !== null) {
    const text = p.eleText ?? (p.ele === null ? null : p.ele.toFixed(2));
    if (text !== null) lines.push(`${inner}<ele>${escapeText(text)}</ele>`);
  }
  const time = p.timeText ?? (p.time === null ? null : new Date(p.time).toISOString());
  if (time !== null) lines.push(`${inner}<time>${escapeText(time)}</time>`);
  if (p.name !== null) lines.push(`${inner}<name>${escapeText(p.name)}</name>`);
  if (p.desc !== null) lines.push(`${inner}<desc>${escapeText(p.desc)}</desc>`);
  if (p.extra) lines.push(`${inner}${p.extra}`);
  const open = `${indent}<${tag} lat="${coordinate(p.lat)}" lon="${coordinate(p.lon)}"`;
  return lines.length === 0 ? `${open}/>` : `${open}>\n${lines.join('\n')}\n${indent}</${tag}>`;
}

const textTag = (tag: string, value: string | null, indent: string) =>
  value === null ? [] : [`${indent}<${tag}>${escapeText(value)}</${tag}>`];

/** The bounds of every point in the document, or null when it has none. */
function boundsOf(doc: GpxDoc): [number, number, number, number] | null {
  let minLat = Infinity;
  let minLon = Infinity;
  let maxLat = -Infinity;
  let maxLon = -Infinity;
  const see = (p: DocPoint) => {
    minLat = Math.min(minLat, p.lat);
    maxLat = Math.max(maxLat, p.lat);
    minLon = Math.min(minLon, p.lon);
    maxLon = Math.max(maxLon, p.lon);
  };
  for (const t of doc.tracks) for (const s of t.segments) s.points.forEach(see);
  for (const r of doc.routes) r.points.forEach(see);
  doc.waypoints.forEach(see);
  return Number.isFinite(minLat) ? [minLat, minLon, maxLat, maxLon] : null;
}

/** A `<bounds/>` element around every point of the document, or null when it has none. */
export function boundsElement(doc: GpxDoc): string | null {
  const b = boundsOf(doc);
  return b
    ? `<bounds minlat="${coordinate(b[0])}" minlon="${coordinate(b[1])}" maxlat="${coordinate(b[2])}" maxlon="${coordinate(b[3])}"/>`
    : null;
}

function metadataXml(doc: GpxDoc): string[] {
  const raw = doc.metadata.raw;
  if (!raw) return [];
  const bounds = doc.metadata.hasBounds ? boundsElement(doc) : null;
  return [`  ${bounds ? raw.replace(BOUNDS, bounds) : raw}`];
}

export function writeGpx(doc: GpxDoc, options: { creator: string }): string {
  const extraAttributes = doc.rootAttributes
    .filter(([name]) => name !== 'xmlns')
    .map(([name, value]) => ` ${name}="${escapeAttr(value)}"`)
    .join('');
  const out: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<gpx version="1.1" creator="${escapeAttr(options.creator)}" xmlns="${NS}"${extraAttributes}>`,
    ...metadataXml(doc),
    ...doc.waypoints.map((p) => pointXml('wpt', p, '  ')),
  ];
  for (const r of doc.routes) {
    out.push('  <rte>', ...textTag('name', r.name, '    '));
    if (r.extra) out.push(`    ${r.extra}`);
    for (const p of r.points) out.push(pointXml('rtept', p, '    '));
    out.push('  </rte>');
  }
  for (const t of doc.tracks) {
    const segments = t.segments.filter((s) => s.points.length > 0);
    if (segments.length === 0) continue;
    out.push('  <trk>', ...textTag('name', t.name, '    '), ...textTag('desc', t.desc, '    '));
    out.push(...textTag('type', t.type, '    '));
    if (t.extra) out.push(`    ${t.extra}`);
    for (const s of segments) {
      out.push('    <trkseg>');
      if (s.extra) out.push(`      ${s.extra}`);
      // A loop, not push(...points): spreading hundreds of thousands of values overflows the call stack.
      for (const p of s.points) out.push(pointXml('trkpt', p, '      '));
      out.push('    </trkseg>');
    }
    out.push('  </trk>');
  }
  if (doc.extra) out.push(`  ${doc.extra}`);
  out.push('</gpx>', '');
  return out.join('\n');
}
