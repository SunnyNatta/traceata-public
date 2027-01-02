import type { HikingTimeCalculatorCopy } from './en';

// The hiking time calculator page (src/pages/[...lang]/hiking-time-calculator.astro) and its tool's markup
// (src/components/tools/HikingTime.astro). Words the script shows are in src/i18n/ui/hiking.
const copy: HikingTimeCalculatorCopy = {
  title: 'Calculadora de tiempo de caminata, con desnivel | Traceata',
  description:
    '¿Cuánto se tarda en caminar 5 millas? Unas 1 h 37 min en plano, 2 h 7 min con 1,000 ft de desnivel. Calcula tu caminata por distancia, desnivel y ritmo.',
  faqs: [
    {
      q: '¿Cuánto se tarda en caminar 5 millas?',
      a: 'Alrededor de 1 h 37 min en terreno plano a un ritmo promedio, y alrededor de 2 h 7 min con 1,000 ft de desnivel positivo, según la regla de Naismith y sin descansos. El terreno difícil, una mochila pesada o un grupo tardan más.',
    },
    {
      q: '¿Cuál es el ritmo promedio de caminata?',
      a: 'La regla de Naismith usa 5 km/h, o 3.1 mph, en plano. Eso es 12:00 por kilómetro o 19:19 por milla, antes de sumar el tiempo del desnivel y los descansos.',
      link: { href: '/pace-speed-converter/', label: 'Convierte tu ritmo de caminata a km/h o mph' },
    },
    {
      q: '¿Qué es la regla de Naismith?',
      a: 'Una regla práctica de 1892: calcula una hora por cada 5 km en plano, y suma una hora por cada 600 m de desnivel positivo. Más tarde, Langmuir agregó correcciones para la bajada: un descenso suave ahorra un poco de tiempo y uno empinado cuesta algo más.',
    },
    {
      q: '¿Cuál es más precisa, Naismith o Tobler?',
      a: 'Calculan de maneras distintas, así que los dos tiempos no coinciden. Naismith solo necesita la distancia y el desnivel positivo total. Tobler calcula una velocidad para cada pendiente, así que con un GPX sigue las subidas y bajadas reales de la ruta, y suele ser la más cercana de las dos en un sendero largo y variado. Toma las dos como estimaciones.',
    },
    {
      q: '¿Cómo cuento el desnivel en un mapa?',
      a: 'Suma cada tramo de subida a lo largo de tu ruta, no solo la diferencia entre el inicio y el punto más alto. En un mapa, cuenta cada curva de nivel que cruzas al subir. Una ruta que sube y baja todo el día tiene mucho más desnivel del que sugieren su punto más alto y su punto más bajo.',
    },
    {
      q: '¿Por qué un GPX da un desnivel distinto al de mi mapa?',
      a: 'La elevación del GPS tiene ruido, y una grabación suma cada pequeña oscilación como desnivel. Igual que el visor de GPX, la calculadora ignora los escalones de menos de 3 m, pero un archivo todavía puede dar más o menos que un mapa. Compáralo con el mapa, y escribe tu propio número si confías más en él.',
    },
    {
      q: '¿Sirve para carreras de montaña?',
      a: 'No. Las dos reglas son para caminar. Un corredor recorre el mismo terreno mucho más rápido, y el desnivel lo frena de otra manera, así que estos tiempos serían demasiado largos.',
    },
    {
      q: '¿Mi GPX se sube?',
      a: 'No. El archivo se lee en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún lado, y al cerrar la página se borra.',
    },
  ],
  og: {
    title: '¿Cuánto vas a tardar en esta caminata?',
    description:
      'Escribe la distancia y el desnivel, o suelta un GPX de la ruta, y mira tu tiempo de caminata, con descansos incluidos, y a qué hora vas a volver.',
  },
  toolName: 'Calculadora de tiempo de caminata de Traceata',
  steps: [
    {
      title: 'La regla de Naismith.',
      body: '5 km por hora en plano, más una hora por cada 600 m de desnivel positivo.',
    },
    {
      title: 'Las correcciones de Langmuir.',
      body: 'Los descensos suaves son un poco más rápidos; los empinados, más lentos.',
    },
    {
      title: 'La función de Tobler.',
      body: 'Una velocidad de caminata para cada pendiente, más rápida en una bajada ligera.',
    },
    { title: 'Tu ritmo y tus descansos.', body: 'Ajusta según cómo caminas y qué tan seguido te detienes.' },
  ],
  privacy: [
    'La calculadora funciona en tu navegador. Un archivo GPX que sueltes se lee en tu dispositivo y nunca se sube.',
  ],
  app: {
    heading: 'Guarda la caminata, no solo el plan',
    body: 'Traceata, nuestra app para iPhone, graba tu caminata en tu celular con la distancia, el tiempo y el desnivel, y coloca tus fotos en la ruta. Sin cuenta.',
  },
  kicker: 'Calculadora de tiempo de caminata gratis',
  heading: 'Calculadora de tiempo de caminata: ¿cuánto vas a tardar?',
  dek: 'Escribe la distancia en millas o kilómetros y el desnivel, o suelta un GPX de la ruta, y mira tu tiempo de caminata, con descansos incluidos, y a qué hora vas a volver.',
  toolLabel: 'Calculadora de tiempo de caminata',
  howToHeading: 'Cómo se calcula el tiempo de caminata',
  tables: {
    miles: {
      heading: '¿Cuánto se tarda en caminar de 2 a 12 millas?',
      caption: 'Tiempo de caminata según Naismith en millas y pies, ritmo promedio, sin descansos',
      /** A column heading; {n} is a climb in feet. */
      climb: '{n} ft de desnivel',
    },
    km: {
      heading: 'Tiempos de Naismith en kilómetros',
      caption: 'Tiempo de caminata según Naismith, ritmo promedio, sin descansos',
      /** A column heading; {n} is a climb in metres. */
      climb: '{n} m de desnivel',
      note: '1 km = 0.62 mi, 100 m = 328 ft.',
    },
    distance: 'Distancia',
  },
  /** The calculator's markup (HikingTime.astro). */
  tool: {
    noScript:
      'La calculadora necesita JavaScript. Las tablas de abajo muestran los tiempos de Naismith para caminatas comunes.',
    formLabel: 'Tu caminata',
    hikeHeading: 'Tu caminata',
    distance: 'Distancia',
    climb: 'Desnivel positivo total',
    descent: 'Desnivel negativo total',
    descentHint:
      'Igual que el desnivel positivo, a menos que lo cambies (la mayoría de las caminatas terminan donde empiezan).',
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
      average: 'Promedio',
      fit: 'En forma',
      hint: 'Promedio son los 5 km/h de Naismith en plano.',
    },
    breaks: {
      label: 'Descansos',
      none: 'Ninguno',
      /** {n} is minutes. */
      every: '{n} min cada hora',
    },
    lunch: {
      label: 'Descanso para comer',
      none: 'Ninguno',
      /** {n} is minutes. */
      minutes: '{n} min',
    },
    start: 'Hora de salida',
    resultsHeading: 'Tu tiempo',
    methods: {
      naismith: { name: 'Regla de Naismith', note: 'con las correcciones de Langmuir' },
      tobler: { name: 'Función de Tobler', note: 'pendiente por pendiente' },
    },
    rows: { moving: 'Tiempo en movimiento', total: 'Con descansos', back: 'De vuelta a las' },
    caveat:
      'Estimaciones para un adulto en forma en un buen sendero. El terreno difícil, la nieve, el calor, las mochilas pesadas y los grupos tardan más. Revisa el clima y la luz del día antes de salir.',
    daylight: 'Revisa la luz del día',
  },
};

export default copy;
