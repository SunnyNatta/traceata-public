import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: 'Gibt es an diesem Tag nicht',
  waiting: 'Wähle einen Ort, um die Tageslichtzeiten zu sehen.',
  fixFields: 'Korrigiere die markierten Felder, um die Tageslichtzeiten zu sehen.',
  fields: {
    lat: {
      empty: 'Gib einen Breitengrad ein oder nutze die Karte.',
      invalid: 'Gib einen Breitengrad von -90 bis 90 ein, etwa 48.8584 oder 48.8584 N.',
    },
    lon: {
      empty: 'Gib einen Längengrad ein oder nutze die Karte.',
      invalid: 'Gib einen Längengrad von -180 bis 180 ein, etwa 2.2945 oder 2.2945 E.',
    },
    date: { empty: 'Wähle ein Datum.', invalid: 'Wähle ein Datum zwischen 1900 und 2100.' },
  },
  geo: {
    denied:
      'Der Zugriff auf den Standort wurde nicht erlaubt. Gib die Koordinaten ein oder wähle den Ort auf der Karte.',
    unavailable: 'Dein Standort wurde nicht gefunden. Gib die Koordinaten ein oder wähle den Ort auf der Karte.',
  },
  files: {
    'too-big': 'Diese Datei ist größer als 100 MB. Wähle eine kleinere GPX-Datei.',
    'not-gpx': 'Das sieht nicht nach einer GPX-Datei aus. Wähle eine .gpx-Datei.',
    unreadable: 'Diese Datei konnte nicht gelesen werden. Versuche eine andere GPX-Datei.',
    empty: 'Diese GPX-Datei enthält keine Punkte.',
    'no-points': 'Diese GPX-Datei hat keinen Punkt, an dem es losgehen kann.',
  },
  zoneHint: 'Diese Zeitzone scheint weit vom Ort entfernt. Ist es die richtige?',
  polar: {
    day: 'Die Sonne geht an diesem Tag nicht unter (Mitternachtssonne).',
    night: 'Die Sonne geht an diesem Tag nicht auf (Polarnacht).',
  },
  times: {
    nextDay: '{time} (nächster Tag)',
    previousDay: '{time} (Vortag)',
    span: '{start}–{end}',
    twilight: 'Erstes Licht {first} · Letztes Licht {last}',
    pair: 'Morgens {morning} · Abends {evening}',
  },
  back: {
    waiting: 'Gib eine Startzeit ein und wie lange du unterwegs bist.',
    badStart: 'Gib eine Startzeit ein, etwa 08:30.',
    badDuration: 'Gib in Stunden und Minuten ein, wie lange du unterwegs bist, etwa 5:30, höchstens 48 Stunden.',
    noDark: 'An diesem Tag wird es nicht dunkel genug für ein letztes Licht.',
    noLight: 'An diesem Tag gibt es kein Tageslicht, also auch kein letztes Licht.',
    noPlace: 'Wähle zuerst einen Ort.',
    atLastLight: 'Zurück um {back}, genau beim letzten Licht ({last}).',
    before: 'Zurück um {back}, {margin} vor dem letzten Licht ({last}).',
    after:
      'Zurück um {back}, {margin} nach dem letzten Licht. Starte spätestens um {latest}, um bei Licht zurück zu sein.',
  },
  year: {
    noSunrise: 'Kein Sonnenaufgang',
    noSunset: 'Kein Sonnenuntergang',
    caption: 'Sonnenaufgang, Sonnenuntergang und Tageslänge am 1. und 15. jedes Monats {year}, in {zone}',
  },
  zones: {
    other: 'Sonstige',
    device: 'Dieses Gerät ({zone})',
    file: 'Aus der Datei ({offset})',
  },
  live: {
    sunrise: 'Sonnenaufgang {time}.',
    sunset: 'Sonnenuntergang {time}.',
    civil: 'Bürgerliche Dämmerung {times}.',
  },
  chosenPlace: 'Der gewählte Ort',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: 'beginnt am ersten Punkt',
    date: 'am {date}',
    offset: '{offset} (aus der Datei)',
  },
};

export default ui;
