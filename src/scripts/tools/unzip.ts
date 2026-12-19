// A small ZIP reader for what a KMZ holds: the central directory is listed, and one entry is read, stored or
// deflated. Inflating is injected (the page uses DecompressionStream, tests use Node's zlib), so this stays pure.
// No ZIP64 and no encryption; a typed reason says so.
import { crc32 } from './zip';

/** The most one entry may unpack to: the workspace's file limit. */
export const ZIP_MAX_ENTRY_BYTES = 100 * 1024 * 1024;

export type ZipEntryInfo = {
  name: string;
  /** 0 stored, 8 deflate. */
  method: number;
  /** Compressed and unpacked sizes in bytes. */
  compressedSize: number;
  size: number;
  crc: number;
  /** Where the entry's local header starts. */
  offset: number;
};

export type ListResult = { ok: true; entries: ZipEntryInfo[] } | { ok: false; reason: 'damaged' | 'unsupported' };
export type EntryResult =
  { ok: true; bytes: Uint8Array } | { ok: false; reason: 'damaged' | 'too-big' | 'unsupported' };

/** Inflates raw deflate data; rejects when the data is broken or would unpack to more than `maxBytes`. */
export type Inflate = (data: Uint8Array, maxBytes: number) => Promise<Uint8Array>;

const END_SIGNATURE = 0x06054b50;
const CENTRAL_SIGNATURE = 0x02014b50;
const LOCAL_SIGNATURE = 0x04034b50;
const END_RECORD = 22;
/** The comment after the end record is at most 65,535 bytes. */
const MAX_SEARCH = END_RECORD + 0xffff;
const ZIP64 = 0xffffffff;

export function listZip(bytes: Uint8Array): ListResult {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = -1;
  for (let at = bytes.byteLength - END_RECORD; at >= 0 && at >= bytes.byteLength - MAX_SEARCH; at--) {
    if (view.getUint32(at, true) === END_SIGNATURE) {
      end = at;
      break;
    }
  }
  if (end < 0) return { ok: false, reason: 'damaged' };
  const count = view.getUint16(end + 10, true);
  const directorySize = view.getUint32(end + 12, true);
  let at = view.getUint32(end + 16, true);
  if (count === 0xffff || directorySize === ZIP64 || at === ZIP64) return { ok: false, reason: 'unsupported' };
  if (at + directorySize > end) return { ok: false, reason: 'damaged' };
  const decoder = new TextDecoder();
  const entries: ZipEntryInfo[] = [];
  for (let i = 0; i < count; i++) {
    if (at + 46 > bytes.byteLength || view.getUint32(at, true) !== CENTRAL_SIGNATURE) {
      return { ok: false, reason: 'damaged' };
    }
    const flags = view.getUint16(at + 8, true);
    const compressedSize = view.getUint32(at + 20, true);
    const size = view.getUint32(at + 24, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    const offset = view.getUint32(at + 42, true);
    if ((flags & 1) !== 0 || compressedSize === ZIP64 || size === ZIP64 || offset === ZIP64) {
      return { ok: false, reason: 'unsupported' };
    }
    if (at + 46 + nameLength > bytes.byteLength) return { ok: false, reason: 'damaged' };
    entries.push({
      name: decoder.decode(bytes.subarray(at + 46, at + 46 + nameLength)),
      method: view.getUint16(at + 10, true),
      compressedSize,
      size,
      crc: view.getUint32(at + 16, true),
      offset,
    });
    at += 46 + nameLength + extraLength + commentLength;
  }
  return { ok: true, entries };
}

/** One entry's bytes, checked against its size and CRC-32. */
export async function readEntry(bytes: Uint8Array, entry: ZipEntryInfo, inflate: Inflate): Promise<EntryResult> {
  if (entry.method !== 0 && entry.method !== 8) return { ok: false, reason: 'unsupported' };
  // The declared size is checked before any inflating, and the real output is held to it.
  if (entry.size > ZIP_MAX_ENTRY_BYTES) return { ok: false, reason: 'too-big' };
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (entry.offset + 30 > bytes.byteLength || view.getUint32(entry.offset, true) !== LOCAL_SIGNATURE) {
    return { ok: false, reason: 'damaged' };
  }
  const start = entry.offset + 30 + view.getUint16(entry.offset + 26, true) + view.getUint16(entry.offset + 28, true);
  const stop = start + entry.compressedSize;
  if (stop > bytes.byteLength) return { ok: false, reason: 'damaged' };
  const packed = bytes.subarray(start, stop);
  let data: Uint8Array;
  if (entry.method === 0) data = packed;
  else {
    try {
      data = await inflate(packed, entry.size);
    } catch {
      return { ok: false, reason: 'damaged' };
    }
  }
  if (data.byteLength !== entry.size || crc32(data) !== entry.crc) return { ok: false, reason: 'damaged' };
  return { ok: true, bytes: data };
}
