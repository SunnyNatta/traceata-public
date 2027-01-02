import type { PluralForms } from '../../../scripts/gpx/format';

// The words on the tool maps: the GPX workspace's map (src/scripts/gpx/ui/map.ts) and the small tool map
// (src/scripts/tools/previewMap.ts), including MapLibre's own controls and hints.
const ui = {
  start: 'Start',
  finish: 'Finish',
  /** A round button standing for several photos close together. */
  photoCluster: { other: '{n} photos here. Zoom in.' } as PluralForms,
  /** MapLibre's words, by MapLibre's own keys. */
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Toggle attribution',
    'AttributionControl.MapFeedback': 'Map feedback',
    'Map.Title': 'Map',
    'Popup.Close': 'Close popup',
    'CooperativeGesturesHandler.WindowsHelpText': 'Use Ctrl + scroll to zoom the map',
    'CooperativeGesturesHandler.MacHelpText': 'Use ⌘ + scroll to zoom the map',
    'CooperativeGesturesHandler.MobileHelpText': 'Use two fingers to move the map',
  },
};

export type MapUi = typeof ui;
export default ui;
