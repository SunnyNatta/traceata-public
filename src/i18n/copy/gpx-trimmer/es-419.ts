import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'Recortar GPX: corta un track y oculta tu casa | Traceata',
  description:
    'Recorta el inicio y el final de un track GPX, oculta todo lo que está cerca de tu casa y quita las horas. Gratis, en tu navegador: nunca se sube.',
  faqs: [
    {
      q: '¿Mi archivo GPX se sube?',
      a: 'No. La herramienta lee tu archivo en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún lado, y no queda nada cuando cierras la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      q: '¿Conserva la frecuencia cardiaca y la cadencia?',
      a: 'Sí, a menos que actives Datos de sensores y dispositivo. La frecuencia cardiaca, la cadencia y las demás extensiones se quedan en cada punto que conservas, exactamente como estaban escritas.',
    },
    {
      q: '¿Por qué mi zona de privacidad no está justo alrededor de mi casa?',
      a: 'El centro de la zona se mueve un poco al azar, entre un cuarto y la mitad de su radio, para que el hueco en tu track no apunte directo a tu puerta. El mapa muestra el área que se va a ocultar.',
    },
    {
      q: '¿Puedo recortar una ruta planificada?',
      a: 'Todavía no. La herramienta recorta tracks grabados, y las rutas planificadas del archivo se conservan tal como están.',
    },
    {
      q: '¿Otras apps aceptarán el archivo recortado?',
      a: 'El archivo recortado es un archivo GPX 1.1 estándar, y conserva los espacios de nombres y las extensiones del original. No prometemos nada sobre cómo lo lee otro servicio.',
    },
    {
      q: '¿Qué tan grande puede ser el archivo?',
      a: 'Hasta 100 MB, el mismo límite que la app Traceata. Una caminata de un día se abre al instante; los archivos con semanas de puntos pueden tardar unos segundos en un celular.',
    },
  ],
  og: {
    title: 'Recortar GPX: corta un track y oculta dónde vives',
    description:
      'Suelta un archivo GPX, corta su inicio y su final, oculta tu casa y descarga una copia limpia. Todo pasa en tu navegador.',
  },
  tool: { name: 'Recortador de GPX de Traceata', requirements: 'Requiere un navegador con WebGL para el mapa' },
  steps: [
    { title: 'Elige el archivo.', body: 'Suelta un archivo .gpx arriba, o elige uno.' },
    {
      title: 'Elige qué conservar.',
      body: 'Mueve Conservar desde y hasta. El mapa muestra en dorado lo que se queda.',
    },
    {
      title: 'Oculta tus lugares.',
      body: 'Activa una zona de privacidad en el inicio o en el final. Se quita todo lo que está cerca, aunque el track vuelva a pasar por ahí más tarde.',
    },
    {
      title: 'Aplica y descarga.',
      body: 'Aplica el recorte, revisa las cifras y luego usa Descargar GPX. Tu archivo original no cambia.',
    },
  ],
  privacy: [
    'La herramienta lee tu archivo en tu navegador. Nunca se sube, se guarda ni se envía a ningún lado.',
    'Las zonas de privacidad se mueven un poco al azar, para que el hueco en tu track no apunte a su centro.',
    'Para dibujar el mapa, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de mosaicos ve qué área estás mirando, nunca tu archivo.',
  ],
  app: {
    heading: 'Graba viajes que se quedan privados',
    body: 'Traceata, nuestra app para iPhone, guarda cada viaje en tu dispositivo: sin cuenta, sin copia en la nube. Importa archivos GPX, KML y FIT, y tú eliges qué compartir.',
  },
  kicker: 'Recortador de GPX gratis',
  heading: 'Recorta un track GPX y oculta dónde vives.',
  dek: 'Corta el inicio y el final de un track, oculta todo lo que está cerca de tu casa y descarga un GPX limpio para compartir. Tu navegador lee el archivo aquí mismo, y nunca sale de tu dispositivo.',
  toolLabel: 'Recortador de GPX',
  howToHeading: 'Cómo recortar un archivo GPX',
  dropTitle: 'Suelta un archivo GPX para recortarlo',
  dropButton: 'Elegir un archivo GPX',
};

export default copy;
