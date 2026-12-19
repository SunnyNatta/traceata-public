import { describe, expect, it } from 'vitest';
import { clockLabel, durationLabel } from '../../src/lib/calc/format';

describe('durationLabel', () => {
  it.each([
    [5 + 40 / 60, '5 h 40 min'],
    [3, '3 h 00 min'],
    [0.8, '48 min'],
    [0, '0 min'],
    [1, '1 h 00 min'],
    [59.6 / 60, '1 h 00 min'],
  ])('writes %d hours as %s', (hours, text) => {
    expect(durationLabel(hours, 'en')).toBe(text);
  });
  it('uses the day form from 24 h', () => {
    expect(durationLabel(26, 'en')).toBe('1 d 2 h');
  });
});

describe('clockLabel', () => {
  it('writes the time in the visitor locale', () => {
    expect(clockLabel({ minutes: 12 * 60 + 15, nextDay: false, days: 0 }, 'en-US')).toBe('12:15 PM');
    expect(clockLabel({ minutes: 12 * 60 + 15, nextDay: false, days: 0 }, 'en-GB')).toBe('12:15');
  });
  it('adds +1 day past midnight', () => {
    expect(clockLabel({ minutes: 90, nextDay: true, days: 1 }, 'en-GB')).toBe('01:30 +1 day');
  });
  it('pluralises several days', () => {
    expect(clockLabel({ minutes: 0, nextDay: true, days: 2 }, 'en-GB')).toBe('00:00 +2 days');
  });
});
