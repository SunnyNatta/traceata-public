import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { photoInfo, readExif, type ExifData, type Ifd } from '../../src/scripts/photos/exif';
import { ID_EXIF, MARKER_APP0, MARKER_APP1, readSegments } from '../../src/scripts/photos/jpeg';
import { MAX_APP1_PAYLOAD, toDms, writeGps, type GpsPosition } from '../../src/scripts/photos/writeGps';
import { DEFAULT_EXIF, DEFAULT_IFD0, ascii, gpsEntries, photo, type TiffSpec } from './builder';

const fixture = (name: string) => new Uint8Array(readFileSync(`tests/fixtures/photos/${name}`));
const base = fixture('base.jpg');

const POSITION: GpsPosition = {
  lat: 46.508503,
  lon: 8.008503,
  ele: 1234.5,
  utcMs: Date.UTC(2026, 5, 3, 8, 7, 30, 250),
};

/** The Exif block of a JPEG as the reader sees it, with where it sits in the file. */
function exifOf(bytes: Uint8Array): { data: ExifData; payload: Uint8Array; start: number; length: number } {
  const parsed = readSegments(bytes);
  if (!parsed.ok) throw new Error('not a jpeg');
  const segment = parsed.segments.find((s) => s.marker === MARKER_APP1 && s.id === ID_EXIF);
  if (!segment) throw new Error('no exif');
  const payload = bytes.subarray(segment.start + 4 + ID_EXIF.length, segment.start + segment.length);
  const read = readExif(payload);
  if (!read.ok) throw new Error('damaged exif');
  return { data: read.value, payload, start: segment.start, length: segment.length };
}

const written = (bytes: Uint8Array, position: GpsPosition = POSITION): Uint8Array => {
  const result = writeGps(bytes, position);
  if (!result.ok) throw new Error(`writeGps failed: ${result.reason}`);
  return result.bytes;
};

/** Every entry of an IFD as comparable plain data (offsets of values are part of the comparison). */
const entriesOf = (ifd: Ifd | null, skip: number[] = []) =>
  ifd === null
    ? null
    : [...ifd.entries.values()]
        .filter((e) => !skip.includes(e.tag))
        // An inline value's "offset" is where its entry sits, which moves with the IFD0 copy; a real offset must not.
        .map((e) => ({ ...e, valueOffset: e.byteLength > 4 ? e.valueOffset : null }))
        .toSorted((a, b) => a.tag - b.tag);

const gpsValue = (data: ExifData, tag: number) => data.gps?.entries.get(tag)?.value;

describe('toDms', () => {
  it('splits degrees, minutes and seconds in ten-thousandths of a second', () => {
    expect(toDms(46.508503)).toEqual({ degrees: 46, minutes: 30, seconds10000: 306108 });
  });

  it("works on the size of the value, the hemisphere is the caller's", () => {
    expect(toDms(-46.508503)).toEqual(toDms(46.508503));
  });

  it('carries 60 seconds into the minute', () => {
    // 10 degrees 20 minutes 59.99996 seconds rounds to 60.0000 seconds
    const value = 10 + 20 / 60 + 59.99996 / 3600;
    expect(toDms(value)).toEqual({ degrees: 10, minutes: 21, seconds10000: 0 });
  });

  it('carries 60 minutes into the degree', () => {
    const value = 10 + 59 / 60 + 59.99999 / 3600;
    expect(toDms(value)).toEqual({ degrees: 11, minutes: 0, seconds10000: 0 });
  });

  it('handles whole degrees and zero', () => {
    expect(toDms(8)).toEqual({ degrees: 8, minutes: 0, seconds10000: 0 });
    expect(toDms(0)).toEqual({ degrees: 0, minutes: 0, seconds10000: 0 });
  });
});

describe('writeGps: what is written', () => {
  it.each(['camera-no-gps-be.jpg', 'camera-offset.jpg'])('adds the tags the story lists to %s', (name) => {
    const out = written(fixture(name));
    const { data } = exifOf(out);
    expect(gpsValue(data, 0x0000)).toEqual([2, 3, 0, 0]);
    expect(gpsValue(data, 0x0001)).toBe('N');
    expect(gpsValue(data, 0x0003)).toBe('E');
    expect(gpsValue(data, 0x0005)).toEqual([0]);
    expect(gpsValue(data, 0x0006)).toEqual([1234.5]);
    expect(gpsValue(data, 0x0007)).toEqual([8, 7, 30.25]);
    expect(gpsValue(data, 0x0012)).toBe('WGS-84');
    expect(gpsValue(data, 0x001d)).toBe('2026:06:03');
  });

  it('writes the position as degrees/1, minutes/1 and seconds*10000/10000', () => {
    const { data } = exifOf(written(fixture('camera-no-gps-be.jpg')));
    const lat = data.gps?.entries.get(0x0002);
    expect(lat).toMatchObject({ type: 5, count: 3 });
    expect(lat?.value).toEqual([46, 30, 30.6108]);
    const alt = data.gps?.entries.get(0x0006);
    expect(alt).toMatchObject({ type: 5, count: 1 });
  });

  it('reads back through photoInfo within 1e-6 degrees and 0.01 m', () => {
    for (const name of ['camera-no-gps-be.jpg', 'camera-offset.jpg', 'gps-be.jpg', 'gps-le.jpg', 'no-exif.jpg']) {
      const info = photoInfo(written(fixture(name)));
      if (!info.ok || !info.location) throw new Error(`${name}: no location`);
      expect(Math.abs(info.location.lat - POSITION.lat)).toBeLessThan(1e-6);
      expect(Math.abs(info.location.lon - POSITION.lon)).toBeLessThan(1e-6);
      expect(Math.abs((info.location.altitude ?? NaN) - 1234.5)).toBeLessThan(0.01);
    }
  });

  it('writes the southern and western hemispheres', () => {
    const info = photoInfo(written(fixture('camera-no-gps-be.jpg'), { ...POSITION, lat: -33.8568, lon: -151.2153 }));
    if (!info.ok || !info.location) throw new Error('no location');
    expect(info.location.lat).toBeCloseTo(-33.8568, 6);
    expect(info.location.lon).toBeCloseTo(-151.2153, 6);
    const { data } = exifOf(written(fixture('camera-no-gps-be.jpg'), { ...POSITION, lat: -1, lon: -1 }));
    expect(gpsValue(data, 0x0001)).toBe('S');
    expect(gpsValue(data, 0x0003)).toBe('W');
  });

  it('writes a point below sea level with the below-sea-level reference and its size', () => {
    const out = written(fixture('camera-no-gps-be.jpg'), { ...POSITION, ele: -396.25 });
    const { data } = exifOf(out);
    expect(gpsValue(data, 0x0005)).toEqual([1]);
    expect(gpsValue(data, 0x0006)).toEqual([396.25]);
    const info = photoInfo(out);
    expect(info.ok && info.location?.altitude).toBeCloseTo(-396.25, 2);
  });

  it('leaves the altitude out when the track point has none', () => {
    const { data } = exifOf(written(fixture('camera-no-gps-be.jpg'), { ...POSITION, ele: null }));
    expect(data.gps?.entries.has(0x0005)).toBe(false);
    expect(data.gps?.entries.has(0x0006)).toBe(false);
    expect(gpsValue(data, 0x0001)).toBe('N');
  });

  it('carries 59.99996 seconds of latitude into the minute', () => {
    const lat = 10 + 20 / 60 + 59.99996 / 3600;
    const { data } = exifOf(written(fixture('camera-no-gps-be.jpg'), { ...POSITION, lat }));
    expect(gpsValue(data, 0x0002)).toEqual([10, 21, 0]);
  });

  it('writes the UTC date and time of the corrected photo time, across midnight too', () => {
    const { data } = exifOf(
      written(fixture('camera-no-gps-be.jpg'), { ...POSITION, utcMs: Date.UTC(2026, 11, 31, 23, 59, 59, 999) }),
    );
    expect(gpsValue(data, 0x001d)).toBe('2026:12:31');
    expect(gpsValue(data, 0x0007)).toEqual([23, 59, 59.999]);
  });

  it("keeps the photo's own date and time fields as they were", () => {
    const before = photoInfo(fixture('camera-offset.jpg'));
    const after = photoInfo(written(fixture('camera-offset.jpg')));
    expect(after.ok && after.taken).toEqual(before.ok && before.taken);
  });
});

describe('writeGps: nothing else moves', () => {
  it.each(['camera-no-gps-be.jpg', 'camera-offset.jpg', 'thumbnail.jpg', 'gps-be.jpg', 'icc-p3.jpg', 'iptc-city.jpg'])(
    'keeps every other tag, the thumbnail and the picture of %s the same',
    (name) => {
      const input = fixture(name);
      const out = written(input);
      const a = exifOf(input).data;
      const b = exifOf(out).data;
      expect(b.littleEndian).toBe(a.littleEndian);
      expect(entriesOf(b.ifd0, [0x8825])).toEqual(entriesOf(a.ifd0, [0x8825]));
      expect(entriesOf(b.exif)).toEqual(entriesOf(a.exif));
      expect(entriesOf(b.ifd1)).toEqual(entriesOf(a.ifd1));
      const inInfo = photoInfo(input);
      const outInfo = photoInfo(out);
      expect(outInfo.ok && outInfo.thumbnail).toEqual(inInfo.ok && inInfo.thumbnail);
      const inScan = readSegments(input);
      const outScan = readSegments(out);
      if (!inScan.ok || !outScan.ok) throw new Error('segments');
      expect(out.subarray(outScan.scanStart)).toEqual(input.subarray(inScan.scanStart));
    },
  );

  it('changes only the IFD0 offset in the TIFF header, the length of the APP1 and the appended bytes', () => {
    const input = fixture('thumbnail.jpg');
    const out = written(input);
    const a = exifOf(input);
    const b = exifOf(out);
    // Everything before the Exif segment and after it is byte for byte the same.
    expect(out.subarray(0, a.start)).toEqual(input.subarray(0, a.start));
    expect(out.subarray(b.start + b.length)).toEqual(input.subarray(a.start + a.length));
    // The old TIFF block is a prefix of the new one except bytes 4 to 7.
    const prefix = b.payload.slice(0, a.payload.length);
    const expected = a.payload.slice();
    expected.set(prefix.subarray(4, 8), 4);
    expect(prefix).toEqual(expected);
    expect(b.payload.length).toBeGreaterThan(a.payload.length);
    // The IFD0 offset now points past the old block.
    const newIfd0 = new DataView(b.payload.buffer, b.payload.byteOffset).getUint32(4, b.data.littleEndian);
    expect(newIfd0).toBeGreaterThanOrEqual(a.payload.length);
    expect(newIfd0 % 2).toBe(0);
  });

  it('writes a new GPS IFD at an even offset, with entries in tag order', () => {
    const { data } = exifOf(written(fixture('camera-no-gps-be.jpg')));
    const tags = [...(data.gps?.entries.keys() ?? [])];
    expect(tags).toEqual(tags.toSorted((x, y) => x - y));
    expect((data.gps?.offset ?? 1) % 2).toBe(0);
  });

  it('replaces an existing GPS block, in both byte orders, and keeps the file valid', () => {
    for (const name of ['gps-le.jpg', 'gps-be.jpg']) {
      const input = fixture(name);
      const out = written(input, { lat: 10.5, lon: 20.25, ele: null, utcMs: POSITION.utcMs });
      const info = photoInfo(out);
      if (!info.ok || !info.location) throw new Error(name);
      expect(info.location.lat).toBeCloseTo(10.5, 6);
      expect(info.location.lon).toBeCloseTo(20.25, 6);
      expect(info.location.altitude).toBeNull();
      expect(exifOf(out).data.littleEndian).toBe(exifOf(input).data.littleEndian);
    }
  });

  it('can write twice: the second position wins', () => {
    const once = written(fixture('camera-no-gps-be.jpg'));
    const twice = written(once, { ...POSITION, lat: 1.25, lon: 2.5 });
    const info = photoInfo(twice);
    expect(info.ok && info.location?.lat).toBeCloseTo(1.25, 6);
    expect(info.ok && info.location?.lon).toBeCloseTo(2.5, 6);
  });

  it('keeps maker note style data: out-of-line values still read the same', () => {
    const spec: TiffSpec = {
      littleEndian: true,
      ifd0: [...DEFAULT_IFD0, ascii(0x010e, 'A long image description that lives outside the entry')],
      exif: [...DEFAULT_EXIF, { tag: 0x927c, type: 7, value: Array.from({ length: 40 }, (_, i) => i) }],
    };
    const input = photo(base, spec);
    const out = written(input);
    expect(entriesOf(exifOf(out).data.exif)).toEqual(entriesOf(exifOf(input).data.exif));
    expect(entriesOf(exifOf(out).data.ifd0, [0x8825])).toEqual(entriesOf(exifOf(input).data.ifd0));
  });
});

describe('writeGps: a photo without EXIF', () => {
  it('gets a new APP1 right after the JFIF header', () => {
    const input = fixture('no-exif.jpg');
    const out = written(input);
    const parsed = readSegments(out);
    if (!parsed.ok) throw new Error('segments');
    expect(parsed.segments.slice(0, 2).map((s) => s.marker)).toEqual([MARKER_APP0, MARKER_APP1]);
    const info = photoInfo(out);
    expect(info.ok && info.location?.lat).toBeCloseTo(POSITION.lat, 6);
    expect(info.ok && info.taken).toBeNull();
    const inParsed = readSegments(input);
    if (!inParsed.ok) throw new Error('segments');
    expect(out.subarray(parsed.scanStart)).toEqual(input.subarray(inParsed.scanStart));
  });

  it('gets a big-endian TIFF with only the GPS pointer in IFD0', () => {
    const { data } = exifOf(written(fixture('no-exif.jpg')));
    expect(data.littleEndian).toBe(false);
    expect([...data.ifd0.entries.keys()]).toEqual([0x8825]);
    expect(data.exif).toBeNull();
    expect(data.ifd1).toBeNull();
  });

  it('puts the APP1 right after SOI when there is no JFIF header', () => {
    const bare = new Uint8Array([
      0xff,
      0xd8,
      ...base.subarray(base.findIndex((v, i) => v === 0xff && base[i + 1] === 0xdb)),
    ]);
    const out = written(bare);
    expect(out[2]).toBe(0xff);
    expect(out[3]).toBe(MARKER_APP1);
    const info = photoInfo(out);
    expect(info.ok && info.location !== null).toBe(true);
  });
});

describe('writeGps: failures', () => {
  it('refuses a photo whose EXIF block would pass 65,533 bytes', () => {
    const filler = 'x'.repeat(MAX_APP1_PAYLOAD - 6 - 400);
    const input = photo(base, {
      littleEndian: false,
      ifd0: [...DEFAULT_IFD0, ascii(0x010e, filler)],
      exif: DEFAULT_EXIF,
    });
    expect(photoInfo(input).ok).toBe(true);
    expect(writeGps(input, POSITION)).toEqual({ ok: false, reason: 'too-big' });
  });

  it('accepts a photo whose block stays within the limit', () => {
    const filler = 'x'.repeat(MAX_APP1_PAYLOAD - 6 - 2000);
    const input = photo(base, {
      littleEndian: false,
      ifd0: [...DEFAULT_IFD0, ascii(0x010e, filler)],
      exif: DEFAULT_EXIF,
    });
    const result = writeGps(input, POSITION);
    expect(result.ok).toBe(true);
  });

  it('says damaged for a cut-off photo and for EXIF that loops', () => {
    expect(writeGps(fixture('truncated.jpg'), POSITION)).toEqual({ ok: false, reason: 'damaged' });
    expect(writeGps(fixture('damaged-ifd-loop.jpg'), POSITION)).toEqual({ ok: false, reason: 'damaged' });
  });

  it('says not-jpeg for other formats', () => {
    expect(writeGps(fixture('photo.png'), POSITION)).toEqual({ ok: false, reason: 'not-jpeg' });
    expect(writeGps(fixture('photo.heic'), POSITION)).toEqual({ ok: false, reason: 'not-jpeg' });
  });

  it('does not change the bytes it was given', () => {
    const input = fixture('camera-no-gps-be.jpg');
    const copy = input.slice();
    written(input);
    expect(input).toEqual(copy);
  });
});

describe('writeGps with gpsEntries fixtures', () => {
  it('replaces a southern, western, below-sea-level block', () => {
    const input = photo(base, {
      ifd0: DEFAULT_IFD0,
      exif: DEFAULT_EXIF,
      gps: gpsEntries({ south: true, west: true, belowSea: true, altitude: 12 }),
    });
    const info = photoInfo(written(input));
    expect(info.ok && info.location?.lat).toBeCloseTo(POSITION.lat, 6);
    expect(info.ok && info.location?.altitude).toBeCloseTo(1234.5, 2);
  });
});
