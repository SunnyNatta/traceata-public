import { describe, expect, it } from 'vitest';
import rawCountries from '../../src/data/countries/countries.json';
import russia from '../../src/data/regions/RUS.json';
import ukraine from '../../src/data/regions/UKR.json';
import { countryAt, toCountries } from '../../src/data/countries';
import { toRegions } from '../../src/data/regions';
import { areaAt } from '../../src/data/shapes';
import { crimeaRegionsToUkraine, crimeaToUkraine } from '../../scripts/data/ukraine-view.mjs';

const countries = toCountries(rawCountries);
const codeAt = (lon: number, lat: number) => countryAt(lon, lat, countries)?.code ?? null;

describe('the bundled data shows Crimea as Ukraine', () => {
  it('puts Simferopol, Sevastopol and Kerch in UKR, and Rostov and Moscow in RUS', () => {
    expect(codeAt(34.1, 44.95)).toBe('UKR'); // Simferopol
    expect(codeAt(33.52, 44.6)).toBe('UKR'); // Sevastopol
    expect(codeAt(36.45, 45.35)).toBe('UKR'); // Kerch
    expect(codeAt(39.7, 47.23)).toBe('RUS'); // Rostov-on-Don
    expect(codeAt(37.6, 55.75)).toBe('RUS');
  });

  it('puts the regions of Crimea in Ukraine’s list, not Russia’s', () => {
    const ukraineRegions = toRegions(ukraine, 'UKR');
    const russiaRegions = toRegions(russia, 'RUS');
    expect(areaAt(34.1, 44.95, ukraineRegions)?.name).toBe('Autonomous Republic of Crimea');
    expect(areaAt(33.52, 44.6, ukraineRegions)?.name).toBe('Sevastopol');
    expect(areaAt(34.1, 44.95, russiaRegions)).toBeNull();
  });
});

describe('the build step', () => {
  const crimea = [33000, 45000, 100, 0, 0, 100, -100, 0, 0, -100];
  const mainland = [38000, 47000, 100, 0, 0, 100, -100, 0, 0, -100];
  const country = (code: string, polygons: number[][][]) => ({ code, polygons });

  it('moves only the Russian polygons that lie in Crimea', () => {
    const list = [country('RUS', [[crimea], [mainland]]), country('UKR', [[mainland]])];
    crimeaToUkraine(list);
    expect(list[0].polygons).toEqual([[mainland]]);
    expect(list[1].polygons).toEqual([[mainland], [crimea]]);
  });

  it('leaves the list alone when Russia or Ukraine is missing', () => {
    const list = [country('RUS', [[crimea]])];
    expect(crimeaToUkraine(list)).toBe(list);
    expect(list[0].polygons).toEqual([[crimea]]);
  });

  it('moves the regions of Crimea to Ukraine, in code order, and leaves the rest', () => {
    const region = (code: string) => ({ code, name: code, polygons: [] });
    const byCountry = new Map([
      ['RUS', [region('RUS-1'), region('RUS-283'), region('RUS-5482')]],
      ['UKR', [region('UKR-1'), region('UKR-999')]],
    ]);
    crimeaRegionsToUkraine(byCountry);
    expect(byCountry.get('RUS')?.map((r) => r.code)).toEqual(['RUS-1']);
    expect(byCountry.get('UKR')?.map((r) => r.code)).toEqual(['RUS-283', 'RUS-5482', 'UKR-1', 'UKR-999']);
  });

  it('does nothing without Russian regions', () => {
    const byCountry = new Map([['UKR', []]]);
    expect(crimeaRegionsToUkraine(byCountry)).toBe(byCountry);
  });
});

describe('every bundled region file loads', () => {
  const files = import.meta.glob('../../src/data/regions/*.json', { eager: true, import: 'default' });

  it.each(Object.entries(files))('%s', (path, json) => {
    const country = path.slice(path.lastIndexOf('/') + 1, -'.json'.length);
    expect(() => toRegions(json, country)).not.toThrow();
  });
});
