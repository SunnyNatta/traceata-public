import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX a video: anima tu ruta gratis y sin subir nada | Traceata',
  description:
    'Convierte un archivo GPX en un video del viaje: la ruta se dibuja en el mapa mientras suben la distancia, el tiempo y el desnivel. Gratis.',
  faqs: [
    {
      q: '¿Mi archivo GPX se sube para hacer el video?',
      a: 'No. Tu navegador lee el archivo y dibuja cada cuadro en tu dispositivo. Solo se descarga el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Qué obtengo?',
      a: 'Un archivo MP4 en 720p o 1080p, vertical, cuadrado o panorámico, de 15, 30 o 60 segundos, listo para Instagram, TikTok, YouTube o un mensaje.',
    },
    {
      q: '¿Funciona en iPhone y Android?',
      a: 'Sí, en una versión reciente de Safari, Chrome, Edge o Firefox. Un celular tarda un poco más que una computadora en hacer el video.',
    },
    {
      q: 'Mi archivo no tiene horas. ¿Igual puede ser un video?',
      a: 'Sí. En ese caso la ruta se dibuja a ritmo parejo a lo largo de su recorrido, y el tiempo se deja fuera de las cifras.',
    },
    {
      q: '¿Por qué hay un crédito del mapa en la esquina?',
      a: 'El mapa está hecho con datos de OpenStreetMap, cuya licencia pide dar crédito en cualquier lugar donde se muestre el mapa, incluido un video.',
    },
  ],
  og: {
    title: 'GPX a video: anima tu ruta en el navegador',
    description:
      'Suelta un archivo GPX y obtén un MP4 donde la ruta se dibuja en el mapa mientras suben la distancia, el tiempo y el desnivel. No se sube nada.',
  },
  tool: {
    name: 'GPX a video de Traceata',
    requirements: 'Requiere un navegador con WebGL y codificación de video WebCodecs',
  },
  steps: [
    {
      title: 'Abre el track.',
      body: 'Suelta un archivo GPX, o un KML, TCX o GeoJSON. Agrega fotos en la pestaña Fotos si las quieres en el video.',
    },
    {
      title: 'Elige el formato y la duración.',
      body: 'Vertical para historias, cuadrado para el feed, panorámico para una pantalla. 15, 30 o 60 segundos, en 720p o 1080p.',
    },
    {
      title: 'Créalo y guarda el MP4.',
      body: 'Tu navegador dibuja cada cuadro y guarda un MP4 que puedes publicar donde quieras. No se sube nada.',
    },
  ],
  privacy: [
    'Tu track y tus fotos se leen en tu navegador. El video se hace en tu dispositivo, y nada de eso se sube, se guarda ni se envía a ningún lado.',
    'Para dibujar el mapa, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de mosaicos ve qué área estás mirando, nunca tus archivos.',
  ],
  app: {
    heading: '¿Quieres mapas satelitales y que tus fotos se elijan solas?',
    body: 'La app Traceata para iPhone graba el viaje, encuentra tus fotos por hora y lugar, y hace el video con mapas satelitales, notas y hasta 4K. Conserva hasta 5 viajes gratis. <a href="/trip-video/">Mira los videos de viaje en la app</a>.',
  },
  kicker: 'Herramienta gratis',
  heading: 'Convierte un archivo GPX en un video del viaje',
  dek: 'La ruta se dibuja sola sobre el mapa mientras suben la distancia, el tiempo y el desnivel. Tus fotos pueden aparecer donde las tomaste. Todo se hace en tu navegador, y no se sube nada.',
  toolLabel: 'GPX a video',
  howToHeading: 'Cómo convertir un archivo GPX en un video',
  dropTitle: 'Suelta un archivo GPX para hacer un video',
  dropButton: 'Elegir un archivo GPX',
};

export default copy;
