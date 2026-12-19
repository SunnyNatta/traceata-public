import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { photoInfo, stripAll, stripGps } from '../../src/scripts/photos/exif';

const load = (name: string) => new Uint8Array(readFileSync(`tests/fixtures/photos/${name}`));
const info = (name: string) => photoInfo(load(name));

// The e2e photo fixtures (made by tests/fixtures/photos/make.mjs) read as the specs expect.
describe('photo fixtures', () => {
  it('gps-le.jpg and gps-be.jpg carry a position in both byte orders', () => {
    const le = info('gps-le.jpg');
    const be = info('gps-be.jpg');
    expect(le.ok && le.location?.lat).toBeGreaterThan(48);
    expect(le.ok && le.location?.altitude).toBe(35);
    expect(be.ok && be.location?.lat).toBeLessThan(-48);
    expect(be.ok && be.location?.lon).toBeLessThan(-2);
    expect(be.ok && be.location?.altitude).toBe(-12);
  });

  it('no-gps.jpg and gps-zero.jpg show no location', () => {
    for (const name of ['no-gps.jpg', 'gps-zero.jpg', 'xmp-gps.jpg']) {
      const result = info(name);
      expect(result.ok && result.location).toBeNull();
    }
  });

  it('orientation-6.jpg and thumbnail.jpg carry their special part', () => {
    const turned = info('orientation-6.jpg');
    expect(turned.ok && turned.orientation).toBe(6);
    const thumb = info('thumbnail.jpg');
    expect(thumb.ok && thumb.thumbnail).not.toBeNull();
  });

  it('unreadable files give a reason', () => {
    expect(info('damaged-ifd-loop.jpg')).toMatchObject({ ok: false, reason: 'damaged' });
    expect(info('truncated.jpg')).toMatchObject({ ok: false, reason: 'damaged' });
    expect(info('photo.heic')).toMatchObject({ ok: false, reason: 'heic' });
    expect(info('photo.png')).toMatchObject({ ok: false, reason: 'unsupported' });
  });

  it.each(['gps-le.jpg', 'gps-be.jpg', 'orientation-6.jpg', 'iptc-city.jpg', 'icc-p3.jpg', 'thumbnail.jpg'])(
    'both cleanings of %s leave no position',
    (name) => {
      for (const clean of [stripGps, stripAll]) {
        const out = clean(load(name));
        expect(out.ok).toBe(true);
        if (!out.ok) continue;
        const again = photoInfo(out.bytes);
        expect(again.ok && again.location).toBeNull();
      }
    },
  );

  it('stripAll keeps the orientation of orientation-6.jpg and icc-p3.jpg', () => {
    for (const name of ['orientation-6.jpg', 'icc-p3.jpg']) {
      const out = stripAll(load(name));
      const again = out.ok ? photoInfo(out.bytes) : null;
      expect(again?.ok && again.orientation).toBe(6);
    }
  });
});
