import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Conversor GPX: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Convierte GPX a KML, KMZ, GeoJSON, TCX o CSV, y al revés. Gratis, y el archivo se convierte en tu navegador: nunca se sube.',

  faqs: [
    {
      q: '¿Se sube mi archivo?',
      a: 'No. El conversor lee tu archivo en tu navegador, en tu propio dispositivo, y también escribe allí el archivo nuevo. Nunca se sube, se guarda ni se envía a ningún sitio, y no queda nada al cerrar la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Puede convertir archivos FIT?',
      a: 'Todavía no. FIT es un formato binario de Garmin y otros fabricantes, y leerlo requiere mucho más código que los demás formatos. La app Traceata para iPhone importa archivos FIT, además de GPX y KML.',
    },
    {
      q: '¿Por qué han desaparecido los colores de mi KML?',
      a: 'Un archivo KML puede llevar colores, iconos y carpetas, pero un track en GPX, GeoJSON, TCX o CSV no tiene dónde guardarlos, así que el conversor no los lee. El KML que escribes aquí tiene un solo estilo de línea, dorado, igual para todos los tracks.',
    },
    {
      q: '¿Cómo abro un CSV en Excel con los acentos bien?',
      a: 'El CSV se guarda en UTF-8 con marca de orden de bytes, que Excel y Numbers usan para mostrar bien los acentos. Ábrelo con Archivo, Abrir, o arrástralo a la app. Si Excel sigue mostrando caracteres raros, usa Datos, Desde el texto/CSV y elige UTF-8.',
    },
    {
      q: '¿Qué es un archivo KMZ?',
      a: 'Un KMZ es un archivo KML comprimido, a menudo con iconos o fotos al lado. Google Earth los guarda así. El conversor abre el KML que lleva dentro, y guarda el KMZ como un zip que solo contiene un doc.kml.',
    },
    {
      q: '¿Por qué TCX aparece en gris?',
      a: 'TCX es un formato de actividades y necesita una hora en cada punto. Una ruta de un planificador, o un archivo que perdió sus horas, no las tiene, así que TCX queda desactivado. GPX, KML, GeoJSON y CSV siguen funcionando.',
    },
  ],

  og: {
    title: 'Conversor GPX: KML, KMZ, GeoJSON, TCX, CSV, sin subir nada',
    description:
      'Suelta un archivo GPS, revísalo en el mapa y guárdalo como GPX, KML, KMZ, GeoJSON, TCX o CSV. Todo ocurre en tu navegador.',
  },
  tool: {
    name: 'Conversor de archivos GPS de Traceata',
    requirements: 'Necesita un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Elige el archivo.', body: 'GPX, KML, KMZ, GeoJSON, TCX o CSV; el formato se detecta solo.' },
    { title: 'Revisa el mapa.', body: 'Muestra lo que se ha leído.' },
    { title: 'Elige el nuevo formato.', body: 'Las notas te dicen qué no se conserva.' },
    { title: 'Descarga.', body: 'El archivo nuevo se guarda en tu dispositivo.' },
  ],
  privacy: [
    'El conversor lee tu archivo en tu navegador. Nunca se sube, se guarda ni se envía a ningún sitio.',
    'Tu archivo original no se modifica. Descargar guarda un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de teselas ve qué zona estás mirando, nunca tu archivo.',
  ],
  app: {
    heading: 'Lleva tus tracks a un diario de viaje',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT, y guarda cada viaje en tu móvil con sus fotos y notas. Sin cuenta.',
  },
  kicker: 'Conversor de archivos GPS gratis',
  heading: 'Convierte GPX, KML, GeoJSON, TCX y CSV.',
  dek: 'Lleva un track de una app a otra, a un mapa o a una hoja de cálculo. El archivo se convierte aquí, en tu navegador, y nunca sale de tu dispositivo.',
  toolLabel: 'Conversor de archivos GPS',
  howToHeading: 'Cómo convertir un archivo GPS',
  dropTitle: 'Suelta un archivo GPS para convertirlo',
  dropButton: 'Elegir un archivo',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX o CSV. Tu archivo se lee en este navegador y nunca se sube.',
  reference: {
    heading: 'Qué conserva cada formato',
    intro:
      'Todos los formatos conservan la línea de un track. Se diferencian en qué más pueden guardar, por eso la pestaña Exportar indica lo que no se conservará antes de que descargues.',
    /** The table's accessible name (the table scrolls sideways on a phone). */
    regionLabel: 'Qué conserva cada formato',
    formatColumn: 'Formato',
    columns: ['Tracks', 'Horas', 'Altitud', 'Puntos de ruta', 'Datos de sensores'],
    yes: 'Sí',
    no: 'No',
  },
};

export default copy;
