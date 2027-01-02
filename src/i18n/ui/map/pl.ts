import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: 'Start',
  finish: 'Meta',
  photoCluster: {
    one: '{n} zdjęcie tutaj. Przybliż.',
    few: '{n} zdjęcia tutaj. Przybliż.',
    many: '{n} zdjęć tutaj. Przybliż.',
    other: '{n} zdjęcia tutaj. Przybliż.',
  } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Pokaż lub ukryj źródła',
    'AttributionControl.MapFeedback': 'Uwagi o mapie',
    'Map.Title': 'Mapa',
    'Popup.Close': 'Zamknij okienko',
    'CooperativeGesturesHandler.WindowsHelpText': 'Użyj Ctrl + przewijania, aby przybliżyć mapę',
    'CooperativeGesturesHandler.MacHelpText': 'Użyj ⌘ + przewijania, aby przybliżyć mapę',
    'CooperativeGesturesHandler.MobileHelpText': 'Przesuwaj mapę dwoma palcami',
  },
};

export default ui;
