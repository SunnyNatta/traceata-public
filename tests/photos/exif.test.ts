import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  formatCoordinate,
  minimalExif,
  orientationTransform,
  photoInfo,
  readExif,
  stripAll,
  stripGps,
} from '../../src/scripts/photos/exif';
import { readSegments } from '../../src/scripts/photos/jpeg';
import {
  DEFAULT_EXIF,
  DEFAULT_IFD0,
  ascii,
  buildTiff,
  comSegment,
  adobeSegment,
  gpsEntries,
  iccSegment,
  imageData,
  iptcSegment,
  jpegWith,
  photo,
  segment,
  short,
  xmpSegment,
  type Entry,
  type TiffSpec,
} from './builder';

const base = new Uint8Array(readFileSync('tests/fixtures/photos/base.jpg'));
const withOrientation = (o: number): Entry[] => DEFAULT_IFD0.map((e) => (e.tag === 0x0112 ? short(0x0112, o) : e));
const spec = (over: Partial<TiffSpec> = {}): TiffSpec => ({
  ifd0: DEFAULT_IFD0,
  exif: DEFAULT_EXIF,
  gps: gpsEntries({}),
  ...over,
});
const payloadOf = (tiff: Uint8Array) => tiff;
const okInfo = (bytes: Uint8Array) => {
  const info = photoInfo(bytes);
  if (!info.ok) throw new Error(`not ok: ${info.reason}`);
  return info;
};

describe.each([
  ['little-endian', true],
  ['big-endian', false],
])('readExif (%s)', (_name, littleEndian) => {
  const tiff = buildTiff(spec({ littleEndian }));
  const result = readExif(payloadOf(tiff));

  it('reads the byte order and every IFD', () => {
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.littleEndian).toBe(littleEndian);
    expect(result.value.exif).not.toBeNull();
    expect(result.value.gps).not.toBeNull();
    expect(result.value.ifd1).toBeNull();
  });

  it('reads strings, shorts and rationals', () => {
    if (!result.ok) throw new Error('unreadable');
    expect(result.value.ifd0.entries.get(0x010f)?.value).toBe('Apple');
    expect(result.value.ifd0.entries.get(0x0112)?.value).toEqual([1]);
    expect(result.value.exif?.entries.get(0x9003)?.value).toBe('2026:05:13 14:05:09');
    const lat = result.value.gps?.entries.get(0x0002);
    expect(lat?.count).toBe(3);
    expect(lat?.value[0]).toBe(48);
    expect(lat?.value[1]).toBe(51);
    expect(lat?.value[2] as number).toBeCloseTo(30.12, 6);
  });

  it('reads the position as decimal degrees with the references', () => {
    const info = okInfo(photo(base, spec({ littleEndian })));
    expect(info.location?.lat).toBeCloseTo(48 + 51 / 60 + 30.12 / 3600, 8);
    expect(info.location?.lon).toBeCloseTo(2 + 17 / 60 + 40.18 / 3600, 8);
    expect(info.location?.altitude).toBe(35);
  });

  it('turns S, W and below sea level negative', () => {
    const info = okInfo(
      photo(base, spec({ littleEndian, gps: gpsEntries({ south: true, west: true, belowSea: true, altitude: 12 }) })),
    );
    expect(info.location?.lat).toBeLessThan(0);
    expect(info.location?.lon).toBeLessThan(0);
    expect(info.location?.altitude).toBe(-12);
  });
});

describe('readExif damage', () => {
  it('refuses a bad byte order, magic number or empty payload', () => {
    expect(readExif(new Uint8Array())).toEqual({ ok: false, reason: 'damaged' });
    const tiff = buildTiff({ ifd0: DEFAULT_IFD0 });
    const badOrder = tiff.slice();
    badOrder[0] = 0x58;
    expect(readExif(badOrder).ok).toBe(false);
    const badMagic = tiff.slice();
    badMagic[3] = 43;
    expect(readExif(badMagic).ok).toBe(false);
  });

  it('refuses an IFD that points at itself, without looping', () => {
    expect(readExif(buildTiff({ ifd0: DEFAULT_IFD0, loop: true }))).toEqual({ ok: false, reason: 'damaged' });
  });

  it('refuses an IFD offset past the end', () => {
    const tiff = buildTiff({ ifd0: DEFAULT_IFD0 });
    new DataView(tiff.buffer).setUint32(4, tiff.length + 100, false);
    expect(readExif(tiff).ok).toBe(false);
  });

  it('refuses an entry table that runs past the end', () => {
    const tiff = buildTiff({ ifd0: DEFAULT_IFD0 });
    expect(readExif(tiff.subarray(0, 20)).ok).toBe(false);
  });

  it('refuses a value that runs past the end', () => {
    const tiff = buildTiff({ ifd0: DEFAULT_IFD0 });
    expect(readExif(tiff.subarray(0, tiff.length - 4)).ok).toBe(false);
  });

  it('refuses a sub-IFD pointer past the end', () => {
    const tiff = buildTiff({ ifd0: DEFAULT_IFD0, gps: gpsEntries({}) });
    expect(readExif(tiff.subarray(0, 8 + 2 + 12 * 5 + 4 + 2)).ok).toBe(false);
  });

  it('refuses the same IFD reached twice', () => {
    const tiff = buildTiff({ ifd0: DEFAULT_IFD0, exif: DEFAULT_EXIF, gps: gpsEntries({}) });
    // Point the GPS pointer at the Exif IFD.
    const view = new DataView(tiff.buffer);
    const exifOffset = 8 + 2 + 12 * 6 + 4;
    expect(view.getUint16(8, false)).toBe(6);
    for (let i = 0; i < 6; i++)
      if (view.getUint16(10 + 12 * i, false) === 0x8825) view.setUint32(10 + 12 * i + 8, exifOffset, false);
    expect(readExif(tiff).ok).toBe(false);
  });

  it('skips entries of an unknown type instead of failing', () => {
    const result = readExif(buildTiff({ ifd0: [...DEFAULT_IFD0, { tag: 0xa000, type: 99, value: [1] }] }));
    expect(result.ok).toBe(true);
  });

  it('keeps going when a value is too big to decode', () => {
    const big: Entry = { tag: 0x927c, type: 7, value: new Array<number>(70_000).fill(1) };
    const result = readExif(buildTiff({ ifd0: [...DEFAULT_IFD0, big] }));
    expect(result.ok && result.value.ifd0.entries.get(0x927c)?.value).toEqual([]);
  });
});

describe('photoInfo', () => {
  it('reads the date, camera and orientation', () => {
    const info = okInfo(photo(base, spec({ ifd0: withOrientation(6) })));
    expect(info.format).toBe('jpeg');
    expect(info.taken).toEqual({ text: '2026:05:13 14:05:09', offsetMinutes: 120 });
    expect(info.camera).toBe('Apple iPhone 15 Pro');
    expect(info.orientation).toBe(6);
  });

  it('falls back from DateTimeOriginal to DateTimeDigitized to DateTime, and takes the offset only from the first', () => {
    const noOriginal = DEFAULT_EXIF.filter((e) => e.tag !== 0x9003);
    expect(okInfo(photo(base, spec({ exif: noOriginal }))).taken).toEqual({
      text: '2026:05:13 14:05:10',
      offsetMinutes: null,
    });
    const onlyDateTime = okInfo(photo(base, spec({ exif: [] }))).taken;
    expect(onlyDateTime).toEqual({ text: '2026:05:13 09:00:00', offsetMinutes: null });
    expect(okInfo(photo(base, { ifd0: [] })).taken).toBeNull();
  });

  it.each([
    ['+02:00', 120],
    ['-05:30', -330],
    ['Z', null],
    ['', null],
  ])('reads the offset %j as %s', (text, minutes) => {
    const exif: Entry[] = [ascii(0x9003, '2026:05:13 14:05:09'), ascii(0x9011, text)];
    expect(okInfo(photo(base, spec({ exif }))).taken?.offsetMinutes).toBe(minutes);
  });

  it.each([
    ['250', 250],
    ['5', 500],
    ['04', 40],
    ['1234', 123],
    ['0', 0],
  ])('reads SubSecTimeOriginal %j as %s ms', (text, ms) => {
    const exif: Entry[] = [ascii(0x9003, '2026:05:13 14:05:09'), ascii(0x9291, text)];
    expect(okInfo(photo(base, spec({ exif }))).taken?.subSecondMs).toBe(ms);
  });

  it('leaves the sub-seconds out when absent, not a number, or the date is not the original', () => {
    expect(okInfo(photo(base, spec())).taken).not.toHaveProperty('subSecondMs');
    const letters: Entry[] = [ascii(0x9003, '2026:05:13 14:05:09'), ascii(0x9291, 'abc')];
    expect(okInfo(photo(base, spec({ exif: letters }))).taken).not.toHaveProperty('subSecondMs');
    const digitizedOnly: Entry[] = [ascii(0x9004, '2026:05:13 14:05:10'), ascii(0x9291, '500')];
    expect(okInfo(photo(base, spec({ exif: digitizedOnly }))).taken).not.toHaveProperty('subSecondMs');
  });

  it('names the camera once when the model starts with the make', () => {
    const ifd0 = [ascii(0x010f, 'Canon'), ascii(0x0110, 'Canon EOS R5')];
    expect(okInfo(photo(base, { ifd0 })).camera).toBe('Canon EOS R5');
    expect(okInfo(photo(base, { ifd0: [ascii(0x0110, 'Pixel 8')] })).camera).toBe('Pixel 8');
    expect(okInfo(photo(base, { ifd0: [ascii(0x010f, 'SONY')] })).camera).toBe('SONY');
    expect(okInfo(photo(base, { ifd0: [] })).camera).toBeNull();
  });

  it('defaults a missing or out-of-range orientation to 1', () => {
    expect(okInfo(photo(base, { ifd0: [] })).orientation).toBe(1);
    expect(okInfo(photo(base, { ifd0: withOrientation(9) })).orientation).toBe(1);
    expect(okInfo(photo(base, { ifd0: withOrientation(0) })).orientation).toBe(1);
  });

  it('has no location without EXIF, without a GPS IFD or with an empty one', () => {
    expect(okInfo(photo(base, null)).location).toBeNull();
    expect(okInfo(photo(base, { ifd0: DEFAULT_IFD0 })).location).toBeNull();
    expect(okInfo(photo(base, spec({ gps: [ascii(0x0001, 'N')] }))).location).toBeNull();
  });

  it('counts 0,0, a zero denominator and out-of-range values as no location', () => {
    const at = (lat: [number, number, number], lon: [number, number, number], latRef = 'N', lonRef = 'E') =>
      okInfo(
        photo(
          base,
          spec({
            gps: [
              ascii(0x0001, latRef),
              { tag: 0x0002, type: 5, value: [lat[0], 1, lat[1], 1, lat[2], 1] },
              ascii(0x0003, lonRef),
              { tag: 0x0004, type: 5, value: [lon[0], 1, lon[1], 1, lon[2], 1] },
            ],
          }),
        ),
      ).location;
    expect(at([0, 0, 0], [0, 0, 0])).toBeNull();
    expect(at([91, 0, 0], [10, 0, 0])).toBeNull();
    expect(at([10, 0, 0], [181, 0, 0])).toBeNull();
    expect(at([0, 0, 0], [10, 0, 0])?.lat).toBe(0);
    expect(at([10, 0, 0], [10, 0, 0], 'X')).toBeNull();
    const zeroDen = okInfo(
      photo(
        base,
        spec({
          gps: [
            ascii(0x0001, 'N'),
            { tag: 0x0002, type: 5, value: [48, 0, 51, 1, 30, 1] },
            ascii(0x0003, 'E'),
            { tag: 0x0004, type: 5, value: [2, 1, 17, 1, 40, 1] },
          ],
        }),
      ),
    );
    expect(zeroDen.location).toBeNull();
  });

  it('has a null altitude when none is written', () => {
    const gps = gpsEntries({}).filter((e) => e.tag < 5);
    expect(okInfo(photo(base, spec({ gps }))).location?.altitude).toBeNull();
  });

  it('finds the embedded thumbnail in IFD1', () => {
    const thumb = jpegWith(base, []);
    const bytes = photo(base, spec({ thumbnail: thumb }));
    const info = okInfo(bytes);
    expect(info.thumbnail?.length).toBe(thumb.length);
    const start = info.thumbnail?.start ?? 0;
    expect([...bytes.subarray(start, start + thumb.length)]).toEqual([...thumb]);
  });

  it('ignores a thumbnail that is not a JPEG or runs past the end', () => {
    expect(okInfo(photo(base, spec({ thumbnail: new Uint8Array([1, 2, 3, 4]) }))).thumbnail).toBeNull();
    const past: Entry[] = [
      { tag: 0x0201, type: 4, value: [99_999] },
      { tag: 0x0202, type: 4, value: [10] },
    ];
    expect(okInfo(photo(base, spec({ ifd1: past }))).thumbnail).toBeNull();
  });

  it('reports the format and why a file cannot be used', () => {
    const png = new Uint8Array(readFileSync('tests/fixtures/photos/photo.png'));
    expect(photoInfo(png)).toEqual({ ok: false, format: 'png', reason: 'unsupported' });
    const heic = new Uint8Array([0, 0, 0, 24, ...new TextEncoder().encode('ftypheic'), 0, 0]);
    expect(photoInfo(heic)).toEqual({ ok: false, format: 'heic', reason: 'heic' });
    expect(photoInfo(new Uint8Array([1, 2, 3]))).toEqual({ ok: false, format: 'other', reason: 'unsupported' });
  });

  it('calls a JPEG with a loop in its EXIF or a cut-off header damaged', () => {
    const loop = photo(base, { ifd0: DEFAULT_IFD0, loop: true });
    expect(photoInfo(loop)).toEqual({ ok: false, format: 'jpeg', reason: 'damaged' });
    const cut = photo(base, spec()).subarray(0, 60);
    expect(photoInfo(cut)).toEqual({ ok: false, format: 'jpeg', reason: 'damaged' });
  });

  it('reads the head of a big file when it holds the EXIF', () => {
    const bigProfile = segment(0xe2, new Uint8Array(60_000));
    const full = photo(base, spec(), [bigProfile]);
    const head = full.subarray(0, 20_000);
    expect(photoInfo(head)).toEqual({ ok: false, format: 'jpeg', reason: 'damaged' });
    const info = photoInfo(head, { partial: true });
    expect(info.ok && info.location).not.toBeNull();
  });
});

describe('stripGps', () => {
  const xmp = xmpSegment('<x:xmpmeta exif:GPSLatitude="48,51.5N"/>');
  const iptc = iptcSegment('Paris');
  const original = photo(base, spec({ thumbnail: jpegWith(base, []), ifd1: [] }), [xmp, iptc, comSegment('keep me')]);

  function cleaned() {
    const result = stripGps(original);
    if (!result.ok) throw new Error(`failed: ${result.reason}`);
    return result.bytes;
  }

  it('leaves no position to read back', () => {
    const info = okInfo(cleaned());
    expect(info.location).toBeNull();
    // Everything else is still there.
    expect(info.taken?.text).toBe('2026:05:13 14:05:09');
    expect(info.camera).toBe('Apple iPhone 15 Pro');
    expect(info.thumbnail).not.toBeNull();
  });

  it('leaves the GPS IFD empty and keeps the pointer to it', () => {
    const result = readSegments(cleaned());
    if (!result.ok) throw new Error('unreadable');
    const seg = result.segments.find((s) => s.id === 'Exif\0\0');
    if (!seg) throw new Error('no exif');
    const out = cleaned();
    const exif = readExif(out.subarray(seg.start + 10, seg.start + seg.length));
    expect(exif.ok && exif.value.gps?.entries.size).toBe(0);
  });

  it('removes XMP and Photoshop blocks and nothing else apart from the GPS bytes', () => {
    const out = cleaned();
    const before = readSegments(original);
    const after = readSegments(out);
    if (!before.ok || !after.ok) throw new Error('unreadable');
    const kept = before.segments.filter((s) => s.id !== 'http://ns.adobe.com/xap/1.0/\0' && s.id !== 'Photoshop 3.0\0');
    expect(after.segments.map((s) => [s.marker, s.length, s.id])).toEqual(kept.map((s) => [s.marker, s.length, s.id]));
    expect(after.segments.some((s) => s.id === 'http://ns.adobe.com/xap/1.0/\0')).toBe(false);

    // Compare byte for byte with the GPS IFD and the removed segments masked.
    const exifBefore = before.segments.find((s) => s.id === 'Exif\0\0');
    if (!exifBefore) throw new Error('no exif');
    const tiffStart = exifBefore.start + 10;
    const payload = original.subarray(tiffStart, exifBefore.start + exifBefore.length);
    const parsed = readExif(payload);
    if (!parsed.ok || !parsed.value.gps) throw new Error('no gps');
    const masked = new Set<number>();
    const mask = (from: number, to: number) => {
      for (let i = from; i < to; i++) masked.add(i);
    };
    mask(
      tiffStart + parsed.value.gps.offset,
      tiffStart + parsed.value.gps.offset + 2 + 12 * parsed.value.gps.entries.size + 4,
    );
    for (const e of parsed.value.gps.entries.values())
      if (e.byteLength > 4) mask(tiffStart + e.valueOffset, tiffStart + e.valueOffset + e.byteLength);
    const dropped = before.segments.filter(
      (s) => s.id === 'http://ns.adobe.com/xap/1.0/\0' || s.id === 'Photoshop 3.0\0',
    );
    const survivors: number[] = [];
    for (let i = 0; i < original.length; i++) {
      if (dropped.some((s) => i >= s.start && i < s.start + s.length)) continue;
      survivors.push(i);
    }
    expect(survivors.length).toBe(out.length);
    survivors.forEach((from, to) => {
      if (masked.has(from)) expect(out[to]).toBe(0);
      else expect(out[to]).toBe(original[from]);
    });
    expect(masked.size).toBeGreaterThan(30);
  });

  it('keeps the picture bytes identical', () => {
    const out = cleaned();
    const tail = imageData(base);
    expect([...out.subarray(out.length - tail.length)]).toEqual([...tail]);
  });

  it('does not change the input', () => {
    const copy = original.slice();
    cleaned();
    expect([...original]).toEqual([...copy]);
  });

  it('copies a photo with no EXIF unchanged', () => {
    const plain = photo(base, null);
    const result = stripGps(plain);
    expect(result.ok && [...result.bytes]).toEqual([...plain]);
  });

  it('works on big-endian files too', () => {
    const be = photo(base, spec({ littleEndian: false }));
    const result = stripGps(be);
    expect(result.ok && okInfo(result.bytes).location).toBeNull();
  });

  it('refuses files it cannot read', () => {
    expect(stripGps(new Uint8Array([1, 2, 3]))).toEqual({ ok: false, reason: 'not-jpeg' });
    expect(stripGps(photo(base, { ifd0: DEFAULT_IFD0, loop: true }))).toEqual({ ok: false, reason: 'damaged' });
  });
});

describe('stripAll', () => {
  const profile = iccSegment('Display P3');
  const noisy = photo(base, spec({ ifd0: withOrientation(6) }), [
    profile,
    xmpSegment('<x/>'),
    iptcSegment('Paris'),
    comSegment('hello'),
    adobeSegment(),
    segment(0xe5, new TextEncoder().encode('maker')),
  ]);

  function cleaned(bytes: Uint8Array = noisy) {
    const result = stripAll(bytes);
    if (!result.ok) throw new Error(`failed: ${result.reason}`);
    return result.bytes;
  }

  it('keeps JFIF, the colour profile and Adobe, in that order, and drops the rest', () => {
    const result = readSegments(cleaned());
    if (!result.ok) throw new Error('unreadable');
    const headers = result.segments.filter((s) => s.marker >= 0xe0 && s.marker <= 0xfe);
    expect(headers.map((s) => s.id)).toEqual(['JFIF\0', 'ICC_PROFILE\0', 'Adobe', 'Exif\0\0']);
  });

  it('writes a minimal EXIF with only the orientation when it is not 1', () => {
    const info = okInfo(cleaned());
    expect(info.orientation).toBe(6);
    expect(info.camera).toBeNull();
    expect(info.taken).toBeNull();
    expect(info.location).toBeNull();
    const result = readSegments(cleaned());
    if (!result.ok) throw new Error('unreadable');
    const seg = result.segments.find((s) => s.id === 'Exif\0\0');
    expect(seg?.length).toBe(4 + 32);
  });

  it('writes no EXIF at all when the orientation is 1 or missing', () => {
    for (const bytes of [photo(base, spec()), photo(base, null)]) {
      const result = readSegments(cleaned(bytes));
      if (!result.ok) throw new Error('unreadable');
      expect(result.segments.some((s) => s.id === 'Exif\0\0')).toBe(false);
    }
  });

  it('keeps the profile segment byte for byte and every segment from the frame on', () => {
    const out = cleaned();
    expect([...out.subarray(out.length - imageData(base).length)]).toEqual([...imageData(base)]);
    const icc = readSegments(out);
    if (!icc.ok) throw new Error('unreadable');
    const seg = icc.segments.find((s) => s.id === 'ICC_PROFILE\0');
    expect([...out.subarray(seg?.start, (seg?.start ?? 0) + (seg?.length ?? 0))]).toEqual([...profile]);
  });

  it('keeps the byte order of the original for the orientation', () => {
    for (const littleEndian of [true, false]) {
      const out = cleaned(photo(base, spec({ littleEndian, ifd0: withOrientation(3) })));
      const result = readSegments(out);
      if (!result.ok) throw new Error('unreadable');
      const seg = result.segments.find((s) => s.id === 'Exif\0\0');
      const parsed = readExif(out.subarray((seg?.start ?? 0) + 10, (seg?.start ?? 0) + (seg?.length ?? 0)));
      expect(parsed.ok && parsed.value.littleEndian).toBe(littleEndian);
    }
  });

  it('works for a photo with no APP segments at all', () => {
    const bare = jpegWith(base, []);
    const out = cleaned(bare);
    expect([...out]).toEqual([...bare]);
  });

  it('refuses files it cannot read', () => {
    expect(stripAll(new Uint8Array([1, 2, 3]))).toEqual({ ok: false, reason: 'not-jpeg' });
    expect(stripAll(photo(base, { ifd0: DEFAULT_IFD0, loop: true }))).toEqual({ ok: false, reason: 'damaged' });
  });
});

describe('minimalExif', () => {
  it.each([true, false])('holds only the orientation (little-endian: %s)', (littleEndian) => {
    const payload = minimalExif(8, littleEndian);
    expect(new TextDecoder().decode(payload.subarray(0, 4))).toBe('Exif');
    const parsed = readExif(payload.subarray(6));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    expect(parsed.value.littleEndian).toBe(littleEndian);
    expect([...parsed.value.ifd0.entries.keys()]).toEqual([0x0112]);
    expect(parsed.value.ifd0.entries.get(0x0112)?.value).toEqual([8]);
    expect(payload.length).toBe(32);
  });
});

describe('orientationTransform', () => {
  it.each([
    [1, 'none'],
    [2, 'scaleX(-1)'],
    [3, 'rotate(180deg)'],
    [4, 'scaleY(-1)'],
    [5, 'rotate(-90deg) scaleX(-1)'],
    [6, 'rotate(90deg)'],
    [7, 'rotate(90deg) scaleX(-1)'],
    [8, 'rotate(-90deg)'],
  ] as const)('turns orientation %i into %s', (o, css) => {
    expect(orientationTransform(o)).toBe(css);
  });
});

describe('formatCoordinate', () => {
  it('writes five decimals and hemisphere letters', () => {
    expect(formatCoordinate(48.858372, 2.294481, 'en')).toBe('48.85837° N, 2.29448° E');
    expect(formatCoordinate(-33.8568, -151.2153, 'en')).toBe('33.85680° S, 151.21530° W');
  });

  it('calls zero north and east, and rounds half away', () => {
    expect(formatCoordinate(0, 0, 'en')).toBe('0.00000° N, 0.00000° E');
    expect(formatCoordinate(10.000005, 20.000004, 'en')).toBe('10.00001° N, 20.00000° E');
  });

  it('uses the locale for the separator', () => {
    expect(formatCoordinate(1.5, 2.5, 'de')).toBe('1,50000° N, 2,50000° E');
  });
});
