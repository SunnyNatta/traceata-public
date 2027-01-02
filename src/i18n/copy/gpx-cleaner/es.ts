import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Limpiar GPX: quita saltos del GPS y reduce puntos | Traceata',
  description:
    'Quita los saltos del GPS y los grupos de puntos de las paradas de un track GPX y redúcelo a 500, 2000 o 10 000 puntos. Gratis y sin subir nada.',

  faqs: [
    {
      q: '¿Se sube mi archivo?',
      a: 'No. La herramienta lee tu archivo en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún sitio, y no queda nada al cerrar la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Por qué mi track tiene saltos?',
      a: 'La señal GPS puede rebotar en edificios, túneles y paredes de cañones, y un solo punto acaba a cientos de metros de donde estabas. El track salta hacia fuera y vuelve de golpe. Los saltos suman distancia que nunca recorriste y una velocidad máxima que nunca alcanzaste.',
    },
    {
      q: '¿Cambiará la distancia al limpiarlo?',
      a: 'Normalmente queda algo más corta, y mucho más corta si había saltos. La tabla Antes y después muestra los puntos, la distancia, la velocidad máxima y el desnivel de las dos versiones, y marca cada cifra que cambia más de un 1 %.',
    },
    {
      q: '¿Cuántos puntos admite mi GPS?',
      a: 'Depende del dispositivo. Busca en su manual o en su página de soporte el máximo de puntos por track y elige un límite igual o inferior. La herramienta conserva las curvas importantes y siempre mantiene el inicio y el final de cada segmento, así que la forma de la ruta se mantiene.',
    },
    {
      q: '¿Conserva los datos de frecuencia cardiaca?',
      a: 'Sí, en cada punto que conserva. Un punto que se elimina se lleva su propia frecuencia cardiaca, cadencia y demás datos de sensores, y los puntos que se quedan no cambian. Los puntos de ruta y las rutas planificadas nunca se tocan.',
    },
    {
      q: '¿Puede completar la altitud que falta?',
      a: 'No. Para eso haría falta un servicio de altitud, lo que supone enviar tu track al servidor de otro. La herramienta solo elimina puntos; nunca añade ni modifica datos.',
    },
  ],

  og: {
    title: 'Limpiar GPX: quita saltos del GPS y reduce puntos, sin subir nada',
    description:
      'Suelta un archivo GPX, mira los saltos y los grupos de paradas que quitaría y descarga un track más limpio. Todo ocurre en tu navegador.',
  },
  tool: {
    name: 'Limpiador GPX de Traceata',
    requirements: 'Necesita un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Elige el archivo.', body: 'Suelta un archivo .gpx arriba o elige uno.' },
    { title: 'Revisa qué se quita.', body: 'Los saltos aparecen como puntos rojos en el mapa.' },
    { title: 'Reduce si hace falta.', body: 'Elige un límite de puntos para GPS antiguos o sitios web.' },
    { title: 'Aplica y descarga.', body: 'Puedes deshacerlo si cambias de idea.' },
  ],
  privacy: [
    'La herramienta lee tu archivo en tu navegador. Nunca se sube, se guarda ni se envía a ningún sitio.',
    'Tu archivo original no se modifica. Descargar guarda un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de teselas ve qué zona estás mirando, nunca tu archivo.',
  ],
  app: {
    heading: 'Tracks que salen bien desde el principio',
    body: 'Traceata, nuestra app para iPhone, graba tus viajes en tu móvil y los guarda allí, con tus fotos y notas. También importa archivos GPX, KML y FIT.',
  },
  kicker: 'Limpiador GPX gratis',
  heading: 'Limpia un track GPX.',
  dek: 'Quita los saltos del GPS y el lío de puntos de las paradas largas, y deja el track en los puntos que admite tu dispositivo. Tu archivo se lee aquí, en tu navegador, y nunca sale de tu dispositivo.',
  toolLabel: 'Limpiador GPX',
  howToHeading: 'Cómo limpiar un archivo GPX',
  dropTitle: 'Suelta un archivo GPX para limpiarlo',
  dropButton: 'Elegir un archivo GPX',
  reference: {
    heading: 'Qué hace cada regla',
    intro:
      'Las reglas se aplican en este orden. Cada una indica cuántos puntos quita, y la tabla muestra las cifras de antes y de después.',
    rows: [
      {
        label: 'Quitar saltos del GPS',
        body: 'Un punto es un salto cuando el track va hasta él y vuelve mucho más rápido de lo que permite tu actividad (30 km/h a pie, 120 km/h en bici, 300 km/h en coche, 1000 km/h en barco, nieve o aire) o, si no hay horas, cuando está a más de 50 m de sus dos vecinos y mucho más lejos de lo que ellos están entre sí. El primer o el último punto solo se quitan cuando están a más de 500 m del resto del track.',
      },
      {
        label: 'Fusionar grupos de paradas',
        body: 'Una serie de puntos que se queda a menos de 5, 10 o 25 m de donde empezó durante al menos un minuto (o cinco puntos, si no hay horas) conserva solo su primer y su último punto, así la duración de la parada se queda en el archivo.',
      },
      {
        label: 'Quitar puntos duplicados',
        body: 'Un punto en el mismo lugar, y a la misma hora, que el anterior.',
      },
      {
        label: 'Reducir a un máximo de',
        body: 'Quita los puntos que menos importan para la forma hasta que el track cabe en el límite que elijas. El inicio y el final de cada segmento se quedan. La pista indica lo ancha que tiene que ser una curva para sobrevivir.',
      },
    ],
  },
};

export default copy;
