import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Tu año de viajes en un póster, desde GPX | Traceata',
  description:
    'Convierte un año de archivos GPX en un póster con todas tus rutas, tu distancia, desnivel, días en marcha y países. Gratis y privado.',
  faqs: [
    {
      q: '¿Se suben mis archivos?',
      a: 'No. La herramienta lee tus archivos GPX en tu navegador, en tu propio dispositivo, y también dibuja allí el póster. No se sube, se guarda ni se envía nada a ningún sitio, y no queda nada al cerrar la página. No se usa ningún servicio de mapas.',
    },
    {
      q: '¿De dónde salen las fronteras?',
      a: 'De Natural Earth, un conjunto de datos cartográficos de dominio público: países, y los estados, provincias o condados que hay dentro. Las fronteras vienen con esta web y están simplificadas, así que se dibujan en tu dispositivo y la página no pide nada a ningún servicio de mapas. Las regiones de un país solo se cargan cuando uno de tus tracks lo cruza.',
    },
    {
      q: '¿Qué cuenta como región?',
      a: 'El primer nivel dentro de un país, tal como lo dibuja Natural Earth: estados en Estados Unidos, provincias en Canadá, Länder en Alemania. Algunos países se dividen más, así que el Reino Unido muestra condados y Francia, departamentos. Una región cuenta cuando al menos 3 puntos de tus tracks simplificados caen dentro. Cuando todos tus viajes se quedan en un país, el póster nombra tus regiones en lugar del país.',
    },
    {
      q: '¿Por qué no aparece un país por el que pasé?',
      a: 'Un país aparece cuando al menos 3 puntos de tus tracks simplificados caen dentro, así que una carretera que solo roza una frontera no añade el país vecino. Las fronteras también están simplificadas, por lo que un país muy pequeño, o un tramo corto cerca de la costa, puede quedarse fuera.',
    },
    {
      q: '¿Puedo hacer un póster de todos mis años?',
      a: 'Sí. Elige Todos los años en la lista Año. Los archivos sin horas solo aparecen ahí, porque la herramienta no puede saber a qué año pertenecen.',
    },
    {
      q: '¿Qué apps pueden exportar archivos GPX?',
      a: 'La mayoría de las apps de seguimiento, ciclismo o senderismo pueden exportar una salida o una ruta a pie como GPX, normalmente desde la página de la actividad o el menú de compartir. La página de alternativa a Strava de esta web muestra un ejemplo de cómo exportar tus salidas y traerlas.',
    },
    {
      q: '¿Puedo imprimirlo?',
      a: 'Sí. El tamaño Impresión es A3 vertical a 200 ppp (2339 × 3307 píxeles), así que se imprime nítido en A3 o más pequeño. Cuadrado e Historia están pensados para compartir en pantalla.',
    },
  ],
  og: {
    title: 'Tu año de viajes en un solo póster',
    description:
      'Suelta tus archivos GPX y obtén todas tus rutas en una sola imagen, con tus totales y países. Todo ocurre en tu navegador: tus archivos nunca salen de tu dispositivo.',
  },
  tool: { name: 'Póster del año de viajes de Traceata' },
  steps: [
    { title: 'Añade tus archivos.', body: 'Suelta un año de archivos GPX, o varios años.' },
    { title: 'Elige el año y el estilo.', body: 'Night o Paper; tamaño cuadrado, historia o impresión.' },
    { title: 'Revisa las cifras.', body: 'Los totales, los países y las regiones salen de los propios archivos.' },
    { title: 'Descarga.', body: 'Un PNG listo para compartir o imprimir.' },
  ],
  privacy: [
    'Tus archivos se leen en tu navegador y nunca se suben.',
    'El póster se dibuja en tu dispositivo. No se usa ningún servicio de mapas, así que nadie sabe dónde has estado.',
    'El inicio y el final de cada track se dejan fuera de forma predeterminada, para que no se vea tu casa.',
  ],
  app: {
    heading: 'El año que viene, guarda cada viaje con sus fotos',
    body: 'Traceata, nuestra app para iPhone, graba tus viajes y los guarda en tu móvil con tus fotos y notas, y los convierte en vídeos cortos. Sin cuenta.',
  },
  kicker: 'Póster de viajes gratis',
  heading: 'Tu año de viajes en un solo póster.',
  dek: 'Suelta tus archivos GPX y obtén todas tus rutas en una sola imagen, con tu distancia, tu desnivel, tus días en marcha y los países que cruzaste. Se crea en tu navegador: tus archivos nunca salen de tu dispositivo.',
  toolLabel: 'Póster del año de viajes',
  howToHeading: 'Cómo hacer tu póster de viajes',
  counted: {
    heading: 'Cómo se calculan las cifras',
    /** Each row is labelled with the poster's own label for that number (i18n/ui/poster totals). */
    rows: [
      {
        id: 'distance' as const,
        body: 'La suma de las distancias entre cada par de puntos de todos los archivos.',
      },
      {
        id: 'climb' as const,
        body: 'Lo que se sube entre puntos, sin contar los cambios de menos de 3 metros, que casi siempre son ruido del GPS.',
      },
      {
        id: 'moving' as const,
        body: 'La suma del tiempo desde el primer punto de cada archivo hasta el último. Solo cuenta los archivos que tienen horas.',
      },
      {
        id: 'days' as const,
        body: 'Los distintos días del calendario con al menos un punto, en la zona horaria que indica el archivo, o en la de tu dispositivo si no indica ninguna.',
      },
      { id: 'trips' as const, body: 'El número de archivos del póster.' },
      {
        id: 'countries' as const,
        body: 'Los países con al menos 3 puntos de tus tracks simplificados dentro, en el orden en que llegaste a ellos por primera vez.',
      },
      {
        id: 'regions' as const,
        body: 'Los estados, provincias o condados con al menos 3 puntos de tus tracks simplificados dentro. Cuando todos los viajes se quedan en un país, Regiones ocupa el lugar de Países y el póster muestra tus regiones.',
      },
    ],
    note: 'Un total que sería 0 porque tus archivos no tienen horas o no tienen altitud no aparece en el póster.',
  },
  /** The tool itself (components/tools/TravelPoster.astro). */
  workspace: {
    dropTitle: 'Suelta aquí tus archivos GPX',
    dropButton: 'Elegir archivos GPX',
    dropFine: 'Tus archivos se leen en este navegador. Nunca se suben y no se guarda nada.',
    addMore: 'Añadir más archivos',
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
    nautical: 'Náuticas',
    hide: 'Ocultar el inicio y el final de cada track',
    hideHint: 'Deja fuera 200 m en cada extremo, para que el póster no muestre dónde vives.',
    download: 'Descargar póster (PNG)',
    share: 'Compartir…',
    preview: 'Vista previa del póster',
    credit: 'Fronteras de países y regiones: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
