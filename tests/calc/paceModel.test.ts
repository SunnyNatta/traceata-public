import { describe, expect, it } from 'vitest';
import {
  DISTANCE_PRESETS,
  QUICK_PICKS,
  convertDistanceText,
  convertFrom,
  convertMessage,
  convertPaceText,
  presetFor,
  referenceRows,
  speedRows,
  solveForm,
  solveMessage,
  splitRows,
  type SolveRaw,
} from '../../src/lib/calc/paceModel';

const ok = (field: Parameters<typeof convertFrom>[0], text: string, locale = 'en') => {
  const result = convertFrom(field, text, locale);
  if (!result.ok) throw new Error(`expected ok, got ${result.reason}`);
  return result.values;
};

describe('convertFrom', () => {
  it('6:00 per km fills every other field', () => {
    expect(ok('pace-km', '6:00')).toEqual({
      'pace-km': '6:00',
      'pace-mi': '9:39',
      'pace-500m': '3:00',
      'speed-kmh': '10.0',
      'speed-mph': '6.2',
      'speed-knots': '5.4',
      'speed-mps': '2.78',
    });
  });
  it('12 km/h is 5:00 per km and 3.33 m/s', () => {
    const v = ok('speed-kmh', '12');
    expect(v['pace-km']).toBe('5:00');
    expect(v['speed-mps']).toBe('3.33');
  });
  it('10 knots is 18.5 km/h', () => {
    expect(ok('speed-knots', '10')['speed-kmh']).toBe('18.5');
  });
  it('2:00 per 500 m is 15.0 km/h', () => {
    expect(ok('pace-500m', '2:00')['speed-kmh']).toBe('15.0');
  });
  it('plain minutes with decimals are a pace', () => {
    expect(ok('pace-km', '5.5')['speed-kmh']).toBe('10.9');
  });
  it('shows an hour or more as h:mm:ss', () => {
    expect(ok('speed-kmh', '3')['pace-km']).toBe('20:00');
    expect(ok('speed-kmh', '0.9')['pace-km']).toBe('1:06:40');
  });
  it('reads a comma or a dot as the decimal mark in any locale', () => {
    expect(ok('speed-kmh', '12,5', 'en')['pace-km']).toBe('4:48');
    expect(ok('speed-kmh', '12.5', 'de-DE')['pace-km']).toBe('4:48');
  });
  it('writes numbers in the visitor’s style', () => {
    expect(ok('pace-km', '6:00', 'de-DE')['speed-kmh']).toBe('10,0');
  });
  it.each(['pace-km', 'pace-mi', 'pace-500m', 'speed-kmh'] as const)(
    'a shown value typed back in gives the same pace (%s)',
    (field) => {
      const first = ok('pace-km', '5:30');
      const again = ok(field, first[field]);
      expect(again['pace-km']).toBe('5:30');
    },
  );
  it('is empty for blank text', () => {
    expect(convertFrom('speed-kmh', '', 'en')).toEqual({ ok: false, reason: 'empty' });
  });
  it.each([
    ['speed-kmh', 'abc'],
    ['speed-kmh', '-5'],
    ['pace-km', '5:60'],
    ['pace-mi', '-1:00'],
  ] as const)('refuses %s "%s" as invalid', (field, text) => {
    expect(convertFrom(field, text, 'en')).toEqual({ ok: false, reason: 'invalid' });
  });
  it('speed 0 is too slow', () => {
    expect(convertFrom('speed-kmh', '0', 'en')).toEqual({ ok: false, reason: 'slow' });
  });
  it('99:59 per km still converts; 100:00 per km is too slow', () => {
    expect(convertFrom('pace-km', '99:59', 'en').ok).toBe(true);
    expect(convertFrom('pace-km', '100:00', 'en')).toEqual({ ok: false, reason: 'slow' });
  });
  it('1,000 km/h converts; above it is too fast; so is a pace of 0:00', () => {
    expect(convertFrom('speed-kmh', '1000', 'en').ok).toBe(true);
    expect(convertFrom('speed-kmh', '1000.1', 'en')).toEqual({ ok: false, reason: 'fast' });
    expect(convertFrom('pace-km', '0:00', 'en')).toEqual({ ok: false, reason: 'fast' });
  });
});

describe('convertMessage', () => {
  it('says nothing for an empty field', () => {
    expect(convertMessage('empty', 'speed-kmh')).toBeNull();
  });
  it('names the format for an invalid pace or speed', () => {
    expect(convertMessage('invalid', 'pace-km')).toBe('Enter a pace like 5:30.');
    expect(convertMessage('invalid', 'speed-mph')).toBe('Enter a speed like 12.5.');
  });
  it('has the two notes from the story', () => {
    expect(convertMessage('slow', 'speed-kmh')).toBe('Too slow to convert.');
    expect(convertMessage('fast', 'speed-kmh')).toBe('Over 1,000 km/h: that’s faster than a passenger plane.');
  });
});

describe('QUICK_PICKS', () => {
  it('lists the six common speeds, each convertible', () => {
    expect(QUICK_PICKS.map((p) => p.label)).toEqual([
      'Walking 5 km/h',
      'Brisk walk 6 km/h',
      'Easy run 6:00/km',
      'Cycling 20 km/h',
      'Paddling 6 km/h',
      'Motorway 120 km/h',
    ]);
    for (const pick of QUICK_PICKS) expect(convertFrom(pick.field, pick.value, 'en').ok).toBe(true);
  });
});

const raw = (over: Partial<SolveRaw> = {}): SolveRaw => ({
  target: 'time',
  distance: '21.0975',
  distanceUnit: 'km',
  time: '',
  pace: '5:00',
  paceUnit: 'km',
  ...over,
});
const solved = (r: SolveRaw, locale = 'en') => {
  const result = solveForm(r, locale);
  if (!result.ok) throw new Error(`expected ok, got ${JSON.stringify(result.errors)}`);
  return result;
};

describe('solveForm', () => {
  it('a half marathon at 5:00/km is 1:45:29 at 12.0 km/h', () => {
    const r = solved(raw());
    expect(r.fieldText).toBe('1:45:29');
    expect(r.speed).toBe('12.0 km/h');
    expect(r.summary).toBe('1:45:29 · 12.0 km/h');
  });
  it('a marathon at 5:00/km is 3:30:59', () => {
    expect(solved(raw({ distance: '42.195' })).fieldText).toBe('3:30:59');
  });
  it('5 km in 25:00 is 5:00 /km', () => {
    const r = solved(raw({ target: 'pace', distance: '5', time: '25:00', pace: '' }));
    expect(r.fieldText).toBe('5:00');
    expect(r.summary).toBe('5:00 /km · 12.0 km/h');
  });
  it('works out the distance from time and pace', () => {
    const r = solved(raw({ target: 'distance', distance: '', time: '25:00' }));
    expect(r.fieldText).toBe('5');
    expect(r.summary).toBe('5 km · 12.0 km/h');
  });
  it('rounds a worked-out distance to four decimals with a dot', () => {
    const r = solved(raw({ target: 'distance', distance: '', time: '1:45:29' }), 'de-DE');
    expect(r.fieldText).toBe('21.0967');
  });
  it('miles in, per mile out, speed in mph', () => {
    const r = solved(raw({ distance: '10', distanceUnit: 'mi', pace: '9:39', paceUnit: 'mi' }));
    expect(r.fieldText).toBe('1:36:30');
    expect(r.speed).toBe('6.2 mph');
  });
  it('mixes kilometres and a pace per mile', () => {
    const r = solved(raw({ distance: '10', pace: '8:00', paceUnit: 'mi' }));
    expect(r.fieldText).toBe('49:43');
  });
  it('nautical miles', () => {
    const r = solved(raw({ target: 'distance', distance: '', distanceUnit: 'nm', time: '1:00:00', pace: '5:00' }));
    expect(r.fieldText).toBe('6.4795');
    expect(r.summary).toContain('nm');
  });
  it('ignores the field being worked out', () => {
    expect(solveForm(raw({ time: 'garbage' }), 'en').ok).toBe(true);
  });
  it('reports every field that cannot be used', () => {
    const result = solveForm(raw({ distance: '', pace: '5:60' }), 'en');
    expect(result).toEqual({ ok: false, errors: { distance: 'empty', pace: 'invalid' } });
  });
  it.each([
    ['distance', '0'],
    ['distance', '10001'],
    ['distance', 'abc'],
    ['pace', '0:00'],
    ['pace', '100:00'],
  ] as const)('refuses %s %s', (field, value) => {
    const result = solveForm(raw({ [field]: value }), 'en');
    expect(result.ok).toBe(false);
  });
  it('refuses a zero time when working out pace', () => {
    expect(solveForm(raw({ target: 'pace', time: '0:00' }), 'en')).toEqual({
      ok: false,
      errors: { time: 'range' },
    });
  });
});

describe('solveMessage', () => {
  it('has words for each field and reason', () => {
    expect(solveMessage('distance', 'range')).toBe('Enter a distance from 0.01 to 10,000.');
    expect(solveMessage('time', 'invalid')).toBe('Enter a time like 1:45:29 or 25:00.');
    expect(solveMessage('pace', 'range')).toBe('Enter a pace from 0:01 to 99:59.');
    expect(solveMessage('pace', 'empty')).toBe('Enter a pace like 5:30.');
  });
});

describe('splitRows', () => {
  it('a half marathon has every km and the exact end', () => {
    const rows = splitRows(solved(raw()), 'en');
    expect(rows).toHaveLength(22);
    expect(rows?.[0]).toEqual({ label: '1 km', time: '5:00' });
    expect(rows?.at(-1)).toEqual({ label: '21.1 km', time: '1:45:29' });
  });
  it('uses miles when the distance is in miles, at the pace per mile', () => {
    const rows = splitRows(solved(raw({ distance: '3', distanceUnit: 'mi', pace: '8:00', paceUnit: 'mi' })), 'en');
    expect(rows).toEqual([
      { label: '1 mi', time: '8:00' },
      { label: '2 mi', time: '16:00' },
      { label: '3 mi', time: '24:00' },
    ]);
  });
  it('allows 200 units and no more', () => {
    expect(splitRows(solved(raw({ distance: '200' })), 'en')).toHaveLength(200);
    expect(splitRows(solved(raw({ distance: '200.5' })), 'en')).toBeNull();
  });
});

describe('distance presets', () => {
  it('lists the presets of the story', () => {
    expect(DISTANCE_PRESETS.map((p) => p.label)).toEqual([
      '5 km',
      '10 km',
      'Half marathon',
      'Marathon',
      '100 km',
      'Custom',
    ]);
  });
  it('finds the preset for a distance in km, else custom', () => {
    expect(presetFor('21.0975', 'km')).toBe('half');
    expect(presetFor('10', 'km')).toBe('10k');
    expect(presetFor('10', 'mi')).toBe('custom');
    expect(presetFor('11', 'km')).toBe('custom');
    expect(presetFor('', 'km')).toBe('custom');
  });
  it('converts the typed distance when the unit changes', () => {
    expect(convertDistanceText('10', 'km', 'mi')).toBe('6.2137');
    expect(convertDistanceText('10', 'mi', 'km')).toBe('16.0934');
    expect(convertDistanceText('5', 'km', 'km')).toBe('5');
    expect(convertDistanceText('abc', 'km', 'mi')).toBe('abc');
  });
});

describe('referenceRows', () => {
  it('runs 3:00 to 12:00 per km in 30 s steps', () => {
    const rows = referenceRows();
    expect(rows).toHaveLength(19);
    expect(rows[0]).toEqual({ pacePerKm: '3:00', pacePerMi: '4:50', kmh: '20.0', mph: '12.4' });
    expect(rows[6]).toEqual({ pacePerKm: '6:00', pacePerMi: '9:39', kmh: '10.0', mph: '6.2' });
    expect(rows.at(-1)).toEqual({ pacePerKm: '12:00', pacePerMi: '19:19', kmh: '5.0', mph: '3.1' });
  });
});

describe('speedRows', () => {
  it('lists whole km/h with the pace per km and per mile', () => {
    const rows = speedRows('kmh', 8, 21);
    expect(rows).toHaveLength(14);
    expect(rows[0]).toEqual({ pacePerKm: '7:30', pacePerMi: '12:04', kmh: '8.0', mph: '5.0' });
    expect(rows[4]).toEqual({ pacePerKm: '5:00', pacePerMi: '8:03', kmh: '12.0', mph: '7.5' });
    expect(rows.at(-1)).toEqual({ pacePerKm: '2:51', pacePerMi: '4:36', kmh: '21.0', mph: '13.0' });
  });
  it('lists whole mph the same way', () => {
    const rows = speedRows('mph', 3, 13);
    expect(rows).toHaveLength(11);
    expect(rows[7]).toEqual({ pacePerKm: '3:44', pacePerMi: '6:00', kmh: '16.1', mph: '10.0' });
  });
  it('is one row when both ends are the same speed', () => {
    expect(speedRows('kmh', 10, 10).map((r) => r.pacePerKm)).toEqual(['6:00']);
  });
});

describe('convertPaceText', () => {
  it('moves a pace between per km and per mile', () => {
    expect(convertPaceText('6:00', 'km', 'mi')).toBe('9:39');
    expect(convertPaceText('9:39', 'mi', 'km')).toBe('6:00');
  });
  it('leaves the same unit, and text that is not a pace, as it is', () => {
    expect(convertPaceText('6:00', 'km', 'km')).toBe('6:00');
    expect(convertPaceText('fast', 'km', 'mi')).toBe('fast');
    expect(convertPaceText('', 'km', 'mi')).toBe('');
  });
});
