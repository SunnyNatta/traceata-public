// Reads a JPEG file as a list of segments, and joins segments back into a file. Nothing here decodes the picture:
// the scan data is only ever copied, byte for byte.

/** How a segment names itself in its first bytes. A segment whose start matches none of these has `id: null`. */
export const ID_JFIF = 'JFIF\0';
export const ID_EXIF = 'Exif\0\0';
export const ID_XMP = 'http://ns.adobe.com/xap/1.0/\0';
export const ID_XMP_EXTENSION = 'http://ns.adobe.com/xmp/extension/\0';
export const ID_ICC = 'ICC_PROFILE\0';
export const ID_PHOTOSHOP = 'Photoshop 3.0\0';
export const ID_ADOBE = 'Adobe';
const KNOWN_IDS = [ID_JFIF, ID_EXIF, ID_XMP, ID_XMP_EXTENSION, ID_ICC, ID_PHOTOSHOP, ID_ADOBE] as const;

export const MARKER_SOI = 0xd8;
export const MARKER_SOS = 0xda;
export const MARKER_EOI = 0xd9;
export const MARKER_APP0 = 0xe0;
export const MARKER_APP1 = 0xe1;
export const MARKER_APP2 = 0xe2;
export const MARKER_APP13 = 0xed;
export const MARKER_APP14 = 0xee;
export const MARKER_COM = 0xfe;

export type Segment = {
  marker: number;
  /** Offset of the 0xFF that starts the segment. */
  start: number;
  /** Bytes from `start` to the next segment: the marker, the length field and the payload. */
  length: number;
  id: (typeof KNOWN_IDS)[number] | null;
};

export type JpegResult =
  | {
      ok: true;
      /** Every segment before the scan, in file order. */
      segments: Segment[];
      /** Offset of the start-of-scan marker; the scan and everything after it is kept as one block. */
      scanStart: number;
    }
  | { ok: false; reason: 'not-jpeg' | 'damaged' };

const hasNoLength = (marker: number) => (marker >= 0xd0 && marker <= 0xd7) || marker === 0x01;

function idAt(bytes: Uint8Array, at: number, end: number): Segment['id'] {
  for (const id of KNOWN_IDS) {
    if (at + id.length > end) continue;
    let same = true;
    for (let i = 0; i < id.length && same; i++) same = bytes[at + i] === id.charCodeAt(i);
    if (same) return id;
  }
  return null;
}

/**
 * Walks the segments from SOI to the start of the scan. `partial` is for the head of a bigger file: running out of
 * bytes ends the list instead of being damage, so a photo whose EXIF fits in the head can be read without the rest.
 */
export function readSegments(bytes: Uint8Array, options: { partial?: boolean } = {}): JpegResult {
  if (bytes.length < 2 || bytes[0] !== 0xff || bytes[1] !== MARKER_SOI) return { ok: false, reason: 'not-jpeg' };
  const segments: Segment[] = [];
  const stop = (): JpegResult =>
    options.partial ? { ok: true, segments, scanStart: bytes.length } : { ok: false, reason: 'damaged' };
  let at = 2;
  for (;;) {
    if (at >= bytes.length) return stop();
    if (bytes[at] !== 0xff) return { ok: false, reason: 'damaged' };
    // Any number of 0xFF fill bytes may come before a marker.
    while (at + 1 < bytes.length && bytes[at + 1] === 0xff) at++;
    if (at + 1 >= bytes.length) return stop();
    const marker = bytes[at + 1];
    if (marker === MARKER_SOS) return { ok: true, segments, scanStart: at };
    if (marker === MARKER_EOI || marker === 0x00) return { ok: false, reason: 'damaged' };
    if (hasNoLength(marker)) {
      segments.push({ marker, start: at, length: 2, id: null });
      at += 2;
      continue;
    }
    if (at + 4 > bytes.length) return stop();
    const size = (bytes[at + 2] << 8) | bytes[at + 3];
    if (size < 2) return { ok: false, reason: 'damaged' };
    if (at + 2 + size > bytes.length) return stop();
    const isApp = marker >= MARKER_APP0 && marker <= 0xef;
    segments.push({ marker, start: at, length: 2 + size, id: isApp ? idAt(bytes, at + 4, at + 2 + size) : null });
    at += 2 + size;
  }
}

export type PhotoFormat = 'jpeg' | 'heic' | 'png' | 'webp' | 'gif' | 'other';

const HEIC_BRANDS = ['heic', 'heix', 'hevc', 'mif1'];
const ascii = (bytes: Uint8Array, at: number, length: number) =>
  String.fromCharCode(...bytes.subarray(at, at + length));

/** The kind of file, from its first bytes (the magic numbers), whatever its name says. */
export function sniffFormat(head: Uint8Array): PhotoFormat {
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return 'jpeg';
  if (head[0] === 0x89 && ascii(head, 1, 3) === 'PNG') return 'png';
  if (ascii(head, 0, 4) === 'GIF8') return 'gif';
  if (ascii(head, 0, 4) === 'RIFF' && ascii(head, 8, 4) === 'WEBP') return 'webp';
  if (ascii(head, 4, 4) === 'ftyp' && HEIC_BRANDS.includes(ascii(head, 8, 4))) return 'heic';
  return 'other';
}

/** The parts joined into one file. */
export function writeJpeg(parts: readonly Uint8Array[]): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.length;
  }
  return out;
}

/** An APPn segment (marker and length included) around `payload`. The payload can be at most 65,533 bytes. */
export function appSegment(marker: number, payload: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(4 + payload.length);
  out.set([0xff, marker, (payload.length + 2) >> 8, (payload.length + 2) & 0xff]);
  out.set(payload, 4);
  return out;
}
