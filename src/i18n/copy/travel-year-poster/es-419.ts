import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Tu año de viajes en un póster, desde GPX | Traceata',
  description:
    'Convierte un año de archivos GPX en un póster con cada ruta, tu distancia, desnivel, días en movimiento y países. Gratis y privado.',
  faqs: [
    {
      q: '¿Mis archivos se suben?',
      a: 'No. La herramienta lee tus archivos GPX en tu navegador, en tu propio dispositivo, y también dibuja ahí el póster. No se sube, se guarda ni se envía nada a ningún lado, y no queda nada cuando cierras la página. No se usa ningún servicio de mapas.',
    },
    {
      q: '¿De dónde salen las fronteras?',
      a: 'De Natural Earth, un conjunto de datos de mapas de dominio público: los países y los estados, provincias o condados que tienen dentro. Las fronteras vienen con este sitio y están simplificadas, así que se dibujan en tu dispositivo y la página no le pide nada a ningún servicio de mapas. Las regiones de un país solo se cargan cuando uno de tus tracks lo cruza.',
    },
    {
      q: '¿Qué cuenta como región?',
      a: 'El primer nivel dentro de un país, tal como lo dibuja Natural Earth: los estados en Estados Unidos, las provincias en Canadá, los Länder en Alemania. Algunos países se dividen más fino, así que el Reino Unido muestra condados y Francia muestra departamentos. Una región cuenta cuando al menos 3 puntos de tus tracks simplificados caen dentro de ella. Cuando todos tus viajes se quedan en un solo país, el póster nombra tus regiones en lugar del país.',
    },
    {
      q: '¿Por qué no aparece un país por el que pasé?',
      a: 'Un país aparece cuando al menos 3 puntos de tus tracks simplificados caen dentro de él, así que una carretera que solo toca una frontera no agrega al país vecino. Las fronteras también están simplificadas, así que un país muy pequeño, o un tramo corto cerca de una costa, puede quedar fuera.',
    },
    {
      q: '¿Puedo hacer un póster de todos mis años?',
      a: 'Sí. Elige Todos los años en la lista Año. Los archivos sin horas solo aparecen ahí, porque la herramienta no puede saber a qué año pertenecen.',
    },
    {
      q: '¿Qué apps pueden exportar archivos GPX?',
      a: 'La mayoría de los rastreadores y de las apps de ciclismo o senderismo pueden exportar un recorrido o una caminata como GPX, por lo general desde la página de la actividad o el menú de compartir. La página de alternativa a Strava de este sitio muestra un ejemplo de cómo exportar tus recorridos y traerlos.',
    },
    {
      q: '¿Puedo imprimirlo?',
      a: 'Sí. El tamaño Impresión es A3 vertical a 200 dpi (2339 × 3307 píxeles), así que se imprime nítido en A3 o más chico. Cuadrado e Historia están hechos para compartir en una pantalla.',
    },
  ],
  og: {
    title: 'Tu año de viajes en un solo póster',
    description:
      'Suelta tus archivos GPX y obtén cada ruta en una sola imagen, con tus totales y países. Todo pasa en tu navegador: tus archivos nunca salen de tu dispositivo.',
  },
  tool: { name: 'Póster del año de viajes de Traceata' },
  steps: [
    { title: 'Agrega tus archivos.', body: 'Suelta un año de archivos GPX, o varios años.' },
    { title: 'Elige el año y el estilo.', body: 'Night o Paper; tamaño cuadrado, historia o impresión.' },
    { title: 'Revisa las cifras.', body: 'Los totales, los países y las regiones salen de los propios archivos.' },
    { title: 'Descarga.', body: 'Un PNG listo para compartir o imprimir.' },
  ],
  privacy: [
    'Tus archivos se leen en tu navegador, y nunca se suben.',
    'El póster se dibuja en tu dispositivo. No se usa ningún servicio de mapas, así que nadie se entera de dónde has estado.',
    'El inicio y el final de cada track se dejan fuera de forma predeterminada, para que no se vea tu casa.',
  ],
  app: {
    heading: 'El próximo año, guarda cada viaje con sus fotos',
    body: 'Traceata, nuestra app para iPhone, graba tus viajes y los guarda en tu celular con tus fotos y notas, y los convierte en videos cortos. Sin cuenta.',
  },
  kicker: 'Póster de viajes gratis',
  heading: 'Tu año de viajes en un solo póster.',
  dek: 'Suelta tus archivos GPX y obtén cada ruta en una sola imagen, con tu distancia, tu desnivel, tus días en movimiento y los países que cruzaste. Se hace en tu navegador: tus archivos nunca salen de tu dispositivo.',
  toolLabel: 'Póster del año de viajes',
  howToHeading: 'Cómo hacer tu póster de viajes',
  counted: {
    heading: 'Cómo se cuentan las cifras',
    /** Each row is labelled with the poster's own label for that number (i18n/ui/poster totals). */
    rows: [
      { id: 'distance' as const, body: 'La distancia entre cada par de puntos de todos los archivos, sumada.' },
      {
        id: 'climb' as const,
        body: 'Las subidas entre puntos, ignorando los cambios de menos de 3 metros, que casi siempre son ruido del GPS.',
      },
      {
        id: 'moving' as const,
        body: 'Desde el primer punto de cada archivo hasta el último, sumado. Solo cuenta los archivos que tienen horas.',
      },
      {
        id: 'days' as const,
        body: 'Los distintos días del calendario que tienen al menos un punto, en la zona horaria que indica el archivo, o en la de tu dispositivo si no indica ninguna.',
      },
      { id: 'trips' as const, body: 'La cantidad de archivos del póster.' },
      {
        id: 'countries' as const,
        body: 'Los países con al menos 3 puntos de tus tracks simplificados dentro, en el orden en que llegaste a ellos por primera vez.',
      },
      {
        id: 'regions' as const,
        body: 'Los estados, provincias o condados con al menos 3 puntos de tus tracks simplificados dentro. Cuando todos los viajes se quedan en un solo país, Regiones toma el lugar de Países y el póster muestra tus regiones.',
      },
    ],
    note: 'Un total que daría 0 porque tus archivos no tienen horas o elevación se deja fuera del póster.',
  },
  /** The tool itself (components/tools/TravelPoster.astro). */
  workspace: {
    dropTitle: 'Suelta aquí tus archivos GPX',
    dropButton: 'Elegir archivos GPX',
    dropFine: 'Este navegador lee tus archivos. Nunca se suben y no se guarda nada.',
    addMore: 'Agregar más archivos',
    year: 'Año',
    titleLabel: 'Título',
    subtitle: 'Subtítulo',
    look: 'Estilo',
    night: 'Night',
    paper: 'Paper',
    size: 'Tamaño',
    square: 'Cuadrado',
    story: 'Historia',
    print: 'Impresión',
    units: 'Unidades',
    kilometres: 'Kilómetros',
    miles: 'Millas',
    nautical: 'Millas náuticas',
    hide: 'Ocultar el inicio y el final de cada track',
    hideHint: 'Deja fuera 200 m en cada extremo, para que el póster no muestre dónde vives.',
    download: 'Descargar póster (PNG)',
    share: 'Compartir…',
    preview: 'Vista previa del póster',
    credit: 'Fronteras de países y regiones: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
