import { describe, expect, it } from 'vitest';
import { alpha2Of, countryName } from '../../src/data/countries/names';

describe('countryName', () => {
  it('keeps the data’s English name in English', () => {
    expect(countryName('USA', 'United States of America', 'en')).toBe('United States of America');
    expect(countryName('CZE', 'Czech Republic', 'en')).toBe('Czech Republic');
  });
  it('asks Intl for other languages', () => {
    expect(countryName('DEU', 'Germany', 'de')).toBe('Deutschland');
    expect(countryName('JPN', 'Japan', 'ja')).toBe('日本');
  });
  it('keeps the data name for a Natural Earth code without an ISO code', () => {
    expect(alpha2Of('SOL')).toBeNull();
    expect(countryName('SOL', 'Somaliland', 'de')).toBe('Somaliland');
  });
  it('maps Natural Earth’s own codes that have an ISO code', () => {
    expect(alpha2Of('KOS')).toBe('XK');
    expect(alpha2Of('ALD')).toBe('AX');
    expect(alpha2Of('PSX')).toBe('PS');
  });
  it('keeps the data name for a language Intl cannot use', () =>
    expect(countryName('DEU', 'Germany', 'not a tag!')).toBe('Germany'));
});
