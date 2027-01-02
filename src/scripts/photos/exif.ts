// Reads the EXIF block of a JPEG (where it was taken, when, with what, how it is turned, the embedded thumbnail),
// removes the location from a copy, and writes the minimal EXIF a "remove everything" copy needs. Pure: bytes in,
// bytes out. Every offset in a file is checked against its length, so a damaged file gives `damaged`, never a throw
// or a loop.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/photos';
import {
  appSegment,
  ID_ADOBE,
  ID_EXIF,
  ID_ICC,
  ID_JFIF,
  ID_PHOTOSHOP,
  ID_XMP,
  ID_XMP_EXTENSION,
  MARKER_APP1,
  MARKER_COM,
  MARKER_APP0,
  readSegments,
  sniffFormat,
  writeJpeg,
  type PhotoFormat,
  type Segment,
} from './jpeg';

const TYPE_SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8 };
/** Values with more entries than this are measured and bounds-checked but not decoded (maker notes, mostly). */
const MAX_DECODED = 65_536;

export const TAG = {
  make: 0x010f,
  model: 0x0110,
  orientation: 0x0112,
  dateTime: 0x0132,
  exifPointer: 0x8769,
  gpsPointer: 0x8825,
  dateTimeOriginal: 0x9003,
  dateTimeDigitized: 0x9004,
  offsetTimeOriginal: 0x9011,
  subSecTimeOriginal: 0x9291,
  thumbnailOffset: 0x0201,
  thumbnailLength: 0x0202,
} as const;
const GPS = { latRef: 0x0001, lat: 0x0002, lonRef: 0x0003, lon: 0x0004, altRef: 0x0005, alt: 0x0006 } as const;

export type ExifEntry = {
  tag: number;
  type: number;
  count: number;
  /** Where the value's bytes are, counted from the start of the TIFF header (inline values are in the entry). */
  valueOffset: number;
  byteLength: number;
  /** Numbers for numeric types (a RATIONAL is its quotient, NaN for a zero denominator), text for ASCII. */
  value: number[] | string;
};
export type Ifd = {
  /** Offset of the IFD's entry count, from the start of the TIFF header. */
  offset: number;
  entries: Map<number, ExifEntry>;
};
export type ExifData = { littleEndian: boolean; ifd0: Ifd; exif: Ifd | null; gps: Ifd | null; ifd1: Ifd | null };
export type ExifResult = { ok: true; value: ExifData } | { ok: false; reason: 'damaged' };

/** Reads the TIFF structure of an EXIF payload (the bytes after `Exif\0\0`). */
export function readExif(payload: Uint8Array): ExifResult {
  const damaged = { ok: false, reason: 'damaged' } as const;
  if (payload.length < 8) return damaged;
  const order = String.fromCharCode(payload[0], payload[1]);
  if (order !== 'II' && order !== 'MM') return damaged;
  const littleEndian = order === 'II';
  const view = new DataView(payload.buffer, payload.byteOffset, payload.byteLength);
  if (view.getUint16(2, littleEndian) !== 42) return damaged;

  const visited = new Set<number>();
  /** One IFD, or null when it is damaged or was already read (which is what a loop looks like). */
  const readIfd = (offset: number): { ifd: Ifd; next: number } | null => {
    if (visited.has(offset) || offset < 8 || offset + 2 > payload.length) return null;
    visited.add(offset);
    const count = view.getUint16(offset, littleEndian);
    const end = offset + 2 + 12 * count + 4;
    if (end > payload.length) return null;
    const entries = new Map<number, ExifEntry>();
    for (let i = 0; i < count; i++) {
      const at = offset + 2 + 12 * i;
      const type = view.getUint16(at + 2, littleEndian);
      const n = view.getUint32(at + 4, littleEndian);
      const size = TYPE_SIZE[type];
      // A type this reader doesn't know is skipped, not a reason to refuse the photo.
      const byteLength = size === undefined ? 0 : size * n;
      const valueOffset = byteLength > 4 ? view.getUint32(at + 8, littleEndian) : at + 8;
      if (valueOffset + byteLength > payload.length) return null;
      const tag = view.getUint16(at, littleEndian);
      entries.set(tag, {
        tag,
        type,
        count: n,
        valueOffset,
        byteLength,
        value:
          size === undefined || type > 10 || n > MAX_DECODED ? [] : decode(view, type, n, valueOffset, littleEndian),
      });
    }
    return { ifd: { offset, entries }, next: view.getUint32(end - 4, littleEndian) };
  };

  const first = readIfd(view.getUint32(4, littleEndian));
  if (!first) return damaged;
  const pointer = (ifd: Ifd, tag: number): Ifd | null | undefined => {
    const target = ifd.entries.get(tag)?.value;
    const offset = Array.isArray(target) ? target[0] : undefined;
    if (!offset) return null;
    return readIfd(offset)?.ifd;
  };
  const exif = pointer(first.ifd, TAG.exifPointer);
  const gps = pointer(first.ifd, TAG.gpsPointer);
  if (exif === undefined || gps === undefined) return damaged;
  let ifd1: Ifd | null = null;
  if (first.next !== 0) {
    const second = readIfd(first.next);
    if (!second) return damaged;
    ifd1 = second.ifd;
  }
  return { ok: true, value: { littleEndian, ifd0: first.ifd, exif, gps, ifd1 } };
}

function decode(view: DataView, type: number, count: number, at: number, le: boolean): number[] | string {
  if (type === 2) {
    let text = '';
    for (let i = 0; i < count; i++) {
      const code = view.getUint8(at + i);
      if (code === 0) break;
      text += String.fromCharCode(code);
    }
    return text;
  }
  const out: number[] = [];
  for (let i = 0; i < count; i++) {
    switch (type) {
      case 1:
      case 7:
        out.push(view.getUint8(at + i));
        break;
      case 6:
        out.push(view.getInt8(at + i));
        break;
      case 3:
        out.push(view.getUint16(at + 2 * i, le));
        break;
      case 8:
        out.push(view.getInt16(at + 2 * i, le));
        break;
      case 4:
        out.push(view.getUint32(at + 4 * i, le));
        break;
      case 9:
        out.push(view.getInt32(at + 4 * i, le));
        break;
      case 5: {
        const den = view.getUint32(at + 8 * i + 4, le);
        out.push(den === 0 ? NaN : view.getUint32(at + 8 * i, le) / den);
        break;
      }
      default: {
        const den = view.getInt32(at + 8 * i + 4, le);
        out.push(den === 0 ? NaN : view.getInt32(at + 8 * i, le) / den);
      }
    }
  }
  return out;
}

export type Orientation = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type PhotoLocation = { lat: number; lon: number; altitude: number | null };
export type PhotoInfo =
  | {
      ok: true;
      format: 'jpeg';
      location: PhotoLocation | null;
      /** The date as written (`2026:05:13 14:05:09`) and the offset from UTC in minutes when the camera wrote one. */
      taken: { text: string; offsetMinutes: number | null; subSecondMs?: number } | null;
      camera: string | null;
      orientation: Orientation;
      /** Where the embedded thumbnail is in the bytes given. */
      thumbnail: { start: number; length: number } | null;
    }
  | { ok: false; format: PhotoFormat; reason: 'heic' | 'unsupported' | 'damaged' };

const text = (ifd: Ifd | null | undefined, tag: number): string | null => {
  const value = ifd?.entries.get(tag)?.value;
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
};
const numbers = (ifd: Ifd | null | undefined, tag: number): number[] => {
  const value = ifd?.entries.get(tag)?.value;
  return Array.isArray(value) ? value : [];
};

function toOrientation(n: number | undefined): Orientation {
  return n !== undefined && Number.isInteger(n) && n >= 1 && n <= 8 ? (n as Orientation) : 1;
}

function degrees(parts: number[], ref: string | null, negative: string): number | null {
  if (parts.length < 3 || ref === null || (ref !== negative && ref !== (negative === 'S' ? 'N' : 'E'))) return null;
  const value = parts[0] + parts[1] / 60 + parts[2] / 3600;
  return Number.isFinite(value) ? (ref === negative ? -value : value) : null;
}

function locationOf(gps: Ifd | null): PhotoLocation | null {
  if (!gps) return null;
  const lat = degrees(numbers(gps, GPS.lat), text(gps, GPS.latRef)?.slice(0, 1).toUpperCase() ?? null, 'S');
  const lon = degrees(numbers(gps, GPS.lon), text(gps, GPS.lonRef)?.slice(0, 1).toUpperCase() ?? null, 'W');
  // Some cameras write zeros when they have no fix.
  if (lat === null || lon === null || Math.abs(lat) > 90 || Math.abs(lon) > 180 || (lat === 0 && lon === 0))
    return null;
  const alt = numbers(gps, GPS.alt)[0];
  const below = numbers(gps, GPS.altRef)[0] === 1;
  return { lat, lon, altitude: alt === undefined || !Number.isFinite(alt) ? null : below ? -alt : alt };
}

function offsetMinutes(value: string | null): number | null {
  const match = value ? /^([+-])(\d\d):(\d\d)$/.exec(value) : null;
  if (!match) return null;
  const minutes = Number(match[2]) * 60 + Number(match[3]);
  return match[1] === '-' ? -minutes : minutes;
}

/** SubSecTimeOriginal is the digits after the decimal point of the second (`250` is a quarter of a second). */
function subSecondMs(value: string | null): number | null {
  if (value === null || !/^\d{1,9}$/.test(value)) return null;
  return Math.round(Number(`0.${value}`) * 1000);
}

function cameraOf(ifd0: Ifd): string | null {
  const make = text(ifd0, TAG.make);
  const model = text(ifd0, TAG.model);
  if (make && model) return model.toLowerCase().startsWith(make.toLowerCase()) ? model : `${make} ${model}`;
  return model ?? make;
}

/** The first Exif segment, with its payload (after `Exif\0\0`) as a view into `bytes`. */
function exifPayload(bytes: Uint8Array, segments: Segment[]): { segment: Segment; payload: Uint8Array } | null {
  const segment = segments.find((s) => s.marker === MARKER_APP1 && s.id === ID_EXIF);
  if (!segment) return null;
  return { segment, payload: bytes.subarray(segment.start + 4 + ID_EXIF.length, segment.start + segment.length) };
}

/** The date as written, with the offset and sub-seconds only when it is DateTimeOriginal (`exif` is null otherwise). */
function takenOf(written: string, original: Ifd | null): NonNullable<Extract<PhotoInfo, { ok: true }>['taken']> {
  const offset = original ? offsetMinutes(text(original, TAG.offsetTimeOriginal)) : null;
  const ms = original ? subSecondMs(text(original, TAG.subSecTimeOriginal)) : null;
  return ms === null
    ? { text: written, offsetMinutes: offset }
    : { text: written, offsetMinutes: offset, subSecondMs: ms };
}

/**
 * What a photo says about itself. Pass `partial` when `bytes` is only the start of a bigger file. A format other
 * than JPEG, or a JPEG that can't be read, gives the reason a row can show.
 */
export function photoInfo(bytes: Uint8Array, options: { partial?: boolean } = {}): PhotoInfo {
  const format = sniffFormat(bytes);
  if (format !== 'jpeg') return { ok: false, format, reason: format === 'heic' ? 'heic' : 'unsupported' };
  const damaged = { ok: false, format, reason: 'damaged' } as const;
  const parsed = readSegments(bytes, options);
  if (!parsed.ok) return damaged;
  const found = exifPayload(bytes, parsed.segments);
  if (!found) {
    return { ok: true, format, location: null, taken: null, camera: null, orientation: 1, thumbnail: null };
  }
  const read = readExif(found.payload);
  if (!read.ok) return damaged;
  const { ifd0, exif, gps, ifd1 } = read.value;

  const original = text(exif, TAG.dateTimeOriginal);
  const written = original ?? text(exif, TAG.dateTimeDigitized) ?? text(ifd0, TAG.dateTime);
  const tiffStart = found.segment.start + 4 + ID_EXIF.length;
  const thumbAt = numbers(ifd1, TAG.thumbnailOffset)[0];
  const thumbLength = numbers(ifd1, TAG.thumbnailLength)[0];
  const thumbStart = thumbAt === undefined ? 0 : tiffStart + thumbAt;
  const hasThumbnail =
    thumbAt !== undefined &&
    thumbLength !== undefined &&
    thumbLength > 4 &&
    thumbStart + thumbLength <= tiffStart + found.payload.length &&
    bytes[thumbStart] === 0xff &&
    bytes[thumbStart + 1] === 0xd8;
  return {
    ok: true,
    format,
    location: locationOf(gps),
    taken: written ? takenOf(written, original !== null ? exif : null) : null,
    camera: cameraOf(ifd0),
    orientation: toOrientation(numbers(ifd0, TAG.orientation)[0]),
    thumbnail: hasThumbnail ? { start: thumbStart, length: thumbLength } : null,
  };
}

export type CleanResult = { ok: true; bytes: Uint8Array<ArrayBuffer> } | { ok: false; reason: 'not-jpeg' | 'damaged' };

const isXmp = (s: Segment) => s.marker === MARKER_APP1 && (s.id === ID_XMP || s.id === ID_XMP_EXTENSION);
const isIptc = (s: Segment) => s.marker === 0xed && s.id === ID_PHOTOSHOP;

/**
 * A copy with the GPS IFD zeroed in place (its table and every value it pointed to, so no other offset moves) and
 * the XMP and Photoshop (IPTC) blocks removed. The pointer to the now empty GPS IFD stays: an empty IFD is valid.
 * Everything else, the picture included, is byte-identical.
 */
export function stripGps(bytes: Uint8Array): CleanResult {
  const parsed = readSegments(bytes);
  if (!parsed.ok) return parsed;
  const copy = bytes.slice();
  for (const segment of parsed.segments) {
    if (segment.marker !== MARKER_APP1 || segment.id !== ID_EXIF) continue;
    const payload = copy.subarray(segment.start + 4 + ID_EXIF.length, segment.start + segment.length);
    const read = readExif(payload);
    if (!read.ok) return read;
    const gps = read.value.gps;
    if (!gps) continue;
    for (const entry of gps.entries.values()) {
      if (entry.byteLength > 4) payload.fill(0, entry.valueOffset, entry.valueOffset + entry.byteLength);
    }
    payload.fill(0, gps.offset, gps.offset + 2 + 12 * gps.entries.size + 4);
  }
  const parts: Uint8Array[] = [];
  let from = 0;
  for (const segment of parsed.segments.filter((s) => isXmp(s) || isIptc(s))) {
    parts.push(copy.subarray(from, segment.start));
    from = segment.start + segment.length;
  }
  parts.push(copy.subarray(from));
  return { ok: true, bytes: writeJpeg(parts) };
}

/**
 * A copy that keeps only what the picture needs to look the same: JFIF, the colour profile, the Adobe colour
 * marker, the orientation (as the only entry of a new EXIF block, and only when it is not 1) and then everything
 * from the frame header on, byte for byte.
 */
export function stripAll(bytes: Uint8Array): CleanResult {
  const parsed = readSegments(bytes);
  if (!parsed.ok) return parsed;
  const slice = (s: Segment) => bytes.subarray(s.start, s.start + s.length);
  const found = exifPayload(bytes, parsed.segments);
  let orientation: Orientation = 1;
  let littleEndian = false;
  if (found) {
    const read = readExif(found.payload);
    if (!read.ok) return read;
    orientation = toOrientation(numbers(read.value.ifd0, TAG.orientation)[0]);
    littleEndian = read.value.littleEndian;
  }
  const headers = (s: Segment) => (s.marker >= MARKER_APP0 && s.marker <= 0xef ? true : s.marker === MARKER_COM);
  const firstOther = parsed.segments.find((s) => !headers(s));
  const jfif = parsed.segments.find((s) => s.marker === MARKER_APP0 && s.id === ID_JFIF);
  const adobe = parsed.segments.find((s) => s.marker === 0xee && s.id === ID_ADOBE);
  const parts: Uint8Array[] = [Uint8Array.of(0xff, 0xd8)];
  if (jfif) parts.push(slice(jfif));
  for (const s of parsed.segments) if (s.marker === 0xe2 && s.id === ID_ICC) parts.push(slice(s));
  if (adobe) parts.push(slice(adobe));
  if (orientation !== 1) parts.push(appSegment(MARKER_APP1, minimalExif(orientation, littleEndian)));
  parts.push(bytes.subarray(firstOther?.start ?? parsed.scanStart));
  return { ok: true, bytes: writeJpeg(parts) };
}

/** An EXIF APP1 payload (`Exif\0\0`, a TIFF header and an IFD0 whose only entry is the orientation). */
export function minimalExif(orientation: Orientation, littleEndian: boolean): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(6 + 8 + 2 + 12 + 4);
  out.set(new TextEncoder().encode(ID_EXIF));
  out.set(littleEndian ? [0x49, 0x49] : [0x4d, 0x4d], 6);
  const view = new DataView(out.buffer);
  const at = 6;
  view.setUint16(at + 2, 42, littleEndian);
  view.setUint32(at + 4, 8, littleEndian);
  view.setUint16(at + 8, 1, littleEndian);
  view.setUint16(at + 10, TAG.orientation, littleEndian);
  view.setUint16(at + 12, 3, littleEndian);
  view.setUint32(at + 14, 1, littleEndian);
  view.setUint16(at + 18, orientation, littleEndian);
  return out;
}

const TRANSFORMS: Record<Orientation, string> = {
  1: 'none',
  2: 'scaleX(-1)',
  3: 'rotate(180deg)',
  4: 'scaleY(-1)',
  // 5 is a transpose and 7 an anti-transpose; CSS applies the right-hand function first.
  5: 'rotate(-90deg) scaleX(-1)',
  6: 'rotate(90deg)',
  7: 'rotate(90deg) scaleX(-1)',
  8: 'rotate(-90deg)',
};

/** The CSS `transform` that turns an unrotated picture the way its EXIF orientation says. */
export function orientationTransform(orientation: Orientation): string {
  return TRANSFORMS[orientation];
}

/** `48.85837° N, 2.29448° E`: five decimals, a hemisphere letter instead of a sign. */
export function formatCoordinate(lat: number, lon: number, locale: string): string {
  const format = new Intl.NumberFormat(locale, { minimumFractionDigits: 5, maximumFractionDigits: 5 });
  const { coordinate, hemisphere } = ui.messages;
  return fill(coordinate, {
    lat: format.format(Math.abs(lat)),
    ns: lat < 0 ? hemisphere.south : hemisphere.north,
    lon: format.format(Math.abs(lon)),
    ew: lon < 0 ? hemisphere.west : hemisphere.east,
  });
}
