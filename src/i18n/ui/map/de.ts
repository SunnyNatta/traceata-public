import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: 'Start',
  finish: 'Ziel',
  photoCluster: { one: '{n} Foto hier. Zoom hinein.', other: '{n} Fotos hier. Zoom hinein.' } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Quellenangaben ein-/ausblenden',
    'AttributionControl.MapFeedback': 'Feedback zur Karte',
    'Map.Title': 'Karte',
    'Popup.Close': 'Pop-up schließen',
    'CooperativeGesturesHandler.WindowsHelpText': 'Strg + Scrollen zoomt die Karte',
    'CooperativeGesturesHandler.MacHelpText': '⌘ + Scrollen zoomt die Karte',
    'CooperativeGesturesHandler.MobileHelpText': 'Verschieb die Karte mit zwei Fingern',
  },
};

export default ui;
