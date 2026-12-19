import { describe, expect, it } from 'vitest';
import germany from '../../src/data/regions/DEU.json';
import { loadRegions, regionLoader, regionsOf, toRegions, type RegionModules } from '../../src/data/regions';
import { areaAt } from '../../src/data/shapes';

const regions = toRegions(germany, 'DEU');
const nameAt = (lon: number, lat: number) => areaAt(lon, lat, regions)?.name ?? null;

const square = [0, 0, 10000, 0, 0, 10000, -10000, 0, 0, -10000]; // (0,0) (10,0) (10,10) (0,10) (0,0) as steps
const base = { code: 'AAA-1', name: 'Alpha', polygons: [[square]] };

describe('toRegions', () => {
  it('decodes a region and names its country', () => {
    const [region] = toRegions([base], 'AAA');
    expect(region).toMatchObject({ code: 'AAA-1', name: 'Alpha', country: 'AAA', bbox: [0, 0, 10, 10] });
  });

  it.each([
    ['not a list', {}, 'AAA: expected a list of regions'],
    ['an entry that is not an object', [null], 'AAA entry 0 is not an object'],
    ['no code', [{ ...base, code: 7 }], 'AAA entry 0 has no code'],
    ['no name', [{ ...base, name: '' }], 'AAA-1 has no name'],
    ['no polygons', [{ ...base, polygons: [] }], 'AAA-1 has no polygons'],
    [
      'an open ring',
      [{ ...base, polygons: [[[0, 0, 1000, 0, 0, 1000, 1000, 1000]]] }],
      'AAA-1 polygon 0 ring 0 ring is not closed',
    ],
  ])('rejects %s', (_name, json, message) => {
    expect(() => toRegions(json, 'AAA')).toThrow(`Region data is malformed: ${message}`);
  });

  it('loads the bundled German states', () => {
    expect(regions).toHaveLength(16);
  });
});

describe('region lookups on the bundled data', () => {
  it('finds Munich in Bavaria and Dresden in Saxony', () => {
    expect(nameAt(11.58, 48.14)).toBe('Bavaria');
    expect(nameAt(13.74, 51.05)).toBe('Saxony');
  });

  it('puts Berlin in Berlin, not in the Brandenburg around it', () => {
    expect(nameAt(13.4, 52.52)).toBe('Berlin');
    expect(nameAt(13.06, 52.4)).toBe('Brandenburg');
  });

  it('returns null outside the country', () => {
    expect(nameAt(2.35, 48.86)).toBeNull();
  });
});

describe('regionsOf', () => {
  const at = (lon: number, lat: number, time?: number) => ({ lon, lat, time });
  const munich = [at(11.58, 48.14, 30), at(11.6, 48.15, 20), at(11.62, 48.16)];
  const dresden = [at(13.74, 51.05, 10), at(13.75, 51.06), at(13.76, 51.07)];

  it('counts a region at three points and not at two, in order of first point', () => {
    expect(regionsOf([...dresden, ...munich], regions).map((h) => h.code)).toEqual(['DEU-1601', 'DEU-1591']);
    expect(regionsOf([...dresden, ...munich.slice(0, 2)], regions).map((h) => h.code)).toEqual(['DEU-1601']);
  });

  it('reports the count and earliest time, and lets the caller choose the threshold', () => {
    expect(regionsOf(munich, regions)).toEqual([{ code: 'DEU-1591', count: 3, firstTime: 20 }]);
    expect(regionsOf(munich.slice(0, 1), regions, 1)).toEqual([{ code: 'DEU-1591', count: 1, firstTime: 30 }]);
  });

  it('follows a track across the border between two states', () => {
    const track = [at(11.03, 50.98), at(11.04, 50.97), at(11.05, 50.96), ...munich];
    expect(regionsOf(track, regions, 1).map((h) => h.code)).toEqual(['DEU-1577', 'DEU-1591']);
  });
});

describe('regionLoader', () => {
  const modules = (json: unknown, fails = false): RegionModules => ({
    './AAA.json': () => (fails ? Promise.reject(new Error('offline')) : Promise.resolve(json)),
  });

  it('loads a country once and caches it', async () => {
    let calls = 0;
    const load = regionLoader({
      './AAA.json': () => {
        calls++;
        return Promise.resolve([base]);
      },
    });
    expect((await load('AAA')).map((r) => r.name)).toEqual(['Alpha']);
    await load('AAA');
    expect(calls).toBe(1);
  });

  it('gives no regions for an unknown country, a failed load or a malformed file', async () => {
    expect(await regionLoader(modules([base]))('ZZZ')).toEqual([]);
    expect(await regionLoader(modules([base], true))('AAA')).toEqual([]);
    expect(await regionLoader(modules({}))('AAA')).toEqual([]);
  });

  it('finds the bundled files by country code', async () => {
    expect((await loadRegions('AUT')).map((r) => r.name)).toContain('Tyrol');
  });
});
