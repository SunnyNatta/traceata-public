import { describe, expect, it } from 'vitest';
import {
  PHOTOS_FIRST_MESSAGE,
  READ_MESSAGES,
  readMessage,
  type ReadFailure,
} from '../../src/scripts/workspace/messages';

describe('readMessage', () => {
  it('says what formats the workspace opens, and that FIT cannot yet, for an unknown file', () => {
    expect(readMessage('not-gpx')).toBe(
      "This file isn't GPX, KML, KMZ, GeoJSON, TCX or CSV. FIT files can't be opened here yet.",
    );
  });
  it('names the format of a damaged file', () => {
    expect(readMessage('unreadable', 'kml')).toBe("This KML file couldn't be read. It may be damaged or cut short.");
    expect(readMessage('rejected', 'geojson')).toBe(
      "This GeoJSON file couldn't be read. It may be damaged or cut short.",
    );
  });
  it('says "file" when the format is not known', () => {
    expect(readMessage('unreadable')).toBe("This file couldn't be read. It may be damaged or cut short.");
  });
  it('has the empty and KMZ messages the story words', () => {
    expect(readMessage('empty')).toBe('This file has no tracks, routes or points to show.');
    expect(readMessage('kmz-too-big')).toBe(
      'This KMZ unpacks to more than 100 MB, which is more than the workspace can open.',
    );
    expect(readMessage('kmz-unsupported')).toBe("This KMZ file uses a format that can't be opened here.");
  });
  it('has a message for every reason', () => {
    const reasons: ReadFailure[] = [
      'too-big',
      'not-gpx',
      'unreadable',
      'empty',
      'rejected',
      'kmz-too-big',
      'kmz-unsupported',
    ];
    for (const r of reasons) expect(READ_MESSAGES[r]).not.toBe('');
  });
});

describe('PHOTOS_FIRST_MESSAGE', () => {
  it('asks for the track before the photos', () => {
    expect(PHOTOS_FIRST_MESSAGE).toBe('Open the GPX track first, then add the photos.');
  });
});
