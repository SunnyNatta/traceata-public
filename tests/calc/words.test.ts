import { describe, expect, it } from 'vitest';
import { durationLabel } from '../../src/lib/calc/format';
import { dayLengthLabel, yearCaption } from '../../src/lib/calc/daylightLabels';
import { fieldMessage as fuelFieldMessage } from '../../src/lib/calc/fuelModel';
import { fieldMessage as hikingFieldMessage } from '../../src/lib/calc/hikingModel';
import { pickedMessage, referenceRows, speedRows } from '../../src/lib/calc/paceModel';
import { displayLocale, plural } from '../../src/lib/calc/words';

describe('plural', () => {
  const forms = { one: '{n} stop', few: '{n} stops (few)', other: '{n} stops' };
  it('picks the form the language uses for the number', () => {
    expect(plural(forms, 1, 'en')).toBe('{n} stop');
    expect(plural(forms, 2, 'en')).toBe('{n} stops');
    expect(plural(forms, 3, 'pl')).toBe('{n} stops (few)');
  });
  it('falls back to other when the language’s form is missing', () => {
    expect(plural({ other: 'x' }, 1, 'en')).toBe('x');
    expect(plural(forms, 5, 'pl')).toBe('{n} stops');
  });
});

describe('displayLocale', () => {
  it('keeps the visitor’s region when their browser speaks the page’s language', () => {
    expect(displayLocale('en', ['en-GB', 'de-DE'])).toBe('en-GB');
    expect(displayLocale('en', ['de-DE', 'en-US'])).toBe('en-US');
    expect(displayLocale('de', ['de-AT'])).toBe('de-AT');
  });
  it('uses the page’s language when the browser speaks another', () => {
    expect(displayLocale('de', ['en-US'])).toBe('de');
    expect(displayLocale('ja', [])).toBe('ja');
  });
  it('keeps a regional page’s own region unless the browser names exactly it', () => {
    expect(displayLocale('pt-BR', ['pt-PT'])).toBe('pt-BR');
    expect(displayLocale('es-419', ['es-419'])).toBe('es-419');
    expect(displayLocale('es-419', ['es-ES'])).toBe('es-419');
  });
});

describe('words passed in for a page built at build time', () => {
  const words = { minutes: '{m} Min.', hours: '{h} Std. {mm} Min.', days: '{d} T. {h} Std.', wholeHours: '{h} Std.' };
  it('durationLabel writes each form with them', () => {
    expect(durationLabel(0.5, 'de', words)).toBe('30 Min.');
    expect(durationLabel(1.5, 'de', words)).toBe('1 Std. 30 Min.');
    expect(durationLabel(26, 'de', words)).toBe('1 T. 2 Std.');
  });
  it('dayLengthLabel uses the whole-hours form at the poles', () => {
    expect(dayLengthLabel(1440, 'de', words)).toBe('24 Std.');
    expect(dayLengthLabel(0, 'de', words)).toBe('0 Std.');
    expect(dayLengthLabel(90, 'de', words)).toBe('1 Std. 30 Min.');
  });
});

describe('numbers in the page’s language', () => {
  it('writes the reference tables in the given locale', () => {
    expect(referenceRows('de')[0]).toMatchObject({ kmh: '20,0', mph: '12,4' });
    expect(speedRows('kmh', 8, 8, 'de')[0]).toMatchObject({ kmh: '8,0', mph: '5,0' });
  });
  it('writes a field’s limits in the given locale', () => {
    expect(hikingFieldMessage('climb', 'km', 'de')).toBe('Enter a total climb between 0 and 10.000 m.');
    const ctx = { tankUnit: 'l', consumptionUnit: 'l100', distanceUnit: 'km', reserveMode: 'percent' } as const;
    expect(fuelFieldMessage('route', 'range', ctx, 'de')).toBe(
      'Enter a distance between 1 and 30.000 km, or leave it empty.',
    );
  });
});

describe('sentences from templates', () => {
  it('names the quick pick that was set', () => {
    expect(pickedMessage('Walking')).toBe('Set to Walking.');
  });
  it('writes the year table’s caption', () => {
    expect(yearCaption(2026, 'Europe/Paris')).toBe(
      'Sunrise, sunset and day length on the 1st and 15th of each month of 2026, in Europe/Paris',
    );
  });
});
