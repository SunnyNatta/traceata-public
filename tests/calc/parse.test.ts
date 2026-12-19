import { describe, expect, it } from 'vitest';
import { checkRange, parseNumberInput } from '../../src/lib/calc/parse';

describe('parseNumberInput', () => {
  it.each([
    ['12', 'en', 12],
    ['12.5', 'en', 12.5],
    ['1,500', 'en', 1500],
    ['1,500.5', 'en', 1500.5],
    [' 7 ', 'en', 7],
    ['1,5', 'de', 1.5],
    ['1,5', 'fr', 1.5],
    ['1.500,5', 'de', 1500.5],
    ['1500', 'de', 1500],
    ['-3', 'en', -3],
  ])('reads %s in %s as %d', (raw, locale, value) => {
    expect(parseNumberInput(raw, locale)).toEqual({ ok: true, value });
  });

  it.each(['', '   '])('rejects blank input %j as empty', (raw) => {
    expect(parseNumberInput(raw, 'en')).toEqual({ ok: false, reason: 'empty' });
  });

  it.each(['abc', '1.2.3', '12 km', 'Infinity', '--4'])('rejects %j as nan', (raw) => {
    expect(parseNumberInput(raw, 'en')).toEqual({ ok: false, reason: 'nan' });
  });
});

describe('checkRange', () => {
  it('accepts values on the edges', () => {
    expect(checkRange(0.1, 0.1, 200)).toEqual({ ok: true, value: 0.1 });
    expect(checkRange(200, 0.1, 200)).toEqual({ ok: true, value: 200 });
  });
  it('rejects values outside', () => {
    expect(checkRange(0.09, 0.1, 200)).toEqual({ ok: false, reason: 'range' });
    expect(checkRange(200.1, 0.1, 200)).toEqual({ ok: false, reason: 'range' });
  });
});
