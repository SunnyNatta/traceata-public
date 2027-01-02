import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: 'Zadej čas startu, třeba 08:00.',
    distance: 'Zadej vzdálenost mezi {min} a {max} {unit}.',
    climb: 'Zadej celkové stoupání mezi {min} a {max} {unit}.',
    descent: 'Zadej celkové klesání mezi {min} a {max} {unit}.',
  },
  files: {
    'too-big': 'Tento soubor má přes 100 MB, což je víc, než kalkulačka dokáže přečíst.',
    'not-gpx': 'Tohle nevypadá jako soubor GPX. Vyber soubor .gpx.',
    unreadable: 'Tento soubor se nepodařilo přečíst. Možná je poškozený.',
    empty: 'Tento soubor neobsahuje žádné body.',
    'no-route': 'Tento soubor neobsahuje trasu k chůzi, jen jednotlivá místa.',
  },
  noElevation: 'Tento soubor nemá výšku, takže stoupání zadej ručně.',
  live: {
    invalid: 'Zkontroluj zvýrazněná pole a uvidíš svůj čas.',
    result: 'Naismith: {moving} v pohybu, {total} s přestávkami, zpátky v {back}.',
  },
};

export default ui;
