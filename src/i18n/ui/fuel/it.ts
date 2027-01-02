import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = {
  one: '{n} sosta per il pieno',
  many: '{n} di soste per il pieno',
  other: '{n} soste per il pieno',
};

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'gal USA', ukgal: 'gal UK' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (USA)', mpguk: 'mpg (UK)' },
  results: {
    range: 'circa {n} {unit}',
    noStops: 'Nessuna sosta per il pieno',
    stops,
    by: 'entro il {unit} {n}',
    stop: 'Sosta {index} · {by}',
    marker: 'Fai il pieno {by}',
  },
  fields: {
    tank: 'Inserisci una capacità del serbatoio tra {min} e {max} {unit}.',
    consumption: 'Inserisci un consumo tra {min} e {max} {unit}.',
    overTank: 'La riserva deve essere più piccola del serbatoio.',
    reserveAmount: 'Inserisci una riserva in {unit}, più piccola del serbatoio.',
    reservePercent: 'Inserisci una riserva tra {min} e {max} %.',
    route: 'Inserisci una distanza tra {min} e {max} {unit}, o lascia vuoto.',
  },
  files: {
    'too-big': 'Questo file supera i 100 MB, più di quanto il calcolatore possa leggere.',
    'not-gpx': 'Non sembra un file GPX. Scegli un file .gpx.',
    unreadable: 'Impossibile leggere questo file. Potrebbe essere danneggiato.',
    empty: 'Questo file non contiene punti.',
    'no-route': 'Questo file non contiene un percorso, solo singoli luoghi.',
  },
  live: {
    invalid: 'Controlla i campi evidenziati per vedere la tua autonomia.',
    full: 'Autonomia con il pieno: {range}.',
    usable: 'Autonomia prima della riserva: {range}.',
    stops: '{stops}.',
  },
};

export default ui;
