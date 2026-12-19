import { describe, expect, it } from 'vitest';
import type { PhotoPlacement, Placement } from '../../src/scripts/photos/match';
import { geotagPosition } from '../../src/scripts/photos/geotag';
import {
  GEOTAG_ARCHIVE_SUFFIX,
  geotagDoneMessage,
  geotagFailedNote,
  geotagLabel,
  geotagProgress,
  tooMuchDataNote,
} from '../../src/scripts/photos/geotagMessages';

const found: Placement = {
  index: 3,
  lon: 8.5,
  lat: 46.25,
  ele: 1200,
  along: 100,
  offsetMs: 0,
  context: 'within',
};

const byTime: PhotoPlacement = { kind: 'time', instant: 1_000_000, placement: found, fromPhotoOffset: false };
const own: PhotoPlacement = {
  kind: 'own',
  lon: 1,
  lat: 2,
  instant: 2_000_000,
  placement: found,
  fromPhotoOffset: true,
};

describe('geotagPosition', () => {
  it('writes the position WEB-010 shows: the track point closest in time, with its elevation and the photo time', () => {
    expect(geotagPosition(byTime, false)).toEqual({ lat: 46.25, lon: 8.5, ele: 1200, utcMs: 1_000_000 });
  });

  it('leaves the elevation out when the track point has none', () => {
    const placed: PhotoPlacement = { ...byTime, placement: { ...found, ele: null } };
    expect(geotagPosition(placed, false)?.ele).toBeNull();
  });

  it('skips a photo that has a location of its own', () => {
    expect(geotagPosition(own, false)).toBeNull();
  });

  it('replaces its own location with the track position when asked to', () => {
    expect(geotagPosition(own, true)).toEqual({ lat: 46.25, lon: 8.5, ele: 1200, utcMs: 2_000_000 });
  });

  it('skips a photo with its own location that has no time to place it by', () => {
    expect(geotagPosition({ ...own, instant: null, placement: null }, true)).toBeNull();
  });

  it('skips a photo that is not on the track', () => {
    expect(geotagPosition({ kind: 'none' }, true)).toBeNull();
  });

  it('rounds the photo time to a whole millisecond', () => {
    expect(geotagPosition({ ...byTime, instant: 1_000_000.4 }, false)?.utcMs).toBe(1_000_000);
  });
});

describe('geotag messages', () => {
  it('labels the download with the count and the right plural', () => {
    expect(geotagLabel(0)).toBe('Download geotagged photos');
    expect(geotagLabel(1)).toBe('Download 1 geotagged photo');
    expect(geotagLabel(1200)).toBe('Download 1,200 geotagged photos');
  });

  it('names the photo that has too much data', () => {
    expect(tooMuchDataNote('IMG_1.jpg')).toBe('IMG_1.jpg has too much data to add a location to.');
  });

  it('names the photo that could not be read', () => {
    expect(geotagFailedNote('a.jpg')).toBe("a.jpg couldn't be read to add a location. It may be damaged.");
  });

  it('says how many copies were made, and that originals are unchanged', () => {
    expect(geotagDoneMessage(1)).toBe("1 geotagged copy made. Your original photos aren't changed.");
    expect(geotagDoneMessage(3)).toBe("3 geotagged copies made. Your original photos aren't changed.");
  });

  it('shows progress while copies are made', () => {
    expect(geotagProgress(2, 12)).toBe('Adding locations to 2 of 12 photos…');
    expect(geotagProgress(1, 1)).toBe('Adding locations to 1 of 1 photo…');
  });

  it('names the archive suffix the story asks for', () => {
    expect(GEOTAG_ARCHIVE_SUFFIX).toBe('geotagged-photos');
  });
});
