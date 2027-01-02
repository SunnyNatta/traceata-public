import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Unir archivos GPX en línea, gratis y privado | Traceata',
  description:
    'Une varios archivos GPX en un solo track, ordenados por hora y con los puntos de ruta. Gratis y en tu navegador: tus archivos nunca se suben.',

  faqs: [
    {
      q: '¿Se suben mis archivos GPX?',
      a: 'No. La herramienta lee tus archivos en tu navegador, en tu propio dispositivo. Nunca se suben, se guardan ni se envían a ningún sitio, y no queda nada al cerrar la página. Lo único que descarga la página es el fondo del mapa, de OpenFreeMap.',
    },
    {
      /** Not translated: the merge tool links to this answer by its id. */
      id: 'why-do-two-of-my-files-overlap',
      q: '¿Por qué se solapan dos de mis archivos?',
      a: 'Normalmente es porque dos dispositivos grabaron la misma salida, como un reloj y un móvil, o porque una grabación empezó antes de que terminara la anterior. Se pueden unir igual, pero el tramo que se solapa se dibuja dos veces. Si quieres la salida una sola vez, quita uno de los dos archivos de la lista.',
    },
    {
      q: '¿Al unirlos se conservan la frecuencia cardiaca y otros datos?',
      a: 'Sí. Cada punto conserva su frecuencia cardiaca, cadencia, temperatura y demás extensiones exactamente como estaban escritas. Si dos archivos usan el mismo prefijo para extensiones distintas, se cambia el nombre del prefijo del archivo posterior para que los dos sigan siendo válidos.',
    },
    {
      q: '¿Qué pasa con los puntos de ruta?',
      a: 'Se conservan los puntos de ruta de todos los archivos, en el orden de la lista. Un punto de ruta con el mismo nombre que uno anterior, y a menos de 10 metros de él, cuenta como duplicado y se deja fuera. Se conservan todas las rutas planificadas.',
    },
    {
      q: '¿Cuántos archivos puedo unir?',
      a: 'Hasta 50 archivos a la vez y 200 MB en total, con un máximo de 100 MB por archivo. Eso son unos cuantos meses de salidas diarias.',
    },
    {
      q: '¿Puedo unir archivos GPX en iPhone?',
      a: 'Sí. Toca Elegir archivos GPX y selecciona varios archivos a la vez en Archivos, o elige uno y añade los demás con Añadir archivos.',
    },
  ],

  og: {
    title: 'Unir archivos GPX: todo el viaje en un track, sin subir nada',
    description: 'Suelta varios archivos GPX, revisa su orden y descarga un solo archivo. Todo ocurre en tu navegador.',
  },
  tool: {
    name: 'Unir GPX de Traceata',
    requirements: 'Necesita un navegador con WebGL para el mapa',
  },
  steps: [
    { title: 'Añade los archivos.', body: 'Suéltalos todos arriba o elígelos; puedes añadir más cuando quieras.' },
    {
      title: 'Revisa el orden.',
      body: 'Los archivos se ordenan por hora. Sube o baja un archivo si hace falta.',
    },
    {
      title: 'Elige cómo unirlos.',
      body: 'Un track mantiene los huecos entre archivos; una línea los une; tracks separados mantienen cada archivo aparte.',
    },
    {
      title: 'Aplica y descarga.',
      body: 'Revisa el viaje completo y usa Descargar GPX. Tus originales no se modifican.',
    },
  ],
  privacy: [
    'La herramienta lee tus archivos en tu navegador. Nunca se suben, se guardan ni se envían a ningún sitio.',
    'Tus archivos originales no se modifican. Descargar GPX guarda un archivo nuevo.',
    'Para dibujar el mapa, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a>. El servidor de teselas ve qué zona estás mirando, nunca tus archivos.',
  ],
  app: {
    heading: 'Todo el viaje en un solo sitio',
    body: 'Traceata, nuestra app para iPhone, importa archivos GPX, KML y FIT en viajes que guardas en tu móvil, con tus fotos en la ruta. Sin cuenta.',
  },
  kicker: 'Unir GPX gratis',
  heading: 'Une archivos GPX en un solo viaje.',
  dek: 'Junta una semana de tracks diarios, o una salida grabada por partes, en un solo archivo GPX. Los archivos se leen aquí, en tu navegador, y nunca salen de tu dispositivo.',
  toolLabel: 'Unir GPX',
  howToHeading: 'Cómo unir archivos GPX',
  dropTitle: 'Suelta archivos GPX para unirlos',
  dropButton: 'Elegir archivos GPX',
};

export default copy;
