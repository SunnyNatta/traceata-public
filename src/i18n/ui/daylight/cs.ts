import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: 'Tento den nenastává',
  waiting: 'Vyber místo a uvidíš časy denního světla.',
  fixFields: 'Oprav zvýrazněná pole a uvidíš časy denního světla.',
  fields: {
    lat: {
      empty: 'Zadej zeměpisnou šířku, nebo použij mapu.',
      invalid: 'Zadej zeměpisnou šířku od -90 do 90, třeba 48.8584 nebo 48.8584 N.',
    },
    lon: {
      empty: 'Zadej zeměpisnou délku, nebo použij mapu.',
      invalid: 'Zadej zeměpisnou délku od -180 do 180, třeba 2.2945 nebo 2.2945 E.',
    },
    date: { empty: 'Vyber datum.', invalid: 'Vyber datum mezi lety 1900 a 2100.' },
  },
  geo: {
    denied: 'Přístup k poloze nebyl povolen. Zadej souřadnice nebo vyber místo na mapě.',
    unavailable: 'Tvou polohu se nepodařilo zjistit. Zadej souřadnice nebo vyber místo na mapě.',
  },
  files: {
    'too-big': 'Tento soubor má přes 100 MB. Vyber menší GPX.',
    'not-gpx': 'Tohle nevypadá jako soubor GPX. Vyber soubor .gpx.',
    unreadable: 'Tento soubor se nepodařilo přečíst. Zkus jiný GPX.',
    empty: 'Tento GPX neobsahuje žádné body.',
    'no-points': 'Tento GPX nemá žádné body, od kterých by šlo začít.',
  },
  zoneHint: 'Toto časové pásmo vypadá od místa daleko. Je správné?',
  polar: {
    day: 'Slunce v tento den nezapadá (půlnoční slunce).',
    night: 'Slunce v tento den nevychází (polární noc).',
  },
  times: {
    nextDay: '{time} (další den)',
    previousDay: '{time} (předchozí den)',
    span: '{start}–{end}',
    twilight: 'První světlo {first} · Poslední světlo {last}',
    pair: 'Ráno {morning} · Večer {evening}',
  },
  back: {
    waiting: 'Zadej čas startu a jak dlouho budeš venku.',
    badStart: 'Zadej čas startu, třeba 08:30.',
    badDuration: 'Zadej, jak dlouho budeš venku, v hodinách a minutách, třeba 5:30, nejvýš 48 hodin.',
    noDark: 'V tento den se nesetmí natolik, aby nastalo poslední světlo.',
    noLight: 'V tento den není žádné denní světlo, takže není ani poslední světlo.',
    noPlace: 'Nejdřív vyber místo.',
    atLastLight: 'Zpátky v {back}, přesně s posledním světlem ({last}).',
    before: 'Zpátky v {back}, {margin} před posledním světlem ({last}).',
    after: 'Zpátky v {back}, {margin} po posledním světle. Vyraz nejpozději v {latest}, ať jsi zpátky za světla.',
  },
  year: {
    noSunrise: 'Bez východu slunce',
    noSunset: 'Bez západu slunce',
    caption: 'Východ a západ slunce a délka dne 1. a 15. dne každého měsíce roku {year}, pásmo {zone}',
  },
  zones: {
    other: 'Ostatní',
    device: 'Toto zařízení ({zone})',
    file: 'Ze souboru ({offset})',
  },
  live: {
    sunrise: 'Východ slunce {time}.',
    sunset: 'Západ slunce {time}.',
    civil: 'Občanský soumrak {times}.',
  },
  chosenPlace: 'Vybrané místo',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: 'začíná prvním bodem',
    date: 'dne {date}',
    offset: '{offset} (ze souboru)',
  },
};

export default ui;
