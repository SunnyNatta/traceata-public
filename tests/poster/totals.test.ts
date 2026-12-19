import { describe, expect, it } from 'vitest';
import type { FileSummary } from '../../src/scripts/poster/summary';
import {
  clampText,
  countriesVisited,
  daysOnTheMove,
  defaultTitle,
  deviceZoneOffset,
  filesForYear,
  localDay,
  posterDescription,
  placesOf,
  posterTotals,
  regionsVisited,
  yearOf,
  yearsOf,
  type DeviceOffset,
} from '../../src/scripts/poster/totals';

const utc: DeviceOffset = () => 0;
const plus9: DeviceOffset = () => 540;
const at = (iso: string) => Date.parse(iso);

function file(over: Partial<FileSummary> = {}): FileSummary {
  return {
    name: 'a.gpx',
    lines: [],
    distanceMeters: 10_000,
    elevationGainMeters: 500,
    movingSeconds: 3600,
    hasTime: true,
    hasElevation: true,
    startMs: at('2026-05-01T08:00:00Z'),
    offsetMinutes: null,
    days: [Math.floor(at('2026-05-01T08:00:00Z') / 86_400_000)],
    countries: [],
    regions: [],
    ...over,
  };
}

describe('yearOf', () => {
  it('uses the device zone when the file names none', () => {
    const ms = at('2026-12-31T20:00:00Z');
    expect(yearOf(ms, null, utc)).toBe(2026);
    expect(yearOf(ms, null, plus9)).toBe(2027);
  });

  it("uses the file's own offset when it names one, whatever the device says", () => {
    const ms = at('2026-12-31T20:00:00Z');
    expect(yearOf(ms, 0, plus9)).toBe(2026);
    expect(yearOf(ms, 300, utc)).toBe(2027);
    expect(yearOf(at('2027-01-01T02:00:00Z'), -300, utc)).toBe(2026);
  });

  it('treats an offset of 0 as named, not as missing', () => {
    expect(yearOf(at('2026-12-31T20:00:00Z'), 0, plus9)).toBe(2026);
  });

  it('reads the real device zone as a whole number of minutes', () => {
    expect(Number.isInteger(deviceZoneOffset(Date.now()))).toBe(true);
  });
});

describe('localDay', () => {
  it('counts whole days from 1970-01-01 in the chosen zone', () => {
    expect(localDay(at('1970-01-02T00:00:00Z'), 0, plus9)).toBe(1);
    expect(localDay(at('1970-01-01T20:00:00Z'), null, plus9)).toBe(1);
    expect(localDay(at('1970-01-01T20:00:00Z'), -300, plus9)).toBe(0);
  });
});

describe('yearsOf and filesForYear', () => {
  const files = [
    file({ startMs: at('2026-03-01T10:00:00Z') }),
    file({ startMs: at('2026-04-01T10:00:00Z') }),
    file({ startMs: at('2025-04-01T10:00:00Z') }),
    file({ startMs: at('2024-04-01T10:00:00Z') }),
    file({ startMs: null, hasTime: false }),
  ];

  it('lists every year with a file, newest first, and counts the untimed', () => {
    expect(yearsOf(files, utc)).toEqual({ years: [2026, 2025, 2024], mostFiles: 2026, untimed: 1 });
  });

  it('defaults to the year with the most files, the newest when tied', () => {
    const tied = [file({ startMs: at('2025-01-01T10:00:00Z') }), file({ startMs: at('2024-01-01T10:00:00Z') })];
    expect(yearsOf(tied, utc).mostFiles).toBe(2025);
  });

  it('has no default year without any times', () => {
    expect(yearsOf([file({ startMs: null })], utc)).toEqual({ years: [], mostFiles: null, untimed: 1 });
    expect(yearsOf([], utc)).toEqual({ years: [], mostFiles: null, untimed: 0 });
  });

  it('puts a file in the year of its first point in its own offset', () => {
    const late = file({ startMs: at('2026-12-31T23:30:00Z'), offsetMinutes: 120 }); // 2027 locally
    expect(yearsOf([late], utc).years).toEqual([2027]);
  });

  it('selects the files of one year, leaving out the untimed', () => {
    expect(filesForYear(files, 2026, utc)).toHaveLength(2);
    expect(filesForYear(files, 2023, utc)).toEqual([]);
  });

  it('keeps every file, untimed included, on All years', () => {
    expect(filesForYear(files, 'all', utc)).toHaveLength(5);
  });
});

describe('titles and text limits', () => {
  it('names the poster after its year', () => {
    expect(defaultTitle(2026)).toBe('My 2026 in motion');
    expect(defaultTitle('all')).toBe('My trips');
  });

  it('cuts text at the limit and leaves shorter text alone', () => {
    expect(clampText('abcdef', 4)).toBe('abcd');
    expect(clampText('abcd', 4)).toBe('abcd');
    expect(clampText('', 4)).toBe('');
  });

  it('does not split an emoji', () => {
    expect(clampText('ab🏔️x', 3)).toHaveLength(Array.from(clampText('ab🏔️x', 3)).join('').length);
    expect(Array.from(clampText('🏔🏔🏔🏔', 2))).toHaveLength(2);
  });
});

describe('daysOnTheMove', () => {
  it('counts distinct days across files', () => {
    const a = file({ days: [100, 101] });
    const b = file({ days: [101, 102] });
    expect(daysOnTheMove([a, b])).toBe(3);
  });

  it('is 0 without times', () => {
    expect(daysOnTheMove([file({ days: [] })])).toBe(0);
  });
});

describe('countriesVisited', () => {
  const visit = (code: string, name: string, count: number, firstTime: number | null) => ({
    code,
    name,
    count,
    firstTime,
  });

  it('counts a country at 3 points across files, not at 2', () => {
    const a = file({ countries: [visit('DEU', 'Germany', 2, 10), visit('POL', 'Poland', 2, 20)] });
    const b = file({ countries: [visit('DEU', 'Germany', 1, 5)] });
    expect(countriesVisited([a, b])).toEqual([{ code: 'DEU', name: 'Germany' }]);
  });

  it('orders by first visit, taking the earliest time over all files', () => {
    const a = file({ countries: [visit('AUT', 'Austria', 5, 200), visit('DEU', 'Germany', 5, 100)] });
    const b = file({ countries: [visit('AUT', 'Austria', 5, 50)] });
    expect(countriesVisited([a, b]).map((c) => c.code)).toEqual(['AUT', 'DEU']);
  });

  it('puts countries without a time after the timed ones, by name', () => {
    const a = file({
      countries: [
        visit('ZAF', 'South Africa', 3, null),
        visit('CHE', 'Switzerland', 3, 900),
        visit('AUT', 'Austria', 3, null),
      ],
    });
    expect(countriesVisited([a]).map((c) => c.name)).toEqual(['Switzerland', 'Austria', 'South Africa']);
  });

  it('keeps a time when a later file has none', () => {
    const a = file({ countries: [visit('ITA', 'Italy', 2, 70)] });
    const b = file({ countries: [visit('ITA', 'Italy', 2, null), visit('FRA', 'France', 3, 80)] });
    expect(countriesVisited([a, b]).map((c) => c.code)).toEqual(['ITA', 'FRA']);
  });

  it('breaks a tie on the same time by name', () => {
    const a = file({ countries: [visit('DEU', 'Germany', 3, 5), visit('AUT', 'Austria', 3, 5)] });
    expect(countriesVisited([a]).map((c) => c.name)).toEqual(['Austria', 'Germany']);
  });

  it('is empty for no files', () => {
    expect(countriesVisited([])).toEqual([]);
  });
});

const region = (code: string, name: string, country: string, count: number, firstTime: number | null) => ({
  code,
  name,
  country,
  count,
  firstTime,
});
const germany = { code: 'DEU', name: 'Germany', count: 9, firstTime: 1 };
const austria = { code: 'AUT', name: 'Austria', count: 9, firstTime: 5 };
const bavaria = region('DEU-1591', 'Bavaria', 'DEU', 5, 1);
const saxony = region('DEU-1601', 'Saxony', 'DEU', 4, 3);
const tyrol = region('AUT-2329', 'Tyrol', 'AUT', 9, 5);

describe('regionsVisited', () => {
  it('counts a region at 3 points across files, not at 2, ordered by first visit', () => {
    const a = file({ regions: [region('DEU-1601', 'Saxony', 'DEU', 2, 30), bavaria] });
    const b = file({
      regions: [region('DEU-1601', 'Saxony', 'DEU', 1, 20), region('DEU-1577', 'Thuringia', 'DEU', 2, 0)],
    });
    expect(regionsVisited([a, b])).toEqual([
      { code: 'DEU-1591', name: 'Bavaria', country: 'DEU' },
      { code: 'DEU-1601', name: 'Saxony', country: 'DEU' },
    ]);
  });

  it('does not change the files it reads', () => {
    const a = file({ regions: [bavaria] });
    regionsVisited([a, file({ regions: [region('DEU-1591', 'Bavaria', 'DEU', 7, 0)] })]);
    expect(a.regions[0]).toEqual(bavaria);
  });
});

describe('placesOf', () => {
  it('names the regions when the year stays in one country', () => {
    expect(placesOf([file({ countries: [germany], regions: [saxony, bavaria] })])).toEqual({
      kind: 'regions',
      names: ['Bavaria', 'Saxony'],
    });
  });

  it('names the countries when there are several', () => {
    const f = file({ countries: [germany, austria], regions: [bavaria, tyrol] });
    expect(placesOf([f])).toEqual({ kind: 'countries', names: ['Germany', 'Austria'] });
  });

  it('names the one country when it has no regions to count', () => {
    expect(placesOf([file({ countries: [germany] })])).toEqual({ kind: 'countries', names: ['Germany'] });
  });

  it('names nothing at sea', () => {
    expect(placesOf([file()])).toEqual({ kind: 'countries', names: [] });
  });
});

describe('posterTotals', () => {
  const rich = file({
    distanceMeters: 4_210_000,
    elevationGainMeters: 38_400,
    movingSeconds: 312 * 3600,
    days: Array.from({ length: 41 }, (_, i) => i),
    countries: [{ code: 'DEU', name: 'Germany', count: 5, firstTime: 1 }],
  });

  it('gives distance, climb, moving time, days, trips and countries in metric', () => {
    expect(posterTotals([rich], 'metric').map((t) => [t.id, t.value, t.unit])).toEqual([
      ['distance', '4,210', 'km'],
      ['climb', '38,400', 'm'],
      ['moving', '312', 'h'],
      ['days', '41', ''],
      ['trips', '1', ''],
      ['countries', '1', ''],
    ]);
  });

  it('converts to the visitor\u2019s units', () => {
    const imperial = posterTotals([rich], 'imperial');
    expect(imperial[0]).toMatchObject({ value: '2,616', unit: 'mi' });
    expect(imperial[1]).toMatchObject({ value: '125,984', unit: 'ft' });
    expect(posterTotals([rich], 'nautical')[0]).toMatchObject({ value: '2,273', unit: 'nm' });
  });

  it('shows one decimal below 100 and none from 100', () => {
    expect(posterTotals([file({ distanceMeters: 42_195 })], 'metric')[0]).toMatchObject({ value: '42.2', unit: 'km' });
    expect(posterTotals([file({ distanceMeters: 100_400 })], 'metric')[0]).toMatchObject({ value: '100', unit: 'km' });
  });

  it('shows moving time in minutes under an hour', () => {
    const totals = posterTotals([file({ movingSeconds: 2700 })], 'metric');
    expect(totals.find((t) => t.id === 'moving')).toMatchObject({ value: '45', unit: 'min' });
  });

  it('leaves out a total that is 0 because the files lack the data', () => {
    const bare = file({ elevationGainMeters: 0, movingSeconds: 0, days: [], hasTime: false, hasElevation: false });
    expect(posterTotals([bare], 'metric').map((t) => t.id)).toEqual(['distance', 'trips']);
  });

  it('puts Regions in place of Countries when the year stays in one country', () => {
    const ids = posterTotals([file({ countries: [germany], regions: [bavaria, saxony] })], 'metric').map((t) => t.id);
    expect(ids).toContain('regions');
    expect(ids).not.toContain('countries');
  });

  it('shows Countries then Regions when there are several countries', () => {
    const totals = posterTotals([file({ countries: [germany, austria], regions: [bavaria, tyrol] })], 'metric');
    expect(totals.slice(-2).map((t) => [t.id, t.label, t.value])).toEqual([
      ['countries', 'Countries', '2'],
      ['regions', 'Regions', '2'],
    ]);
  });

  it('keeps Countries and adds no Regions when no region was counted', () => {
    const ids = posterTotals([file({ countries: [germany, austria] })], 'metric').map((t) => t.id);
    expect(ids.slice(-1)).toEqual(['countries']);
  });

  it('is empty without files', () => {
    expect(posterTotals([], 'metric')).toEqual([]);
  });
});

describe('posterDescription', () => {
  it('reads the poster out in one sentence list', () => {
    const files = [
      file({
        distanceMeters: 4_210_000,
        elevationGainMeters: 38_400,
        movingSeconds: 3600,
        days: Array.from({ length: 41 }, (_, i) => i),
        countries: [
          { code: 'DEU', name: 'Germany', count: 9, firstTime: 1 },
          { code: 'AUT', name: 'Austria', count: 9, firstTime: 2 },
        ],
      }),
    ];
    const totals = posterTotals(files, 'metric');
    const text = posterDescription('My 2026 in motion', totals, ['Germany', 'Austria']);
    expect(text).toBe(
      'Poster: My 2026 in motion. 4,210 km, 38,400 m of climb, 1 h moving, 41 days on the move, 1 trip, 2 countries: Germany, Austria.',
    );
  });

  it('uses singular words for one of each', () => {
    const f = file({
      days: [1],
      countries: [{ code: 'DEU', name: 'Germany', count: 5, firstTime: 1 }],
    });
    const text = posterDescription('T', posterTotals([f], 'metric'), ['Germany']);
    expect(text).toContain('1 day on the move');
    expect(text).toContain('1 trip,');
    expect(text).toContain('1 country: Germany.');
  });

  it('puts the region names after Regions when it stands in for Countries', () => {
    const files = [file({ days: [1], countries: [germany], regions: [bavaria] })];
    const text = posterDescription('T', posterTotals(files, 'metric'), ['Bavaria']);
    expect(text).toBe('Poster: T. 10.0 km, 500 m of climb, 1 h moving, 1 day on the move, 1 trip, 1 region: Bavaria.');
  });

  it('puts country names after Countries and then counts the regions', () => {
    const files = [file({ days: [1], countries: [germany, austria], regions: [bavaria, saxony, tyrol] })];
    const text = posterDescription('T', posterTotals(files, 'metric'), ['Germany', 'Austria']);
    expect(text).toContain('2 countries: Germany, Austria, 3 regions.');
  });

  it('says only the title when there is nothing to total', () => {
    expect(posterDescription('My trips', [], [])).toBe('Poster: My trips.');
    expect(posterDescription('  ', [], [])).toBe('Poster: untitled.');
  });

  it('does not add a colon when no countries are listed', () => {
    const text = posterDescription('T', posterTotals([file()], 'metric'), []);
    expect(text.slice('Poster: '.length)).not.toContain(':');
    expect(text.endsWith('.')).toBe(true);
  });
});
