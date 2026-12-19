// Writes a position into a JPEG's EXIF without moving any existing data. Exif IFDs, maker notes and thumbnails
// point at absolute offsets in the TIFF block, so nothing is rewritten in place: a copy of IFD0 (with the GPS
// pointer added or replaced) and a new GPS IFD are appended to the block, and the TIFF header's IFD0 offset is
// pointed at the copy. The old IFD0 and GPS bytes stay, unreferenced, which is valid TIFF. The picture is never
// touched. Pure: bytes in, bytes out.
import { readExif, TAG } from './exif';
import { appSegment, ID_EXIF, MARKER_APP0, MARKER_APP1, readSegments, writeJpeg, type Segment } from './jpeg';

/** Where and when a photo was taken. `ele` is metres (negative below sea level), null when the track has none. */
export type GpsPosition = { lat: number; lon: number; ele: number | null; utcMs: number };

export type WriteGpsResult =
  { ok: true; bytes: Uint8Array<ArrayBuffer> } | { ok: false; reason: 'too-big' | 'damaged' | 'not-jpeg' };

/** The most an APP1 payload (`Exif\0\0` and the TIFF block) can hold: the 2-byte length counts itself. */
export const MAX_APP1_PAYLOAD = 65_533;

const TYPE_BYTE = 1;
const TYPE_ASCII = 2;
const TYPE_LONG = 4;
const TYPE_RATIONAL = 5;
const ENTRY = 12;
const IFD_OVERHEAD = 2 + 4;

const GPS_TAG = {
  version: 0x0000,
  latRef: 0x0001,
  lat: 0x0002,
  lonRef: 0x0003,
  lon: 0x0004,
  altRef: 0x0005,
  alt: 0x0006,
  time: 0x0007,
  datum: 0x0012,
  date: 0x001d,
} as const;

const twoDigits = new Intl.NumberFormat('en', { minimumIntegerDigits: 2, useGrouping: false });
const fourDigits = new Intl.NumberFormat('en', { minimumIntegerDigits: 4, useGrouping: false });

/**
 * Degrees, minutes and seconds (in ten-thousandths of a second) of the size of `value`; the hemisphere is the
 * caller's. Seconds that round up to 60 carry into the minute, and 60 minutes into the degree.
 */
export function toDms(value: number): { degrees: number; minutes: number; seconds10000: number } {
  const total = Math.abs(value);
  let degrees = Math.floor(total);
  const minutesExact = (total - degrees) * 60;
  let minutes = Math.floor(minutesExact);
  let seconds10000 = Math.round((minutesExact - minutes) * 600_000);
  if (seconds10000 >= 600_000) {
    seconds10000 = 0;
    minutes++;
  }
  if (minutes >= 60) {
    minutes = 0;
    degrees++;
  }
  return { degrees, minutes, seconds10000 };
}

type NewEntry = { tag: number; type: number; count: number; bytes: Uint8Array };

/** Writes numbers in the file's byte order. */
function encoder(littleEndian: boolean) {
  const u16 = (n: number) => {
    const out = new Uint8Array(2);
    new DataView(out.buffer).setUint16(0, n, littleEndian);
    return out;
  };
  const u32 = (n: number) => {
    const out = new Uint8Array(4);
    new DataView(out.buffer).setUint32(0, n, littleEndian);
    return out;
  };
  const rationals = (pairs: readonly (readonly [number, number])[]) => {
    const out = new Uint8Array(pairs.length * 8);
    const view = new DataView(out.buffer);
    pairs.forEach(([numerator, denominator], i) => {
      view.setUint32(i * 8, numerator, littleEndian);
      view.setUint32(i * 8 + 4, denominator, littleEndian);
    });
    return out;
  };
  return { u16, u32, rationals };
}

const text = (value: string): Uint8Array => new TextEncoder().encode(`${value}\0`);
const pad2 = (n: number) => n + (n % 2);

/** The GPS IFD for a position, at `at` in the TIFF block: its table, then the values that don't fit in an entry. */
function gpsIfd(position: GpsPosition, littleEndian: boolean, at: number): Uint8Array {
  const { u16, u32, rationals } = encoder(littleEndian);
  const dms = (value: number) => {
    const { degrees, minutes, seconds10000 } = toDms(value);
    return rationals([
      [degrees, 1],
      [minutes, 1],
      [seconds10000, 10_000],
    ]);
  };
  const when = new Date(position.utcMs);
  const entries: NewEntry[] = [
    { tag: GPS_TAG.version, type: TYPE_BYTE, count: 4, bytes: Uint8Array.of(2, 3, 0, 0) },
    { tag: GPS_TAG.latRef, type: TYPE_ASCII, count: 2, bytes: text(position.lat < 0 ? 'S' : 'N') },
    { tag: GPS_TAG.lat, type: TYPE_RATIONAL, count: 3, bytes: dms(position.lat) },
    { tag: GPS_TAG.lonRef, type: TYPE_ASCII, count: 2, bytes: text(position.lon < 0 ? 'W' : 'E') },
    { tag: GPS_TAG.lon, type: TYPE_RATIONAL, count: 3, bytes: dms(position.lon) },
  ];
  if (position.ele !== null) {
    entries.push(
      { tag: GPS_TAG.altRef, type: TYPE_BYTE, count: 1, bytes: Uint8Array.of(position.ele < 0 ? 1 : 0) },
      {
        tag: GPS_TAG.alt,
        type: TYPE_RATIONAL,
        count: 1,
        bytes: rationals([[Math.round(Math.abs(position.ele) * 100), 100]]),
      },
    );
  }
  const seconds = when.getUTCSeconds() * 1000 + when.getUTCMilliseconds();
  const datum = text('WGS-84');
  const date = text(
    `${fourDigits.format(when.getUTCFullYear())}:${twoDigits.format(when.getUTCMonth() + 1)}:${twoDigits.format(when.getUTCDate())}`,
  );
  entries.push(
    {
      tag: GPS_TAG.time,
      type: TYPE_RATIONAL,
      count: 3,
      bytes: rationals([
        [when.getUTCHours(), 1],
        [when.getUTCMinutes(), 1],
        [seconds, 1000],
      ]),
    },
    { tag: GPS_TAG.datum, type: TYPE_ASCII, count: datum.length, bytes: datum },
    { tag: GPS_TAG.date, type: TYPE_ASCII, count: date.length, bytes: date },
  );
  entries.sort((a, b) => a.tag - b.tag);

  const tableLength = 2 + ENTRY * entries.length + 4;
  const out: Uint8Array[] = [u16(entries.length)];
  const values: Uint8Array[] = [];
  let valueAt = at + tableLength;
  for (const entry of entries) {
    out.push(u16(entry.tag), u16(entry.type), u32(entry.count));
    if (entry.bytes.length <= 4) {
      const inline = new Uint8Array(4);
      inline.set(entry.bytes);
      out.push(inline);
    } else {
      out.push(u32(valueAt));
      const padded = new Uint8Array(pad2(entry.bytes.length));
      padded.set(entry.bytes);
      values.push(padded);
      valueAt += padded.length;
    }
  }
  out.push(u32(0), ...values);
  return writeJpeg(out);
}

/** The Exif APP1 payload that gives a photo with no EXIF a position: a TIFF header, IFD0 with the pointer, the GPS IFD. */
function freshExif(position: GpsPosition): Uint8Array<ArrayBuffer> {
  const { u16, u32 } = encoder(false);
  const gpsAt = 8 + 2 + ENTRY + 4;
  return writeJpeg([
    text('Exif').subarray(0, 4),
    Uint8Array.of(0, 0),
    Uint8Array.of(0x4d, 0x4d, 0, 42),
    u32(8),
    u16(1),
    u16(TAG.gpsPointer),
    u16(TYPE_LONG),
    u32(1),
    u32(gpsAt),
    u32(0),
    gpsIfd(position, false, gpsAt),
  ]);
}

/** The Exif APP1 payload with the position added to (or replacing the one in) `tiff`. Null when the TIFF is damaged. */
function extendedExif(tiff: Uint8Array, position: GpsPosition): Uint8Array<ArrayBuffer> | null {
  const read = readExif(tiff);
  if (!read.ok) return null;
  const { littleEndian, ifd0 } = read.value;
  const { u16, u32 } = encoder(littleEndian);
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength);
  const count = view.getUint16(ifd0.offset, littleEndian);
  const next = view.getUint32(ifd0.offset + 2 + ENTRY * count, littleEndian);

  const ifd0At = pad2(tiff.length);
  const copyLength = IFD_OVERHEAD + ENTRY * (count + (ifd0.entries.has(TAG.gpsPointer) ? 0 : 1));
  const gpsAt = ifd0At + copyLength;

  const pointer = writeJpeg([u16(TAG.gpsPointer), u16(TYPE_LONG), u32(1), u32(gpsAt)]);
  const rows: { tag: number; bytes: Uint8Array }[] = [{ tag: TAG.gpsPointer, bytes: pointer }];
  for (let i = 0; i < count; i++) {
    const at = ifd0.offset + 2 + ENTRY * i;
    const tag = view.getUint16(at, littleEndian);
    if (tag !== TAG.gpsPointer) rows.push({ tag, bytes: tiff.subarray(at, at + ENTRY) });
  }
  rows.sort((a, b) => a.tag - b.tag);

  const header = tiff.slice();
  header.set(u32(ifd0At), 4);
  return writeJpeg([
    text('Exif').subarray(0, 4),
    Uint8Array.of(0, 0),
    header,
    new Uint8Array(ifd0At - tiff.length),
    u16(rows.length),
    ...rows.map((row) => row.bytes),
    u32(next),
    gpsIfd(position, littleEndian, gpsAt),
  ]);
}

/**
 * A copy of the photo with `position` in its EXIF GPS block. Everything else stays byte for byte, except the TIFF
 * header's IFD0 offset, the appended IFD0 copy and GPS IFD, and the APP1 length. `too-big` when the Exif block would
 * pass {@link MAX_APP1_PAYLOAD}; `damaged` when the JPEG or its EXIF can't be read. The position must be a real one.
 */
export function writeGps(bytes: Uint8Array, position: GpsPosition): WriteGpsResult {
  const parsed = readSegments(bytes);
  if (!parsed.ok) return parsed;
  const exif: Segment | undefined = parsed.segments.find((s) => s.marker === MARKER_APP1 && s.id === ID_EXIF);
  let payload: Uint8Array<ArrayBuffer> | null;
  let from: number;
  let to: number;
  if (exif) {
    from = exif.start;
    to = exif.start + exif.length;
    payload = extendedExif(bytes.subarray(from + 4 + ID_EXIF.length, to), position);
  } else {
    const first = parsed.segments[0];
    from = to = first?.marker === MARKER_APP0 ? first.start + first.length : 2;
    payload = freshExif(position);
  }
  if (!payload) return { ok: false, reason: 'damaged' };
  if (payload.length > MAX_APP1_PAYLOAD) return { ok: false, reason: 'too-big' };
  return {
    ok: true,
    bytes: writeJpeg([bytes.subarray(0, from), appSegment(MARKER_APP1, payload), bytes.subarray(to)]),
  };
}
