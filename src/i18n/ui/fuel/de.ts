import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = { one: '{n} Tankstopp', other: '{n} Tankstopps' };

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'US gal', ukgal: 'UK gal' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    range: 'etwa {n} {unit}',
    noStops: 'Kein Tankstopp nötig',
    stops,
    by: 'bis {unit} {n}',
    stop: 'Stopp {index} · {by}',
    marker: 'Tanken {by}',
  },
  fields: {
    tank: 'Gib eine Tankgröße zwischen {min} und {max} {unit} ein.',
    consumption: 'Gib einen Verbrauch zwischen {min} und {max} {unit} ein.',
    overTank: 'Die Reserve muss kleiner als der Tank sein.',
    reserveAmount: 'Gib eine Reserve in {unit} ein, kleiner als der Tank.',
    reservePercent: 'Gib eine Reserve zwischen {min} und {max} % ein.',
    route: 'Gib eine Strecke zwischen {min} und {max} {unit} ein oder lass das Feld leer.',
  },
  files: {
    'too-big': 'Diese Datei ist größer als 100 MB, mehr als der Rechner lesen kann.',
    'not-gpx': 'Das sieht nicht nach einer GPX-Datei aus. Wähle eine .gpx-Datei.',
    unreadable: 'Diese Datei konnte nicht gelesen werden. Sie ist vielleicht beschädigt.',
    empty: 'Diese Datei enthält keine Punkte.',
    'no-route': 'Diese Datei enthält keine Strecke, nur einzelne Orte.',
  },
  live: {
    invalid: 'Prüfe die markierten Felder, um deine Reichweite zu sehen.',
    full: 'Reichweite mit vollem Tank {range}.',
    usable: 'Reichweite bis zur Reserve {range}.',
    stops: '{stops}.',
  },
};

export default ui;
