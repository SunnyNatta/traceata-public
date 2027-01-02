import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Calculadora de autonomía de la moto | Traceata',
  description:
    '¿Hasta dónde llegas con el depósito? Calcula la autonomía de tu moto y dónde repostar en una ruta GPX. Litros, galones, mpg y L/100 km.',
  faqs: [
    {
      q: '¿Cuánta reserva debo dejar?',
      a: 'Depende de la zona por la que vayas. En zonas con mucho movimiento basta con una reserva pequeña, porque nunca hay una gasolinera lejos. En zonas despobladas, en los puertos altos de los Alpes o en una costa larga sin ferris, deja más: aquí se parte de un 15 %, y muchos moteros guardan la reserva para emergencias y planean repostar antes de tocarla.',
    },
    {
      q: '¿Cómo calculo mi consumo real?',
      a: 'Llena el depósito hasta arriba, conduce y vuelve a llenarlo hasta arriba. Divide los litros que has echado entre la distancia recorrida y multiplica por 100 para obtener L/100 km. Hazlo durante varios depósitos y en el tipo de carretera por el que vas a ir, porque la ciudad, la autopista y la montaña dan consumos distintos.',
    },
    {
      q: '¿Por qué mi autonomía es menor que la del manual?',
      a: 'Los fabricantes miden el consumo a velocidades constantes y moderadas, con un piloto ligero y sin equipaje. La velocidad, el viento en contra, un pasajero, el equipaje, el frío y las subidas aumentan el consumo. Añade un margen por conducción exigente en la calculadora para ver el efecto.',
    },
    {
      q: '¿Sabe dónde hay gasolineras?',
      a: 'No. Calcula el punto de tu ruta en el que el depósito llega a la reserva, y te indica que repostes en la última gasolinera antes de él. Busca las gasolineras en tu mapa y planea una parada antes donde la siguiente quede lejos.',
    },
    {
      q: '¿Se sube mi GPX?',
      a: 'No. El archivo se lee en tu navegador, en tu propio dispositivo. Nunca se sube, se guarda ni se envía a ningún sitio, y al cerrar la página se borra.',
    },
    {
      q: '¿Sirve para coches y furgonetas?',
      a: 'Sí. Las cuentas son las mismas: combustible útil dividido entre el consumo. La página está escrita para moteros, pero las cifras sirven para cualquier vehículo con un depósito de entre 1 y 60 litros.',
    },
  ],
  og: {
    title: '¿Hasta dónde llegas con este depósito?',
    description:
      'Introduce el depósito, el consumo y la reserva para ver tu autonomía, y suelta un GPX de tu ruta para ver dónde tienes que repostar.',
  },
  toolName: 'Calculadora de autonomía de Traceata',
  steps: [
    { title: 'Combustible útil.', body: 'El depósito menos la reserva que guardas.' },
    { title: 'Consumo real.', body: 'Tu media, más un margen por conducción exigente.' },
    { title: 'Autonomía.', body: 'El combustible útil dividido entre el consumo.' },
    { title: 'Paradas para repostar.', body: 'Dónde llega el depósito a la reserva a lo largo de tu ruta.' },
  ],
  privacy: [
    'La calculadora funciona en tu navegador. Un GPX que sueltes se lee en tu dispositivo y nunca se sube. El mapa carga teselas de OpenFreeMap; el servidor de teselas ve la zona, nunca tu archivo de ruta.',
  ],
  app: {
    heading: 'Hazla y guárdala',
    body: 'Traceata, nuestra app para iPhone, graba tus salidas en el móvil con la velocidad, la distancia y tus fotos en la ruta, y las convierte en vídeos cortos. Sin cuenta.',
  },
  kicker: 'Calculadora de autonomía gratis',
  heading: '¿Hasta dónde llegas con este depósito?',
  dek: 'Introduce el depósito, el consumo y la reserva para ver tu autonomía, y suelta un GPX de tu ruta para ver dónde tienes que repostar.',
  toolLabel: 'Calculadora de autonomía',
  howToHeading: 'Cómo se calcula la autonomía',
  table: {
    heading: 'Autonomía de depósitos habituales',
    /** {pct} is the reserve kept, in percent. */
    caption: 'Autonomía con el depósito lleno, dejando un {pct} % de reserva, redondeada a 5 km',
    tank: 'Depósito',
    note: '1 gal (EE. UU.) = 3,79 L; 1 gal (R. U.) = 4,55 L; 100 km = 62 mi.',
  },
  /** The calculator's markup (FuelRange.astro). */
  tool: {
    noScript:
      'La calculadora necesita JavaScript. La tabla de abajo muestra la autonomía de depósitos y consumos habituales.',
    formLabel: 'Tu moto y tu ruta',
    bikeHeading: 'Tu moto',
    tank: 'Capacidad del depósito',
    consumption: 'Consumo',
    reserveMode: { legend: 'Reserva', percent: 'Porcentaje', amount: 'Cantidad' },
    reserve: 'Reserva que dejas',
    reserveHint:
      'Lo que guardas en el depósito como margen de seguridad. Muchos moteros guardan la reserva para emergencias.',
    margin: {
      label: 'Margen extra por conducción exigente',
      none: 'Ninguno',
      /** {n} is a percentage. */
      more: '+{n} % de consumo',
      hint: 'Ir rápido, el viento en contra, un pasajero, el equipaje o la montaña gastan más combustible.',
    },
    distanceUnit: { label: 'Distancias en', km: 'Kilómetros', mi: 'Millas' },
    routeHeading: 'Tu ruta (opcional)',
    route: 'Distancia de la ruta',
    routeHint: 'Déjalo vacío para ver solo tu autonomía.',
    dropTitle: 'Suelta un GPX de tu ruta',
    start: {
      label: 'Empiezas con',
      full: 'El depósito lleno',
      threeQuarters: '3/4 de depósito',
      half: '1/2 depósito',
      quarter: '1/4 de depósito',
    },
    resultsHeading: 'Tu autonomía',
    rows: { full: 'Autonomía con el depósito lleno', usable: 'Autonomía hasta la reserva' },
    noRoute: 'Añade una distancia de ruta o un GPX para planear tus paradas para repostar.',
    routeResultsHeading: 'Tu ruta',
    stops: 'Paradas para repostar',
    tripFuel: 'Combustible para el viaje',
    fillHeading: 'Reposta antes de',
    fillNote: 'Reposta en la última gasolinera antes de cada punto. Esta calculadora no sabe dónde hay gasolineras.',
    caveat:
      'Estimaciones a partir de las cifras que introduces. El consumo real cambia con la velocidad, el viento, la carga y la carretera, así que deja un margen y comprueba dónde está la siguiente gasolinera.',
    map: {
      label: 'Tu ruta con los puntos antes de los que repostar',
      unavailable: 'El mapa no se puede mostrar en este navegador. La lista de arriba tiene todos los puntos.',
    },
  },
};

export default copy;
