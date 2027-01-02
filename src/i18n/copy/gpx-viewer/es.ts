import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Visor y editor GPX gratis, sin subir nada | Traceata',
  description:
    'Mira un archivo GPX en un mapa con sus datos y luego recórtalo, oculta tu casa o únelo a otros. Gratis, y no se sube nada.',

  faqs: [
    {
      q: '¿Se sube mi archivo GPX a algún sitio?',
      a: 'No. Tu navegador lee el archivo en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún sitio, y no queda nada al cerrar la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Cuesta algo o hace falta una cuenta?',
      a: 'No. El visor GPX es gratis, no tiene cuenta ni límite de archivos. Al abrir otro archivo, simplemente sustituye al que tienes en pantalla.',
    },
    {
      q: '¿Funciona en iPhone?',
      a: 'Sí. Toca Elegir un archivo GPX y escógelo en Archivos, en iCloud Drive o en la carpeta donde lo guardaste desde Mail o AirDrop. Usa dos dedos para mover el mapa, así con un dedo sigues desplazando la página.',
    },
    {
      q: '¿Por qué el desnivel es menor que en otra app?',
      a: 'Cada app suaviza la altitud a su manera. Este visor calcula la subida y la bajada igual que la app Traceata: suma los cambios entre puntos e ignora cualquier cambio de menos de 3 metros, lo que filtra el ruido del GPS.',
    },
    {
      q: '¿Por qué no veo el tiempo ni la velocidad?',
      a: 'El tiempo y la velocidad necesitan una hora en cada punto. Los archivos creados con planificadores o creadores de rutas a menudo solo tienen posiciones, así que el visor muestra la distancia y la altitud y deja fuera el tiempo y la velocidad.',
    },
    {
      q: '¿Puedo editar un archivo GPX aquí?',
      a: 'Sí. La pestaña Recortar corta el principio y el final del track, oculta todo lo que esté cerca de tu casa o del lugar donde terminaste, y quita las horas o los datos de frecuencia cardiaca. La pestaña Limpiar elimina los saltos del GPS y los grupos de puntos de las paradas largas, y puede reducir el track a un límite de puntos. La pestaña Dividir corta un track largo en días, etapas o partes iguales. La pestaña Fotos coloca tus fotos en el track según la hora y puede añadirlas como puntos de ruta. Todos los cambios se pueden deshacer, y Descargar GPX guarda el resultado como un archivo nuevo.',
    },
    {
      q: '¿Puedo hacer un vídeo de mi track?',
      a: 'Sí. La pestaña Vídeo convierte el track en un MP4 en el que la ruta se dibuja sola sobre el mapa mientras suben la distancia, el tiempo y el desnivel. Se crea en tu navegador y no se sube nada.',
    },
    {
      q: '¿Puedo ver mis fotos en el track?',
      a: 'Sí. Añade fotos JPEG en la pestaña Fotos. Cada una se coloca donde estabas cuando la hiciste, según la hora, igual que lo hace la app Traceata. Tus fotos no se suben ni se modifican.',
    },
    {
      q: '¿Puedo unir archivos GPX aquí?',
      a: 'Sí. Suelta varios archivos a la vez, o abre uno y usa la pestaña Unir para añadir los demás. Se ordenan por hora, tú eliges cómo unirlos, y Descargar GPX guarda todo el viaje en un solo archivo.',
    },
    {
      q: '¿Se modifica el archivo original?',
      a: 'No. Nunca se escribe nada en tu archivo. Descargar GPX guarda una copia nueva, y el que abriste se queda exactamente como estaba.',
    },
    {
      q: '¿Puede abrir archivos KML, FIT o TCX?',
      a: 'Sí para KML, KMZ, GeoJSON, TCX y CSV: se abren como un GPX, y Exportar los guarda en otro formato. FIT todavía no es compatible; la app Traceata para iPhone importa archivos FIT.',
    },
    {
      q: '¿Qué tamaño de archivo puede abrir?',
      a: 'Hasta 100 MB, el mismo límite que la app Traceata. Una excursión de un día se abre al instante; los archivos con semanas de puntos pueden tardar unos segundos en un móvil.',
    },
  ],

  og: {
    title: 'Visor GPX gratis: tu track en un mapa, sin subirlo nunca',
    description:
      'Suelta un archivo GPX y mira la ruta, la distancia, el tiempo, la velocidad, el desnivel y la altitud. Todo ocurre en tu navegador.',
  },
  tool: {
    name: 'Visor y editor GPX de Traceata',
    requirements: 'Necesita un navegador con WebGL para el mapa',
  },
  steps: [
    {
      title: 'Elige el archivo.',
      body: 'Suelta un archivo .gpx en el recuadro de arriba o elige uno (también se abren KML, KMZ, GeoJSON, TCX y CSV). En iPhone se abre desde Archivos, así que funcionan los GPX guardados desde Mail, AirDrop o iCloud Drive.',
    },
    {
      title: 'Míralo en el mapa.',
      body: 'Cada track y cada ruta tienen su propio color, y las rutas van en línea discontinua. El marcador redondo es el inicio y la bandera, el final. Toca la chincheta de un punto de ruta para leer su nombre y su nota.',
    },
    {
      title: 'Lee el panel.',
      body: 'La distancia, el tiempo, la velocidad, el desnivel y los puntos más alto y más bajo están en el panel de información. En el móvil, arrástralo hacia arriba para ver más, o hacia abajo para ver más mapa. Recorre los gráficos de velocidad y altitud para ver dónde ocurrió cada parte del viaje.',
    },
    {
      title: 'Edítalo si lo necesitas.',
      body: 'Usa las pestañas de la parte superior del panel para recortar el archivo, limpiar los saltos del GPS, dividirlo en días o etapas, unirlo con otros o exportarlo a KML, GeoJSON, TCX o CSV. Todos los cambios se pueden deshacer, y Descargar GPX guarda el resultado.',
    },
    {
      title: 'Abre el siguiente.',
      body: 'Un archivo nuevo sustituye al que hay en pantalla. Si prefieres juntar varios, suéltalos a la vez o usa la pestaña Unir, o añade tus fotos para verlas en la ruta. No se guarda nada.',
    },
  ],
  privacy: [
    'La mayoría de los visores GPX en línea suben tu archivo a su servidor para dibujarlo. Este no: tu navegador lee el archivo en tu dispositivo, y desaparece al cerrar la página. Sin cuenta, sin cookies, sin copias guardadas.',
    'Para dibujar las calles y el terreno, tu navegador descarga teselas de mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. Como cualquier web, el servidor de teselas ve tu dirección IP y qué parte del mapa estás mirando, pero nunca tu track.',
  ],
  app: {
    heading: 'Guarda tus viajes junto a tus fotos',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT y entrenamientos de Apple Health (<a href="/blog/import-gpx-fit-apple-health/">cómo traer tus viajes antiguos</a>), y coloca en la ruta las fotos que hiciste. Igual que este visor, lo guarda todo en tu dispositivo.',
  },
  kicker: 'Visor y editor GPX gratis',
  heading: 'Mira y edita un archivo GPX sin subirlo.',
  dek: 'Suelta un archivo GPX para ver la ruta, sus cifras y sus gráficos, y luego recórtalo, oculta dónde vives y descarga una copia limpia. Tu archivo se lee aquí mismo, en tu navegador, y nunca sale de tu dispositivo.',
  toolLabel: 'Espacio de trabajo GPX',
  howToHeading: 'Cómo ver un archivo GPX',
  reference: {
    heading: 'Qué significan las cifras',
    intro:
      'El visor calcula cada cifra igual que la app Traceata cuando importa un GPX, así que un archivo muestra los mismos datos aquí y en la app. Todos los tracks, segmentos y rutas del archivo cuentan como un solo viaje.',
    rows: [
      {
        label: 'Distancia',
        body: 'La suma de las distancias entre cada par de puntos, medidas sobre la superficie de la Tierra.',
      },
      {
        label: 'Tiempo',
        body: 'Desde la hora del primer punto hasta la del último. Necesita una hora en cada punto.',
      },
      { label: 'Velocidad media', body: 'La distancia dividida entre el tiempo.' },
      {
        label: 'Velocidad máxima',
        body: 'El tramo más rápido de 5 a 10 segundos, tras descartar los saltos del GPS, para que un solo punto erróneo no pueda marcar 300 km/h.',
      },
      {
        label: 'Subida y bajada',
        body: 'Lo que se sube y se baja entre puntos, sin contar los cambios de menos de 3 metros, que casi siempre son ruido del GPS.',
      },
      { label: 'Más alto y más bajo', body: 'La altitud máxima y mínima del archivo.' },
      {
        label: 'Capa del mapa',
        body: 'Colorea la ruta según la velocidad (de rápido a parado, en una escala para caminar, ir en bici o conducir) o según la altitud. Necesita horas o altitud en el archivo.',
      },
    ],
  },
};

export default copy;
