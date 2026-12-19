import { describe, expect, it } from 'vitest';
import {
  FIELD_MESSAGES,
  GEO_MESSAGES,
  NONE,
  backMessage,
  dayLengthLabel,
  daylightView,
  instantLabel,
  momentLabel,
  monthLabel,
  shortDateLabel,
  timeLabel,
  yearRowLabels,
} from '../../src/lib/calc/daylightLabels';
import { backCheck, yearRows } from '../../src/lib/calc/daylightModel';
import { dayTimes } from '../../src/lib/calc/sun';

const berlin = { lat: 52.52, lon: 13.4, dateIso: '2026-03-29', zone: 'Europe/Berlin' };
const day = dayTimes(berlin.dateIso, berlin.lat, berlin.lon, berlin.zone);

describe('timeLabel and momentLabel', () => {
  it('shows the time in the zone, not the visitor’s', () => {
    expect(timeLabel(Date.UTC(2026, 5, 21, 12, 5), 'Asia/Tokyo', 'en-GB')).toBe('21:05');
    expect(timeLabel(Date.UTC(2026, 5, 21, 12, 5), 'UTC', 'en-GB')).toBe('12:05');
  });
  it('reads a fixed offset like +02:00', () => {
    expect(timeLabel(Date.UTC(2026, 5, 21, 12, 5), '+02:00', 'en-GB')).toBe('14:05');
    expect(timeLabel(Date.UTC(2026, 5, 21, 12, 5), '-05:30', 'en-GB')).toBe('06:35');
  });
  it('marks the next and previous day', () => {
    const ms = Date.UTC(2026, 5, 21, 12, 5);
    expect(momentLabel({ ms, day: 0 }, 'UTC', 'en-GB')).toBe('12:05');
    expect(momentLabel({ ms, day: 1 }, 'UTC', 'en-GB')).toBe('12:05 (next day)');
    expect(momentLabel({ ms, day: -1 }, 'UTC', 'en-GB')).toBe('12:05 (previous day)');
  });
  it('works out the mark of an instant from the day', () => {
    expect(instantLabel(day.endMs + 60_000, day, berlin.zone, 'en-GB')).toMatch(/\(next day\)$/);
    expect(instantLabel(day.startMs - 60_000, day, berlin.zone, 'en-GB')).toMatch(/\(previous day\)$/);
    expect(instantLabel(day.startMs, day, berlin.zone, 'en-GB')).toBe('00:00');
  });
});

describe('dayLengthLabel', () => {
  it.each([
    [642, '10 h 42 min'],
    [1440, '24 h'],
    [0, '0 h'],
    [45, '45 min'],
    [4 * 60 + 7, '4 h 07 min'],
  ])('%d minutes reads %s', (minutes, text) => {
    expect(dayLengthLabel(minutes, 'en')).toBe(text);
  });
});

describe('daylightView', () => {
  it('words every line of an ordinary day', () => {
    const view = daylightView(day, berlin.zone, 'en-GB');
    expect(view.polarNote).toBeNull();
    expect(view.sunrise).toBe('06:48');
    expect(view.sunset).toBe('19:35');
    expect(view.solarNoon).toBe('13:11');
    expect(view.civil).toBe('First light 06:13 · Last light 20:09');
    expect(view.nautical).toBe('First light 05:32 · Last light 20:51');
    expect(view.astronomical).toBe('First light 04:48 · Last light 21:36');
    expect(view.dayLength).toBe('12 h 47 min');
    expect(view.golden).toMatch(/^Morning \d\d:\d\d–\d\d:\d\d · Evening \d\d:\d\d–\d\d:\d\d$/);
    expect(view.blue).toMatch(/^Morning \d\d:\d\d–\d\d:\d\d · Evening \d\d:\d\d–\d\d:\d\d$/);
  });
  it('says the midnight sun and shows what does not happen', () => {
    const arctic = dayTimes('2026-06-21', 69.65, 18.96, 'Europe/Oslo');
    const view = daylightView(arctic, 'Europe/Oslo', 'en-GB');
    expect(view.polarNote).toBe("The sun doesn't set on this day (midnight sun).");
    expect(view.sunrise).toBe(NONE);
    expect(view.sunset).toBe(NONE);
    expect(view.dayLength).toBe('24 h');
    expect(view.civil).toBe(NONE);
    expect(view.golden).toBe(NONE);
  });
  it('says polar night, and still shows the civil twilight that happens', () => {
    const arctic = dayTimes('2026-12-21', 69.65, 18.96, 'Europe/Oslo');
    const view = daylightView(arctic, 'Europe/Oslo', 'en-GB');
    expect(view.polarNote).toBe("The sun doesn't rise on this day (polar night).");
    expect(view.dayLength).toBe('0 h');
    expect(view.civil).toMatch(/^First light 09:\d\d · Last light 13:\d\d$/);
  });
  it('marks next-day events', () => {
    const far = dayTimes('2026-03-20', 0, -170, 'UTC');
    expect(daylightView(far, 'UTC', 'en-GB').sunset).toMatch(/\(next day\)$/);
  });
});

describe('backMessage', () => {
  const input = berlin;
  const message = (start: string, duration: string) =>
    backMessage(backCheck(day, input, start, duration), day, berlin.zone, 'en-GB');
  it('says back before last light, with the margin', () => {
    const m = message('08:00', '8:40');
    expect(m.tone).toBe('ok');
    expect(m.text).toBe('Back at 16:40, 3 h 29 min before last light (20:09).');
  });
  it('says back after last light, with the start that works', () => {
    const m = message('13:00', '8:00');
    expect(m.tone).toBe('late');
    expect(m.text).toBe('Back at 21:00, 51 min after last light. Start by 12:09 to be back with light.');
  });
  it('says right at last light when the margin is zero', () => {
    const m = message('12:09', '8:00');
    expect(m.tone).toBe('ok');
    expect(m.text).toBe('Back at 20:09, right at last light (20:09).');
  });
  it('marks a return after midnight as the next day', () => {
    const m = message('20:00', '5:00');
    expect(m.text).toContain('(next day)');
  });
  it.each([
    ['', '', 'info'],
    ['x', '5:00', 'error'],
    ['08:00', 'x', 'error'],
  ])('start %j, duration %j reads as %s', (start, duration, tone) => {
    expect(message(start, duration).tone).toBe(tone);
  });
  it('explains having no last light and no light at all', () => {
    const summer = dayTimes('2026-06-21', 69.65, 18.96, 'Europe/Oslo');
    const a = backMessage(
      backCheck(summer, { lat: 69.65, lon: 18.96, dateIso: '2026-06-21', zone: 'Europe/Oslo' }, '08:00', '5:00'),
      summer,
      'Europe/Oslo',
    );
    expect(a.text).toBe("It doesn't get dark enough for a last light on this day.");
    const winter = dayTimes('2026-12-21', 85, 0, 'UTC');
    const b = backMessage(
      backCheck(winter, { lat: 85, lon: 0, dateIso: '2026-12-21', zone: 'UTC' }, '08:00', '5:00'),
      winter,
      'UTC',
    );
    expect(b.text).toBe("There is no daylight on this day, so there's no last light.");
  });
});

describe('messages and small labels', () => {
  it('has a message for every field error and geolocation failure', () => {
    for (const field of ['lat', 'lon', 'date'] as const) {
      expect(FIELD_MESSAGES[field].empty).not.toBe('');
      expect(FIELD_MESSAGES[field].invalid).not.toBe('');
    }
    expect(GEO_MESSAGES.denied).toBe(
      'Location access was not allowed. Type the coordinates or pick the place on the map.',
    );
    expect(GEO_MESSAGES.unavailable).toBe(
      "Your location couldn't be found. Type the coordinates or pick the place on the map.",
    );
  });
  it('words dates and months', () => {
    expect(shortDateLabel('2026-06-21', 'en-GB')).toBe('21 Jun');
    expect(monthLabel(5, 'en')).toBe('June');
    expect(monthLabel(0, 'en')).toBe('January');
  });
});

describe('yearRowLabels', () => {
  it('words a day with a sunrise and a sunset', () => {
    const row = yearRows(2026, 51.5, -0.1, 'Europe/London')[1];
    if (!row) throw new Error('no row');
    const labels = yearRowLabels(row, 'Europe/London', 'en-GB');
    expect(labels.date).toBe('15 Jan');
    expect(labels.sunrise).toMatch(/^0[78]:\d\d$/);
    expect(labels.sunset).toMatch(/^16:\d\d$/);
    expect(labels.length).toMatch(/^8 h \d\d min$/);
  });
  it('says no sunrise and no sunset when the sun stays up or down', () => {
    const summer = yearRows(2026, 78, 15, 'UTC').find((r) => r.dateIso === '2026-06-15');
    const winter = yearRows(2026, 78, 15, 'UTC').find((r) => r.dateIso === '2026-12-15');
    if (!summer || !winter) throw new Error('no rows');
    expect(yearRowLabels(summer, 'UTC', 'en-GB')).toMatchObject({
      sunrise: 'No sunrise',
      sunset: 'No sunset',
      length: '24 h',
    });
    expect(yearRowLabels(winter, 'UTC', 'en-GB')).toMatchObject({ length: '0 h' });
  });
});
