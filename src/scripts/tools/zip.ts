// A ZIP writer for stored (uncompressed) entries, written here so the site needs no dependency. No data
// descriptors and no ZIP64: every size is known up front, and a typed error says when an archive would not fit.
// Pure; runs on the main thread or in a worker.

export type ZipInput = { name: string; data: Uint8Array<ArrayBuffer>; modified: Date };

/** The most entries a ZIP without ZIP64 can list. */
export const MAX_ENTRIES = 0xffff;
const MAX_BYTES = 0xffff_ffff;

export class ZipError extends Error {
  constructor(readonly reason: 'too-many-entries' | 'too-big') {
    super(reason);
    this.name = 'ZipError';
  }
}

const TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

/** CRC-32 (the ZIP and PNG polynomial, 0xEDB88320) as an unsigned number. */
export function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

/** DOS time and date of a local date; before 1980 (the DOS epoch) it clamps to 1980-01-01 00:00. */
function dosStamp(date: Date): { time: number; date: number } {
  if (date.getFullYear() < 1980) return { time: 0, date: (1 << 5) | 1 };
  return {
    time: (date.getHours() << 11) | (date.getMinutes() << 5) | (date.getSeconds() >> 1),
    date: ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate(),
  };
}

const UTF8_FLAG = 0x0800;
const VERSION = 20;

/** The pieces of an archive of stored entries, in order. Throws `ZipError` above 65,535 entries or 4 GiB. */
export function zipParts(entries: readonly ZipInput[]): Uint8Array<ArrayBuffer>[] {
  if (entries.length > MAX_ENTRIES) throw new ZipError('too-many-entries');
  const encoder = new TextEncoder();
  const names = entries.map((e) => encoder.encode(e.name));
  // The size check comes first: no checksum is worth computing for an archive that cannot be written.
  const total = entries.reduce((n, e, i) => n + 30 + names[i].length + e.data.byteLength + 46 + names[i].length, 22);
  if (total > MAX_BYTES || entries.some((e) => e.data.byteLength > MAX_BYTES)) throw new ZipError('too-big');

  const parts: Uint8Array<ArrayBuffer>[] = [];
  const central: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  entries.forEach((entry, i) => {
    const name = names[i];
    const stamp = dosStamp(entry.modified);
    const crc = crc32(entry.data);
    const size = entry.data.byteLength;

    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 0x04034b50, true);
    local.setUint16(4, VERSION, true);
    local.setUint16(6, UTF8_FLAG, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, stamp.time, true);
    local.setUint16(12, stamp.date, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, size, true);
    local.setUint32(22, size, true);
    local.setUint16(26, name.length, true);
    local.setUint16(28, 0, true);
    parts.push(new Uint8Array(local.buffer), name, entry.data);

    const head = new DataView(new ArrayBuffer(46));
    head.setUint32(0, 0x02014b50, true);
    head.setUint16(4, VERSION, true);
    head.setUint16(6, VERSION, true);
    head.setUint16(8, UTF8_FLAG, true);
    head.setUint16(10, 0, true);
    head.setUint16(12, stamp.time, true);
    head.setUint16(14, stamp.date, true);
    head.setUint32(16, crc, true);
    head.setUint32(20, size, true);
    head.setUint32(24, size, true);
    head.setUint16(28, name.length, true);
    head.setUint32(42, offset, true);
    central.push(new Uint8Array(head.buffer), name);
    offset += 30 + name.length + size;
  });

  const directorySize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, entries.length, true);
  end.setUint16(10, entries.length, true);
  end.setUint32(12, directorySize, true);
  end.setUint32(16, offset, true);
  return [...parts, ...central, new Uint8Array(end.buffer)];
}

/** An archive of stored entries as a Blob. Throws `ZipError` above 65,535 entries or 4 GiB. */
export function zipStore(entries: readonly ZipInput[]): Blob {
  return new Blob(zipParts(entries), { type: 'application/zip' });
}

/** The same archive as one array of bytes, for a worker that hands the file to the page. */
export function zipBytes(entries: readonly ZipInput[]): Uint8Array<ArrayBuffer> {
  const parts = zipParts(entries);
  const out = new Uint8Array(parts.reduce((n, p) => n + p.byteLength, 0));
  let at = 0;
  for (const part of parts) {
    out.set(part, at);
    at += part.byteLength;
  }
  return out;
}
