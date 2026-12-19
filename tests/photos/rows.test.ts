import { describe, expect, it } from 'vitest';
import {
  admitFiles,
  cleanedArchiveName,
  compareRows,
  downloadState,
  formatAltitude,
  formatTaken,
  HEAD_BYTES,
  isPhotoDrop,
  MAX_BATCH_BYTES,
  MAX_PHOTO_BYTES,
  MAX_PHOTOS,
  takenInstant,
  uniqueNames,
  type SortKey,
} from '../../src/scripts/photos/rows';

const MB = 1024 * 1024;

describe('limits', () => {
  it('keeps the numbers the story names', () => {
    expect(MAX_PHOTOS).toBe(500);
    expect(MAX_PHOTO_BYTES).toBe(50 * MB);
    expect(HEAD_BYTES).toBe(262_144);
    expect(MAX_BATCH_BYTES).toBe(1024 * MB);
  });
});

describe('admitFiles', () => {
  const file = (name: string, size = 1000) => ({ name, size });

  it('takes everything under the limits', () => {
    expect(admitFiles(0, [file('a.jpg'), file('b.jpg')])).toEqual({ accepted: [0, 1], tooMany: 0, tooBig: [] });
  });

  it('refuses a photo over 50 MB by name, and only that one', () => {
    const result = admitFiles(0, [file('a.jpg'), file('big.jpg', 50 * MB + 1), file('c.jpg')]);
    expect(result).toEqual({ accepted: [0, 2], tooMany: 0, tooBig: ['big.jpg'] });
  });

  it('accepts a photo of exactly 50 MB', () => {
    expect(admitFiles(0, [file('edge.jpg', 50 * MB)]).accepted).toEqual([0]);
  });

  it('stops at 500 photos and counts the ones left out', () => {
    const files = Array.from({ length: 12 }, (_, i) => file(`p${i}.jpg`));
    const result = admitFiles(495, files);
    expect(result.accepted).toEqual([0, 1, 2, 3, 4]);
    expect(result.tooMany).toBe(7);
  });

  it('adds nothing when the list is full', () => {
    expect(admitFiles(500, [file('a.jpg')])).toEqual({ accepted: [], tooMany: 1, tooBig: [] });
  });

  it('does not count a photo that is too big against the room left', () => {
    const result = admitFiles(499, [file('big.jpg', 60 * MB), file('ok.jpg')]);
    expect(result).toEqual({ accepted: [1], tooMany: 0, tooBig: ['big.jpg'] });
  });
});

describe('takenInstant', () => {
  it('reads the EXIF text as a time and applies the offset', () => {
    const plain = takenInstant({ text: '2026:05:13 14:05:09', offsetMinutes: null });
    const plus2 = takenInstant({ text: '2026:05:13 14:05:09', offsetMinutes: 120 });
    expect(plain).toBe(Date.UTC(2026, 4, 13, 14, 5, 9));
    expect(plus2).toBe(Date.UTC(2026, 4, 13, 12, 5, 9));
  });

  it.each(['', 'yesterday', '2026:13:40 99:00:00', '    :  :     :  :  '])('gives null for %j', (text) => {
    expect(takenInstant({ text, offsetMinutes: null })).toBeNull();
  });

  it('gives null for no date', () => {
    expect(takenInstant(null)).toBeNull();
  });
});

describe('formatTaken', () => {
  it('shows the time as written, with the offset label when there is one', () => {
    expect(formatTaken({ text: '2026:05:13 14:05:09', offsetMinutes: 120 }, 'en-GB')).toBe(
      '13 May 2026, 14:05 UTC+02:00',
    );
    expect(formatTaken({ text: '2026:05:13 14:05:09', offsetMinutes: -330 }, 'en-GB')).toBe(
      '13 May 2026, 14:05 UTC-05:30',
    );
    expect(formatTaken({ text: '2026:05:13 14:05:09', offsetMinutes: 0 }, 'en-GB')).toBe(
      '13 May 2026, 14:05 UTC+00:00',
    );
  });

  it('shows the time on a 24-hour clock whatever the locale', () => {
    expect(formatTaken({ text: '2026:05:13 14:05:09', offsetMinutes: 120 }, 'en')).toBe(
      'May 13, 2026, 14:05 UTC+02:00',
    );
  });

  it('shows no offset when the camera wrote none', () => {
    expect(formatTaken({ text: '2026:05:13 14:05:09', offsetMinutes: null }, 'en-GB')).toBe('13 May 2026, 14:05');
  });

  it('shows the text as it is when it is not a date, and nothing for no date', () => {
    expect(formatTaken({ text: 'unknown', offsetMinutes: null }, 'en')).toBe('unknown');
    expect(formatTaken(null, 'en')).toBeNull();
  });
});

describe('formatAltitude', () => {
  it('writes metres or feet', () => {
    expect(formatAltitude(35, 'metric', 'en')).toBe('35 m');
    expect(formatAltitude(35, 'imperial', 'en')).toBe('115 ft');
  });

  it('rounds and keeps the sign below sea level', () => {
    expect(formatAltitude(-12.4, 'metric', 'en')).toBe('-12 m');
    expect(formatAltitude(1234.6, 'metric', 'en')).toBe('1,235 m');
  });
});

describe('compareRows', () => {
  const row = (name: string, located: boolean, taken: string | null): SortKey => ({
    name,
    located,
    taken: taken ? { text: taken, offsetMinutes: null } : null,
  });

  it('puts photos with a location first, then by date, oldest first, then undated by name', () => {
    const rows = [
      row('z-no-gps.jpg', false, '2026:01:01 00:00:00'),
      row('b-undated.jpg', true, null),
      row('late.jpg', true, '2026:03:01 10:00:00'),
      row('a-undated.jpg', true, null),
      row('early.jpg', true, '2026:02:01 10:00:00'),
      row('a-no-gps.jpg', false, null),
    ];
    expect(rows.toSorted(compareRows).map((r) => r.name)).toEqual([
      'early.jpg',
      'late.jpg',
      'a-undated.jpg',
      'b-undated.jpg',
      'z-no-gps.jpg',
      'a-no-gps.jpg',
    ]);
  });

  it('breaks a tie in time by name', () => {
    const rows = [row('b.jpg', true, '2026:01:01 00:00:00'), row('a.jpg', true, '2026:01:01 00:00:00')];
    expect(rows.toSorted(compareRows).map((r) => r.name)).toEqual(['a.jpg', 'b.jpg']);
  });
});

describe('uniqueNames', () => {
  it('keeps names and numbers repeats before the extension', () => {
    expect(uniqueNames(['a.jpg', 'b.jpg', 'a.jpg', 'a.jpg'])).toEqual(['a.jpg', 'b.jpg', 'a (2).jpg', 'a (3).jpg']);
  });

  it('treats names that differ only by case as the same file', () => {
    expect(uniqueNames(['A.JPG', 'a.jpg'])).toEqual(['A.JPG', 'a (2).jpg']);
  });

  it('handles names with no extension and takes folders out of a name', () => {
    expect(uniqueNames(['photo', 'photo'])).toEqual(['photo', 'photo (2)']);
    expect(uniqueNames(['a/b.jpg', 'c\\d.jpg'])).toEqual(['a-b.jpg', 'c-d.jpg']);
  });

  it('does not collide with a name it made earlier', () => {
    expect(uniqueNames(['a.jpg', 'a.jpg', 'a (2).jpg'])).toEqual(['a.jpg', 'a (2).jpg', 'a (2) (2).jpg']);
  });
});

describe('cleanedArchiveName', () => {
  it('names the ZIP after what was removed', () => {
    expect(cleanedArchiveName('location')).toBe('photos-without-location.zip');
    expect(cleanedArchiveName('all')).toBe('photos-without-metadata.zip');
  });
});

describe('downloadState', () => {
  it('is empty with nothing checked', () => {
    expect(downloadState([])).toEqual({ kind: 'empty' });
  });

  it('is ready under 1 GB with the count and the sizes', () => {
    expect(downloadState([MB, 2 * MB])).toEqual({ kind: 'ready', count: 2, bytes: 3 * MB });
  });

  it('is ready at exactly 1 GB and too big one byte over', () => {
    expect(downloadState([MAX_BATCH_BYTES]).kind).toBe('ready');
    expect(downloadState([MAX_BATCH_BYTES, 1])).toEqual({ kind: 'too-big', count: 2, bytes: MAX_BATCH_BYTES + 1 });
  });
});

describe('isPhotoDrop', () => {
  it('is a photo drop when every file is a picture, of any format the photo tool names', () => {
    expect(isPhotoDrop(['jpeg', 'jpeg'])).toBe(true);
    expect(isPhotoDrop(['jpeg', 'heic', 'png', 'webp', 'gif'])).toBe(true);
  });
  it('is not one when any file is something else, or when there are no files', () => {
    expect(isPhotoDrop(['jpeg', 'other'])).toBe(false);
    expect(isPhotoDrop(['other'])).toBe(false);
    expect(isPhotoDrop([])).toBe(false);
  });
});
