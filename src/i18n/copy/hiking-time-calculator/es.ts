import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Calculadora de tiempo de senderismo con desnivel | Traceata',
  description:
    '¿Cuánto se tarda en caminar 5 millas (8 km)? Unas 1 h 37 min en llano y 2 h 7 min con 1000 ft de subida. Calcula tu ruta por distancia, desnivel y ritmo.',
  faqs: [
    {
      q: '¿Cuánto se tarda en caminar 5 millas (8 km)?',
      a: 'Unas 1 h 37 min en terreno llano a ritmo medio, y unas 2 h 7 min con 1000 ft (305 m) de subida, según la regla de Naismith y sin descansos. El terreno difícil, una mochila pesada o ir en grupo alargan el tiempo.',
    },
    {
      q: '¿Cuál es un ritmo medio de senderismo?',
      a: 'La regla de Naismith usa 5 km/h, o 3,1 mph, en llano. Eso son 12:00 por kilómetro o 19:19 por milla, antes de sumar tiempo por la subida y los descansos.',
      link: { href: '/pace-speed-converter/', label: 'Convierte tu ritmo de senderismo a km/h o mph' },
    },
    {
      q: '¿Qué es la regla de Naismith?',
      a: 'Una regla práctica de 1892: calcula una hora por cada 5 km en llano y añade una hora por cada 600 m de subida. Más tarde, Langmuir añadió correcciones para la bajada: un descenso suave ahorra algo de tiempo y uno empinado cuesta algo más.',
    },
    {
      q: '¿Qué es más preciso, Naismith o Tobler?',
      a: 'Calculan de forma distinta, así que los dos tiempos no coinciden. Naismith solo necesita la distancia y la subida total. Tobler calcula una velocidad para cada pendiente, así que con un GPX sigue las subidas y bajadas reales de la ruta, y suele ser el más cercano de los dos en un sendero largo y variado. Toma los dos como estimaciones.',
    },
    {
      q: '¿Cómo calculo la subida a partir de un mapa?',
      a: 'Suma cada tramo de subida de tu ruta, no solo la diferencia entre el inicio y el punto más alto. En un mapa, cuenta cada curva de nivel que cruzas subiendo. Una ruta que sube y baja todo el día tiene mucha más subida de lo que sugieren su punto más alto y el más bajo.',
    },
    {
      q: '¿Por qué un GPX da una subida distinta a la de mi mapa?',
      a: 'La altitud del GPS tiene ruido, y una grabación suma cada pequeña oscilación como subida. Igual que el visor GPX, la calculadora ignora los escalones de menos de 3 m, pero un archivo aún puede dar más o menos que un mapa. Compáralo con el mapa e introduce tu propia cifra si te fías más de ella.',
    },
    {
      q: '¿Sirve para el trail running?',
      a: 'No. Las dos reglas son para caminar. Un corredor recorre el mismo terreno mucho más rápido, y la subida le frena de otra manera, así que estos tiempos serían demasiado largos.',
    },
    {
      q: '¿Se sube mi GPX?',
      a: 'No. El archivo se lee en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún sitio, y al cerrar la página se borra.',
    },
  ],
  og: {
    title: '¿Cuánto durará esta ruta?',
    description:
      'Introduce la distancia y la subida, o suelta un GPX de la ruta, y mira tu tiempo a pie, con descansos, y a qué hora volverás.',
  },
  toolName: 'Calculadora de tiempo de senderismo de Traceata',
  steps: [
    {
      title: 'La regla de Naismith.',
      body: '5 km por hora en llano, más una hora por cada 600 m de subida.',
    },
    {
      title: 'Las correcciones de Langmuir.',
      body: 'Los descensos suaves son algo más rápidos y los empinados, más lentos.',
    },
    {
      title: 'La función de Tobler.',
      body: 'Una velocidad a pie para cada pendiente, la más rápida en una ligera bajada.',
    },
    { title: 'Tu ritmo y tus descansos.', body: 'Ajústalo a cómo caminas y a cada cuánto paras.' },
  ],
  privacy: [
    'La calculadora funciona en tu navegador. Un archivo GPX que sueltes se lee en tu dispositivo y nunca se sube.',
  ],
  app: {
    heading: 'Guarda la ruta, no solo el plan',
    body: 'Traceata, nuestra app para iPhone, graba tu ruta en el móvil con la distancia, el tiempo y el desnivel, y coloca tus fotos en el recorrido. Sin cuenta.',
  },
  kicker: 'Calculadora de tiempo de senderismo gratis',
  heading: 'Calculadora de tiempo de senderismo: ¿cuánto durará esta ruta?',
  dek: 'Introduce la distancia en millas o kilómetros y la subida, o suelta un GPX de la ruta, y mira tu tiempo a pie, con descansos, y a qué hora volverás.',
  toolLabel: 'Calculadora de tiempo de senderismo',
  howToHeading: 'Cómo se calcula el tiempo de la ruta',
  tables: {
    miles: {
      heading: '¿Cuánto se tarda en caminar de 2 a 12 millas?',
      caption: 'Tiempo a pie según Naismith en millas y pies, ritmo medio, sin descansos',
      /** A column heading; {n} is a climb in feet. */
      climb: '{n} ft de subida',
    },
    km: {
      heading: 'Tiempos de Naismith en kilómetros',
      caption: 'Tiempo a pie según Naismith, ritmo medio, sin descansos',
      /** A column heading; {n} is a climb in metres. */
      climb: '{n} m de subida',
      note: '1 km = 0,62 mi; 100 m = 328 ft.',
    },
    distance: 'Distancia',
  },
  /** The calculator's markup (HikingTime.astro). */
  tool: {
    noScript:
      'La calculadora necesita JavaScript. Las tablas de abajo muestran los tiempos de Naismith para rutas habituales.',
    formLabel: 'Tu ruta',
    hikeHeading: 'Tu ruta',
    distance: 'Distancia',
    climb: 'Subida total',
    descent: 'Bajada total',
    descentHint: 'Igual que la subida salvo que la cambies (la mayoría de las rutas terminan donde empiezan).',
    steepness: {
      label: 'Pendiente de la bajada',
      gentle: 'Suave (5–12°)',
      steep: 'Empinada (más de 12°)',
      mixed: 'Mixta',
    },
    gpxHeading: 'O usa un archivo GPX',
    dropTitle: 'Suelta un GPX de la ruta',
    paceHeading: 'Ritmo y descansos',
    pace: {
      label: 'Ritmo',
      relaxed: 'Tranquilo',
      average: 'Medio',
      fit: 'En forma',
      hint: 'Medio son los 5 km/h de Naismith en llano.',
    },
    breaks: {
      label: 'Descansos',
      none: 'Ninguno',
      /** {n} is minutes. */
      every: '{n} min cada hora',
    },
    lunch: {
      label: 'Parada para comer',
      none: 'Ninguna',
      /** {n} is minutes. */
      minutes: '{n} min',
    },
    start: 'Hora de salida',
    resultsHeading: 'Tu tiempo',
    methods: {
      naismith: { name: 'Regla de Naismith', note: 'con las correcciones de Langmuir' },
      tobler: { name: 'Función de Tobler', note: 'pendiente a pendiente' },
    },
    rows: { moving: 'Tiempo en marcha', total: 'Con descansos', back: 'De vuelta a las' },
    caveat:
      'Estimaciones para un adulto en forma en un buen camino. El terreno difícil, la nieve, el calor, las mochilas pesadas y los grupos tardan más. Consulta el tiempo y las horas de luz antes de salir.',
    daylight: 'Consultar las horas de luz',
  },
};

export default copy;
