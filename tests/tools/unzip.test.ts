import { deflateRawSync, inflateRawSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { listZip, readEntry, ZIP_MAX_ENTRY_BYTES, type Inflate } from '../../src/scripts/tools/unzip';
import { crc32, zipStore } from '../../src/scripts/tools/zip';

const utf8 = (s: string) => new TextEncoder().encode(s);
const when = new Date(2026, 4, 14, 13, 5, 8);
const inflate: Inflate = async (data, max) => new Uint8Array(inflateRawSync(data, { maxOutputLength: max }));

async function stored(entries: { name: string; text: string }[]): Promise<Uint8Array> {
  const blob = zipStore(entries.map((e) => ({ name: e.name, data: utf8(e.text), modified: when })));
  return new Uint8Array(await blob.arrayBuffer());
}

/** One deflated entry, built by hand: zipStore only writes stored ones. */
function deflated(name: string, text: string): Uint8Array {
  const raw = utf8(text);
  const packed = deflateRawSync(raw);
  const nameBytes = utf8(name);
  const local = new DataView(new ArrayBuffer(30));
  local.setUint32(0, 0x04034b50, true);
  local.setUint16(4, 20, true);
  local.setUint16(8, 8, true);
  local.setUint32(14, crc32(raw), true);
  local.setUint32(18, packed.length, true);
  local.setUint32(22, raw.length, true);
  local.setUint16(26, nameBytes.length, true);
  const head = new DataView(new ArrayBuffer(46));
  head.setUint32(0, 0x02014b50, true);
  head.setUint16(4, 20, true);
  head.setUint16(6, 20, true);
  head.setUint16(10, 8, true);
  head.setUint32(16, crc32(raw), true);
  head.setUint32(20, packed.length, true);
  head.setUint32(24, raw.length, true);
  head.setUint16(28, nameBytes.length, true);
  const directoryOffset = 30 + nameBytes.length + packed.length;
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, 1, true);
  end.setUint16(10, 1, true);
  end.setUint32(12, 46 + nameBytes.length, true);
  end.setUint32(16, directoryOffset, true);
  return Uint8Array.from([
    ...new Uint8Array(local.buffer),
    ...nameBytes,
    ...packed,
    ...new Uint8Array(head.buffer),
    ...nameBytes,
    ...new Uint8Array(end.buffer),
  ]);
}

describe('listZip', () => {
  it('lists the entries of a stored archive in order', async () => {
    const zip = await stored([
      { name: 'a.kml', text: '<kml/>' },
      { name: 'images/b.png', text: 'x' },
    ]);
    const listed = listZip(zip);
    expect(listed.ok && listed.entries.map((e) => e.name)).toEqual(['a.kml', 'images/b.png']);
  });
  it('finds the end record behind a trailing comment', async () => {
    const zip = await stored([{ name: 'a.kml', text: '<kml/>' }]);
    const comment = utf8('made by a tool');
    const withComment = Uint8Array.from([...zip, ...comment]);
    new DataView(withComment.buffer).setUint16(zip.length - 2, comment.length, true);
    expect(listZip(withComment).ok).toBe(true);
  });
  it('says damaged for bytes that are not an archive', () => {
    expect(listZip(utf8('PK\x03\x04 nothing else'))).toEqual({ ok: false, reason: 'damaged' });
  });
  it('says damaged when the central directory points outside the file', async () => {
    const zip = await stored([{ name: 'a.kml', text: '<kml/>' }]);
    new DataView(zip.buffer).setUint32(zip.length - 6, 0x00ffffff, true);
    expect(listZip(zip)).toEqual({ ok: false, reason: 'damaged' });
  });
  it('says unsupported for ZIP64 sizes', async () => {
    const zip = await stored([{ name: 'a.kml', text: '<kml/>' }]);
    const view = new DataView(zip.buffer);
    const directory = view.getUint32(zip.length - 6, true);
    view.setUint32(directory + 20, 0xffffffff, true);
    expect(listZip(zip)).toEqual({ ok: false, reason: 'unsupported' });
  });
  it('says unsupported for an encrypted entry', async () => {
    const zip = await stored([{ name: 'a.kml', text: '<kml/>' }]);
    const view = new DataView(zip.buffer);
    const directory = view.getUint32(zip.length - 6, true);
    view.setUint16(directory + 8, view.getUint16(directory + 8, true) | 1, true);
    expect(listZip(zip)).toEqual({ ok: false, reason: 'unsupported' });
  });
});

describe('readEntry', () => {
  it('reads a stored entry', async () => {
    const zip = await stored([{ name: 'doc.kml', text: '<kml>é</kml>' }]);
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    const read = await readEntry(zip, listed.entries[0], inflate);
    expect(read.ok && new TextDecoder().decode(read.bytes)).toBe('<kml>é</kml>');
  });
  it('reads a deflated entry', async () => {
    const text = '<kml>' + 'abc'.repeat(500) + '</kml>';
    const zip = deflated('doc.kml', text);
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    expect(listed.entries[0]).toMatchObject({ method: 8, size: text.length });
    const read = await readEntry(zip, listed.entries[0], inflate);
    expect(read.ok && new TextDecoder().decode(read.bytes)).toBe(text);
  });
  it('says damaged when the checksum does not match', async () => {
    const zip = await stored([{ name: 'doc.kml', text: '<kml/>' }]);
    zip[30 + 'doc.kml'.length] ^= 0xff;
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    expect(await readEntry(zip, listed.entries[0], inflate)).toEqual({ ok: false, reason: 'damaged' });
  });
  it('says damaged when the data is cut short', async () => {
    const zip = await stored([{ name: 'doc.kml', text: '<kml/>' }]);
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    const entry = { ...listed.entries[0], offset: zip.length };
    expect(await readEntry(zip, entry, inflate)).toEqual({ ok: false, reason: 'damaged' });
  });
  it('says damaged when the deflate stream is broken', async () => {
    const zip = deflated('doc.kml', '<kml>' + 'abc'.repeat(500) + '</kml>');
    zip[30 + 'doc.kml'.length + 3] ^= 0xff;
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    expect(await readEntry(zip, listed.entries[0], inflate)).toEqual({ ok: false, reason: 'damaged' });
  });
  it('says too-big when the entry unpacks to more than 100 MB, without inflating it', async () => {
    const zip = await stored([{ name: 'doc.kml', text: '<kml/>' }]);
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    const entry = { ...listed.entries[0], size: ZIP_MAX_ENTRY_BYTES + 1 };
    let called = false;
    const spy: Inflate = async () => {
      called = true;
      return new Uint8Array();
    };
    expect(await readEntry(zip, entry, spy)).toEqual({ ok: false, reason: 'too-big' });
    expect(called).toBe(false);
  });
  it('says unsupported for a compression method other than stored or deflate', async () => {
    const zip = await stored([{ name: 'doc.kml', text: '<kml/>' }]);
    const listed = listZip(zip);
    if (!listed.ok) throw new Error('list');
    expect(await readEntry(zip, { ...listed.entries[0], method: 12 }, inflate)).toEqual({
      ok: false,
      reason: 'unsupported',
    });
  });
});
