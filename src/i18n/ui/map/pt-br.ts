import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

// The words on the tool maps, in Brazilian Portuguese. See en.ts for where each is used.
const ui: MapUi = {
  start: 'Início',
  finish: 'Chegada',
  photoCluster: {
    one: '{n} foto aqui. Aproxime o mapa.',
    many: '{n} de fotos aqui. Aproxime o mapa.',
    other: '{n} fotos aqui. Aproxime o mapa.',
  } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Mostrar ou ocultar créditos',
    'AttributionControl.MapFeedback': 'Comentários sobre o mapa',
    'Map.Title': 'Mapa',
    'Popup.Close': 'Fechar pop-up',
    'CooperativeGesturesHandler.WindowsHelpText': 'Use Ctrl + rolagem para ampliar o mapa',
    'CooperativeGesturesHandler.MacHelpText': 'Use ⌘ + rolagem para ampliar o mapa',
    'CooperativeGesturesHandler.MobileHelpText': 'Use dois dedos para mover o mapa',
  },
};

export default ui;
