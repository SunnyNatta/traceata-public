import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: 'Start',
  finish: 'Cíl',
  photoCluster: {
    one: 'Tady je {n} fotka. Přibliž mapu.',
    few: 'Tady jsou {n} fotky. Přibliž mapu.',
    many: 'Tady je {n} fotky. Přibliž mapu.',
    other: 'Tady je {n} fotek. Přibliž mapu.',
  } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Zobrazit nebo skrýt zdroje mapy',
    'AttributionControl.MapFeedback': 'Zpětná vazba k mapě',
    'Map.Title': 'Mapa',
    'Popup.Close': 'Zavřít okno',
    'CooperativeGesturesHandler.WindowsHelpText': 'Mapu přiblížíš pomocí Ctrl + posouvání',
    'CooperativeGesturesHandler.MacHelpText': 'Mapu přiblížíš pomocí ⌘ + posouvání',
    'CooperativeGesturesHandler.MobileHelpText': 'Mapu posuneš dvěma prsty',
  },
};

export default ui;
