import type { MotorcycleFuelRangeCalculatorCopy } from './en';

// The fuel range calculator page (src/pages/[...lang]/motorcycle-fuel-range-calculator.astro) and its tool's markup
// (src/components/tools/FuelRange.astro). Words the script also shows are in src/i18n/ui/fuel.
const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Calculadora de autonomía de combustible para moto | Traceata',
  description:
    '¿Hasta dónde te lleva el tanque? Calcula la autonomía de tu moto y dónde cargar combustible en una ruta GPX. Litros, galones, mpg y L/100 km.',
  faqs: [
    {
      q: '¿Cuánta reserva debo guardar?',
      a: 'Depende de la zona por donde andes. En zonas con mucho movimiento basta una reserva pequeña, porque nunca hay una gasolinera lejos. En zonas despobladas, en los puertos altos de los Alpes o en una costa larga sin ferris, guarda más: aquí el punto de partida es 15 %, y muchos motociclistas dejan la reserva para emergencias y planean cargar antes de tocarla.',
    },
    {
      q: '¿Cómo sé cuál es mi consumo real?',
      a: 'Llena el tanque, maneja y luego vuelve a llenarlo. Divide los litros que cargaste entre la distancia que recorriste, y multiplica por 100 para obtener L/100 km. Hazlo durante varios tanques y en el tipo de camino que piensas recorrer, porque la ciudad, la autopista y la montaña son muy distintas.',
    },
    {
      q: '¿Por qué mi autonomía es menor que la del manual?',
      a: 'Los fabricantes miden el consumo a velocidades constantes y moderadas, con un piloto ligero y sin equipaje. La velocidad, el viento en contra, un pasajero, el equipaje, el frío y las subidas aumentan el consumo. Agrega un margen por manejo exigente en la calculadora para ver el efecto.',
    },
    {
      q: '¿Sabe dónde hay gasolineras?',
      a: 'No. Calcula el punto de tu ruta donde el tanque llega a la reserva, y te dice que cargues en la última gasolinera antes de ese punto. Busca las gasolineras en tu mapa, y planea una parada antes donde la siguiente quede lejos.',
    },
    {
      q: '¿Mi GPX se sube?',
      a: 'No. El archivo se lee en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún lado, y al cerrar la página se borra.',
    },
    {
      q: '¿Sirve para autos y camionetas?',
      a: 'Sí. La cuenta es la misma: el combustible utilizable dividido entre el consumo. La página está escrita para motociclistas, pero las cifras sirven para cualquier vehículo con un tanque de entre 1 y 60 litros.',
    },
  ],
  og: {
    title: '¿Hasta dónde te lleva este tanque?',
    description:
      'Escribe tu tanque, tu consumo y tu reserva para ver tu autonomía, y suelta un GPX de tu ruta para ver dónde tienes que cargar combustible.',
  },
  toolName: 'Calculadora de autonomía de combustible de Traceata',
  steps: [
    { title: 'Combustible utilizable.', body: 'El tanque menos la reserva que guardas.' },
    { title: 'Consumo real.', body: 'Tu promedio, más un margen por manejo exigente.' },
    { title: 'Autonomía.', body: 'El combustible utilizable dividido entre el consumo.' },
    { title: 'Paradas para cargar.', body: 'Dónde llega el tanque a la reserva a lo largo de tu ruta.' },
  ],
  privacy: [
    'La calculadora funciona en tu navegador. Un GPX que sueltes se lee en tu dispositivo y nunca se sube. El mapa carga mosaicos de OpenFreeMap; el servidor de mosaicos ve el área, nunca tu archivo de ruta.',
  ],
  app: {
    heading: 'Recórrela y luego guárdala',
    body: 'Traceata, nuestra app para iPhone, graba tus recorridos en tu celular con la velocidad, la distancia y tus fotos en la ruta, y los convierte en videos cortos. Sin cuenta.',
  },
  kicker: 'Calculadora de autonomía gratis',
  heading: '¿Hasta dónde te lleva este tanque?',
  dek: 'Escribe tu tanque, tu consumo y tu reserva para ver tu autonomía, y suelta un GPX de tu ruta para ver dónde tienes que cargar combustible.',
  toolLabel: 'Calculadora de autonomía de combustible',
  howToHeading: 'Cómo se calcula la autonomía',
  table: {
    heading: 'Autonomía de tanques comunes',
    /** {pct} is the reserve kept, in percent. */
    caption: 'Autonomía con el tanque lleno, guardando {pct} % de reserva, redondeada a 5 km',
    tank: 'Tanque',
    note: '1 gal EE. UU. = 3.79 L, 1 gal imperial = 4.55 L, 100 km = 62 mi.',
  },
  /** The calculator's markup (FuelRange.astro). */
  tool: {
    noScript:
      'La calculadora necesita JavaScript. La tabla de abajo muestra la autonomía de tanques y consumos comunes.',
    formLabel: 'Tu moto y tu ruta',
    bikeHeading: 'Tu moto',
    tank: 'Tamaño del tanque',
    consumption: 'Consumo',
    reserveMode: { legend: 'Reserva', percent: 'Porcentaje', amount: 'Cantidad' },
    reserve: 'Reserva que guardas',
    reserveHint:
      'Lo que dejas en el tanque como margen de seguridad. Muchos motociclistas dejan la reserva para emergencias.',
    margin: {
      label: 'Margen extra por manejo exigente',
      none: 'Ninguno',
      /** {n} is a percentage. */
      more: '+{n} % de consumo',
      hint: 'Manejar rápido, el viento en contra, un pasajero, el equipaje o la montaña gastan más combustible.',
    },
    distanceUnit: { label: 'Distancias en', km: 'Kilómetros', mi: 'Millas' },
    routeHeading: 'Tu ruta (opcional)',
    route: 'Distancia de la ruta',
    routeHint: 'Déjala vacía para ver solo tu autonomía.',
    dropTitle: 'Suelta un GPX de tu ruta',
    start: {
      label: 'Sales con',
      full: 'El tanque lleno',
      threeQuarters: '3/4 de tanque',
      half: '1/2 tanque',
      quarter: '1/4 de tanque',
    },
    resultsHeading: 'Tu autonomía',
    rows: { full: 'Autonomía con el tanque lleno', usable: 'Autonomía antes de la reserva' },
    noRoute: 'Agrega una distancia de ruta o un GPX para planear tus paradas para cargar.',
    routeResultsHeading: 'Tu ruta',
    stops: 'Paradas para cargar',
    tripFuel: 'Combustible para el viaje',
    fillHeading: 'Carga antes de',
    fillNote: 'Carga en la última gasolinera antes de cada punto. Esta calculadora no sabe dónde hay gasolineras.',
    caveat:
      'Estimaciones a partir de las cifras que escribes. El consumo real cambia con la velocidad, el viento, la carga y el camino, así que deja un margen y revisa dónde está la próxima gasolinera.',
    map: {
      label: 'Tu ruta con los puntos antes de los que tienes que cargar',
      unavailable: 'El mapa no se puede mostrar en este navegador. La lista de arriba tiene todos los puntos.',
    },
  },
};

export default copy;
