import { describe, expect, it } from 'vitest';
import raw from '../../src/data/countries/countries.json';
import { countriesOf, countryAt, toCountries } from '../../src/data/countries';

const countries = toCountries(raw);
const codeAt = (lon: number, lat: number) => countryAt(lon, lat, countries)?.code ?? null;

const square = [0, 0, 10000, 0, 0, 10000, -10000, 0, 0, -10000]; // (0,0) (10,0) (10,10) (0,10) (0,0) as steps
const base = { code: 'AAA', name: 'Aland', continent: 'Europe', polygons: [[square]] };

describe('toCountries', () => {
  it('decodes steps into closed rings with boxes', () => {
    const [country] = toCountries([base]);
    expect(country.code).toBe('AAA');
    expect(country.bbox).toEqual([0, 0, 10, 10]);
    expect(country.polygons[0].rings[0]).toEqual([0, 0, 10, 0, 10, 10, 0, 10, 0, 0]);
  });

  it.each([
    ['not a list', {}, 'expected a list'],
    ['an entry that is not an object', [5], 'entry 0 is not an object'],
    ['no code', [{ ...base, code: '' }], 'has no code'],
    ['no name', [{ ...base, name: 3 }], 'AAA has no name'],
    ['no continent', [{ ...base, continent: null }], 'AAA has no continent'],
    ['no polygons', [{ ...base, polygons: [] }], 'AAA has no polygons'],
    ['a polygon without rings', [{ ...base, polygons: [[]] }], 'polygon 0 has no rings'],
    ['a short ring', [{ ...base, polygons: [[[0, 0, 1, 1]]] }], 'at least 4 points'],
    ['an odd-length ring', [{ ...base, polygons: [[[0, 0, 1, 1, 2, 2, 3, 3, 4]]] }], 'at least 4 points'],
    ['a fractional step', [{ ...base, polygons: [[[0, 0, 1.5, 0, 0, 1, -1.5, -1]]] }], 'not an integer step'],
    ['an open ring', [{ ...base, polygons: [[[0, 0, 1000, 0, 0, 1000, 1000, 1000]]] }], 'not closed'],
    [
      'a longitude off the globe',
      [{ ...base, polygons: [[[190000, 0, 0, 1000, 0, 1000, -190000, -2000]]] }],
      'leaves the globe',
    ],
  ])('rejects %s', (_name, json, message) => {
    expect(() => toCountries(json)).toThrow(message);
  });

  it('loads the bundled borders', () => {
    expect(countries.length).toBeGreaterThan(200);
  });
});

describe('countryAt', () => {
  it('finds Berlin in Germany', () => {
    expect(codeAt(13.405, 52.52)).toBe('DEU');
  });

  it('finds the three countries of the Lake Constance shore', () => {
    expect(codeAt(9.6, 47.6)).toBe('DEU'); // Lindau
    expect(codeAt(9.75, 47.5)).toBe('AUT'); // Bregenz
    expect(codeAt(9.37, 47.48)).toBe('CHE'); // Rorschach
  });

  it('returns null at sea', () => {
    expect(codeAt(-30, 30)).toBeNull();
  });

  it('puts a point inside Lesotho in LSO, not in the South Africa that surrounds it', () => {
    expect(codeAt(28.23, -29.6)).toBe('LSO'); // Maseru
    expect(codeAt(28.0, -26.2)).toBe('ZAF'); // Johannesburg
  });

  it('handles the two sides of the date line', () => {
    expect(codeAt(178.0, -17.8)).toBe('FJI'); // Viti Levu
    expect(codeAt(-179.9, -16.8)).toBe('FJI'); // Taveuni, east of the line
    expect(codeAt(-175, 67)).toBe('RUS'); // Chukotka, east of the line
    expect(codeAt(170, 66.5)).toBe('RUS');
  });

  it('excludes points outside a polygon but inside its box', () => {
    const [aland] = toCountries([{ ...base, polygons: [[[0, 0, 10000, 0, -10000, 10000, 0, -10000]]] }]);
    // a triangle (0,0) (10,0) (0,10): the corner (9,9) is in the box, not in the triangle
    expect(countryAt(9, 9, [aland])).toBeNull();
    expect(countryAt(2, 2, [aland])?.code).toBe('AAA');
  });

  /** What the simplified 1:50m data does with the very small states, written down so a change shows. */
  describe('microstates', () => {
    it.each([
      ['Monaco (inland)', 7.41, 43.755, 'MCO'],
      ['San Marino', 12.4578, 43.9424, 'SMR'],
      ['Liechtenstein (Vaduz)', 9.5215, 47.141, 'LIE'],
      ['Andorra la Vella', 1.5218, 42.5063, 'AND'],
    ])('%s is found in its own right', (_name, lon, lat, code) => {
      expect(codeAt(lon, lat)).toBe(code);
    });

    it('loses the Monaco waterfront to the sea, not to France', () => {
      expect(codeAt(7.4246, 43.7384)).toBeNull();
    });

    it('does not carry the Vatican City: Rome falls in Italy', () => {
      expect(codeAt(12.4534, 41.9029)).toBe('ITA');
    });
  });
});

describe('countriesOf', () => {
  const at = (lon: number, lat: number, time: number | null = null) => ({ lon, lat, time });
  const berlin = at(13.4, 52.5);
  const warsaw = at(21.0, 52.2);

  it('counts a country at three points and not at two', () => {
    const points = [berlin, berlin, berlin, warsaw, warsaw];
    expect(countriesOf(points, countries).map((h) => h.code)).toEqual(['DEU']);
  });

  it('lets the caller choose the threshold', () => {
    const points = [berlin, berlin, warsaw];
    expect(countriesOf(points, countries, 1).map((h) => h.code)).toEqual(['DEU', 'POL']);
    expect(countriesOf(points, countries, 2).map((h) => h.code)).toEqual(['DEU']);
  });

  it('lists countries in the order their first point comes', () => {
    const points = [warsaw, warsaw, warsaw, berlin, berlin, berlin];
    expect(countriesOf(points, countries).map((h) => h.code)).toEqual(['POL', 'DEU']);
  });

  it('reports the count and the earliest time of each country', () => {
    const points = [at(13.4, 52.5, 300), at(13.5, 52.5, 100), at(13.6, 52.5, 200)];
    expect(countriesOf(points, countries)).toEqual([{ code: 'DEU', count: 3, firstTime: 100 }]);
  });

  it('keeps firstTime null when no point has a time, and ignores a missing time next to a real one', () => {
    expect(countriesOf([berlin, berlin, berlin], countries)[0].firstTime).toBeNull();
    const mixed = [at(13.4, 52.5), at(13.5, 52.5, 50), at(13.6, 52.5)];
    expect(countriesOf(mixed, countries)[0].firstTime).toBe(50);
    const mixedLate = [at(13.4, 52.5, 90), at(13.5, 52.5, 50), at(13.6, 52.5, null)];
    expect(countriesOf(mixedLate, countries)[0].firstTime).toBe(50);
  });

  it('skips points at sea and works without a time field', () => {
    const points: { lon: number; lat: number }[] = [
      { lon: -30, lat: 30 },
      { lon: 13.4, lat: 52.5 },
    ];
    expect(countriesOf(points, countries, 1).map((h) => h.code)).toEqual(['DEU']);
  });

  it('follows a track across a border', () => {
    const track = [at(9.6, 47.6), at(9.75, 47.5), at(9.37, 47.48)];
    const codes = countriesOf(track, countries, 1).map((h) => h.code);
    expect(codes).toEqual(['DEU', 'AUT', 'CHE']);
  });
});
