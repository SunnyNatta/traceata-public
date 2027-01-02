import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Limpiar GPX: corrige saltos del GPS y reduce puntos | Traceata',
  description:
    'Quita los saltos del GPS y los grupos de puntos de las paradas de un track GPX, y redúcelo a 500, 2,000 o 10,000 puntos. Gratis y sin subir nada.',

  faqs: [
    {
      q: '¿Mi archivo se sube?',
      a: 'No. La herramienta lee tu archivo en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún lado, y no queda nada cuando cierras la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Por qué mi track tiene saltos?',
      a: 'La señal del GPS puede rebotar en edificios, túneles y paredes de cañones, así que un solo punto cae a cientos de metros de donde estabas. El track salta hacia afuera y regresa de inmediato. Los saltos suman distancia que nunca recorriste y una velocidad máxima que nunca alcanzaste.',
    },
    {
      q: '¿Limpiar cambiará mi distancia?',
      a: 'Por lo general queda un poco más corta, y mucho más corta cuando había saltos. La tabla Antes y después muestra los puntos, la distancia, la velocidad máxima y el desnivel de las dos versiones, y marca cada cifra que cambia más de un 1 por ciento.',
    },
    {
      q: '¿Cuántos puntos acepta mi GPS?',
      a: 'Depende del dispositivo. Busca en su manual o en su página de soporte el máximo de puntos en un track, y elige un límite igual o menor. La herramienta conserva las curvas que importan y siempre conserva el inicio y el final de cada segmento, así que la forma de la ruta se mantiene.',
    },
    {
      q: '¿Conserva los datos de frecuencia cardiaca?',
      a: 'Sí, en cada punto que conserva. Un punto que se quita se lleva su propia frecuencia cardiaca, cadencia y demás datos de sensores, y los puntos que se quedan no cambian. Los puntos de ruta y las rutas planificadas nunca se tocan.',
    },
    {
      q: '¿Puede completar la elevación que falta?',
      a: 'No. Eso necesitaría un servicio de elevación, lo que significa enviar tu track al servidor de alguien más. La herramienta solo quita puntos; nunca agrega ni cambia datos.',
    },
  ],

  og: {
    title: 'Limpiar GPX: quita saltos del GPS y reduce puntos, sin subir nada',
    description:
      'Suelta un archivo GPX, mira los saltos y los grupos de paradas que se quitarían, y descarga un track más limpio. Todo pasa en tu navegador.',
  },
  tool: {
    name: 'Limpiador de GPX de Traceata',
    requirements: 'Requiere un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Elige el archivo.', body: 'Suelta un archivo .gpx arriba, o elige uno.' },
    { title: 'Revisa qué se quita.', body: 'Los saltos aparecen como puntos rojos en el mapa.' },
    { title: 'Reduce si hace falta.', body: 'Elige un límite de puntos para GPS antiguos o sitios web.' },
    { title: 'Aplica y descarga.', body: 'Puedes deshacer si cambias de opinión.' },
  ],
  privacy: [
    'La herramienta lee tu archivo en tu navegador. Nunca se sube, se guarda ni se envía a ningún lado.',
    'Tu archivo original no cambia. Descargar guarda un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de mosaicos ve qué área estás mirando, nunca tu archivo.',
  ],
  app: {
    heading: 'Tracks que se ven bien desde el principio',
    body: 'Traceata, nuestra app para iPhone, graba tus viajes en tu celular y los guarda ahí, con tus fotos y notas. También importa archivos GPX, KML y FIT.',
  },
  kicker: 'Limpiador de GPX gratis',
  heading: 'Limpia un track GPX.',
  dek: 'Quita los saltos del GPS y el enredo de puntos de las paradas largas, y reduce el track a los puntos que acepta tu dispositivo. Tu navegador lee el archivo aquí mismo, y nunca sale de tu dispositivo.',
  toolLabel: 'Limpiador de GPX',
  howToHeading: 'Cómo limpiar un archivo GPX',
  dropTitle: 'Suelta un archivo GPX para limpiarlo',
  dropButton: 'Elegir un archivo GPX',
  reference: {
    heading: 'Qué hace cada regla',
    intro:
      'Las reglas se aplican en este orden. Cada una muestra cuántos puntos quita, y la tabla muestra las cifras de antes y después.',
    rows: [
      {
        label: 'Quitar saltos del GPS',
        body: 'Un punto es un salto cuando el track va hacia él y se aleja otra vez mucho más rápido de lo que permite tu actividad (30 km/h a pie, 120 km/h en bici, 300 km/h en auto, 1,000 km/h en barco, nieve o aire), o, sin horas, cuando está a más de 50 m de sus dos vecinos y mucho más lejos de lo que ellos están entre sí. El primer o el último punto solo se quita cuando está a más de 500 m del resto del track.',
      },
      {
        label: 'Unir grupos de paradas',
        body: 'Una serie de puntos que se queda a menos de 5, 10 o 25 m de donde empezó durante al menos un minuto (o cinco puntos, sin horas) conserva solo su primer y su último punto, así la duración de la parada se queda en el archivo.',
      },
      {
        label: 'Quitar puntos duplicados',
        body: 'Un punto en el mismo lugar, y a la misma hora, que el anterior.',
      },
      {
        label: 'Reducir a un máximo de',
        body: 'Descarta los puntos que menos importan para la forma, hasta que el track quepa en el límite que eliges. El inicio y el final de cada segmento se quedan. La pista indica qué tan amplia tiene que ser una curva para conservarse.',
      },
    ],
  },
};

export default copy;
