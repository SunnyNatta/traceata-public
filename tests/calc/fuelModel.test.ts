import { describe, expect, it } from 'vitest';
import {
  convertConsumption,
  convertDistance,
  convertTank,
  defaultsFor,
  FILE_MESSAGES,
  fieldMessage,
  fillRouteDistance,
  parseFuelForm,
  planFuel,
  reserveTextFor,
  type FuelRaw,
} from '../../src/lib/calc/fuelModel';

const raw: FuelRaw = {
  tank: '17',
  tankUnit: 'l',
  consumption: '5',
  consumptionUnit: 'l100',
  reserveMode: 'percent',
  reserve: '15',
  margin: '0',
  distanceUnit: 'km',
  route: '',
  start: '1',
};

function parsed(over: Partial<FuelRaw> = {}, locale = 'en') {
  const r = parseFuelForm({ ...raw, ...over }, locale);
  if (!r.ok) throw new Error(JSON.stringify(r.errors));
  return r.input;
}
const errors = (over: Partial<FuelRaw>, locale = 'en') => {
  const r = parseFuelForm({ ...raw, ...over }, locale);
  return r.ok ? null : r.errors;
};

describe('defaultsFor', () => {
  it('uses US gallons, mpg (US) and miles for en-US', () => {
    expect(defaultsFor('en-US')).toEqual({ tankUnit: 'usgal', consumptionUnit: 'mpgus', distanceUnit: 'mi' });
  });
  it.each(['en-GB', 'de-DE', 'fr-CA', 'en'])('uses litres, L/100 km and km for %s', (lang) => {
    expect(defaultsFor(lang)).toEqual({ tankUnit: 'l', consumptionUnit: 'l100', distanceUnit: 'km' });
  });
});

describe('parseFuelForm', () => {
  it('reads the defaults', () => {
    const input = parsed();
    expect(input.tankL).toBe(17);
    expect(input.lPer100).toBe(5);
    expect(input.reserveL).toBeCloseTo(2.55, 9);
    expect(input.marginPct).toBe(0);
    expect(input.startFraction).toBe(1);
    expect(input.routeKm).toBeNull();
  });
  it('converts gallons and mpg', () => {
    const input = parsed({ tank: '4.2', tankUnit: 'usgal', consumption: '45', consumptionUnit: 'mpgus' });
    expect(input.tankL).toBeCloseTo(15.8987, 3);
    expect(input.lPer100).toBeCloseTo(5.227, 3);
  });
  it('reads a reserve amount in the tank unit', () => {
    expect(parsed({ reserveMode: 'amount', reserve: '1', tank: '4', tankUnit: 'usgal' }).reserveL).toBeCloseTo(
      3.785411784,
      9,
    );
  });
  it('reads a route distance in miles as km', () => {
    expect(parsed({ route: '100', distanceUnit: 'mi' }).routeKm).toBeCloseTo(160.9344, 6);
  });
  it('treats an empty route as none, not as an error', () => {
    expect(parsed({ route: '  ' }).routeKm).toBeNull();
  });
  it('reads the margin and the starting fuel', () => {
    const input = parsed({ margin: '20', start: '0.5' });
    expect(input.marginPct).toBe(20);
    expect(input.startFraction).toBe(0.5);
  });
  it('falls back to no margin and a full tank for a value that is not on offer', () => {
    const input = parsed({ margin: '99', start: '7' });
    expect(input.marginPct).toBe(0);
    expect(input.startFraction).toBe(1);
  });
  it('reads numbers the way the locale writes them', () => {
    expect(parsed({ tank: '17,5', consumption: '5,5' }, 'de-DE').tankL).toBe(17.5);
  });

  describe('failures', () => {
    it.each([
      ['', 'empty'],
      ['abc', 'nan'],
      ['0.5', 'range'],
      ['61', 'range'],
    ] as const)('tank "%s" is %s', (tank, reason) => {
      expect(errors({ tank })).toEqual({ tank: reason });
    });
    it('accepts the tank limits, 1 and 60 L', () => {
      expect(errors({ tank: '1', reserve: '0' })).toBeNull();
      expect(errors({ tank: '60' })).toBeNull();
    });
    it('checks the tank range in litres, whatever the unit', () => {
      expect(errors({ tank: '15', tankUnit: 'usgal' })).toBeNull();
      expect(errors({ tank: '16', tankUnit: 'usgal' })).toEqual({ tank: 'range' });
      expect(errors({ tank: '14', tankUnit: 'ukgal' })).toEqual({ tank: 'range' });
    });
    it.each([
      ['0.9', 'range'],
      ['31', 'range'],
      ['', 'empty'],
    ] as const)('consumption "%s" in L/100 km is %s', (consumption, reason) => {
      expect(errors({ consumption })).toEqual({ consumption: reason });
    });
    it('checks the consumption range in L/100 km: 300 mpg (US) is under 1 L/100 km', () => {
      expect(errors({ consumption: '300', consumptionUnit: 'mpgus' })).toEqual({ consumption: 'range' });
      expect(errors({ consumption: '40', consumptionUnit: 'mpgus' })).toBeNull();
    });
    it('rejects a reserve over 50 percent and a negative one', () => {
      expect(errors({ reserve: '51' })).toEqual({ reserve: 'range' });
      expect(errors({ reserve: '-1' })).toEqual({ reserve: 'range' });
      expect(errors({ reserve: '50' })).toBeNull();
      expect(errors({ reserve: '0' })).toBeNull();
    });
    it('rejects a reserve amount that is as big as the tank or bigger', () => {
      expect(errors({ reserveMode: 'amount', reserve: '17' })).toEqual({ reserve: 'over-tank' });
      expect(errors({ reserveMode: 'amount', reserve: '20' })).toEqual({ reserve: 'over-tank' });
      expect(errors({ reserveMode: 'amount', reserve: '16.9' })).toBeNull();
    });
    it('does not compare the reserve with a tank that is itself wrong', () => {
      expect(errors({ tank: 'x', reserveMode: 'amount', reserve: '20' })).toEqual({ tank: 'nan' });
    });
    it('rejects a negative reserve amount', () => {
      expect(errors({ reserveMode: 'amount', reserve: '-1' })).toEqual({ reserve: 'range' });
    });
    it.each(['0', '-5', '60000', 'x'])('rejects the route distance "%s"', (route) => {
      expect(errors({ route })?.route).toBeDefined();
    });
    it('reports several fields at once', () => {
      expect(errors({ tank: '', consumption: 'x', route: '-1' })).toEqual({
        tank: 'empty',
        consumption: 'nan',
        route: 'range',
      });
    });
  });
});

describe('planFuel', () => {
  it('17 L, 5 L/100 km, 15 %: about 340 km full, about 290 km before the reserve, no route', () => {
    const plan = planFuel(parsed());
    expect(plan.rangeUnit).toBe('km');
    expect(plan.fullRange).toBe(340);
    expect(plan.beforeReserve).toBe(290);
    expect(plan.route).toBeNull();
  });
  it('a 600 km route: 2 stops, fill by 289 and 578 km, 30 L for the trip', () => {
    const plan = planFuel(parsed({ route: '600' }));
    expect(plan.route?.stops).toBe(2);
    expect(plan.route?.fillBy).toEqual([289, 578]);
    expect(plan.route?.fillByKm[0]).toBeCloseTo(289, 9);
    expect(plan.route?.fuelForTrip).toBeCloseTo(30, 9);
  });
  it('starting with half a tank: first by 119 km, then 408 km', () => {
    expect(planFuel(parsed({ route: '600', start: '0.5' })).route?.fillBy).toEqual([119, 408]);
  });
  it('a short route needs no stop', () => {
    const route = planFuel(parsed({ route: '200' })).route;
    expect(route?.stops).toBe(0);
    expect(route?.fillBy).toEqual([]);
  });
  it('4.2 US gal at 45 mpg (US) with no reserve: 189 mi, shown to the nearest 5', () => {
    const plan = planFuel(
      parsed({
        tank: '4.2',
        tankUnit: 'usgal',
        consumption: '45',
        consumptionUnit: 'mpgus',
        reserve: '0',
        distanceUnit: 'mi',
      }),
    );
    expect(plan.rangeUnit).toBe('mi');
    expect(plan.fullRange).toBe(190);
    expect(plan.beforeReserve).toBe(190);
  });
  it('shows the fuel for the trip in the tank unit', () => {
    const plan = planFuel(parsed({ tank: '4.5', tankUnit: 'usgal', route: '100', distanceUnit: 'mi' }));
    expect(plan.route?.fuelForTrip).toBeCloseTo((160.9344 * 5) / 100 / 3.785411784, 6);
  });
  it('shows fill-by points in miles when the visitor rides in miles', () => {
    const plan = planFuel(parsed({ route: '400', distanceUnit: 'mi' }));
    // 289 km = 179.6 mi, so the point to fill up by, rounded down, is 179.
    expect(plan.route?.fillBy[0]).toBe(179);
  });
  it('a bigger margin shortens the range', () => {
    expect(planFuel(parsed({ margin: '30' })).fullRange).toBe(260);
  });
});

describe('unit switching', () => {
  it('converts a tank to the new unit with one decimal', () => {
    expect(convertTank('17', 'l', 'usgal', 'en')).toBe('4.5');
    expect(convertTank('4.5', 'usgal', 'l', 'en')).toBe('17');
  });
  it('converts a consumption to the new unit', () => {
    expect(convertConsumption('5', 'l100', 'mpgus', 'en')).toBe('47');
    expect(convertConsumption('5', 'l100', 'kml', 'en')).toBe('20');
  });
  it('converts a route distance between km and mi, keeping two decimals', () => {
    expect(convertDistance('100', 'km', 'mi', 'en')).toBe('62.14');
    expect(convertDistance('62.14', 'mi', 'km', 'en')).toBe('100');
  });
  it('leaves text that is not a number as it is', () => {
    expect(convertTank('', 'l', 'usgal', 'en')).toBe('');
    expect(convertTank('abc', 'l', 'usgal', 'en')).toBe('abc');
  });
  it('leaves a value the new unit cannot hold as it is (0 km/L is nonsense)', () => {
    expect(convertConsumption('0', 'l100', 'kml', 'en')).toBe('0');
  });
});

describe('fillRouteDistance', () => {
  it('writes the route length in the visitor unit to two decimals', () => {
    expect(fillRouteDistance(255_000, 'km')).toBe('255');
    expect(fillRouteDistance(160_934.4, 'mi')).toBe('100');
    expect(fillRouteDistance(12_345, 'km')).toBe('12.35');
  });
});

describe('fieldMessage', () => {
  const ctx = { tankUnit: 'l', consumptionUnit: 'l100', distanceUnit: 'km', reserveMode: 'percent' } as const;
  it('names the allowed range in the visitor unit', () => {
    expect(fieldMessage('tank', 'range', ctx)).toBe('Enter a tank size between 1 and 60 L.');
    expect(fieldMessage('consumption', 'range', ctx)).toBe('Enter a consumption between 1 and 30 L/100 km.');
    expect(fieldMessage('reserve', 'range', ctx)).toBe('Enter a reserve between 0 and 50 %.');
    expect(fieldMessage('route', 'range', ctx)).toBe('Enter a distance between 1 and 30,000 km, or leave it empty.');
  });
  it('turns the range around for mpg, where a bigger number is a thirstier-looking smaller one', () => {
    expect(fieldMessage('consumption', 'range', { ...ctx, consumptionUnit: 'mpgus' })).toBe(
      'Enter a consumption between 7.8 and 235.2 mpg (US).',
    );
  });
  it('gives the tank range in gallons', () => {
    expect(fieldMessage('tank', 'range', { ...ctx, tankUnit: 'usgal' })).toBe(
      'Enter a tank size between 0.3 and 15.9 US gal.',
    );
  });
  it('says what is wrong with a reserve amount that is not under the tank', () => {
    expect(fieldMessage('reserve', 'over-tank', ctx)).toBe('The reserve must be smaller than the tank.');
  });
  it('asks for a reserve amount in the tank unit', () => {
    expect(fieldMessage('reserve', 'range', { ...ctx, reserveMode: 'amount', tankUnit: 'ukgal' })).toBe(
      'Enter a reserve amount in UK gal, smaller than the tank.',
    );
  });
});

describe('reserveTextFor', () => {
  it('goes back to 15 % for a percentage', () => {
    expect(reserveTextFor('percent', '17', 'en')).toBe('15');
  });
  it('keeps the same share of the tank as an amount, in the tank unit', () => {
    expect(reserveTextFor('amount', '17', 'en')).toBe('2.6');
    expect(reserveTextFor('amount', '4.5', 'en')).toBe('0.7');
  });
  it('is empty for an amount when the tank cannot be read', () => {
    expect(reserveTextFor('amount', '', 'en')).toBe('');
  });
});

describe('FILE_MESSAGES', () => {
  it('has words for every failure', () => {
    for (const reason of ['too-big', 'not-gpx', 'unreadable', 'empty', 'no-route'] as const)
      expect(FILE_MESSAGES[reason].length).toBeGreaterThan(10);
  });
});
