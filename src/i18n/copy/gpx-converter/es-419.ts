import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Convertidor GPX: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Convierte GPX a KML, KMZ, GeoJSON, TCX o CSV, y al revés. Gratis, y el archivo se convierte en tu navegador: nunca se sube.',

  faqs: [
    {
      q: '¿Mi archivo se sube?',
      a: 'No. El convertidor lee tu archivo en tu navegador, en tu propio dispositivo, y también escribe ahí el archivo nuevo. Nunca se sube, se guarda ni se envía a ningún lado, y no queda nada cuando cierras la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Puede convertir archivos FIT?',
      a: 'Todavía no. FIT es un formato binario de Garmin y otras marcas, y leerlo necesita mucho más código que los otros formatos. La app Traceata para iPhone importa archivos FIT, además de GPX y KML.',
    },
    {
      q: '¿Por qué desaparecieron los colores de mi KML?',
      a: 'Un archivo KML puede llevar colores, íconos y carpetas, pero un track en GPX, GeoJSON, TCX o CSV no tiene lugar para ellos, así que el convertidor no los lee. El KML que escribes aquí tiene un solo estilo de línea, dorado, igual para todos los tracks.',
    },
    {
      q: '¿Cómo abro un CSV en Excel con los acentos correctos?',
      a: 'El CSV se guarda como UTF-8 con una marca de orden de bytes, que Excel y Numbers usan para mostrar bien los acentos. Ábrelo con Archivo, Abrir, o arrástralo a la app. Si Excel todavía muestra caracteres raros, usa Datos, Desde el texto/CSV y elige UTF-8.',
    },
    {
      q: '¿Qué es un archivo KMZ?',
      a: 'Un KMZ es un archivo KML comprimido en ZIP, a menudo con íconos o fotos al lado. Google Earth los guarda así. El convertidor abre el KML que trae adentro, y guarda el KMZ como un ZIP que solo contiene un doc.kml.',
    },
    {
      q: '¿Por qué TCX aparece en gris?',
      a: 'TCX es un formato de actividades, y necesita una hora en cada punto. Una ruta de una herramienta de planificación, o un archivo que perdió sus horas, no tiene ninguna, así que TCX queda desactivado. GPX, KML, GeoJSON y CSV siguen funcionando.',
    },
  ],

  og: {
    title: 'Convertidor GPX: KML, KMZ, GeoJSON, TCX, CSV, sin subir nada',
    description:
      'Suelta un archivo GPS, revísalo en el mapa y guárdalo como GPX, KML, KMZ, GeoJSON, TCX o CSV. Todo pasa en tu navegador.',
  },
  tool: {
    name: 'Convertidor de archivos GPS de Traceata',
    requirements: 'Requiere un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Elige el archivo.', body: 'GPX, KML, KMZ, GeoJSON, TCX o CSV; el formato se detecta solo.' },
    { title: 'Revisa el mapa.', body: 'Muestra lo que se leyó.' },
    { title: 'Elige el formato nuevo.', body: 'Las notas te dicen qué no se conserva.' },
    { title: 'Descarga.', body: 'El archivo nuevo se guarda en tu dispositivo.' },
  ],
  privacy: [
    'El convertidor lee tu archivo en tu navegador. Nunca se sube, se guarda ni se envía a ningún lado.',
    'Tu archivo original no cambia. Descargar guarda un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de mosaicos ve qué área estás mirando, nunca tu archivo.',
  ],
  app: {
    heading: 'Lleva tus tracks a un diario de viaje',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT, y guarda cada viaje en tu celular con sus fotos y notas. Sin cuenta.',
  },
  kicker: 'Convertidor de archivos GPS gratis',
  heading: 'Convierte GPX, KML, GeoJSON, TCX y CSV.',
  dek: 'Pasa un track entre apps, mapas y hojas de cálculo. El archivo se convierte aquí mismo en tu navegador, y nunca sale de tu dispositivo.',
  toolLabel: 'Convertidor de archivos GPS',
  howToHeading: 'Cómo convertir un archivo GPS',
  dropTitle: 'Suelta un archivo GPS para convertirlo',
  dropButton: 'Elegir un archivo',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX o CSV. Este navegador lee tu archivo, y nunca se sube.',
  reference: {
    heading: 'Qué conserva cada formato',
    intro:
      'Todos los formatos conservan la línea de un track. Se diferencian en qué más pueden guardar, por eso la pestaña Exportar te dice qué no se conserva antes de descargar.',
    /** The table's accessible name (the table scrolls sideways on a phone). */
    regionLabel: 'Qué conserva cada formato',
    formatColumn: 'Formato',
    columns: ['Tracks', 'Horas', 'Elevación', 'Puntos de ruta', 'Datos de sensores'],
    yes: 'Sí',
    no: 'No',
  },
};

export default copy;
