import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'Dividir un GPX por días o distancia, gratis | Traceata',
  description:
    'Divide un track GPX en días, etapas o partes iguales, o córtalo donde quieras. Gratis y en tu navegador: el archivo nunca se sube.',

  faqs: [
    {
      q: '¿Se sube mi archivo GPX?',
      a: 'No. La herramienta lee tu archivo en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún sitio, y no queda nada al cerrar la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Qué zona horaria usa Dividir por día?',
      a: 'De forma predeterminada, la zona horaria escrita en las propias horas del archivo, así que un día termina a medianoche allí donde ibas. Puedes cambiar a la zona horaria de este dispositivo. Los días sin puntos no forman ninguna parte.',
    },
    {
      q: '¿Por qué el punto de corte está en las dos partes?',
      a: 'Cuando divides en partes iguales o en los puntos que eliges, el punto de corte termina una parte y empieza la siguiente, así las partes se unen en el mapa sin huecos. Al dividir por día o en las paradas, cada punto va exactamente a una parte.',
    },
    {
      q: '¿Qué pasa con los puntos de ruta y las rutas?',
      a: 'Cada punto de ruta va a la parte que tiene el punto más cercano a él, o a todas las partes si marcas Copiar los puntos de ruta en cada parte. Las rutas planificadas del archivo se conservan en la parte 1. La frecuencia cardiaca, la cadencia y las demás extensiones se quedan en cada punto.',
    },
    {
      q: '¿Cómo abro el ZIP en iPhone?',
      a: 'Toca el ZIP en la app Archivos y el iPhone lo descomprime en una carpeta. Para usar una parte, ábrela desde allí, o usa Descargar en una sola parte.',
    },
    {
      q: '¿Hay un límite de tamaño?',
      a: 'Hasta 100 MB para el archivo que abres, el mismo límite que la app Traceata. Se permite dividir en hasta 100 partes.',
    },
  ],

  og: {
    title: 'Dividir un GPX: un archivo por día o etapa, sin subir nada',
    description:
      'Suelta un archivo GPX, elige cómo cortarlo y descarga las partes una a una o en un ZIP. Todo ocurre en tu navegador.',
  },
  tool: {
    name: 'Divisor GPX de Traceata',
    requirements: 'Necesita un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Elige el archivo.', body: 'Suelta un archivo .gpx arriba o elige uno.' },
    {
      title: 'Elige cómo dividirlo.',
      body: 'Por día, en las paradas, en partes iguales o en los puntos que elijas en el mapa.',
    },
    {
      title: 'Revisa las partes.',
      body: 'Cada parte aparece con su distancia y su tiempo, y se dibuja en su propio color.',
    },
    { title: 'Descarga.', body: 'Una parte cada vez, o todas juntas en un ZIP.' },
  ],
  privacy: [
    'La herramienta lee tu archivo en tu navegador. Nunca se sube, se guarda ni se envía a ningún sitio.',
    'Tu archivo original no se modifica. Cada descarga es un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de teselas ve qué zona estás mirando, nunca tu archivo.',
  ],
  app: {
    heading: 'Un viaje, con todos sus días',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT y guarda cada viaje con sus fotos y notas en tu móvil. Sin cuenta.',
  },
  kicker: 'Divisor GPX gratis',
  heading: 'Divide un archivo GPX en días o etapas.',
  dek: 'Corta una grabación larga en un archivo por día, en las paradas largas, en partes iguales o donde tú elijas. El archivo se lee aquí, en tu navegador, y nunca sale de tu dispositivo.',
  toolLabel: 'Divisor GPX',
  howToHeading: 'Cómo dividir un archivo GPX',
  dropTitle: 'Suelta un archivo GPX para dividirlo',
  dropButton: 'Elegir un archivo GPX',
};

export default copy;
