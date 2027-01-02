import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Calculadora de amanecer, atardecer y horas de luz | Traceata',
  description:
    'Amanecer, atardecer, crepúsculo y hora dorada para cualquier lugar y fecha, y si volverás antes de que anochezca. Calculado en tu dispositivo.',
  faqs: [
    {
      q: '¿Qué es el crepúsculo civil?',
      a: 'El rato justo antes del amanecer y justo después del atardecer en que el sol está a menos de 6° bajo el horizonte. Hay luz suficiente para caminar o ir en bici sin linterna. A su inicio lo llamamos «primera luz» y a su final, «última luz», y la última luz es la que usa la comprobación «de vuelta antes de que anochezca».',
    },
    {
      q: '¿Qué diferencia hay entre la hora dorada y la hora azul?',
      a: 'La hora dorada es cuando el sol está bajo, entre 4° bajo el horizonte y 6° sobre él, y la luz es cálida y suave. La hora azul llega justo antes por la mañana y justo después por la tarde, con el sol entre 6° y 4° bajo el horizonte, cuando el cielo se vuelve de un azul intenso.',
    },
    {
      q: '¿Por qué tengo que elegir una zona horaria?',
      a: 'Un navegador no puede saber la zona horaria de un lugar a partir de sus coordenadas sin un gran mapa de las fronteras de las zonas, que esta página no lleva. Por eso muestra las horas en la zona que eliges: de forma predeterminada, la de tu dispositivo; cualquier zona de la lista; o el desfase que indique un archivo GPX. Elige la zona del lugar al que vas. Si la zona parece lejos del lugar, la página te lo pregunta.',
    },
    {
      q: '¿Qué precisión tienen las horas?',
      a: 'Menos de un minuto de diferencia con la NOAA Solar Calculator hasta los 65° norte o sur, y unos cinco minutos hasta los 72°, donde la luz que se curva cerca del horizonte hace que el momento exacto sea incierto. Son para un horizonte plano y despejado: las montañas y los valles tapan el sol bajo, así que en un valle el sol se pone antes y la última luz llega antes de lo que se muestra.',
    },
    {
      q: '¿Se envía mi ubicación a algún sitio?',
      a: 'No. Las horas se calculan en tu navegador y no se consulta ningún servicio. Si pulsas «Usar mi ubicación», tu navegador la lee y la guarda en tu dispositivo; si pulsas «Elegir en un mapa», tu navegador carga teselas de mapa de OpenFreeMap, que ve la zona que miras pero no tus coordenadas. No se guarda nada.',
    },
    {
      q: '¿Qué pasa cerca de los polos?',
      a: 'En verano el sol puede quedarse arriba todo el día (el sol de medianoche) y en invierno puede quedarse abajo todo el día (la noche polar). Entonces la página lo indica, muestra 24 h o 0 h como duración del día y sigue mostrando el crepúsculo que sí haya. Cada hora que no se da aparece como «No ocurre este día».',
    },
  ],
  og: {
    title: '¿Volverás antes de que anochezca?',
    description:
      'Elige un lugar y una fecha para ver el amanecer, el atardecer, el crepúsculo y la hora dorada, y compara tu plan con la última luz.',
  },
  toolName: 'Calculadora de horas de luz de Traceata',
  steps: [
    {
      title: 'Elige el lugar.',
      body: 'Escribe las coordenadas, elígelo en el mapa, usa tu ubicación o suelta un GPX.',
    },
    {
      title: 'Elige la fecha y la zona horaria.',
      body: 'Las horas se muestran en la zona que eliges: la zona del lugar al que vas.',
    },
    {
      title: 'Lee la luz.',
      body: 'La última luz es el final del crepúsculo civil: después necesitas linterna.',
    },
    { title: 'Revisa tu plan.', body: 'Introduce la hora de salida y cuánto tiempo estarás fuera.' },
  ],
  privacy: [
    'Las horas del sol se calculan en tu navegador; no se consulta ningún servicio. Tu ubicación, si la compartes, se queda en tu dispositivo. El mapa está desactivado hasta que lo abres; entonces tu navegador carga teselas de OpenFreeMap.',
  ],
  app: {
    heading: 'Guarda el día que planeaste',
    body: 'Traceata, nuestra app para iPhone, graba tu viaje en el móvil con su ruta, sus horas y sus fotos, y lo guarda allí. Sin cuenta.',
  },
  kicker: 'Calculadora de horas de luz gratis',
  heading: '¿Volverás antes de que anochezca?',
  dek: 'Elige un lugar y una fecha para ver el amanecer, el atardecer, el crepúsculo y la hora dorada, y compara tu plan con la última luz. Todo se calcula en tu dispositivo.',
  toolLabel: 'Calculadora de horas de luz',
  howToHeading: 'Cómo planificar con las horas de luz',
  table: {
    heading: 'Cuánto dura el día a lo largo del año',
    label: 'Duración del día por mes y latitud',
    caption:
      'Duración del día el 21 de cada mes, hemisferio norte. En el sur, intercambia los meses: junio ↔ diciembre.',
    month: 'Mes',
    /** A column heading; {n} is a latitude in degrees north. */
    latitude: '{n}° N',
    note: 'Calculado para el día 21 en el meridiano de Greenwich.',
    hiking: 'Calcula cuánto dura una ruta a pie',
  },
  /** The calculator's markup (Daylight.astro). */
  tool: {
    noScript:
      'La calculadora necesita JavaScript. La tabla de abajo muestra cuánto dura el día a lo largo del año en varias latitudes.',
    formLabel: 'Lugar, día y zona horaria',
    placeHeading: 'Lugar',
    lat: {
      label: 'Latitud',
      placeholder: 'p. ej. 48,8584 N',
      hint: 'Grados norte (N) o sur (S), de -90 a 90.',
    },
    lon: {
      label: 'Longitud',
      placeholder: 'p. ej. 2,2945 E',
      hint: 'Grados este (E) u oeste (W), de -180 a 180.',
    },
    useLocation: 'Usar mi ubicación',
    pickOnMap: 'Elegir en un mapa',
    mapTiles: 'Carga teselas de mapa de OpenFreeMap.',
    dropTitle: 'Suelta un GPX para usar su inicio',
    dayHeading: 'Día y zona horaria',
    date: 'Fecha',
    zone: 'Zona horaria',
    zoneHint: 'Las horas se muestran en esta zona. Elige la zona del lugar al que vas.',
    resultsHeading: 'Horas de luz',
    rows: {
      civil: 'Crepúsculo civil',
      sunrise: 'Amanecer',
      sunset: 'Atardecer',
      length: 'Duración del día',
      noon: 'Mediodía solar',
      golden: 'Hora dorada',
      blue: 'Hora azul',
      nautical: 'Crepúsculo náutico (12° bajo el horizonte)',
      astronomical: 'Crepúsculo astronómico (18° bajo el horizonte)',
    },
    civilNote:
      'El crepúsculo civil es cuando el sol está hasta 6° bajo el horizonte: hay luz suficiente para caminar sin linterna.',
    moreTwilight: 'Más horas de crepúsculo',
    backHeading: '¿Volveré antes de que anochezca?',
    start: 'Hora de salida',
    duration: { label: 'Duración', placeholder: 'p. ej. 5:30', hint: 'Horas y minutos, como 5:30.' },
    hiking: 'Calcula el tiempo de tu ruta a pie',
    year: {
      heading: 'Amanecer y atardecer a lo largo del año',
      date: 'Fecha',
      sunrise: 'Amanecer',
      sunset: 'Atardecer',
      length: 'Duración del día',
    },
    map: {
      label: 'Elige el lugar en un mapa',
      note: 'Pulsa el mapa para elegir el lugar. Los campos de arriba funcionan con el teclado.',
      done: 'Hecho',
      mapLabel: 'Mapa para elegir el lugar',
      unavailable: 'El mapa no se puede mostrar en este navegador. Escribe las coordenadas.',
    },
  },
};

export default copy;
