import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Visor y editor de GPX gratis, sin subir nada | Traceata',
  description:
    'Mira un archivo GPX en un mapa con sus cifras, y luego recórtalo, oculta tu casa o combínalo con otros. Gratis, y no se sube nada.',

  faqs: [
    {
      q: '¿Mi archivo GPX se sube a algún lado?',
      a: 'No. Tu navegador lee el archivo en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún lado, y no queda nada cuando cierras la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Cuesta algo o necesita una cuenta?',
      a: 'No. El visor de GPX es gratis, no tiene cuenta ni límite de archivos que puedas abrir. Al abrir otro archivo, simplemente reemplaza el que está en pantalla.',
    },
    {
      q: '¿Funciona en iPhone?',
      a: 'Sí. Toca Elegir un archivo GPX y elígelo en Archivos, iCloud Drive o la carpeta donde lo guardaste desde Mail o AirDrop. Usa dos dedos para mover el mapa, así un dedo sigue desplazando la página.',
    },
    {
      q: '¿Por qué el desnivel es menor que en otra app?',
      a: 'Cada app suaviza la elevación de otra forma. Este visor cuenta el desnivel positivo y negativo igual que la app Traceata: suma los cambios entre puntos e ignora cualquier cambio menor a 3 metros, lo que filtra el ruido del GPS.',
    },
    {
      q: '¿Por qué no veo el tiempo ni la velocidad?',
      a: 'El tiempo y la velocidad necesitan una hora en cada punto. Los archivos hechos con herramientas de planificación o creadores de rutas a menudo solo tienen posiciones, así que el visor muestra la distancia y la elevación y deja fuera el tiempo y la velocidad.',
    },
    {
      q: '¿Puedo editar un archivo GPX aquí?',
      a: 'Sí. La pestaña Recortar corta el inicio y el final del track, oculta todo lo que está cerca de tu casa o del lugar donde terminaste, y quita las horas o los datos de frecuencia cardiaca. La pestaña Limpiar quita los saltos del GPS y los grupos de puntos de las paradas largas, y puede reducir el track a un límite de puntos. La pestaña Dividir corta un track largo en días, etapas o partes iguales. La pestaña Fotos coloca tus fotos en el track según la hora y puede agregarlas como puntos de ruta. Cada cambio se puede deshacer, y Descargar GPX guarda el resultado como un archivo nuevo.',
    },
    {
      q: '¿Puedo hacer un video de mi track?',
      a: 'Sí. La pestaña Video convierte el track en un MP4 donde la ruta se dibuja sola en el mapa, mientras la distancia, el tiempo y el desnivel van subiendo. Se hace en tu navegador y no se sube nada.',
    },
    {
      q: '¿Puedo ver mis fotos en el track?',
      a: 'Sí. Agrega fotos JPEG en la pestaña Fotos. Cada una se coloca donde estabas cuando la tomaste, según la hora, igual que lo hace la app Traceata. Tus fotos no se suben ni se modifican.',
    },
    {
      q: '¿Puedo combinar archivos GPX aquí?',
      a: 'Sí. Suelta varios archivos juntos, o abre uno y usa la pestaña Combinar para agregar los demás. Se ordenan por hora, tú eliges cómo unirlos, y Descargar GPX guarda todo el viaje como un solo archivo.',
    },
    {
      q: '¿Se modifica el archivo original?',
      a: 'No. Nunca se escribe nada en tu archivo. Descargar GPX guarda una copia nueva, y el que abriste queda exactamente como estaba.',
    },
    {
      q: '¿Puede abrir archivos KML, FIT o TCX?',
      a: 'Sí para KML, KMZ, GeoJSON, TCX y CSV: se abren como un GPX, y Exportar los guarda en otro formato. FIT todavía no es compatible; la app Traceata para iPhone importa archivos FIT.',
    },
    {
      q: '¿Qué tan grande puede ser el archivo?',
      a: 'Hasta 100 MB, el mismo límite que la app Traceata. Una caminata de un día se abre al instante; los archivos con semanas de puntos pueden tardar unos segundos en un celular.',
    },
  ],

  og: {
    title: 'Visor de GPX gratis: tu track en un mapa, sin subirlo',
    description:
      'Suelta un archivo GPX para ver la ruta, la distancia, el tiempo, la velocidad, el desnivel y la elevación. Todo pasa en tu navegador.',
  },
  tool: {
    name: 'Visor y editor de GPX de Traceata',
    requirements: 'Requiere un navegador con WebGL para el mapa',
  },
  steps: [
    {
      title: 'Elige el archivo.',
      body: 'Suelta un archivo .gpx en el recuadro de arriba, o elige uno (también se abren KML, KMZ, GeoJSON, TCX y CSV). En iPhone se abre desde Archivos, así que sirven los archivos GPX guardados desde Mail, AirDrop o iCloud Drive.',
    },
    {
      title: 'Míralo en el mapa.',
      body: 'Cada track y cada ruta tiene su propio color, y las rutas van punteadas. El marcador redondo es el inicio y la bandera, el final. Toca el pin de un punto de ruta para leer su nombre y su nota.',
    },
    {
      title: 'Lee el panel.',
      body: 'La distancia, el tiempo, la velocidad, el desnivel y los puntos más alto y más bajo están en el panel de información. En un celular, arrástralo hacia arriba para ver más, o hacia abajo para ver más del mapa. Recorre las gráficas de velocidad y elevación para ver dónde pasó cada parte del viaje.',
    },
    {
      title: 'Edita si lo necesitas.',
      body: 'Usa las pestañas de la parte superior del panel para recortar el archivo, limpiar los saltos del GPS, dividirlo en días o etapas, combinarlo con otros o exportarlo como KML, GeoJSON, TCX o CSV. Cada cambio se puede deshacer, y Descargar GPX guarda el resultado.',
    },
    {
      title: 'Abre el siguiente.',
      body: 'Un archivo nuevo reemplaza el que está en pantalla. Para unir varios archivos, suéltalos juntos o usa la pestaña Combinar, o agrega tus fotos para verlas en la ruta. No se guarda nada.',
    },
  ],
  privacy: [
    'La mayoría de los visores de GPX en línea suben tu archivo a su servidor para dibujarlo. Este no: tu navegador lee el archivo en tu dispositivo, y desaparece cuando cierras la página. Sin cuenta, sin cookies, sin guardar ninguna copia.',
    'Para dibujar las calles y el terreno, tu navegador descarga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. Como cualquier sitio web, el servidor de mosaicos ve tu dirección IP y qué parte del mapa estás mirando, pero nunca tu track.',
  ],
  app: {
    heading: 'Guarda tus viajes con tus fotos',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT y entrenamientos de Apple Health (<a href="/blog/import-gpx-fit-apple-health/">cómo traer tus viajes anteriores</a>), y coloca en la ruta las fotos que tomaste. Igual que este visor, guarda todo en tu dispositivo.',
  },
  kicker: 'Visor y editor de GPX gratis',
  heading: 'Mira y edita un archivo GPX sin subirlo.',
  dek: 'Suelta un archivo GPX para ver la ruta, sus cifras y gráficas, y luego recórtalo, oculta dónde vives y descarga una copia limpia. Tu navegador lee el archivo aquí mismo, y nunca sale de tu dispositivo.',
  toolLabel: 'Espacio de trabajo GPX',
  howToHeading: 'Cómo ver un archivo GPX',
  reference: {
    heading: 'Qué significan las cifras',
    intro:
      'El visor calcula cada cifra igual que la app Traceata cuando importa un GPX, así que un archivo muestra los mismos números aquí y en la app. Todos los tracks, segmentos y rutas del archivo cuentan como un solo viaje.',
    rows: [
      {
        label: 'Distancia',
        body: 'La distancia entre cada par de puntos, medida sobre la superficie de la Tierra, sumada.',
      },
      {
        label: 'Tiempo',
        body: 'Desde la hora del primer punto hasta la del último. Necesita una hora en cada punto.',
      },
      { label: 'Velocidad media', body: 'La distancia dividida entre el tiempo.' },
      {
        label: 'Velocidad máxima',
        body: 'El tramo más rápido de 5 a 10 segundos, después de descartar los saltos del GPS, para que un solo punto malo no muestre 300 km/h.',
      },
      {
        label: 'Desnivel positivo y negativo',
        body: 'Las subidas y bajadas entre puntos, ignorando los cambios de menos de 3 metros, que casi siempre son ruido del GPS.',
      },
      { label: 'Punto más alto y más bajo', body: 'La elevación máxima y mínima del archivo.' },
      {
        label: 'Capa del mapa',
        body: 'Colorea la ruta según la velocidad (de rápido a detenido, en una escala para caminar, andar en bici o manejar) o según la elevación. Necesita horas o elevación en el archivo.',
      },
    ],
  },
};

export default copy;
