import type { MapUi } from './en';

const ui: MapUi = {
  start: 'Salida',
  finish: 'Llegada',
  photoCluster: {
    one: '{n} foto aquí. Amplía el mapa.',
    many: '{n} de fotos aquí. Amplía el mapa.',
    other: '{n} fotos aquí. Amplía el mapa.',
  },
  mapLibre: {
    'AttributionControl.ToggleAttribution': 'Mostrar u ocultar la atribución',
    'AttributionControl.MapFeedback': 'Comentarios sobre el mapa',
    'Map.Title': 'Mapa',
    'Popup.Close': 'Cerrar ventana emergente',
    'CooperativeGesturesHandler.WindowsHelpText': 'Usa Ctrl + rueda para hacer zoom en el mapa',
    'CooperativeGesturesHandler.MacHelpText': 'Usa ⌘ + rueda para hacer zoom en el mapa',
    'CooperativeGesturesHandler.MobileHelpText': 'Usa dos dedos para mover el mapa',
  },
};

export default ui;
