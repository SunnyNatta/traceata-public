import type { PaceSpeedConverterCopy } from './en';

// The pace and speed converter page (src/pages/[...lang]/pace-speed-converter.astro) and its tool's markup
// (src/components/tools/PaceSpeed.astro). Words the script also shows are in src/i18n/ui/pace.
const copy: PaceSpeedConverterCopy = {
  title: 'Convertidor de ritmo a km/h: min/km, km/h y mph | Traceata',
  description:
    'Convierte el ritmo a km/h o mph, y km/h a min/km: 12 km/h son 5:00 por km. Escribe cualquier ritmo o velocidad, o búscalo en la tabla. Gratis.',
  faqs: [
    {
      q: '¿Cómo convierto min/km a km/h?',
      a: 'Divide 60 entre el ritmo en minutos. Un ritmo de 5:30 son 5.5 minutos, así que 60 ÷ 5.5 da 10.9 km/h. Para hacerlo al revés, divide 60 entre la velocidad: 12 km/h son 60 ÷ 12 = 5 minutos por kilómetro, o 5:00. Escribe cualquiera de los dos arriba y el otro se completa solo.',
    },
    {
      q: '¿Cuál es un buen ritmo de caminata?',
      a: 'La mayoría de los adultos caminan a 4 a 6 km/h en terreno plano, que es de 15:00 a 10:00 por kilómetro, o de 2.5 a 3.7 mph. Caminar cuesta arriba, con mochila o en terreno difícil es más lento. No hay un número correcto: es el ritmo que puedes mantener con comodidad.',
    },
    {
      q: '¿Qué es un nudo?',
      a: 'Una milla náutica por hora. Una milla náutica mide 1,852 metros, así que un nudo es 1.852 km/h o alrededor de 1.15 mph. Los barcos, los buques y los aviones usan nudos, y también la velocidad del visor de Traceata cuando eliges unidades náuticas.',
    },
    {
      q: '¿Cuánto es 10 km/h en min/mi?',
      a: '10 km/h son 6:00 por kilómetro, y una milla mide 1.609 km, así que son 9:39 por milla, o 6.2 mph. Los botones de selección rápida y el convertidor dan la misma respuesta para cualquier velocidad.',
    },
    {
      q: '¿Qué es un parcial de 500 m?',
      a: 'El tiempo que tarda un remero o palista en recorrer 500 metros, la forma estándar de leer el ritmo en una máquina de remo y en un bote. Un parcial de 2:00 son 15.0 km/h. Un parcial más bajo es más rápido, igual que con min/km.',
    },
  ],
  og: {
    title: 'Convierte el ritmo a km/h, mph y min/km',
    description:
      'Escribe un ritmo en min/km o min/mi para verlo en km/h, mph y nudos, o pasa de km/h a min/km. Luego calcula tu tiempo, distancia o ritmo.',
  },
  toolName: 'Convertidor de ritmo y velocidad de Traceata',
  steps: [
    { title: 'El ritmo es tiempo por distancia.', body: '5:00 por km significa cinco minutos por cada kilómetro.' },
    { title: 'La velocidad es distancia por tiempo.', body: '12 km/h significa doce kilómetros en una hora.' },
    { title: 'Uno es el otro al revés.', body: '60 dividido entre el ritmo en minutos da la velocidad.' },
    { title: 'Los nudos son millas náuticas por hora.', body: 'Un nudo es 1.852 km/h.' },
  ],
  privacy: ['El convertidor funciona en tu navegador. Nada de lo que escribes se envía a ningún lado.'],
  app: {
    heading: 'Mira tu ritmo real en cada viaje',
    body: 'Traceata, nuestra app para iPhone, graba tus caminatas, recorridos en bici y salidas a remar con la velocidad, la distancia y el tiempo, y los guarda en tu celular con tus fotos. Sin cuenta.',
  },
  kicker: 'Convertidor de ritmo gratis',
  heading: 'Convierte el ritmo a km/h, mph y min/km.',
  dek: 'Escribe un ritmo en min/km o min/mi para verlo en km/h, mph y nudos, o pasa de km/h a min/km. Luego calcula tu tiempo, distancia o ritmo.',
  toolLabel: 'Convertidor de ritmo y velocidad',
  howToHeading: 'Cómo se relacionan el ritmo y la velocidad',
  tables: {
    pace: {
      heading: 'Ritmo a km/h y mph',
      caption: 'De 3:00 a 12:00 por kilómetro, en pasos de 30 segundos',
    },
    kmh: {
      heading: 'km/h a min/km',
      caption: 'De 8 a 21 km/h, con el ritmo por kilómetro y por milla',
    },
    mph: {
      heading: 'mph a min/km y min/mi',
      caption: 'De 3 a 13 mph, con el ritmo por kilómetro y por milla',
      note: '1 milla = 1.609 km, 1 nudo = 1.852 km/h.',
    },
  },
  /** The converter's markup (PaceSpeed.astro). */
  tool: {
    noScript:
      'El convertidor necesita JavaScript. Las tablas de abajo convierten ritmos comunes entre min/km, min/mi, km/h y mph.',
    convertLabel: 'Convertir ritmo y velocidad',
    pace: 'Ritmo',
    speed: 'Velocidad',
    /** Example values in the empty fields. */
    placeholders: {
      paceKm: 'p. ej. 5:30',
      paceMi: 'p. ej. 8:50',
      pace500m: 'p. ej. 2:45',
      kmh: 'p. ej. 11',
      mph: 'p. ej. 6.8',
      knots: 'p. ej. 5.9',
      mps: 'p. ej. 3.03',
      time: 'p. ej. 1:45:00',
    },
    /** The knots field's label (a unit written as a word). */
    knots: 'nudos',
    moreUnits: 'Más unidades',
    picksLabel: 'Velocidades comunes',
    solveHeading: 'Tiempo, distancia, ritmo',
    workOut: 'Calcular',
    time: 'Tiempo',
    distance: 'Distancia',
    presetLabel: 'Distancia predefinida',
    showSplits: 'Mostrar parciales',
    splitsLimit: 'Los parciales se muestran para distancias de hasta 200.',
    splitsLabel: 'Parciales a ritmo parejo',
  },
};

export default copy;
