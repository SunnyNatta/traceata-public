import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Combinar archivos GPX en línea, gratis y privado | Traceata',
  description:
    'Une varios archivos GPX en un solo track, por orden de hora y con los puntos de ruta. Gratis y en tu navegador: tus archivos nunca se suben.',

  faqs: [
    {
      q: '¿Mis archivos GPX se suben?',
      a: 'No. La herramienta lee tus archivos en tu navegador, en tu propio dispositivo. Nunca se suben, se guardan ni se envían a ningún lado, y no queda nada cuando cierras la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      /** Not translated: the merge tool links to this answer by its id. */
      id: 'why-do-two-of-my-files-overlap',
      q: '¿Por qué se superponen dos de mis archivos?',
      a: 'Por lo general, dos dispositivos grabaron el mismo recorrido, como un reloj y un celular, o se empezó una grabación antes de detener la anterior. Combinarlos funciona igual, pero el tramo superpuesto se dibuja dos veces. Si quieres el recorrido una sola vez, quita uno de los dos archivos de la lista.',
    },
    {
      q: '¿Al combinar se conservan la frecuencia cardiaca y otros datos?',
      a: 'Sí. Cada punto conserva su frecuencia cardiaca, cadencia, temperatura y demás extensiones exactamente como estaban escritas. Si dos archivos usan el mismo prefijo para extensiones distintas, se cambia el nombre del prefijo del archivo posterior para que los dos sigan siendo válidos.',
    },
    {
      q: '¿Qué pasa con los puntos de ruta?',
      a: 'Se conservan los puntos de ruta de todos los archivos, en el orden de la lista. Un punto de ruta con el mismo nombre que uno anterior, y a menos de 10 metros de él, cuenta como duplicado y se deja fuera. Todas las rutas planificadas se conservan.',
    },
    {
      q: '¿Cuántos archivos puedo combinar?',
      a: 'Hasta 50 archivos a la vez y 200 MB en total, con un máximo de 100 MB por archivo. Eso equivale a unos cuantos meses de recorridos diarios.',
    },
    {
      q: '¿Puedo combinar archivos GPX en iPhone?',
      a: 'Sí. Toca Elegir archivos GPX y elige varios archivos a la vez en Archivos, o elige uno y agrega los demás con Agregar archivos.',
    },
  ],

  og: {
    title: 'Combinar archivos GPX: todo el viaje en un track, sin subir nada',
    description: 'Suelta varios archivos GPX, revisa su orden y descarga un solo archivo. Todo pasa en tu navegador.',
  },
  tool: {
    name: 'Combinador de GPX de Traceata',
    requirements: 'Requiere un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Agrega los archivos.', body: 'Suéltalos todos arriba, o elígelos; puedes agregar más cuando quieras.' },
    {
      title: 'Revisa el orden.',
      body: 'Los archivos se ordenan por hora. Mueve un archivo hacia arriba o hacia abajo si hace falta.',
    },
    {
      title: 'Elige cómo unirlos.',
      body: 'Un track conserva los huecos entre archivos; una línea los une; tracks separados mantienen cada archivo aparte.',
    },
    {
      title: 'Aplica y descarga.',
      body: 'Revisa todo el viaje y luego usa Descargar GPX. Tus originales no cambian.',
    },
  ],
  privacy: [
    'La herramienta lee tus archivos en tu navegador. Nunca se suben, se guardan ni se envían a ningún lado.',
    'Tus archivos originales no cambian. Descargar GPX guarda un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de mosaicos ve qué área estás mirando, nunca tus archivos.',
  ],
  app: {
    heading: 'Todo el viaje en un solo lugar',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT como viajes que guardas en tu celular, con tus fotos en la ruta. Sin cuenta.',
  },
  kicker: 'Combinador de GPX gratis',
  heading: 'Combina archivos GPX en un solo viaje.',
  dek: 'Une una semana de tracks diarios, o un recorrido grabado en partes, en un solo archivo GPX. Tu navegador lee los archivos aquí mismo, y nunca salen de tu dispositivo.',
  toolLabel: 'Combinador de GPX',
  howToHeading: 'Cómo combinar archivos GPX',
  dropTitle: 'Suelta archivos GPX para combinarlos',
  dropButton: 'Elegir archivos GPX',
};

export default copy;
