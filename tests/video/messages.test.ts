import { describe, expect, it } from 'vitest';
import {
  clock,
  failureFrom,
  fileLine,
  framesProgress,
  makeWords,
  makingLine,
  MAP_FAILED,
  MapUnavailableError,
  madeIn,
  percent,
  photosHint,
  previewSizeLine,
  sizeLine,
  statsLabel,
  summaryLine,
  timeLeftLine,
  totalsLine,
} from '../../src/scripts/video/messages';
import { LENGTHS, QUALITIES, SHAPES } from '../../src/scripts/video/spec';

describe('summaryLine', () => {
  it('reads like the story for 1080p tall on a phone and on a desktop', () => {
    expect(summaryLine({ shape: 'tall', quality: 1080, length: 30 }, true)).toBe(
      '1080 × 1920, 30 s. About 2 minutes to make, about 30 MB.',
    );
    expect(summaryLine({ shape: 'tall', quality: 1080, length: 30 }, false)).toBe(
      '1080 × 1920, 30 s. Less than a minute to make, about 30 MB.',
    );
  });
  it('says one minute in the singular', () => {
    // 720p, 30 s on a phone: 3 + 900/15 = 63 s -> 2 minutes; 720p 15 s on a phone: 3 + 450/15 = 33 s.
    expect(summaryLine({ shape: 'wide', quality: 720, length: 15 }, true)).toBe(
      '1280 × 720, 15 s. Less than a minute to make, about 8 MB.',
    );
    expect(makeWords({ kind: 'minutes', minutes: 1 })).toBe('About 1 minute to make');
    expect(makeWords({ kind: 'minutes', minutes: 3 })).toBe('About 3 minutes to make');
  });
  it.each(SHAPES.flatMap((s) => LENGTHS.flatMap((l) => QUALITIES.map((q) => [s, l, q] as const))))(
    'has the size, length, time and megabytes for %s %i s %ip',
    (shape, length, quality) => {
      expect(summaryLine({ shape, length, quality }, false)).toMatch(
        /^\d{3,4} × \d{3,4}, \d+ s\. (Less than a minute|About \d+ minutes?) to make, about \d+ MB\.$/,
      );
    },
  );
});

describe('small formats', () => {
  it('counts placed photos in the singular and plural', () => {
    expect(photosHint(1)).toBe('1 photo placed in the Photos tab');
    expect(photosHint(5)).toBe('5 photos placed in the Photos tab');
  });
  it('names the stats by what the track has', () => {
    expect(statsLabel({ time: true, climb: true })).toBe('Distance, time and climb');
    expect(statsLabel({ time: false, climb: true })).toBe('Distance and climb');
    expect(statsLabel({ time: true, climb: false })).toBe('Distance and time');
    expect(statsLabel({ time: false, climb: false })).toBe('Distance');
  });
  it('writes sizes, the clock and progress', () => {
    expect(sizeLine(1080, 1920)).toBe('1080 × 1920');
    expect(previewSizeLine(360, 640)).toBe('360 × 640 · 30 fps');
    expect(clock(13.9, 30)).toBe('0:13 / 0:30');
    expect(clock(75, 60)).toBe('1:15 / 1:00');
    expect(clock(-3, 30)).toBe('0:00 / 0:30');
    expect(framesProgress(378, 900)).toBe('378 / 900');
    expect(percent(0.426)).toBe('42%');
    expect(percent(2)).toBe('100%');
  });
  it('words the time left', () => {
    expect(timeLeftLine({ kind: 'working-out' })).toBe('Working out the time left…');
    expect(timeLeftLine({ kind: 'seconds', seconds: 40 })).toBe('About 40 s left');
    expect(timeLeftLine({ kind: 'minutes', minutes: 3 })).toBe('About 3 min left');
  });
  it('words what is being made and what was made', () => {
    expect(makingLine({ shape: 'tall', quality: 1080, length: 30, map: 'night' })).toBe('1080 × 1920, 30 s, Night map');
    expect(makingLine({ shape: 'wide', quality: 720, length: 15, map: 'paper' })).toBe('1280 × 720, 15 s, Paper map');
    expect(madeIn(72)).toBe('Made in 1 min 12 s on this device.');
    expect(fileLine({ shape: 'tall', quality: 1080, length: 30 }, 28_400_000)).toBe('MP4 · 1080 × 1920 · 30 s · 28 MB');
    expect(fileLine({ shape: 'tall', quality: 1080, length: 30 }, 10)).toBe('MP4 · 1080 × 1920 · 30 s · 1 MB');
  });
  it('writes the end card totals, leaving out what the track lacks', () => {
    expect(
      totalsLine([
        { id: 'distance', value: '18.4', unit: 'km' },
        { id: 'time', value: '5:12', unit: 'h' },
        { id: 'climb', value: '600', unit: 'm' },
      ]),
    ).toBe('18.4 km · 5:12 h · 600 m climb');
    expect(totalsLine([{ id: 'distance', value: '18.4', unit: 'km' }])).toBe('18.4 km');
  });
});

describe('failureFrom', () => {
  it('names a map failure whatever the quality', () => {
    expect(failureFrom(new MapUnavailableError(), 1080)).toEqual(MAP_FAILED);
    expect(MAP_FAILED).toMatchObject({ title: "The map didn't load", retry: 'again' });
  });
  it.each([
    ['a QuotaExceededError', new DOMException('full', 'QuotaExceededError')],
    ['a RangeError', new RangeError('Array buffer allocation failed')],
    ['a message about memory', new Error('Out of Memory while encoding')],
  ])('offers 720p after %s at 1080p', (_name, error) => {
    expect(failureFrom(error, 1080)).toEqual({
      title: "The video couldn't be finished",
      body: 'The browser ran out of memory at 1080p. Try 720p, or a shorter video.',
      retry: '720p',
    });
  });
  it('offers a shorter video after running out of memory at 720p', () => {
    expect(failureFrom(new RangeError('x'), 720)).toEqual({
      title: "The video couldn't be finished",
      body: 'The browser ran out of memory. Try a shorter video.',
      retry: 'again',
    });
  });
  it.each([new Error('encoder broke'), 'a string', null, undefined])('says something went wrong for %s', (error) => {
    expect(failureFrom(error, 1080)).toEqual({
      title: "The video couldn't be finished",
      body: 'Something went wrong while making the video. Try again.',
      retry: 'again',
    });
  });
});
