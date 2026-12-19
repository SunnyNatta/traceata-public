// Writes the photo fixtures next to this file from base.jpg (64 x 48 px) and the test builder, so no external tool
// is needed: `node tests/fixtures/photos/make.mjs`. photo.png is a plain PNG of the same picture.
// @ts-check
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as b from '../../photos/builder.ts';

const here = dirname(fileURLToPath(import.meta.url));
const base = new Uint8Array(readFileSync(join(here, 'base.jpg')));
const write = (/** @type {string} */ name, /** @type {Uint8Array} */ bytes) => writeFileSync(join(here, name), bytes);
const ifd0 = (/** @type {number} */ orientation) =>
  b.DEFAULT_IFD0.map((e) => (e.tag === 0x0112 ? b.short(0x0112, orientation) : e));
const exif = b.DEFAULT_EXIF;

write('gps-le.jpg', b.photo(base, { littleEndian: true, ifd0: ifd0(1), exif, gps: b.gpsEntries({}) }));
write(
  'gps-be.jpg',
  b.photo(base, {
    littleEndian: false,
    ifd0: ifd0(1),
    exif,
    gps: b.gpsEntries({ south: true, west: true, belowSea: true, altitude: 12 }),
  }),
);
write('no-gps.jpg', b.photo(base, { littleEndian: true, ifd0: ifd0(1), exif }));
write(
  'gps-zero.jpg',
  b.photo(base, {
    ifd0: ifd0(1),
    exif,
    gps: [
      b.ascii(0x0001, 'N'),
      { tag: 0x0002, type: b.RATIONAL, value: [0, 1, 0, 1, 0, 1] },
      b.ascii(0x0003, 'E'),
      { tag: 0x0004, type: b.RATIONAL, value: [0, 1, 0, 1, 0, 1] },
    ],
  }),
);
write('orientation-6.jpg', b.photo(base, { littleEndian: true, ifd0: ifd0(6), exif, gps: b.gpsEntries({}) }));
write(
  'xmp-gps.jpg',
  b.photo(base, { ifd0: ifd0(1), exif }, [
    b.xmpSegment(
      '<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF><rdf:Description exif:GPSLatitude="48,51.5N" exif:GPSLongitude="2,17.7E"/></rdf:RDF></x:xmpmeta>',
    ),
  ]),
);
write('iptc-city.jpg', b.photo(base, { ifd0: ifd0(1), exif, gps: b.gpsEntries({}) }, [b.iptcSegment('Paris')]));
write(
  'icc-p3.jpg',
  b.photo(base, { ifd0: ifd0(6), exif, gps: b.gpsEntries({}) }, [
    b.iccSegment('Display P3'),
    b.comSegment('a comment'),
  ]),
);
write(
  'thumbnail.jpg',
  b.photo(base, { littleEndian: true, ifd0: ifd0(1), exif, gps: b.gpsEntries({}), thumbnail: b.jpegWith(base, []) }),
);
write('damaged-ifd-loop.jpg', b.photo(base, { ifd0: ifd0(1), loop: true }));
write('truncated.jpg', b.photo(base, { ifd0: ifd0(1), exif, gps: b.gpsEntries({}) }).subarray(0, 120));
write(
  'photo.heic',
  Uint8Array.from([0, 0, 0, 24, ...new TextEncoder().encode('ftypheic'), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]),
);

// WEB-010 photo walk: these line up with tests/fixtures/gpx/photo-walk.gpx (local time UTC+02:00, 10:00 to 10:10 and
// 10:30 to 10:40). The camera photo has no GPS, no offset and big-endian bytes; the offset one names +02:00 and
// sub-seconds and was taken in the second segment; the phone one has its own position between the two segments;
// one has no time at all. Like a camera's, each carries a small thumbnail of itself.
const walkIfd0 = (/** @type {string} */ make, /** @type {string} */ model) => [
  b.ascii(0x010f, make),
  b.ascii(0x0110, model),
  b.short(0x0112, 1),
];
write(
  'camera-no-gps-be.jpg',
  b.photo(base, {
    littleEndian: false,
    thumbnail: b.jpegWith(base, []),
    ifd0: walkIfd0('Canon', 'EOS R6'),
    exif: [b.ascii(0x9003, '2026:06:03 10:03:20'), b.ascii(0x9004, '2026:06:03 10:03:20')],
  }),
);
write(
  'camera-offset.jpg',
  b.photo(base, {
    littleEndian: true,
    thumbnail: b.jpegWith(base, []),
    ifd0: walkIfd0('Sony', 'ILCE-7M4'),
    exif: [b.ascii(0x9003, '2026:06:03 10:35:30'), b.ascii(0x9011, '+02:00'), b.ascii(0x9291, '250')],
  }),
);
write(
  'phone-gps.jpg',
  b.photo(base, {
    littleEndian: true,
    thumbnail: b.jpegWith(base, []),
    ifd0: walkIfd0('Apple', 'iPhone 15 Pro'),
    exif: [b.ascii(0x9003, '2026:06:03 10:07:00'), b.ascii(0x9011, '+02:00')],
    gps: [
      b.ascii(0x0001, 'N'),
      b.dms(0x0002, 46, 30, 30600),
      b.ascii(0x0003, 'E'),
      b.dms(0x0004, 8, 0, 30600),
      { tag: 0x0005, type: b.BYTE, value: [0] },
      { tag: 0x0006, type: b.RATIONAL, value: [12000, 10] },
    ],
  }),
);
write('no-time.jpg', b.photo(base, { littleEndian: true, ifd0: walkIfd0('Nikon', 'Z6') }));

// WEB-016: a JPEG with no EXIF at all (only a JFIF header), for the GPS writer.
write('no-exif.jpg', b.photo(base, null));
