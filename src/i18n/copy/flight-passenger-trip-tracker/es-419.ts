import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Puedo grabar la ruta de mi vuelo como pasajero en iPhone?',
    a: 'Sí. Elige Viaje en avión en Traceata, pensado para vuelos como pasajero de puerta a puerta, y toca Grabar. Tu ruta se guarda en un mapa, con las fotos que tomas desde la ventanilla donde las tomaste y las notas que agregues.',
  },
  {
    q: '¿Puedo grabar un viaje en tren o en autobús?',
    a: 'Sí. Elige Viaje en tren o Viaje en autobús. Tú te relajas, tomas fotos por la ventana y agregas notas; Traceata dibuja el trayecto y las pone en el mapa.',
  },
  {
    q: '¿Qué actividades de vuelo hay?',
    a: 'Viaje en avión para vuelos como pasajero, Globo aerostático, Parapente, Ala delta, Paramotor (PPG), Paracaidismo y Aviación general / Vuelo. Las de vuelo muestran la velocidad en nudos y la altitud en pies.',
  },
  {
    q: '¿Puedo grabar un paseo en globo aerostático?',
    a: 'Sí. Elige Globo aerostático y toca Grabar antes de despegar. La deriva del vuelo se dibuja en el mapa, con la altitud en pies, y tus fotos desde la canastilla aparecen donde las tomaste.',
  },
  {
    q: '¿Y si mi tipo de viaje no está?',
    a: 'Crea tu propia actividad, todas las que quieras: un teleférico, un tour en helicóptero, un paseo en tranvía. Dale un nombre, una descripción, un ícono y un color, y elige su tipo para que grabe de la forma correcta.',
  },
  {
    q: '¿Puedo convertir el trayecto en un video?',
    a: 'Sí. La ruta se dibuja sola sobre el mapa y tus fotos aparecen donde las tomaste, hecho en tu iPhone.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes conservar hasta 5 viajes gratis, para siempre. Un solo pago desbloquea viajes y videos completos ilimitados. Sin suscripción.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'Una página de viaje de Traceata de un vuelo de 1,207 km a Bratislava grabado desde el asiento de ventanilla, con zoom en el último tramo de Lublin a la llegada en Cracovia, y una foto del ala al atardecer marcada sobre la línea',
  title: 'Graba un vuelo, un tren o un paseo en globo en iPhone | Traceata',
  description:
    'Graba un vuelo, un viaje en tren o un paseo en globo aerostático como pasajero en iPhone, con tus fotos y notas en el mapa. Sin cuenta ni subidas.',
  og: {
    title: 'Graba un vuelo, un viaje en tren o un paseo en globo, como pasajero',
    description:
      'Relájate, toma fotos por la ventana y recupera el trayecto en un mapa con tus fotos donde las tomaste.',
  },
  kicker: 'En el aire, y de pasajero',
  h1: 'Graba el trayecto, aunque no seas tú quien maneja.',
  dek: 'Un vuelo, un tren que cruza las montañas, un globo aerostático al amanecer. No necesitas ir al volante para conservar el viaje: toca Grabar, toma fotos por la ventana, agrega una nota y Traceata pone todo en el mapa. Sin cuenta y sin subir nada.',
  activitiesIntro: 'Traceata tiene actividades para volar y para viajar como pasajero. Elige una en Grabar.',
  activities: [
    {
      name: 'Como pasajero',
      detail: 'Viaje en avión para vuelos de puerta a puerta, Viaje en tren y Viaje en autobús.',
    },
    {
      name: 'En el aire',
      detail:
        'Globo aerostático, Parapente, Ala delta, Paramotor (PPG), Paracaidismo y Aviación general / Vuelo, en nudos y pies.',
    },
    {
      name: 'Las tuyas',
      detail: 'un teleférico, un tour en helicóptero, un ferry: crea una actividad, todas las que quieras.',
    },
  ],
  stepsHeading: 'Así va un trayecto',
  steps: [
    '<b>Elige tu actividad y toca Grabar</b> antes de salir. Pon la ubicación en «Siempre».',
    '<b>Relájate.</b> Traceata graba en segundo plano, así que el celular puede dormir en tu bolsillo o en tu bolsa entre foto y foto.',
    '<b>Toma fotos por la ventana.</b> Usa cualquier app de cámara. Agrega una nota sobre la montaña que sobrevolaste o el pueblo por el que pasó el tren.',
    '<b>Toca Terminar al llegar.</b> El trayecto está en el mapa, con tus fotos y notas donde ocurrieron.',
    '<b>Conviértelo en video.</b> La ruta se dibuja sola y tus fotos aparecen a lo largo de ella.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Vuelos, trenes y ciudades, como un solo viaje.',
    },
    { href: '/trip-video/', title: 'Videos de viaje', text: 'Tu ruta y tus fotos como un cortometraje.' },
    {
      href: '/blog/how-to-record-a-trip/',
      title: 'Graba un viaje',
      text: 'Los cinco pasos, para cualquier tipo de viaje.',
    },
  ],
  activityTypes: {
    alt: 'El selector de actividades de Traceata con las actividades Aéreas y aviación, de Viaje en avión a Globo aerostático',
    heading: 'Del asiento de ventanilla a la canastilla del globo',
    body: 'Viaje en avión está pensado para volar como pasajero. Las actividades de vuelo, de un globo aerostático a una avioneta, cuentan la velocidad en nudos y la altitud en pies. En un viaje largo con vuelos, trenes y ciudades de por medio, una <a href="/blog/multi-day-adventure/">Aventura de varios días</a> conserva todo el trayecto como un solo viaje, con cada vuelo como una línea recta entre aeropuertos.',
  },
  custom: {
    alt: 'Creando una actividad en Traceata: el nombre Island ferries, una descripción y el menú Tipo abierto con sus siete tipos',
    heading: 'Crea tus propias actividades',
    body: 'Un teleférico montaña arriba, un tour en helicóptero, el ferry nocturno: crea una actividad para ello, con un nombre, una descripción, un ícono y un color. Su tipo, como Aéreas y aviación, define cómo graba. Crea todas las que quieras.',
  },
};

export default copy;
