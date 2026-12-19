import { describe, expect, it } from 'vitest';
import { crc32, MAX_ENTRIES, zipBytes, zipStore, ZipError } from '../../src/scripts/tools/zip';
import { readZip } from './readZip';

const utf8 = (s: string) => new TextEncoder().encode(s);
const when = new Date(2026, 4, 14, 13, 5, 8);

describe('crc32', () => {
  it.each([
    ['', 0x00000000],
    ['123456789', 0xcbf43926],
    ['The quick brown fox jumps over the lazy dog', 0x414fa339],
  ])('checksums %j', (text, expected) => {
    expect(crc32(utf8(text))).toBe(expected);
  });
  it('returns an unsigned number for bytes that set the top bit', () => {
    expect(crc32(new Uint8Array([0xff, 0xff, 0xff, 0xff]))).toBe(0xffffffff);
  });
});

describe('zipStore', () => {
  it('writes an archive a strict reader can open, with names, bytes and checksums in order', async () => {
    const blob = zipStore([
      { name: 'a.gpx', data: utf8('<gpx/>'), modified: when },
      { name: 'b.gpx', data: utf8('second file'), modified: when },
    ]);
    const entries = await readZip(blob);
    expect(entries.map((e) => e.name)).toEqual(['a.gpx', 'b.gpx']);
    expect(new TextDecoder().decode(entries[1].bytes)).toBe('second file');
    expect(entries[0].crc).toBe(crc32(utf8('<gpx/>')));
  });
  it('stores without compression (method 0)', async () => {
    const [entry] = await readZip(zipStore([{ name: 'a', data: utf8('aaaa'), modified: when }]));
    expect(entry.method).toBe(0);
  });
  it('sets the UTF-8 flag and keeps a non-ASCII name', async () => {
    const [entry] = await readZip(zipStore([{ name: "Côte d'Azur-day-1.gpx", data: utf8('x'), modified: when }]));
    expect(entry.flags & 0x0800).toBe(0x0800);
    expect(entry.name).toBe("Côte d'Azur-day-1.gpx");
  });
  it('writes the DOS date and time of 2026-05-14 13:05:08, with seconds halved', async () => {
    const [entry] = await readZip(zipStore([{ name: 'a', data: utf8('x'), modified: when }]));
    expect(entry.dosDate).toBe(((2026 - 1980) << 9) | (5 << 5) | 14);
    expect(entry.dosTime).toBe((13 << 11) | (5 << 5) | 4);
  });
  it('clamps a date before 1980 to the start of the DOS epoch', async () => {
    const [entry] = await readZip(zipStore([{ name: 'a', data: utf8('x'), modified: new Date(1970, 0, 1) }]));
    expect(entry.dosDate).toBe((1 << 5) | 1);
    expect(entry.dosTime).toBe(0);
  });
  it('writes an empty archive that is just the end record', async () => {
    const blob = zipStore([]);
    expect(blob.size).toBe(22);
    expect(await readZip(blob)).toEqual([]);
  });
  it('stores an empty file', async () => {
    const [entry] = await readZip(zipStore([{ name: 'empty.txt', data: new Uint8Array(0), modified: when }]));
    expect(entry.bytes.length).toBe(0);
    expect(entry.crc).toBe(0);
  });
  it('refuses more entries than a ZIP without ZIP64 can hold', () => {
    const many = Array.from({ length: MAX_ENTRIES + 1 }, (_, i) => ({
      name: `${i}`,
      data: new Uint8Array(0),
      modified: when,
    }));
    expect(() => zipStore(many)).toThrow(ZipError);
    try {
      zipStore(many);
    } catch (e) {
      expect(e instanceof ZipError && e.reason).toBe('too-many-entries');
    }
  });
  it('refuses a total above 4 GiB without reading the data', () => {
    const huge = { byteLength: 0x1_0000_0000 } as unknown as Uint8Array<ArrayBuffer>;
    try {
      zipStore([{ name: 'big', data: huge, modified: when }]);
      expect.unreachable();
    } catch (e) {
      expect(e instanceof ZipError && e.reason).toBe('too-big');
    }
  });
});

describe('zipBytes', () => {
  it('is the same archive as zipStore, as plain bytes (no Blob, for a worker)', async () => {
    const entries = [
      { name: 'a.kml', data: utf8('<kml/>'), modified: when },
      { name: 'b.txt', data: utf8('second'), modified: when },
    ];
    const bytes = zipBytes(entries);
    expect(bytes).toEqual(new Uint8Array(await zipStore(entries).arrayBuffer()));
    const read = await readZip(new Blob([bytes]));
    expect(read.map((e) => e.name)).toEqual(['a.kml', 'b.txt']);
  });
});
