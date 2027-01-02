import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: 'Inicio',
  finish: 'Llegada',
  photoCluster: {
    one: '{n} foto aquí. Acerca el mapa.',
    many: '{n} de fotos aquí. Acerca el mapa.',
    other: '{n} fotos aquí. Acerca el mapa.',
  } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Mostrar u ocultar atribución',
    'AttributionControl.MapFeedback': 'Comentarios sobre el mapa',
    'Map.Title': 'Mapa',
    'Popup.Close': 'Cerrar ventana emergente',
    'CooperativeGesturesHandler.WindowsHelpText': 'Usa Ctrl + desplazamiento para hacer zoom en el mapa',
    'CooperativeGesturesHandler.MacHelpText': 'Usa ⌘ + desplazamiento para hacer zoom en el mapa',
    'CooperativeGesturesHandler.MobileHelpText': 'Usa dos dedos para mover el mapa',
  },
};

export default ui;
