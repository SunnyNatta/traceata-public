// A test-only ZIP reader: strict about the structure zipStore must write, so a wrong header fails a test.
import { crc32 } from '../../src/scripts/tools/zip';

export type ZipEntry = {
  name: string;
  bytes: Uint8Array;
  crc: number;
  flags: number;
  method: number;
  dosTime: number;
  dosDate: number;
};

export async function readZip(blob: Blob): Promise<ZipEntry[]> {
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const eocd = bytes.byteLength - 22;
  if (eocd < 0 || view.getUint32(eocd, true) !== 0x06054b50) throw new Error('no end record');
  const count = view.getUint16(eocd + 10, true);
  if (view.getUint16(eocd + 8, true) !== count) throw new Error('entry counts differ');
  const cdSize = view.getUint32(eocd + 12, true);
  const cdOffset = view.getUint32(eocd + 16, true);
  if (cdOffset + cdSize !== eocd) throw new Error('central directory does not end at the end record');
  const out: ZipEntry[] = [];
  let at = cdOffset;
  for (let i = 0; i < count; i++) {
    if (view.getUint32(at, true) !== 0x02014b50) throw new Error('bad central header');
    const flags = view.getUint16(at + 8, true);
    const method = view.getUint16(at + 10, true);
    const dosTime = view.getUint16(at + 12, true);
    const dosDate = view.getUint16(at + 14, true);
    const crc = view.getUint32(at + 16, true);
    const size = view.getUint32(at + 20, true);
    const usize = view.getUint32(at + 24, true);
    const nameLength = view.getUint16(at + 28, true);
    const extraLength = view.getUint16(at + 30, true);
    const commentLength = view.getUint16(at + 32, true);
    const local = view.getUint32(at + 42, true);
    const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength));
    if (size !== usize) throw new Error('stored entries have equal sizes');
    if (view.getUint32(local, true) !== 0x04034b50) throw new Error('bad local header');
    const localName = view.getUint16(local + 26, true);
    const localExtra = view.getUint16(local + 28, true);
    if (view.getUint32(local + 14, true) !== crc || view.getUint32(local + 18, true) !== size) {
      throw new Error('local header disagrees with the central directory');
    }
    const start = local + 30 + localName + localExtra;
    const data = bytes.slice(start, start + size);
    if (crc32(data) !== crc) throw new Error(`crc mismatch for ${name}`);
    out.push({ name, bytes: data, crc, flags, method, dosTime, dosDate });
    at += 46 + nameLength + extraLength + commentLength;
  }
  return out;
}
