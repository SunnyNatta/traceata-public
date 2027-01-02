import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Geoetiquetar fotos con un track GPX, gratis | Traceata',
  description:
    'Agrega la ubicación GPS a las fotos de tu cámara comparando su hora con tu track GPX. Gratis y privado: fotos y track se quedan en tu navegador.',
  faqs: [
    {
      q: '¿Mis fotos se suben?',
      a: 'No. Las fotos y el track se leen en tu navegador, en tu propio dispositivo. Nunca se suben, se guardan ni se envían a ningún lado, y no queda nada cuando cierras la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: 'El reloj de mi cámara estaba mal. ¿Qué hago?',
      a: 'Elige la zona horaria que tenía configurada el reloj de la cámara. Si se adelantaba o se atrasaba, escribe cuántos minutos y segundos, o presiona Esta foto se tomó aquí en una foto y elige su lugar en el track: la corrección se calcula a partir de eso, y todas las fotos se mueven con ella.',
    },
    {
      q: '¿Por qué algunas fotos quedan lejos del track?',
      a: 'Cada foto va al punto del track más cercano a su hora. Una foto tomada antes de que empezara el track, después de que terminara o durante un hueco de la grabación cae en el punto más cercano, y su fila dice qué tan lejos queda. Revisa primero la zona horaria y el reloj de la cámara.',
    },
    {
      q: '¿Funciona con fotos RAW o HEIC?',
      a: 'Todavía no. Por ahora solo se admiten fotos JPEG. En iPhone, Configuración › Cámara › Formatos › Más compatible hace que las fotos nuevas sean JPEG, y al compartir desde Fotos se puede exportar un JPEG.',
    },
    {
      q: '¿Lightroom y Google Fotos verán la ubicación?',
      a: 'La ubicación se escribe como datos GPS EXIF estándar, en el mismo lugar donde la ponen otras cámaras y celulares, así que las apps que leen la ubicación de una foto la leen. Solo se agrega la ubicación: la imagen se copia tal cual, y tus propios campos de fecha y hora se quedan como estaban.',
    },
    {
      q: '¿Necesito esto si uso Traceata?',
      a: 'No. Traceata, nuestra app para iPhone, coloca en la ruta de cada viaje las fotos que tomaste según la hora, incluso las fotos sin ubicación, y las guarda en tu celular.',
    },
  ],
  og: {
    title: 'Geoetiquetar fotos con un track GPX, en tu navegador',
    description:
      'Empareja las fotos de tu cámara con tu track GPX según la hora y descarga copias con el lugar escrito. No se sube nada.',
  },
  tool: {
    name: 'Geoetiquetador de fotos de Traceata',
    requirements: 'Requiere un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Abre el track.', body: 'Suelta un archivo .gpx arriba, o elige uno.' },
    { title: 'Agrega las fotos.', body: 'Elige fotos JPEG de tu cámara.' },
    {
      title: 'Sincroniza los relojes.',
      body: 'Elige la zona horaria de la cámara, o presiona el lugar de una foto en el track para ajustar la corrección.',
    },
    { title: 'Descarga.', body: 'Copias con la ubicación escrita; tus originales no cambian.' },
  ],
  privacy: [
    'Tus fotos y tu track se leen en tu navegador, y nunca se suben.',
    'Las imágenes se copian tal cual: no se vuelve a comprimir nada.',
    'Para dibujar el mapa, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de mosaicos ve qué área estás mirando, nunca tus archivos.',
  ],
  app: {
    heading: 'Fotos en la ruta, automáticamente',
    body: 'Traceata, nuestra app para iPhone, coloca tus fotos en la ruta de cada viaje según la hora, incluso las fotos sin ubicación, y las guarda en tu celular. Sin cuenta.',
  },
  kicker: 'Geoetiquetador de fotos gratis',
  heading: 'Pon en el mapa las fotos de tu cámara.',
  dek: 'Tu cámara sabe cuándo tomaste cada foto; tu track GPX sabe dónde estabas. Emparéjalos y escribe el lugar en copias de tus fotos. Todo pasa aquí mismo, en tu navegador.',
  toolLabel: 'Geoetiquetador de fotos',
  howToHeading: 'Cómo geoetiquetar fotos con un archivo GPX',
  dropTitle: 'Primero suelta tu track GPX',
  dropButton: 'Elegir un archivo GPX',
};

export default copy;
