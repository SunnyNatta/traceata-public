import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: 'Partenza',
  finish: 'Arrivo',
  photoCluster: {
    one: '{n} foto qui. Ingrandisci.',
    many: '{n} di foto qui. Ingrandisci.',
    other: '{n} foto qui. Ingrandisci.',
  } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Mostra o nascondi le attribuzioni',
    'AttributionControl.MapFeedback': 'Feedback sulla mappa',
    'Map.Title': 'Mappa',
    'Popup.Close': 'Chiudi popup',
    'CooperativeGesturesHandler.WindowsHelpText': 'Usa Ctrl + scorrimento per ingrandire la mappa',
    'CooperativeGesturesHandler.MacHelpText': 'Usa ⌘ + scorrimento per ingrandire la mappa',
    'CooperativeGesturesHandler.MobileHelpText': 'Usa due dita per spostare la mappa',
  },
};

export default ui;
