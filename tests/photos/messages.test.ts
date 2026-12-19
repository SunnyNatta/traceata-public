import { describe, expect, it } from 'vitest';
import {
  cleanedMessage,
  cleaningProgress,
  readingProgress,
  SHARE_LIMIT_MESSAGE,
  TOO_BIG_MESSAGE,
  downloadLabel,
  limitMessages,
  summaryText,
  unsupportedNote,
} from '../../src/scripts/photos/messages';

describe('unsupportedNote', () => {
  it('says what to do about HEIC', () => {
    expect(unsupportedNote('heic')).toContain("HEIC photos can't be read yet.");
    expect(unsupportedNote('heic')).toContain('Settings › Camera › Formats › Most Compatible');
  });

  it('names the supported format for anything else and the damage for a broken JPEG', () => {
    expect(unsupportedNote('unsupported')).toBe('Only JPEG photos are supported for now.');
    expect(unsupportedNote('damaged')).toBe("This photo couldn't be read. It may be damaged.");
  });
});

describe('limitMessages', () => {
  it('says how many were not added and which photos were too big', () => {
    expect(limitMessages({ accepted: [], tooMany: 3, tooBig: ['a.jpg', 'b.jpg'] })).toEqual([
      'a.jpg is larger than 50 MB and was not added.',
      'b.jpg is larger than 50 MB and was not added.',
      'Only 500 photos can be checked at once. 3 photos were not added.',
    ]);
  });

  it('says photo in the singular and nothing when nothing was left out', () => {
    expect(limitMessages({ accepted: [0], tooMany: 1, tooBig: [] })).toEqual([
      'Only 500 photos can be checked at once. 1 photo was not added.',
    ]);
    expect(limitMessages({ accepted: [0], tooMany: 0, tooBig: [] })).toEqual([]);
  });
});

describe('summaryText', () => {
  it('counts the photos that show where they were taken', () => {
    expect(summaryText(5, 2)).toEqual({ lead: '2 of 5 photos', rest: ' show where they were taken.', none: false });
    expect(summaryText(1, 1)).toEqual({ lead: '1 of 1 photo', rest: ' shows where it was taken.', none: false });
  });

  it('says none when there are none', () => {
    expect(summaryText(4, 0)).toEqual({
      lead: '',
      rest: 'None of these 4 photos show where they were taken.',
      none: true,
    });
    expect(summaryText(1, 0)).toEqual({ lead: '', rest: 'This photo does not show where it was taken.', none: true });
  });

  it('uses digit grouping for big counts', () => {
    expect(summaryText(1200, 1000).lead).toBe('1,000 of 1,200 photos');
  });
});

describe('cleanedMessage', () => {
  it('says how many copies were made and that originals are untouched', () => {
    expect(cleanedMessage(3)).toBe("3 cleaned copies made. Your original photos aren't changed.");
    expect(cleanedMessage(1)).toBe("1 cleaned copy made. Your original photos aren't changed.");
  });
});

describe('downloadLabel', () => {
  it('counts the checked photos', () => {
    expect(downloadLabel(1)).toBe('Download 1 cleaned photo');
    expect(downloadLabel(12)).toBe('Download 12 cleaned photos');
    expect(downloadLabel(0)).toBe('Download cleaned photos');
  });
});

describe('progress and fixed messages', () => {
  it('counts photos read and cleaned', () => {
    expect(readingProgress(40, 300)).toBe('Reading 40 of 300 photos…');
    expect(cleaningProgress(1, 1)).toBe('Cleaning 1 of 1 photo…');
  });

  it('keeps the wording the story gives', () => {
    expect(TOO_BIG_MESSAGE).toBe(
      'These photos add up to more than 1 GB. Uncheck some to download them in smaller batches.',
    );
    expect(SHARE_LIMIT_MESSAGE).toBe('Share up to 50 photos at once.');
  });
});
