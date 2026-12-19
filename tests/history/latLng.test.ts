import { describe, expect, it } from 'vitest';
import { parseDegreesPair, parseGeoUri, parseLatLng } from '../../src/scripts/history/latLng';

describe('parseDegreesPair', () => {
  it.each([
    ['48.1371°, 11.5754°', { lat: 48.1371, lon: 11.5754 }],
    ['-33.8688°, 151.2093°', { lat: -33.8688, lon: 151.2093 }],
    ['48.1371, -11.5754', { lat: 48.1371, lon: -11.5754 }],
    ['  48.1371°,11.5754°  ', { lat: 48.1371, lon: 11.5754 }],
    ['48°, 11°', { lat: 48, lon: 11 }],
  ])('reads %s', (text, expected) => expect(parseDegreesPair(text)).toEqual(expected));

  it.each(['', 'nope', '48.1', '48.1, x', '1, 2, 3', '91°, 10°', '10°, 181°'])('rejects %j', (text) =>
    expect(parseDegreesPair(text)).toBeNull(),
  );
});

describe('parseGeoUri', () => {
  it('reads geo: with decimals', () =>
    expect(parseGeoUri('geo:48.137100,11.575400')).toEqual({ lat: 48.1371, lon: 11.5754 }));
  it('reads negatives and an uncertainty suffix', () =>
    expect(parseGeoUri('geo:-33.8,151.2;u=35')).toEqual({ lat: -33.8, lon: 151.2 }));
  it.each(['', 'geo:', 'geo:1', 'geo:a,b', '48.1,11.5', 'geo:95,10'])('rejects %j', (t) =>
    expect(parseGeoUri(t)).toBeNull(),
  );
});

describe('parseLatLng', () => {
  it('takes either form, or an object holding latLng', () => {
    expect(parseLatLng('geo:1,2')).toEqual({ lat: 1, lon: 2 });
    expect(parseLatLng('1°, 2°')).toEqual({ lat: 1, lon: 2 });
    expect(parseLatLng({ latLng: '3°, 4°' })).toEqual({ lat: 3, lon: 4 });
  });
  it('returns null for anything else', () => {
    expect(parseLatLng(5)).toBeNull();
    expect(parseLatLng(null)).toBeNull();
    expect(parseLatLng({})).toBeNull();
  });
});
