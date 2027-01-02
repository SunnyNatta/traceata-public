import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Geoetiquetar fotos con un track GPX, gratis | Traceata',
  description:
    'Añade la ubicación GPS a las fotos de tu cámara cruzando su hora con tu track GPX. Gratis y privado: fotos y track no salen de tu navegador.',
  faqs: [
    {
      q: '¿Se suben mis fotos?',
      a: 'No. Las fotos y el track se leen en tu navegador, en tu propio dispositivo. Nunca se suben, se guardan ni se envían a ningún sitio, y no queda nada al cerrar la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: 'El reloj de mi cámara iba mal. ¿Qué hago?',
      a: 'Elige la zona horaria que tenía configurada el reloj de la cámara. Si iba adelantado o atrasado, indica cuántos minutos y segundos, o pulsa Esta foto se hizo aquí en una foto y elige su lugar en el track: la corrección se calcula a partir de ella, y todas las fotos se mueven a la vez.',
    },
    {
      q: '¿Por qué algunas fotos quedan lejos del track?',
      a: 'Cada foto va al punto del track más cercano a su hora. Una foto hecha antes de empezar el track, después de terminarlo o durante un hueco en la grabación cae en el punto más cercano, y su fila indica cuánto se desvía. Revisa primero la zona horaria y el reloj de la cámara.',
    },
    {
      q: '¿Funciona con fotos RAW o HEIC?',
      a: 'Todavía no. Por ahora solo se admiten fotos JPEG. En el iPhone, Ajustes › Cámara › Formatos › Más compatible hace que las fotos nuevas sean JPEG, y al compartir desde Fotos se puede exportar un JPEG.',
    },
    {
      q: '¿Verán la ubicación Lightroom y Google Fotos?',
      a: 'La ubicación se escribe como datos GPS EXIF estándar, en el mismo lugar donde la ponen otras cámaras y móviles, así que las apps que leen la ubicación de una foto la leen. Solo se añade la ubicación: la imagen se copia tal cual, y tus propios campos de fecha y hora se quedan como estaban.',
    },
    {
      q: '¿Lo necesito si uso Traceata?',
      a: 'No. Traceata, nuestra app para iPhone, coloca por hora las fotos que hiciste en la ruta de cada viaje, incluso las fotos sin ubicación, y las guarda en tu móvil.',
    },
  ],
  og: {
    title: 'Geoetiqueta fotos con un track GPX, en tu navegador',
    description:
      'Cruza las fotos de tu cámara con tu track GPX por la hora y descarga copias con el lugar escrito. No se sube nada.',
  },
  tool: {
    name: 'Geoetiquetador de fotos de Traceata',
    requirements: 'Necesita un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Abre el track.', body: 'Suelta un archivo .gpx arriba o elige uno.' },
    { title: 'Añade las fotos.', body: 'Elige fotos JPEG de tu cámara.' },
    {
      title: 'Sincroniza los relojes.',
      body: 'Elige la zona horaria de la cámara, o pulsa el lugar de una foto en el track para fijar la corrección.',
    },
    { title: 'Descarga.', body: 'Copias con la ubicación escrita; tus originales no se modifican.' },
  ],
  privacy: [
    'Tus fotos y tu track se leen en tu navegador y nunca se suben.',
    'Las imágenes se copian tal cual: no se vuelve a comprimir nada.',
    'Para dibujar el mapa, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de teselas ve qué zona estás mirando, nunca tus archivos.',
  ],
  app: {
    heading: 'Fotos en la ruta, automáticamente',
    body: 'Traceata, nuestra app para iPhone, coloca por hora tus fotos en la ruta de cada viaje, incluso las fotos sin ubicación, y las guarda en tu móvil. Sin cuenta.',
  },
  kicker: 'Geoetiquetador de fotos gratis',
  heading: 'Pon las fotos de tu cámara en el mapa.',
  dek: 'Tu cámara sabe cuándo hiciste cada foto; tu track GPX sabe dónde estabas. Crúzalos y escribe el lugar en copias de tus fotos. Todo ocurre aquí, en tu navegador.',
  toolLabel: 'Geoetiquetador de fotos',
  howToHeading: 'Cómo geoetiquetar fotos con un archivo GPX',
  dropTitle: 'Suelta primero tu track GPX',
  dropButton: 'Elegir un archivo GPX',
};

export default copy;
