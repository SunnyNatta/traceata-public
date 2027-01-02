import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: 'No ocurre este día',
  waiting: 'Elige un lugar para ver las horas de luz.',
  fixFields: 'Corrige los campos marcados para ver las horas de luz.',
  fields: {
    lat: {
      empty: 'Introduce una latitud o usa el mapa.',
      invalid: 'Introduce una latitud de -90 a 90, como 48.8584 o 48.8584 N.',
    },
    lon: {
      empty: 'Introduce una longitud o usa el mapa.',
      invalid: 'Introduce una longitud de -180 a 180, como 2.2945 o 2.2945 E.',
    },
    date: { empty: 'Elige una fecha.', invalid: 'Elige una fecha entre 1900 y 2100.' },
  },
  geo: {
    denied: 'No se ha permitido el acceso a la ubicación. Escribe las coordenadas o elige el lugar en el mapa.',
    unavailable: 'No se ha podido encontrar tu ubicación. Escribe las coordenadas o elige el lugar en el mapa.',
  },
  files: {
    'too-big': 'Este archivo supera los 100 MB. Elige un GPX más pequeño.',
    'not-gpx': 'Esto no parece un archivo GPX. Elige un archivo .gpx.',
    unreadable: 'No se ha podido leer este archivo. Prueba con otro GPX.',
    empty: 'Este GPX no tiene ningún punto.',
    'no-points': 'Este GPX no tiene puntos desde los que empezar.',
  },
  zoneHint: 'Esta zona horaria parece lejos del lugar. ¿Es la correcta?',
  polar: {
    day: 'El sol no se pone este día (sol de medianoche).',
    night: 'El sol no sale este día (noche polar).',
  },
  times: {
    nextDay: '{time} (día siguiente)',
    previousDay: '{time} (día anterior)',
    span: '{start}–{end}',
    twilight: 'Primera luz {first} · Última luz {last}',
    pair: 'Mañana {morning} · Tarde {evening}',
  },
  back: {
    waiting: 'Introduce una hora de salida y cuánto tiempo vas a estar fuera.',
    badStart: 'Introduce una hora de salida, como 08:30.',
    badDuration: 'Introduce cuánto tiempo vas a estar fuera en horas y minutos, como 5:30, hasta 48 horas.',
    noDark: 'Este día no oscurece lo suficiente para que haya una última luz.',
    noLight: 'Este día no hay luz de día, así que no hay última luz.',
    noPlace: 'Elige primero un lugar.',
    atLastLight: 'De vuelta a las {back}, justo con la última luz ({last}).',
    before: 'De vuelta a las {back}, {margin} antes de la última luz ({last}).',
    after: 'De vuelta a las {back}, {margin} después de la última luz. Sal antes de las {latest} para volver con luz.',
  },
  year: {
    noSunrise: 'Sin amanecer',
    noSunset: 'Sin puesta de sol',
    caption: 'Amanecer, puesta de sol y duración del día el 1 y el 15 de cada mes de {year}, en {zone}',
  },
  zones: {
    other: 'Otras',
    device: 'Este dispositivo ({zone})',
    file: 'Del archivo ({offset})',
  },
  live: {
    sunrise: 'Amanecer: {time}.',
    sunset: 'Puesta de sol: {time}.',
    civil: 'Crepúsculo civil: {times}.',
  },
  chosenPlace: 'El lugar elegido',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: 'empieza en el primer punto',
    date: 'el {date}',
    offset: '{offset} (del archivo)',
  },
};

export default ui;
