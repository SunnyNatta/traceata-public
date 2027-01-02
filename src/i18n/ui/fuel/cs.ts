import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = {
  one: '{n} zastávka na tankování',
  few: '{n} zastávky na tankování',
  many: '{n} zastávky na tankování',
  other: '{n} zastávek na tankování',
};

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'US gal', ukgal: 'UK gal' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    range: 'asi {n} {unit}',
    noStops: 'Bez tankování',
    stops,
    by: 'nejpozději na {n} {unit}',
    stop: 'Zastávka {index} · {by}',
    marker: 'Natankuj {by}',
  },
  fields: {
    tank: 'Zadej velikost nádrže mezi {min} a {max} {unit}.',
    consumption: 'Zadej spotřebu mezi {min} a {max} {unit}.',
    overTank: 'Rezerva musí být menší než nádrž.',
    reserveAmount: 'Zadej rezervu v {unit}, menší než nádrž.',
    reservePercent: 'Zadej rezervu mezi {min} a {max} %.',
    route: 'Zadej vzdálenost mezi {min} a {max} {unit}, nebo pole nech prázdné.',
  },
  files: {
    'too-big': 'Tento soubor má přes 100 MB, což je víc, než kalkulačka dokáže přečíst.',
    'not-gpx': 'Tohle nevypadá jako soubor GPX. Vyber soubor .gpx.',
    unreadable: 'Tento soubor se nepodařilo přečíst. Možná je poškozený.',
    empty: 'Tento soubor neobsahuje žádné body.',
    'no-route': 'Tento soubor neobsahuje trasu, jen jednotlivá místa.',
  },
  live: {
    invalid: 'Zkontroluj zvýrazněná pole a uvidíš dojezd.',
    full: 'Dojezd s plnou nádrží {range}.',
    usable: 'Dojezd do rezervy {range}.',
    stops: '{stops}.',
  },
};

export default ui;
