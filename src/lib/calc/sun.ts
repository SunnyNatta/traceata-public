// The Sun for a place and a day, worked out on the device with the NOAA solar equations (after Jean Meeus,
// "Astronomical Algorithms"): declination, the equation of time, sunrise and sunset, twilight, golden and blue hour,
// plus coordinate reading and the "back before dark" check. Pure maths: no copy, no clock, no DOM. Times are UTC
// milliseconds; the time zone only decides which day is "the day" and is passed in as an IANA name.
// Reference: https://gml.noaa.gov/grad/solcalc/calcdetails.html

const DAY_MS = 86_400_000;
const MINUTE_MS = 60_000;
const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

/** The Sun's centre when its upper edge meets the horizon, allowing for refraction (the classic sunrise). */
export const SUNRISE_DEG = -0.833;
export const CIVIL_DEG = -6;
export const NAUTICAL_DEG = -12;
export const ASTRONOMICAL_DEG = -18;
/** Golden hour runs from -4 to +6 degrees; blue hour from -6 to -4. */
export const GOLDEN_TOP_DEG = 6;
export const GOLDEN_BOTTOM_DEG = -4;

/** Julian day (days since noon on 1 January 4713 BC, UTC) of a UTC instant. */
export function julianDay(utcMs: number): number {
  return utcMs / DAY_MS + 2440587.5;
}

/** Julian centuries since the J2000 epoch. */
export function julianCentury(jd: number): number {
  return (jd - 2451545) / 36525;
}

type SunBasics = { declinationDeg: number; equationOfTimeMin: number };

/** The Sun's declination and the equation of time at an instant (NOAA's spreadsheet equations). */
function basics(utcMs: number): SunBasics {
  const t = julianCentury(julianDay(utcMs));
  const l0 = (((280.46646 + t * (36000.76983 + t * 0.0003032)) % 360) + 360) % 360;
  const m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  const e = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  const mRad = m * RAD;
  const centre =
    Math.sin(mRad) * (1.914602 - t * (0.004817 + 0.000014 * t)) +
    Math.sin(2 * mRad) * (0.019993 - 0.000101 * t) +
    Math.sin(3 * mRad) * 0.000289;
  const omega = 125.04 - 1934.136 * t;
  const apparent = l0 + centre - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const meanObliquity = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60;
  const obliquity = (meanObliquity + 0.00256 * Math.cos(omega * RAD)) * RAD;
  const declinationDeg = Math.asin(Math.sin(obliquity) * Math.sin(apparent * RAD)) * DEG;
  const y = Math.tan(obliquity / 2) ** 2;
  const l0Rad = l0 * RAD;
  const equationOfTimeMin =
    4 *
    DEG *
    (y * Math.sin(2 * l0Rad) -
      2 * e * Math.sin(mRad) +
      4 * e * y * Math.sin(mRad) * Math.cos(2 * l0Rad) -
      0.5 * y * y * Math.sin(4 * l0Rad) -
      1.25 * e * e * Math.sin(2 * mRad));
  return { declinationDeg, equationOfTimeMin };
}

/** Atmospheric refraction in degrees for a Sun at `elevationDeg` (NOAA's piecewise fit). */
function refractionDeg(elevationDeg: number): number {
  if (elevationDeg > 85) return 0;
  const te = Math.tan(elevationDeg * RAD);
  let arcSeconds: number;
  if (elevationDeg > 5) arcSeconds = 58.1 / te - 0.07 / te ** 3 + 0.000086 / te ** 5;
  else if (elevationDeg > -0.575)
    arcSeconds =
      1735 + elevationDeg * (-518.2 + elevationDeg * (103.4 + elevationDeg * (-12.79 + elevationDeg * 0.711)));
  else arcSeconds = -20.774 / te;
  return arcSeconds / 3600;
}

/** Where the Sun is at an instant, seen from latitude and longitude (east positive), with refraction in the elevation. */
export function sunPosition(utcMs: number, lat: number, lon: number): { elevationDeg: number; azimuthDeg: number } {
  const { geometricDeg, azimuthDeg } = position(utcMs, lat, lon);
  return { elevationDeg: geometricDeg + refractionDeg(geometricDeg), azimuthDeg };
}

/** The Sun's elevation without refraction: the angle the twilight and sunrise definitions are written in. */
export function geometricElevationDeg(utcMs: number, lat: number, lon: number): number {
  return position(utcMs, lat, lon).geometricDeg;
}

function position(utcMs: number, lat: number, lon: number): { geometricDeg: number; azimuthDeg: number } {
  const { declinationDeg, equationOfTimeMin } = basics(utcMs);
  const minutesOfDay = (((utcMs % DAY_MS) + DAY_MS) % DAY_MS) / MINUTE_MS;
  let hourAngle = (minutesOfDay + equationOfTimeMin + 4 * lon) / 4 - 180;
  hourAngle = ((((hourAngle + 180) % 360) + 360) % 360) - 180;
  const latRad = lat * RAD;
  const decRad = declinationDeg * RAD;
  const cosZenith = Math.min(
    1,
    Math.max(-1, Math.sin(latRad) * Math.sin(decRad) + Math.cos(latRad) * Math.cos(decRad) * Math.cos(hourAngle * RAD)),
  );
  const zenith = Math.acos(cosZenith) * DEG;
  const denominator = Math.cos(latRad) * Math.sin(zenith * RAD);
  let azimuth: number;
  if (Math.abs(denominator) > 0.001) {
    const cosAz = Math.min(1, Math.max(-1, (Math.sin(latRad) * cosZenith - Math.sin(decRad)) / denominator));
    azimuth = 180 - Math.acos(cosAz) * DEG;
    if (hourAngle > 0) azimuth = -azimuth;
  } else {
    azimuth = lat > 0 ? 180 : 0;
  }
  if (azimuth < 0) azimuth += 360;
  return { geometricDeg: 90 - zenith, azimuthDeg: azimuth };
}

/** The instant of solar noon nearest to `anchorMs`, for a place at `lon` (east positive). */
export function solarNoon(anchorMs: number, lon: number): number {
  const base = Math.floor(anchorMs / DAY_MS) * DAY_MS + (720 - 4 * lon) * MINUTE_MS;
  let noon = base + Math.round((anchorMs - base) / DAY_MS) * DAY_MS;
  const shifted = noon;
  for (let i = 0; i < 2; i++) noon = shifted - basics(noon).equationOfTimeMin * MINUTE_MS;
  return noon;
}

type ElevationEvent = { kind: 'at'; ms: number } | { kind: 'below' } | { kind: 'above' };

/**
 * When the Sun crosses `elevationDeg` on the solar day around `anchorMs`. `below`: it stays under that height all
 * day; `above`: it stays over it. The hour angle is solved three times, each time with the declination and the
 * equation of time of the previous answer.
 */
function crossing(anchorMs: number, lat: number, lon: number, elevationDeg: number, rising: boolean): ElevationEvent {
  const noon0 = solarNoon(anchorMs, lon);
  const base = noon0 + basics(noon0).equationOfTimeMin * MINUTE_MS;
  let at = noon0;
  const latRad = lat * RAD;
  for (let i = 0; i < 3; i++) {
    const { declinationDeg, equationOfTimeMin } = basics(at);
    const decRad = declinationDeg * RAD;
    const cosHour =
      (Math.sin(elevationDeg * RAD) - Math.sin(latRad) * Math.sin(decRad)) / (Math.cos(latRad) * Math.cos(decRad));
    if (cosHour > 1) return { kind: 'below' };
    if (cosHour < -1) return { kind: 'above' };
    const hourMs = Math.acos(cosHour) * DEG * 4 * MINUTE_MS;
    const noon = base - equationOfTimeMin * MINUTE_MS;
    at = rising ? noon - hourMs : noon + hourMs;
  }
  return { kind: 'at', ms: at };
}

/**
 * The instant the Sun rises through (or sets through) `elevationDeg` on the solar day around `anchorMs`, or null
 * when it never reaches that height that day. `anchorMs` is any instant of the day, typically its middle.
 */
export function timeAtElevation(
  anchorMs: number,
  lat: number,
  lon: number,
  elevationDeg: number,
  rising: boolean,
): number | null {
  const found = crossing(anchorMs, lat, lon, elevationDeg, rising);
  return found.kind === 'at' ? found.ms : null;
}

const formatters = new Map<string, Intl.DateTimeFormat>();
function zoneFormat(zone: string): Intl.DateTimeFormat {
  let f = formatters.get(zone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-US', {
      timeZone: zone,
      hourCycle: 'h23',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
    });
    formatters.set(zone, f);
  }
  return f;
}

const FIXED_OFFSET = /^([+-])(\d{2}):(\d{2})$/;

/**
 * Minutes east of UTC for a fixed-offset zone name such as "+02:00" (what a GPX file names), or null when `zone` is
 * an IANA name. Fixed offsets are a zone the visitor can pick that needs no time zone database.
 */
export function fixedOffsetMinutes(zone: string): number | null {
  const match = FIXED_OFFSET.exec(zone);
  if (!match) return null;
  const minutes = Number(match[2]) * 60 + Number(match[3]);
  return match[1] === '-' ? -minutes : minutes;
}

/** Minutes east of UTC that `zone` (an IANA name or a fixed "+02:00") is at `utcMs`, daylight saving included. */
export function zoneOffsetMinutes(utcMs: number, zone: string): number {
  const fixed = fixedOffsetMinutes(zone);
  if (fixed !== null) return fixed;
  const parts = Object.fromEntries(
    zoneFormat(zone)
      .formatToParts(new Date(utcMs))
      .map((p) => [p.type, Number(p.value)]),
  );
  const wall = Date.UTC(
    parts.year ?? 1970,
    (parts.month ?? 1) - 1,
    parts.day ?? 1,
    parts.hour ?? 0,
    parts.minute ?? 0,
    parts.second ?? 0,
  );
  return Math.round((wall - Math.floor(utcMs / 1000) * 1000) / MINUTE_MS);
}

/**
 * The UTC instant at which the wall clock in `zone` reads `minutesOfDay` on `dateIso` (YYYY-MM-DD): a two-pass
 * offset search, so it holds across clock changes. A time skipped by a clock change lands just after the change.
 */
export function localInstantUtc(dateIso: string, minutesOfDay: number, zone: string): number {
  const [y = 1970, m = 1, d = 1] = dateIso.split('-').map(Number);
  const wall = Date.UTC(y, m - 1, d) + minutesOfDay * MINUTE_MS;
  const first = wall - zoneOffsetMinutes(wall, zone) * MINUTE_MS;
  return wall - zoneOffsetMinutes(first, zone) * MINUTE_MS;
}

/** The UTC instant of 00:00 on `dateIso` in `zone`. */
export function localMidnightUtc(dateIso: string, zone: string): number {
  return localInstantUtc(dateIso, 0, zone);
}

/** An instant, and whether it falls on the local day asked for or the day after (1) or before (-1). */
export type Moment = { ms: number; day: -1 | 0 | 1 };
export type Span = { start: Moment; end: Moment };
export type Twilight = { dawn: Moment | null; dusk: Moment | null };
export type Polar = 'day' | 'night' | null;

export type DayTimes = {
  /** `day`: the Sun stays up all day (midnight sun); `night`: it stays down (polar night). */
  polar: Polar;
  sunrise: Moment | null;
  sunset: Moment | null;
  solarNoon: Moment;
  /** Whole minutes from the sunrise shown to the sunset shown: 1440 in the midnight sun, 0 in polar night. */
  dayLengthMin: number;
  civil: Twilight;
  nautical: Twilight;
  astronomical: Twilight;
  golden: { morning: Span | null; evening: Span | null };
  blue: { morning: Span | null; evening: Span | null };
  /** The local day as UTC instants: [startMs, endMs). 23 or 25 hours long on a clock change. */
  startMs: number;
  endMs: number;
};

const nextDate = (dateIso: string): string => {
  const [y = 1970, m = 1, d = 1] = dateIso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10);
};

/** Whole minutes since the epoch: clock times show whole minutes, so the day length is the gap between those. */
const wholeMinutes = (ms: number): number => Math.floor(ms / MINUTE_MS);

/** Every event of the Sun for the local day `dateIso` at the place, in `zone`. */
export function dayTimes(dateIso: string, lat: number, lon: number, zone: string): DayTimes {
  const startMs = localMidnightUtc(dateIso, zone);
  const endMs = localMidnightUtc(nextDate(dateIso), zone);
  const anchor = (startMs + endMs) / 2;
  const moment = (ms: number): Moment => ({ ms, day: ms < startMs ? -1 : ms >= endMs ? 1 : 0 });
  const at = (deg: number, rising: boolean): Moment | null => {
    const ms = timeAtElevation(anchor, lat, lon, deg, rising);
    return ms === null ? null : moment(ms);
  };
  const span = (from: Moment | null, to: Moment | null): Span | null => (from && to ? { start: from, end: to } : null);
  const twilight = (deg: number): Twilight => ({ dawn: at(deg, true), dusk: at(deg, false) });

  const sunrise = at(SUNRISE_DEG, true);
  const sunset = at(SUNRISE_DEG, false);
  const rise = crossing(anchor, lat, lon, SUNRISE_DEG, true);
  const set = crossing(anchor, lat, lon, SUNRISE_DEG, false);
  const polar: Polar =
    rise.kind === 'above' || set.kind === 'above'
      ? 'day'
      : rise.kind === 'below' || set.kind === 'below'
        ? 'night'
        : null;
  const dayLengthMin =
    polar === 'day'
      ? 1440
      : polar === 'night'
        ? 0
        : sunrise && sunset
          ? wholeMinutes(sunset.ms) - wholeMinutes(sunrise.ms)
          : 0;

  const goldenTop = { morning: at(GOLDEN_TOP_DEG, true), evening: at(GOLDEN_TOP_DEG, false) };
  const goldenBottom = { morning: at(GOLDEN_BOTTOM_DEG, true), evening: at(GOLDEN_BOTTOM_DEG, false) };
  const civil = twilight(CIVIL_DEG);

  return {
    polar,
    sunrise,
    sunset,
    solarNoon: moment(solarNoon(anchor, lon)),
    dayLengthMin,
    civil,
    nautical: twilight(NAUTICAL_DEG),
    astronomical: twilight(ASTRONOMICAL_DEG),
    golden: {
      morning: span(goldenBottom.morning, goldenTop.morning),
      evening: span(goldenTop.evening, goldenBottom.evening),
    },
    blue: {
      morning: span(civil.dawn, goldenBottom.morning),
      evening: span(goldenBottom.evening, civil.dusk),
    },
    startMs,
    endMs,
  };
}

/** The longitude's own time offset from UTC, in hours (15 degrees an hour). */
export function solarOffsetHours(lon: number): number {
  return lon / 15;
}

/** True when the zone is more than 3 hours from the place's solar time: worth asking, never an error. */
export function zoneLooksWrong(zoneOffsetMin: number, lon: number): boolean {
  return Math.abs(zoneOffsetMin / 60 - solarOffsetHours(lon)) > 3;
}

const NUMBER = /^\d+(?:[.,]\d+)?$/;

/**
 * A latitude or longitude from text: decimal degrees ("48.8584", "-33,5"), a hemisphere letter before or after
 * ("48.8584 N", "S 33.5"), or degrees, minutes and seconds with ASCII or typographic marks ("2° 17′ 40″ E",
 * `48°51'30"N`). null when it isn't one, is out of range (±90, ±180), has a letter for the other axis, has both a
 * minus and a south/west letter, or has minutes or seconds of 60 or more.
 */
export function parseCoordinate(text: string, axis: 'lat' | 'lon'): number | null {
  let body = text.trim();
  if (body === '') return null;
  const positive = axis === 'lat' ? 'N' : 'E';
  const negative = axis === 'lat' ? 'S' : 'W';
  let letter: string | null = null;
  const lead = /^([A-Za-z])\s*(.*)$/.exec(body);
  const trail = /^(.*?)\s*([A-Za-z])$/.exec(body);
  if (lead?.[1]) {
    letter = lead[1].toUpperCase();
    body = lead[2] ?? '';
  } else if (trail?.[2]) {
    letter = trail[2].toUpperCase();
    body = trail[1] ?? '';
  }
  if (letter !== null && letter !== positive && letter !== negative) return null;
  const tokens = body
    .replace(/[°º˚′’ʹ'″”ʺ"]/g, ' ')
    .trim()
    .split(/\s+/);
  if (tokens.length === 0 || tokens.length > 3) return null;
  let negativeSign = false;
  const first = tokens[0] ?? '';
  if (first.startsWith('-')) {
    negativeSign = true;
    tokens[0] = first.slice(1);
  }
  if (!tokens.every((t) => NUMBER.test(t))) return null;
  const values = tokens.map((t) => Number(t.replace(',', '.')));
  // Only the last part may carry a decimal.
  if (tokens.slice(0, -1).some((t) => /[.,]/.test(t))) return null;
  const [degrees = 0, minutes = 0, seconds = 0] = values;
  if (minutes >= 60 || seconds >= 60) return null;
  let value = degrees + minutes / 60 + seconds / 3600;
  if (negativeSign && letter !== null) return null;
  if (negativeSign || letter === negative) value = -value;
  const limit = axis === 'lat' ? 90 : 180;
  return Math.abs(value) <= limit ? value : null;
}

export type BackBeforeDark = {
  /** When the visitor is back: start plus duration. */
  backAt: number;
  /** Minutes between getting back and last light: positive is spare light, negative is time in the dark. */
  marginMin: number;
  /** The latest start that still gets back at last light. */
  latestStart: number;
};

/** Checks a plan (`start` as a UTC instant, `durationMin` out) against `lastLight`, the end of civil twilight. */
export function backBeforeDark(plan: { start: number; durationMin: number; lastLight: number }): BackBeforeDark {
  const backAt = plan.start + plan.durationMin * MINUTE_MS;
  return {
    backAt,
    marginMin: Math.round((plan.lastLight - backAt) / MINUTE_MS),
    latestStart: plan.lastLight - plan.durationMin * MINUTE_MS,
  };
}
