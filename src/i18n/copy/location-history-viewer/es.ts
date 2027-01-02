import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Visor del historial de ubicaciones de Google | Traceata',
  description:
    'Abre tu exportación de la Cronología de Google Maps en tu navegador: mapa de calor, viajes, lugares y países por año. Nunca se sube.',
  faqs: [
    {
      q: '¿Se sube mi historial de ubicaciones?',
      a: 'No. El visor lee tu archivo en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún sitio, y al cerrar la página se borra. Lo único que sale de tu dispositivo es una petición de teselas de mapa, y solo después de pulsar Mostrar en un mapa.',
    },
    {
      q: '¿Cómo exporto mi Cronología de Google Maps?',
      a: 'Google lo explica en su propia página de ayuda. Los pasos cambian según el móvil y la versión de la app, así que sigue la página de Google en lugar de una copia aquí.',
      link: { href: GOOGLE_HELP, label: 'Gestionar tu Cronología de Google Maps (Ayuda de Google Maps)' },
    },
    {
      q: '¿Qué archivos puede abrir?',
      a: 'Las exportaciones de la Cronología de la app Google Maps, en las dos formas que escribe la app (un objeto con semanticSegments o una lista de segmentos), y el antiguo Records.json de Google Takeout. Los demás archivos JSON se rechazan con un mensaje.',
    },
    {
      q: '¿Por qué faltan algunos viajes?',
      a: 'Un viaje necesita al menos una noche a más de 100 km de donde vives, y el visor lo calcula a partir de dónde estabas a las 3 de la madrugada. Si la exportación tiene huecos, o pasaste la noche a menos de 100 km, no aparece ningún viaje.',
    },
    {
      q: 'Mi archivo es enorme. ¿Se abrirá?',
      a: 'Se pueden abrir archivos de hasta 512 MB. Un ordenador lo lleva mejor que un móvil: todo el archivo tiene que caber en la memoria de tu navegador. Si el navegador se queda sin memoria, la página te lo dice.',
    },
    {
      q: '¿Puedo pasar un viaje a la app Traceata?',
      a: 'Sí. Pulsa Guardar como GPX en un viaje o un día, y luego importa el archivo en la app Traceata, que lee GPX.',
    },
  ],
  og: {
    title: 'Mira tu historial de ubicaciones sin entregárselo a nadie',
    description:
      'Abre el archivo de la Cronología que exportaste de Google Maps y mira dónde has estado, por año. Se lee en tu navegador y nunca sale de tu dispositivo.',
  },
  tool: { name: 'Visor del historial de ubicaciones de Traceata' },
  steps: [
    {
      title: 'Exporta tu Cronología.',
      body: `En la app Google Maps, busca la opción para exportar los datos de tu Cronología, o usa una exportación antigua de Google Takeout. Consulta la <a href="${GOOGLE_HELP}" rel="noopener">página de ayuda de Google</a>.`,
    },
    {
      title: 'Abre aquí el archivo.',
      body: 'Suéltalo en la página o elígelo. Se lee en tu dispositivo.',
    },
    { title: 'Elige un año.', body: 'Mira el mapa de calor, tus viajes, lugares y países.' },
    {
      title: 'Guarda un viaje como GPX.',
      body: 'Ábrelo en el visor GPX o impórtalo en la app Traceata.',
    },
  ],
  privacy: [
    'Tu historial de ubicaciones se lee en tu navegador. Nunca se sube, se guarda ni se envía a ningún sitio, y al cerrar la página se borra.',
    'Dónde vives se calcula en tu dispositivo para encontrar tus viajes. Nunca se muestra, y se deja fuera de los archivos GPX que guardas.',
    'El mapa está desactivado hasta que lo abres. Entonces tu navegador carga teselas de OpenFreeMap de las zonas que miras; el servidor de teselas ve esas zonas, nunca tu archivo.',
  ],
  app: {
    heading: 'Guarda tus viajes, no cada paso que das',
    body: 'Traceata, nuestra app para iPhone, graba los viajes que tú eliges, con tus fotos y notas, y los guarda en tu móvil. Importa archivos GPX, así que un viaje guardado aquí puede entrar directamente. <a href="/google-maps-timeline-alternative/">Compárala con la Cronología de Google Maps</a>.',
  },
  kicker: 'Visor del historial de ubicaciones gratis',
  heading: 'Mira tu historial de ubicaciones sin entregárselo a nadie.',
  dek: 'Abre el archivo de la Cronología que exportaste de Google Maps y mira dónde has estado, año a año, con tus viajes, lugares y países. El archivo se lee aquí, en tu navegador, y nunca sale de tu dispositivo.',
  toolLabel: 'Visor del historial de ubicaciones',
  howToHeading: 'Cómo ver tu Cronología de Google Maps',
  /** The tool itself (components/tools/LocationHistory.astro). */
  workspace: {
    dropTitle: 'Suelta aquí tu archivo del historial de ubicaciones',
    dropButton: 'Elegir el archivo',
    dropFine:
      'Tu historial de ubicaciones se lee en este navegador. Nunca se sube y no se guarda nada, ni siquiera al recargar.',
    again: 'Abrir otro archivo',
    units: 'Unidades',
    kilometres: 'Kilómetros',
    miles: 'Millas',
    nautical: 'Náuticas',
    year: 'Año',
    month: 'Mes',
    stats: {
      distance: 'Distancia recorrida',
      places: 'Lugares visitados',
      countries: 'Países',
      days: 'Días registrados',
    },
    ways: 'Formas de desplazarte',
    waysEmpty: 'No hay desplazamientos con distancia en este periodo.',
    waysCaption: 'Distancia por forma de desplazarte',
    wayColumn: 'Forma de desplazarte',
    distanceColumn: 'Distancia',
    shareColumn: 'Porcentaje',
    countries: 'Países',
    countriesEmpty: 'No se han encontrado países en este periodo.',
    map: 'Mapa',
    mapShow: 'Mostrar en un mapa',
    mapHint:
      'Carga teselas de OpenFreeMap de las zonas que miras. El servidor de teselas ve esas zonas, nunca tu archivo.',
    mapLabel: 'Mapa de tu historial de ubicaciones',
    mapUnavailable: 'Este navegador no puede dibujar el mapa. Las cifras de arriba siguen funcionando.',
    fit: 'Ajustar todo',
    trips: 'Viajes',
    tripsHint:
      'Un viaje es una serie de noches pasadas a más de 100 km de donde vives. Dónde vives se calcula en este dispositivo y nunca se muestra.',
    tripsEmpty: 'No se han encontrado viajes en este periodo.',
    day: 'Un día',
    pickDay: 'Elegir un día',
    dayEmpty: 'No se registró nada este día.',
    hide: 'Ocultar alrededor de casa',
    hideHint:
      'Deja fuera de los archivos GPX que guardas todo lo que esté a menos de 500 m de donde vives. Nunca se muestra ni se escribe.',
  },
};

export default copy;
