import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

// The words on the tool maps, in French, including MapLibre's own controls and hints.
const ui: MapUi = {
  start: 'Départ',
  finish: 'Arrivée',
  photoCluster: {
    one: '{n} photo ici. Zoomez.',
    many: '{n} de photos ici. Zoomez.',
    other: '{n} photos ici. Zoomez.',
  } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Afficher ou masquer l’attribution',
    'AttributionControl.MapFeedback': 'Signaler un problème sur la carte',
    'Map.Title': 'Carte',
    'Popup.Close': 'Fermer la bulle',
    'CooperativeGesturesHandler.WindowsHelpText': 'Utilisez Ctrl + molette pour zoomer sur la carte',
    'CooperativeGesturesHandler.MacHelpText': 'Utilisez ⌘ + défilement pour zoomer sur la carte',
    'CooperativeGesturesHandler.MobileHelpText': 'Utilisez deux doigts pour déplacer la carte',
  },
};

export default ui;
