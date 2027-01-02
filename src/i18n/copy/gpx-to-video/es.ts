import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX a vídeo: anima tu ruta gratis y sin subir nada | Traceata',
  description:
    'Convierte un archivo GPX en un vídeo del viaje: la ruta se dibuja sola en el mapa mientras suben la distancia, el tiempo y el desnivel. Gratis.',
  faqs: [
    {
      q: '¿Se sube mi archivo GPX para crear el vídeo?',
      a: 'No. Tu navegador lee el archivo y dibuja cada fotograma en tu dispositivo. Solo se descarga el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Qué obtengo?',
      a: 'Un archivo MP4 en 720p o 1080p, vertical, cuadrado o panorámico, de 15, 30 o 60 segundos, listo para Instagram, TikTok, YouTube o un mensaje.',
    },
    {
      q: '¿Funciona en iPhone y Android?',
      a: 'Sí, en una versión reciente de Safari, Chrome, Edge o Firefox. Un móvil tarda algo más en crear el vídeo que un ordenador.',
    },
    {
      q: 'Mi archivo no tiene horas. ¿Puedo hacer un vídeo igualmente?',
      a: 'Sí. En ese caso la ruta se dibuja a un ritmo constante a lo largo de su recorrido, y el tiempo no aparece en los datos.',
    },
    {
      q: '¿Por qué hay un crédito del mapa en la esquina?',
      a: 'El mapa está hecho con datos de OpenStreetMap, cuya licencia pide que se cite allí donde se muestre el mapa, también en un vídeo.',
    },
  ],
  og: {
    title: 'GPX a vídeo: anima tu ruta en el navegador',
    description:
      'Suelta un archivo GPX y obtén un MP4 en el que la ruta se dibuja sola en el mapa mientras suben la distancia, el tiempo y el desnivel. No se sube nada.',
  },
  tool: {
    name: 'GPX a vídeo de Traceata',
    requirements: 'Necesita un navegador con WebGL y codificación de vídeo WebCodecs',
  },
  steps: [
    {
      title: 'Abre el track.',
      body: 'Suelta un archivo GPX, o un KML, TCX o GeoJSON. Añade fotos en la pestaña Fotos si quieres que salgan en el vídeo.',
    },
    {
      title: 'Elige el formato y la duración.',
      body: 'Vertical para historias, cuadrado para el feed, panorámico para una pantalla. 15, 30 o 60 segundos, en 720p o 1080p.',
    },
    {
      title: 'Créalo y guarda el MP4.',
      body: 'Tu navegador dibuja cada fotograma y guarda un MP4 que puedes publicar donde quieras. No se sube nada.',
    },
  ],
  privacy: [
    'Tu track y tus fotos se leen en tu navegador. El vídeo se crea en tu dispositivo, y nada de ello se sube, se guarda ni se envía a ningún sitio.',
    'Para dibujar el mapa, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de teselas ve qué zona estás mirando, nunca tus archivos.',
  ],
  app: {
    heading: '¿Quieres mapas de satélite y que tus fotos se elijan solas?',
    body: 'La app Traceata para iPhone graba el viaje, encuentra tus fotos por hora y lugar, y crea el vídeo con mapas de satélite, notas y hasta 4K. Guarda hasta 5 viajes gratis. <a href="/trip-video/">Mira los vídeos del viaje en la app</a>.',
  },
  kicker: 'Herramienta gratis',
  heading: 'Convierte un archivo GPX en un vídeo del viaje',
  dek: 'La ruta se dibuja sola en el mapa mientras suben la distancia, el tiempo y el desnivel. Tus fotos pueden aparecer donde las hiciste. Todo se crea en tu navegador y no se sube nada.',
  toolLabel: 'GPX a vídeo',
  howToHeading: 'Cómo convertir un archivo GPX en un vídeo',
  dropTitle: 'Suelta un archivo GPX para crear un vídeo',
  dropButton: 'Elegir un archivo GPX',
};

export default copy;
