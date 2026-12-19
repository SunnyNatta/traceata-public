// The XML pieces shared by the GPX reader (parse.ts), the document model (document.ts) and the writer (write.ts).
// A small tokenizer rather than DOMParser, so it runs in a Web Worker and sees huge files without a DOM tree.

export const TOKEN =
  /<!\[CDATA\[([\s\S]*?)\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!DOCTYPE[^>]*>|<(\/?)([A-Za-z_][\w:.-]*)((?:[^>"']|"[^"]*"|'[^']*')*?)(\/?)>/g;
export const ATTR = /([A-Za-z_][\w:.-]*)\s*=\s*("([^"]*)"|'([^']*)')/g;

/** Local name: the app reads GPX with namespaces processed, so `gpxx:rpt` is `rpt`. */
export const local = (name: string) => name.slice(name.indexOf(':') + 1);

export function decode(text: string): string {
  if (!text.includes('&')) return text;
  return text.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (_, e: string) => {
    if (e[0] === '#') {
      const code = e[1] === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) && code <= 0x10ffff ? String.fromCodePoint(code) : '';
    }
    return ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" } as Record<string, string>)[e];
  });
}

export function attributes(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const m of raw.matchAll(ATTR)) out[local(m[1])] = decode(m[3] ?? m[4] ?? '');
  return out;
}

/** The app's Double(String): a plain decimal number, nothing else around it. */
export function number(raw: string | undefined): number | null {
  if (raw === undefined) return null;
  const t = raw.trim();
  if (!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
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

/** Text for an element body: the five characters XML needs escaped. */
export function escapeText(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

/** Text for a double-quoted attribute value. */
export function escapeAttr(text: string): string {
  return escapeText(text).replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

export const validPosition = (lat: number, lon: number) => lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
