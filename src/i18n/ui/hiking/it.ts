import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: 'Inserisci un orario di partenza, come 08:00.',
    distance: 'Inserisci una distanza tra {min} e {max} {unit}.',
    climb: 'Inserisci un dislivello in salita tra {min} e {max} {unit}.',
    descent: 'Inserisci un dislivello in discesa tra {min} e {max} {unit}.',
  },
  files: {
    'too-big': 'Questo file supera i 100 MB, più di quanto il calcolatore possa leggere.',
    'not-gpx': 'Non sembra un file GPX. Scegli un file .gpx.',
    unreadable: 'Impossibile leggere questo file. Potrebbe essere danneggiato.',
    empty: 'Questo file non contiene punti.',
    'no-route': 'Questo file non ha un percorso da seguire, solo singoli luoghi.',
  },
  noElevation: 'Questo file non ha dati di altitudine: inserisci il dislivello a mano.',
  live: {
    invalid: 'Controlla i campi evidenziati per vedere il tuo tempo.',
    result: 'Naismith: {moving} in movimento, {total} con le pause, rientro entro le {back}.',
  },
};

export default ui;
