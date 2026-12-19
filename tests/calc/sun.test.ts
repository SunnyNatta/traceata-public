import { describe, expect, it } from 'vitest';
import {
  backBeforeDark,
  dayTimes,
  fixedOffsetMinutes,
  localInstantUtc,
  julianCentury,
  julianDay,
  localMidnightUtc,
  parseCoordinate,
  solarNoon,
  solarOffsetHours,
  sunPosition,
  timeAtElevation,
  zoneLooksWrong,
  zoneOffsetMinutes,
  type DayTimes,
  type Moment,
} from '../../src/lib/calc/sun';

/**
 * Reference times: the timeanddate.com sun tables read on 2026-12-19 for the day and city named (they publish
 * minutes), checked against the NOAA Solar Calculator equations the module implements
 * (https://gml.noaa.gov/grad/solcalc/calcdetails.html). Coordinates are the ones timeanddate uses.
 */
const clock = (ms: number, zone: string) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(
    new Date(ms),
  );
const minutes = (hhmm: string) => {
  const [h = 0, m = 0] = hhmm.split(':').map(Number);
  return h * 60 + m;
};
function expectClose(moment: Moment | null, zone: string, hhmm: string, tolerance = 1) {
  expect(moment, `expected ${hhmm}`).not.toBeNull();
  if (!moment) return;
  expect(Math.abs(minutes(clock(moment.ms, zone)) - minutes(hhmm))).toBeLessThanOrEqual(tolerance);
}

type Case = {
  name: string;
  lat: number;
  lon: number;
  zone: string;
  date: string;
  sunrise: string;
  sunset: string;
  noon: string;
  tolerance: number;
};
const CASES: Case[] = [
  {
    name: 'London',
    lat: 51.51,
    lon: -0.13,
    zone: 'Europe/London',
    date: '2026-06-21',
    sunrise: '04:43',
    sunset: '21:21',
    noon: '13:02',
    tolerance: 1,
  },
  {
    name: 'Quito',
    lat: -0.22,
    lon: -78.51,
    zone: 'America/Guayaquil',
    date: '2026-03-20',
    sunrise: '06:18',
    sunset: '18:24',
    noon: '12:21',
    tolerance: 1,
  },
  {
    name: 'Sydney',
    lat: -33.87,
    lon: 151.21,
    zone: 'Australia/Sydney',
    date: '2026-12-21',
    sunrise: '05:40',
    sunset: '20:05',
    noon: '12:53',
    tolerance: 1,
  },
  {
    name: 'Reykjavik',
    lat: 64.15,
    lon: -21.94,
    zone: 'Atlantic/Reykjavik',
    date: '2026-12-21',
    sunrise: '11:22',
    sunset: '15:29',
    noon: '13:25',
    tolerance: 1,
  },
  {
    name: 'Honolulu',
    lat: 21.31,
    lon: -157.86,
    zone: 'Pacific/Honolulu',
    date: '2026-06-21',
    sunrise: '05:50',
    sunset: '19:16',
    noon: '12:33',
    tolerance: 1,
  },
  {
    name: 'Suva (Pacific/Fiji)',
    lat: -18.14,
    lon: 178.44,
    zone: 'Pacific/Fiji',
    date: '2026-12-21',
    sunrise: '05:27',
    sunset: '18:40',
    noon: '12:04',
    tolerance: 1,
  },
  {
    name: 'Berlin, the day clocks go forward',
    lat: 52.52,
    lon: 13.4,
    zone: 'Europe/Berlin',
    date: '2026-03-29',
    sunrise: '06:48',
    sunset: '19:35',
    noon: '13:11',
    tolerance: 1,
  },
];

describe('julianDay and julianCentury', () => {
  it('puts the J2000 epoch at 2451545.0 and century 0', () => {
    const j2000 = Date.UTC(2000, 0, 1, 12);
    expect(julianDay(j2000)).toBeCloseTo(2451545.0, 6);
    expect(julianCentury(julianDay(j2000))).toBeCloseTo(0, 9);
  });
  it('puts the Unix epoch at 2440587.5', () => {
    expect(julianDay(0)).toBe(2440587.5);
  });
});

describe('zoneOffsetMinutes', () => {
  it.each([
    ['Europe/Berlin', Date.UTC(2026, 0, 15, 12), 60],
    ['Europe/Berlin', Date.UTC(2026, 6, 15, 12), 120],
    ['Asia/Kolkata', Date.UTC(2026, 0, 15, 12), 330],
    ['America/New_York', Date.UTC(2026, 0, 15, 12), -300],
    ['UTC', Date.UTC(2026, 0, 15, 12), 0],
  ])('%s at %d is %d minutes from UTC', (zone, ms, expected) => {
    expect(zoneOffsetMinutes(ms, zone)).toBe(expected);
  });
});

describe('localMidnightUtc', () => {
  it('is the start of the day in the zone', () => {
    expect(new Date(localMidnightUtc('2026-06-21', 'Europe/Berlin')).toISOString()).toBe('2026-06-20T22:00:00.000Z');
    expect(new Date(localMidnightUtc('2026-01-15', 'America/New_York')).toISOString()).toBe('2026-01-15T05:00:00.000Z');
  });
  it.each([
    ['Europe/Berlin', '2026-03-29', '2026-03-28T23:00:00.000Z', '2026-03-29T22:00:00.000Z'],
    ['Europe/Berlin', '2026-10-25', '2026-10-24T22:00:00.000Z', '2026-10-25T23:00:00.000Z'],
    ['America/New_York', '2026-03-08', '2026-03-08T05:00:00.000Z', '2026-03-09T04:00:00.000Z'],
    ['America/New_York', '2026-11-01', '2026-11-01T04:00:00.000Z', '2026-11-02T05:00:00.000Z'],
  ])('%s on %s starts and ends across the clock change', (zone, date, start, nextStart) => {
    expect(new Date(localMidnightUtc(date, zone)).toISOString()).toBe(start);
    const next = new Date(Date.UTC(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1, Number(date.slice(8)) + 1));
    expect(new Date(localMidnightUtc(next.toISOString().slice(0, 10), zone)).toISOString()).toBe(nextStart);
  });
});

describe('fixed offsets', () => {
  it.each([
    ['+02:00', 120],
    ['-05:30', -330],
    ['+00:00', 0],
    ['+13:45', 825],
  ])('reads %s as %d minutes', (zone, minutes) => {
    expect(fixedOffsetMinutes(zone)).toBe(minutes);
    expect(zoneOffsetMinutes(Date.UTC(2026, 0, 1), zone)).toBe(minutes);
  });
  it('is not a fixed offset for an IANA name', () => {
    expect(fixedOffsetMinutes('Europe/Berlin')).toBeNull();
    expect(fixedOffsetMinutes('UTC')).toBeNull();
  });
  it('shifts the local day by the offset', () => {
    expect(new Date(localMidnightUtc('2026-06-21', '+02:00')).toISOString()).toBe('2026-06-20T22:00:00.000Z');
  });
});

describe('localInstantUtc', () => {
  it('is the instant a wall clock reads a time', () => {
    expect(new Date(localInstantUtc('2026-06-21', 9 * 60 + 30, 'Europe/Berlin')).toISOString()).toBe(
      '2026-06-21T07:30:00.000Z',
    );
  });
  it('uses the offset in force at that time on a clock-change day', () => {
    expect(new Date(localInstantUtc('2026-03-29', 1 * 60, 'Europe/Berlin')).toISOString()).toBe(
      '2026-03-29T00:00:00.000Z',
    );
    expect(new Date(localInstantUtc('2026-03-29', 9 * 60, 'Europe/Berlin')).toISOString()).toBe(
      '2026-03-29T07:00:00.000Z',
    );
  });
});

describe('sunPosition', () => {
  it('is overhead at the equator at the March equinox noon', () => {
    const noon = solarNoon(Date.UTC(2026, 2, 20, 12), 0);
    const { elevationDeg } = sunPosition(noon, 0, 0);
    expect(elevationDeg).toBeGreaterThan(88);
  });
  it('is due south at solar noon in the northern mid-latitudes', () => {
    const noon = solarNoon(Date.UTC(2026, 5, 21, 12), 0);
    const { azimuthDeg, elevationDeg } = sunPosition(noon, 51.5, 0);
    expect(azimuthDeg).toBeGreaterThan(179);
    expect(azimuthDeg).toBeLessThan(181);
    expect(elevationDeg).toBeCloseTo(61.9, 0);
  });
  it('is below the horizon at local midnight in London in winter', () => {
    expect(sunPosition(Date.UTC(2026, 11, 21, 0), 51.5, 0).elevationDeg).toBeLessThan(-10);
  });
  it('reads east in the morning and west in the afternoon', () => {
    const morning = sunPosition(Date.UTC(2026, 5, 21, 6), 51.5, 0).azimuthDeg;
    const evening = sunPosition(Date.UTC(2026, 5, 21, 18), 51.5, 0).azimuthDeg;
    expect(morning).toBeGreaterThan(0);
    expect(morning).toBeLessThan(180);
    expect(evening).toBeGreaterThan(180);
    expect(evening).toBeLessThan(360);
  });
});

describe('solarNoon', () => {
  it('is near 12:00 UTC on the Greenwich meridian (equation of time aside)', () => {
    const noon = solarNoon(Date.UTC(2026, 5, 21, 12), 0);
    expect(Math.abs(noon - Date.UTC(2026, 5, 21, 12))).toBeLessThan(10 * 60_000);
  });
  it('arrives earlier the further east the place is', () => {
    const base = Date.UTC(2026, 5, 21, 12);
    expect(solarNoon(base, 15)).toBeLessThan(solarNoon(base, 0));
    expect(solarNoon(base, 0) - solarNoon(base, 15)).toBeGreaterThan(59 * 60_000);
    expect(solarNoon(base, 0) - solarNoon(base, 15)).toBeLessThan(61 * 60_000);
  });
});

describe('timeAtElevation', () => {
  it('finds the instant where the sun has that elevation', () => {
    const anchor = Date.UTC(2026, 5, 21, 12);
    for (const elevation of [-6, -0.833, 6]) {
      for (const rising of [true, false]) {
        const at = timeAtElevation(anchor, 51.5, -0.1, elevation, rising);
        expect(at).not.toBeNull();
        if (at === null) continue;
        // The position function adds refraction, so the horizon crossing is compared with the refracted sun.
        const { elevationDeg } = sunPosition(at, 51.5, -0.1);
        if (elevation > 0) expect(elevationDeg).toBeCloseTo(elevation, 0);
        expect(at < solarNoon(anchor, -0.1)).toBe(rising);
      }
    }
  });
  it('gives null when the sun never reaches the elevation that day', () => {
    // Tromsø in the June midnight sun never goes down to -0.833 degrees, and never down to -6 degrees.
    expect(timeAtElevation(Date.UTC(2026, 5, 21, 12), 69.65, 18.96, -0.833, true)).toBeNull();
    expect(timeAtElevation(Date.UTC(2026, 5, 21, 12), 69.65, 18.96, -6, false)).toBeNull();
    // Longyearbyen in mid-January never climbs above -0.833 degrees.
    expect(timeAtElevation(Date.UTC(2026, 0, 15, 12), 78.22, 15.63, -0.833, false)).toBeNull();
  });
});

describe('dayTimes against published tables', () => {
  it.each(CASES)('$name: sunrise, sunset and solar noon', (c) => {
    const day = dayTimes(c.date, c.lat, c.lon, c.zone);
    expectClose(day.sunrise, c.zone, c.sunrise, c.tolerance);
    expectClose(day.sunset, c.zone, c.sunset, c.tolerance);
    expectClose(day.solarNoon, c.zone, c.noon, c.tolerance);
    expect(day.polar).toBeNull();
    expect(day.sunrise?.day).toBe(0);
    expect(day.sunset?.day).toBe(0);
  });

  it('London on the June solstice: day length 16 h 38 min', () => {
    const day = dayTimes('2026-06-21', 51.51, -0.13, 'Europe/London');
    expect(Math.abs(day.dayLengthMin - (16 * 60 + 38))).toBeLessThanOrEqual(1);
  });
  it('is whole minutes, the gap between the sunrise and sunset clock times shown', () => {
    const day = dayTimes('2026-06-21', 51.51, -0.13, 'Europe/London');
    const shown = (m: Moment | null) => minutes(clock(m?.ms ?? 0, 'Europe/London'));
    expect(Number.isInteger(day.dayLengthMin)).toBe(true);
    expect(day.dayLengthMin).toBe(shown(day.sunset) - shown(day.sunrise));
  });
  it('Quito at the equinox: day length 12 h 06 min', () => {
    const day = dayTimes('2026-03-20', -0.22, -78.51, 'America/Guayaquil');
    expect(Math.abs(day.dayLengthMin - (12 * 60 + 6))).toBeLessThanOrEqual(1);
  });
  it('Reykjavik in December: day length about 4 h 07 min and a civil dawn before sunrise', () => {
    const day = dayTimes('2026-12-21', 64.15, -21.94, 'Atlantic/Reykjavik');
    expect(Math.abs(day.dayLengthMin - (4 * 60 + 7))).toBeLessThanOrEqual(1);
    expect(day.civil.dawn?.ms ?? 0).toBeLessThan(day.sunrise?.ms ?? 0);
    expect(day.civil.dusk?.ms ?? 0).toBeGreaterThan(day.sunset?.ms ?? 0);
  });
  it('Berlin on 29 March 2026 has civil twilight 06:13 to 20:09', () => {
    const day = dayTimes('2026-03-29', 52.52, 13.4, 'Europe/Berlin');
    expectClose(day.civil.dawn, 'Europe/Berlin', '06:13');
    expectClose(day.civil.dusk, 'Europe/Berlin', '20:09');
    expectClose(day.nautical.dawn, 'Europe/Berlin', '05:32');
    expectClose(day.nautical.dusk, 'Europe/Berlin', '20:51');
    expectClose(day.astronomical.dawn, 'Europe/Berlin', '04:48');
    expectClose(day.astronomical.dusk, 'Europe/Berlin', '21:36');
  });
  it('orders the events of an ordinary day', () => {
    const day = dayTimes('2026-03-29', 52.52, 13.4, 'Europe/Berlin');
    const order = [
      day.astronomical.dawn,
      day.nautical.dawn,
      day.civil.dawn,
      day.sunrise,
      day.solarNoon,
      day.sunset,
      day.civil.dusk,
      day.nautical.dusk,
      day.astronomical.dusk,
    ].map((m) => m?.ms ?? Number.NaN);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
  it('gives golden and blue hour around sunrise and sunset', () => {
    const day = dayTimes('2026-03-29', 52.52, 13.4, 'Europe/Berlin');
    const { golden, blue } = day;
    expect(golden.morning?.start.ms ?? 0).toBeLessThan(day.sunrise?.ms ?? 0);
    expect(golden.morning?.end.ms ?? 0).toBeGreaterThan(day.sunrise?.ms ?? 0);
    expect(golden.evening?.start.ms ?? 0).toBeLessThan(day.sunset?.ms ?? 0);
    expect(golden.evening?.end.ms ?? 0).toBeGreaterThan(day.sunset?.ms ?? 0);
    // Blue hour is the sun between -6 and -4 degrees: it ends where golden hour starts.
    expect(blue.morning?.end.ms).toBe(golden.morning?.start.ms);
    expect(blue.evening?.start.ms).toBe(golden.evening?.end.ms);
    expect(blue.morning?.start.ms ?? 0).toBeLessThan(blue.morning?.end.ms ?? 0);
    expect(blue.evening?.start.ms ?? 0).toBeLessThan(blue.evening?.end.ms ?? 0);
    expect(blue.morning?.start.ms).toBe(day.civil.dawn?.ms);
    expect(blue.evening?.end.ms).toBe(day.civil.dusk?.ms);
  });

  it('keeps the whole day inside the zone on the day the clocks go forward (23 hours)', () => {
    const day = dayTimes('2026-03-29', 52.52, 13.4, 'Europe/Berlin');
    expect(day.endMs - day.startMs).toBe(23 * 3_600_000);
  });
  it('keeps the whole day inside the zone on the day the clocks go back (25 hours)', () => {
    const day = dayTimes('2026-10-25', 52.52, 13.4, 'Europe/Berlin');
    expect(day.endMs - day.startMs).toBe(25 * 3_600_000);
    expectClose(day.sunrise, 'Europe/Berlin', '06:49');
    expectClose(day.sunset, 'Europe/Berlin', '16:50');
  });
  it('handles New York on the day the clocks go forward', () => {
    const day = dayTimes('2026-03-08', 40.71, -74.01, 'America/New_York');
    expect(day.endMs - day.startMs).toBe(23 * 3_600_000);
    expectClose(day.sunrise, 'America/New_York', '07:18');
    expectClose(day.sunset, 'America/New_York', '18:55');
  });
});

describe('dayTimes near the poles', () => {
  it('Tromsø on the June solstice: the sun does not set (midnight sun), 24 h', () => {
    const day = dayTimes('2026-06-21', 69.65, 18.96, 'Europe/Oslo');
    expect(day.polar).toBe('day');
    expect(day.sunrise).toBeNull();
    expect(day.sunset).toBeNull();
    expect(day.dayLengthMin).toBe(24 * 60);
    expect(day.civil.dawn).toBeNull();
    expect(day.civil.dusk).toBeNull();
    expect(day.golden.morning).toBeNull();
    expect(day.golden.evening).toBeNull();
    // Solar noon still exists.
    expectClose(day.solarNoon, 'Europe/Oslo', '12:45');
  });
  it('Tromsø on the December solstice: the sun does not rise, but there is civil twilight 09:31 to 13:53', () => {
    const day = dayTimes('2026-12-21', 69.65, 18.96, 'Europe/Oslo');
    expect(day.polar).toBe('night');
    expect(day.sunrise).toBeNull();
    expect(day.sunset).toBeNull();
    expect(day.dayLengthMin).toBe(0);
    expectClose(day.civil.dawn, 'Europe/Oslo', '09:31', 3);
    expectClose(day.civil.dusk, 'Europe/Oslo', '13:53', 3);
    expectClose(day.solarNoon, 'Europe/Oslo', '11:42', 3);
  });
  it('Longyearbyen in mid-January has no civil twilight, and no sunrise', () => {
    const day = dayTimes('2026-01-15', 78.22, 15.63, 'Arctic/Longyearbyen');
    expect(day.polar).toBe('night');
    expect(day.civil.dawn).toBeNull();
    expect(day.civil.dusk).toBeNull();
    expect(day.golden.morning).toBeNull();
    expect(day.sunrise).toBeNull();
  });
});

describe('dayTimes when the zone is far from the place', () => {
  it('marks a sunrise that falls on the previous local day', () => {
    // Longitude 170 E on UTC: solar noon is about 00:40 UTC, so the morning belongs to the day before.
    const day = dayTimes('2026-03-20', 0, 170, 'UTC');
    expect(day.sunrise?.day).toBe(-1);
    expect(day.sunset?.day).toBe(0);
    expect(day.solarNoon.day).toBe(0);
  });
  it('marks a sunset that falls on the next local day', () => {
    const day = dayTimes('2026-03-20', 0, -170, 'UTC');
    expect(day.sunrise?.day).toBe(0);
    expect(day.sunset?.day).toBe(1);
  });
});

describe('solarOffsetHours and zoneLooksWrong', () => {
  it('is longitude over 15', () => {
    expect(solarOffsetHours(0)).toBe(0);
    expect(solarOffsetHours(15)).toBe(1);
    expect(solarOffsetHours(-75)).toBe(-5);
  });
  it('accepts a zone within 3 hours of the solar offset', () => {
    expect(zoneLooksWrong(120, 13.4)).toBe(false); // Berlin
    expect(zoneLooksWrong(480, 80)).toBe(false); // western China is 2.7 h out
    expect(zoneLooksWrong(60, -3.7)).toBe(false); // Madrid
  });
  it('is exactly 3 hours out is still fine; past 3 hours it flags', () => {
    expect(zoneLooksWrong(180, 0)).toBe(false);
    expect(zoneLooksWrong(181, 0)).toBe(true);
    expect(zoneLooksWrong(-300, 75)).toBe(true);
    expect(zoneLooksWrong(540, -60)).toBe(true);
  });
});

describe('parseCoordinate', () => {
  it.each([
    ['48.8584', 'lat', 48.8584],
    ['-33.5', 'lat', -33.5],
    ['  48.8584  ', 'lat', 48.8584],
    ['48,8584', 'lat', 48.8584],
    ['48.8584 N', 'lat', 48.8584],
    ['48.8584°N', 'lat', 48.8584],
    ['N 48.8584', 'lat', 48.8584],
    ['33.5 S', 'lat', -33.5],
    ['s33.5', 'lat', -33.5],
    ['2.2945 E', 'lon', 2.2945],
    ['2.2945 W', 'lon', -2.2945],
    ['2° 17′ 40″ E', 'lon', 2 + 17 / 60 + 40 / 3600],
    ['48°51\'30"N', 'lat', 48 + 51 / 60 + 30 / 3600],
    ['48° 51′ 30″ N', 'lat', 48 + 51 / 60 + 30 / 3600],
    ['48 51 30 N', 'lat', 48 + 51 / 60 + 30 / 3600],
    ["48°51.5'N", 'lat', 48 + 51.5 / 60],
    ['-2° 17′ 40″', 'lon', -(2 + 17 / 60 + 40 / 3600)],
    ['2°17′40.5″W', 'lon', -(2 + 17 / 60 + 40.5 / 3600)],
    ['90', 'lat', 90],
    ['-90', 'lat', -90],
    ['180', 'lon', 180],
    ['-180', 'lon', -180],
    ['0', 'lat', 0],
  ] as const)('reads %j as %s %d', (text, axis, expected) => {
    expect(parseCoordinate(text, axis)).toBeCloseTo(expected, 9);
  });
  it.each([
    ['', 'lat'],
    ['   ', 'lat'],
    ['abc', 'lat'],
    ['48.8584 E', 'lat'],
    ['2.29 N', 'lon'],
    ['91', 'lat'],
    ['-90.1', 'lat'],
    ['181', 'lon'],
    ['-181', 'lon'],
    ['-48 N', 'lat'],
    ['48°61′0″ N', 'lat'],
    ['48°30′61″ N', 'lat'],
    ['48.5° 30′ N', 'lat'],
    ['1.2.3', 'lat'],
    ['48 N 5', 'lat'],
    ['NaN', 'lat'],
    ['Infinity', 'lat'],
    ['1e1', 'lat'],
  ] as const)('refuses %j as %s', (text, axis) => {
    expect(parseCoordinate(text, axis)).toBeNull();
  });
});

describe('backBeforeDark', () => {
  const lastLight = Date.UTC(2026, 5, 21, 18, 51);
  it('is before last light with a margin and a latest start', () => {
    const start = Date.UTC(2026, 5, 21, 9, 0);
    const result = backBeforeDark({ start, durationMin: 8 * 60 + 40, lastLight });
    expect(result.backAt).toBe(Date.UTC(2026, 5, 21, 17, 40));
    expect(result.marginMin).toBe(71);
    expect(result.latestStart).toBe(Date.UTC(2026, 5, 21, 10, 11));
  });
  it('is after last light with a negative margin and the start that would make it', () => {
    const start = Date.UTC(2026, 5, 21, 10, 40);
    const result = backBeforeDark({ start, durationMin: 8 * 60 + 40, lastLight });
    expect(result.backAt).toBe(Date.UTC(2026, 5, 21, 19, 20));
    expect(result.marginMin).toBe(-29);
    expect(result.latestStart).toBe(Date.UTC(2026, 5, 21, 10, 11));
  });
  it('is exactly at last light with no margin', () => {
    const result = backBeforeDark({ start: lastLight - 3_600_000, durationMin: 60, lastLight });
    expect(result.marginMin).toBe(0);
  });
  it('carries the end into the next day', () => {
    const result = backBeforeDark({ start: Date.UTC(2026, 5, 21, 20, 0), durationMin: 5 * 60, lastLight });
    expect(result.backAt).toBe(Date.UTC(2026, 5, 22, 1, 0));
    expect(result.marginMin).toBeLessThan(0);
  });
});

describe('DayTimes type', () => {
  it('has every event named in AC 8', () => {
    const day: DayTimes = dayTimes('2026-06-21', 51.51, -0.13, 'Europe/London');
    expect(Object.keys(day).toSorted()).toEqual(
      [
        'astronomical',
        'blue',
        'civil',
        'dayLengthMin',
        'endMs',
        'golden',
        'nautical',
        'polar',
        'solarNoon',
        'startMs',
        'sunrise',
        'sunset',
      ].toSorted(),
    );
  });
});
