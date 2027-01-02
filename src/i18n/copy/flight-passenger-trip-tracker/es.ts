import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Puedo grabar la ruta de mi vuelo como pasajero con el iPhone?',
    a: 'Sí. Elige Viaje en avión en Traceata, pensado para volar como pasajero de puerta a puerta, y toca Grabar. Tu ruta se guarda en un mapa, con las fotos que hagas desde la ventanilla en el sitio donde las hiciste y las notas que añadas.',
  },
  {
    q: '¿Puedo grabar un viaje en tren o en autobús?',
    a: 'Sí. Elige Viaje en tren o Viaje en autobús. Tú te relajas, haces fotos por la ventanilla y añades notas; Traceata dibuja el viaje y lo coloca todo en el mapa.',
  },
  {
    q: '¿Qué actividades de vuelo hay?',
    a: 'Viaje en avión para volar como pasajero, Globo aerostático, Parapente, Ala delta, Paramotor (PPG), Paracaidismo y Aviación general. Las de vuelo muestran la velocidad en nudos y la altitud en pies.',
  },
  {
    q: '¿Puedo grabar un paseo en globo aerostático?',
    a: 'Sí. Elige Globo aerostático y toca Grabar antes de despegar. La deriva del vuelo se dibuja en el mapa, con la altitud en pies, y tus fotos desde la cesta aparecen donde las hiciste.',
  },
  {
    q: '¿Y si mi tipo de viaje no está?',
    a: 'Crea tu propia actividad, tantas como quieras: un teleférico, un paseo en helicóptero, un trayecto en tranvía. Ponle un nombre, una descripción, un icono y un color, y elige su tipo para que grabe como corresponde.',
  },
  {
    q: '¿Puedo convertir el viaje en un vídeo?',
    a: 'Sí. La ruta se dibuja sola sobre el mapa y tus fotos aparecen donde las hiciste, creado en tu iPhone.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes guardar hasta 5 viajes gratis, para siempre. Un único pago desbloquea viajes ilimitados y vídeos completos. Sin suscripción.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'Una página de viaje de Traceata de un vuelo de 1207 km a Bratislava grabado desde la ventanilla, ampliada en el último tramo de Lublin a la llegada en Cracovia, con una foto del ala al atardecer fijada en la línea',
  title: 'Graba un vuelo, un tren o un paseo en globo con iPhone | Traceata',
  description:
    'Graba un vuelo, un viaje en tren o un paseo en globo como pasajero con el iPhone, con tus fotos y notas en el mapa. Sin cuenta ni subidas.',
  og: {
    title: 'Graba un vuelo, un viaje en tren o un paseo en globo, como pasajero',
    description:
      'Relájate, haz fotos por la ventanilla y recupera el viaje en un mapa con tus fotos donde las hiciste.',
  },
  kicker: 'En el aire y de pasajero',
  h1: 'Graba el viaje, aunque no seas tú quien conduce.',
  dek: 'Un vuelo, un tren que cruza las montañas, un globo aerostático al amanecer. No hace falta llevar el volante para guardar el viaje: pulsa Grabar, haz fotos por la ventanilla, añade una nota y Traceata lo coloca todo en el mapa. Sin cuenta y sin subidas.',
  activitiesIntro: 'Traceata tiene actividades para volar y para viajar como pasajero. Elige una en Grabar.',
  activities: [
    {
      name: 'Como pasajero',
      detail: 'Viaje en avión para vuelos de puerta a puerta, Viaje en tren y Viaje en autobús.',
    },
    {
      name: 'En el aire',
      detail:
        'Globo aerostático, Parapente, Ala delta, Paramotor (PPG), Paracaidismo y Aviación general, en nudos y pies.',
    },
    {
      name: 'Las tuyas',
      detail: 'un teleférico, un paseo en helicóptero, un ferri: crea una actividad, tantas como quieras.',
    },
  ],
  stepsHeading: 'Cómo va un viaje',
  steps: [
    '<b>Elige tu actividad y toca Grabar</b> antes de salir. Pon la ubicación en «Siempre».',
    '<b>Relájate.</b> Traceata graba en segundo plano, así que el móvil puede dormir en tu bolsillo o en tu bolso entre foto y foto.',
    '<b>Haz fotos por la ventanilla.</b> Usa cualquier app de cámara. Añade una nota para la montaña que sobrevolaste o el pueblo por el que pasó el tren.',
    '<b>Toca Terminar al llegar.</b> El viaje está en el mapa, con tus fotos y notas donde ocurrieron.',
    '<b>Conviértelo en un vídeo.</b> La ruta se dibuja sola y tus fotos aparecen a lo largo de ella.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Vuelos, trenes y ciudades, como un solo viaje.',
    },
    { href: '/trip-video/', title: 'Vídeos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
    {
      href: '/blog/how-to-record-a-trip/',
      title: 'Grabar un viaje',
      text: 'Los cinco pasos, para cualquier tipo de viaje.',
    },
  ],
  activityTypes: {
    alt: 'El selector de actividades de Traceata con las actividades de Aéreo y aviación, de Viaje en avión a Globo aerostático',
    heading: 'Del asiento de ventanilla a la cesta del globo',
    body: 'Viaje en avión está pensado para volar como pasajero. Las actividades de vuelo, del globo aerostático a la avioneta, cuentan la velocidad en nudos y la altitud en pies. En un viaje largo con vuelos, trenes y ciudades entre medias, una <a href="/blog/multi-day-adventure/">Aventura de varios días</a> guarda todo el trayecto como un solo viaje, con cada vuelo como una línea recta entre aeropuertos.',
  },
  custom: {
    alt: 'Creando una actividad en Traceata: el nombre Island ferries, una descripción y el menú Tipo abierto con sus siete tipos',
    heading: 'Crea tus propias actividades',
    body: 'Un teleférico montaña arriba, un paseo en helicóptero, el ferri nocturno: crea una actividad para ello, con un nombre, una descripción, un icono y un color. Su tipo, como Aéreo y aviación, define cómo graba. Crea tantas como quieras.',
  },
};

export default copy;
