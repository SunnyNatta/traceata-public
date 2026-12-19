import { describe, expect, it } from 'vitest';
import { fillByLabel, fillByName, fuelLabel, rangeLabel, stopsLabel } from '../../src/lib/calc/fuelLabels';

describe('rangeLabel', () => {
  it('says the rounding out loud', () => {
    expect(rangeLabel(285, 'km', 'en')).toBe('about 285 km');
    expect(rangeLabel(1200, 'mi', 'en')).toBe('about 1,200 mi');
  });
});

describe('stopsLabel', () => {
  it.each([
    [0, 'No fuel stop needed'],
    [1, '1 fuel stop'],
    [2, '2 fuel stops'],
    [12, '12 fuel stops'],
  ])('%d stops', (n, text) => {
    expect(stopsLabel(n, 'en')).toBe(text);
  });
});

describe('fillByLabel and fillByName', () => {
  it('numbers the stop and names the distance', () => {
    expect(fillByLabel(1, 255, 'km', 'en')).toBe('Stop 1 · by km 255');
    expect(fillByLabel(2, 1535, 'mi', 'en')).toBe('Stop 2 · by mi 1,535');
  });
  it('gives the marker its accessible name', () => {
    expect(fillByName(255, 'km', 'en')).toBe('Fill up by km 255');
  });
});

describe('fuelLabel', () => {
  it('shows fuel to one decimal with its unit', () => {
    expect(fuelLabel(30, 'l', 'en')).toBe('30.0 L');
    expect(fuelLabel(7.94, 'usgal', 'en')).toBe('7.9 US gal');
    expect(fuelLabel(6.66, 'ukgal', 'en')).toBe('6.7 UK gal');
  });
});
