// Builds JPEG test photos from a plain base JPEG: EXIF (both byte orders), GPS, XMP, IPTC, ICC, thumbnails and
// broken variants. Self-contained on purpose (no imports from src/), so the readers under test never check their
// own output against themselves. Also used by tests/fixtures/photos/make.mjs to write the e2e fixtures.

export type Entry = { tag: number; type: number; value: number[] | string };

export type TiffSpec = {
  littleEndian?: boolean;
  ifd0?: Entry[];
  exif?: Entry[];
  gps?: Entry[];
  ifd1?: Entry[];
  /** JPEG bytes stored after the tables and pointed at by IFD1's 0x0201 and 0x0202. */
  thumbnail?: Uint8Array;
  /** IFD0's next-IFD offset points at IFD0 itself. */
  loop?: boolean;
};

const SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8 };
export const BYTE = 1;
export const ASCII = 2;
export const SHORT = 3;
export const LONG = 4;
export const RATIONAL = 5;
export const UNDEFINED = 7;

const ascii = (tag: number, text: string): Entry => ({ tag, type: ASCII, value: text });
const short = (tag: number, n: number): Entry => ({ tag, type: SHORT, value: [n] });
/** A rational triple from degrees, minutes, seconds as [numerator, denominator] pairs, flattened. */
export const dms = (tag: number, d: number, m: number, s1000: number): Entry => ({
  tag,
  type: RATIONAL,
  value: [d, 1, m, 1, s1000, 1000],
});

/** Entries for a GPS IFD: 48°51'30.12" N, 2°17'40.18" E at 35 m (Paris), or the southern/western mirror. */
export function gpsEntries(opts: { south?: boolean; west?: boolean; belowSea?: boolean; altitude?: number }): Entry[] {
  return [
    ascii(0x0001, opts.south ? 'S' : 'N'),
    dms(0x0002, 48, 51, 30120),
    ascii(0x0003, opts.west ? 'W' : 'E'),
    dms(0x0004, 2, 17, 40180),
    { tag: 0x0005, type: BYTE, value: [opts.belowSea ? 1 : 0] },
    { tag: 0x0006, type: RATIONAL, value: [(opts.altitude ?? 35) * 10, 10] },
  ];
}

export function buildTiff(spec: TiffSpec): Uint8Array {
  const le = spec.littleEndian ?? false;
  const ifd0 = [...(spec.ifd0 ?? [])];
  const exifPointer: Entry = { tag: 0x8769, type: LONG, value: [0] };
  const gpsPointer: Entry = { tag: 0x8825, type: LONG, value: [0] };
  if (spec.exif) ifd0.push(exifPointer);
  if (spec.gps) ifd0.push(gpsPointer);
  const thumbOffset: Entry = { tag: 0x0201, type: LONG, value: [0] };
  const thumbLength: Entry = { tag: 0x0202, type: LONG, value: [spec.thumbnail?.length ?? 0] };
  const ifd1 =
    spec.ifd1 || spec.thumbnail ? [...(spec.ifd1 ?? []), ...(spec.thumbnail ? [thumbOffset, thumbLength] : [])] : null;

  const sorted = (entries: Entry[]) => entries.toSorted((a, b) => a.tag - b.tag);
  const tables: { key: string; entries: Entry[] }[] = [{ key: 'ifd0', entries: sorted(ifd0) }];
  if (spec.exif) tables.push({ key: 'exif', entries: sorted(spec.exif) });
  if (spec.gps) tables.push({ key: 'gps', entries: sorted(spec.gps) });
  if (ifd1) tables.push({ key: 'ifd1', entries: sorted(ifd1) });

  const offsets = new Map<string, number>();
  let cursor = 8;
  for (const t of tables) {
    offsets.set(t.key, cursor);
    cursor += 2 + 12 * t.entries.length + 4;
  }
  exifPointer.value = [offsets.get('exif') ?? 0];
  gpsPointer.value = [offsets.get('gps') ?? 0];

  const out: number[] = [];
  const view = (n: number) => new DataView(new ArrayBuffer(n));
  const push = (dv: DataView) => out.push(...new Uint8Array(dv.buffer));
  const u16 = (n: number) => {
    const dv = view(2);
    dv.setUint16(0, n, le);
    push(dv);
  };
  const u32 = (n: number) => {
    const dv = view(4);
    dv.setUint32(0, n, le);
    push(dv);
  };
  out.push(...(le ? [0x49, 0x49] : [0x4d, 0x4d]));
  u16(42);
  u32(8);

  const data: number[] = [];
  const dataStart = cursor;
  const place = (bytes: number[]): number => {
    const at = dataStart + data.length;
    data.push(...bytes);
    if (data.length % 2) data.push(0);
    return at;
  };
  if (spec.thumbnail) thumbOffset.value = [place([...spec.thumbnail])];

  const encode = (e: Entry): number[] => {
    const dv = (n: number) => view(n);
    if (typeof e.value === 'string') return [...new TextEncoder().encode(`${e.value}\0`)];
    const size = SIZE[e.type] ?? 1;
    const bytes: number[] = [];
    const per = e.type === 5 || e.type === 10 ? 4 : size;
    for (const v of e.value) {
      const d = dv(per);
      if (per === 1) d.setUint8(0, v);
      else if (per === 2) d.setUint16(0, v, le);
      else d.setUint32(0, v, le);
      bytes.push(...new Uint8Array(d.buffer));
    }
    return bytes;
  };

  tables.forEach((t) => {
    u16(t.entries.length);
    for (const e of t.entries) {
      const bytes = encode(e);
      const count = bytes.length / (SIZE[e.type] ?? 1);
      u16(e.tag);
      u16(e.type);
      u32(count);
      if (bytes.length <= 4) out.push(...bytes, ...new Array<number>(4 - bytes.length).fill(0));
      else u32(place(bytes));
    }
    u32(t.key === 'ifd0' ? (spec.loop ? 8 : (offsets.get('ifd1') ?? 0)) : 0);
  });
  return Uint8Array.from([...out, ...data]);
}

const concat = (...parts: Uint8Array[]): Uint8Array => {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
};
const text = (s: string) => new TextEncoder().encode(s);

/** An APPn or COM segment: marker, 2-byte length (counting itself), payload. */
export function segment(marker: number, payload: Uint8Array): Uint8Array {
  const out = new Uint8Array(4 + payload.length);
  out.set([0xff, marker, (payload.length + 2) >> 8, (payload.length + 2) & 255]);
  out.set(payload, 4);
  return out;
}

export const exifSegment = (tiff: Uint8Array) => segment(0xe1, concat(text('Exif\0\0'), tiff));
export const xmpSegment = (xml: string) => segment(0xe1, text(`http://ns.adobe.com/xap/1.0/\0${xml}`));
export const iptcSegment = (city: string) =>
  segment(
    0xed,
    concat(
      text('Photoshop 3.0\0'),
      text('8BIM'),
      Uint8Array.of(0x04, 0x04, 0, 0, 0, 0, 0, city.length + 5),
      text(city),
    ),
  );
export const iccSegment = (description: string) =>
  segment(0xe2, concat(text('ICC_PROFILE\0'), Uint8Array.of(1, 1), text(`desc:${description}`)));
export const comSegment = (comment: string) => segment(0xfe, text(comment));
export const adobeSegment = () => segment(0xee, concat(text('Adobe'), Uint8Array.of(0, 100, 0, 0, 0, 0, 1)));
export const jfifSegment = () => segment(0xe0, concat(text('JFIF\0'), Uint8Array.of(1, 1, 0, 0, 72, 0, 72, 0, 0)));

/** The base JPEG's quantisation tables, frame, Huffman tables and scan: everything after its APP and COM segments. */
export function imageData(base: Uint8Array): Uint8Array {
  let at = 2;
  while (base[at] === 0xff && ((base[at + 1] >= 0xe0 && base[at + 1] <= 0xef) || base[at + 1] === 0xfe)) {
    at += 2 + ((base[at + 2] << 8) | base[at + 3]);
  }
  return base.subarray(at);
}

/** SOI, the given segments in order, then the base photo's image data. */
export function jpegWith(base: Uint8Array, segments: Uint8Array[]): Uint8Array {
  return concat(Uint8Array.of(0xff, 0xd8), ...segments, imageData(base));
}

/** A photo with a JFIF header and the given EXIF and extra segments. */
export function photo(base: Uint8Array, spec: TiffSpec | null, extra: Uint8Array[] = []): Uint8Array {
  return jpegWith(base, [jfifSegment(), ...(spec ? [exifSegment(buildTiff(spec))] : []), ...extra]);
}

export const DEFAULT_IFD0: Entry[] = [
  ascii(0x010f, 'Apple'),
  ascii(0x0110, 'iPhone 15 Pro'),
  short(0x0112, 1),
  ascii(0x0132, '2026:05:13 09:00:00'),
];
export const DEFAULT_EXIF: Entry[] = [
  ascii(0x9003, '2026:05:13 14:05:09'),
  ascii(0x9004, '2026:05:13 14:05:10'),
  ascii(0x9011, '+02:00'),
];
export { ascii, short };
