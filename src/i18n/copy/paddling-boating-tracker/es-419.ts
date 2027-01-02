import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Puedo registrar una salida en SUP, kayak o canoa con mi iPhone?',
    a: 'Sí. Elige Paddleboard de pie (SUP), Kayak o Canotaje en Traceata y toca Grabar. Tu ruta en el agua se guarda con distancia, tiempo y velocidad, y las fotos que tomas en el camino aparecen en el mapa donde las tomaste. No necesitas cuenta.',
  },
  {
    q: '¿Funciona con el celular en una bolsa seca?',
    a: 'Sí. Traceata graba en segundo plano con la pantalla apagada, así que el celular puede quedarse en una bolsa seca o en una funda impermeable durante toda la salida. Sácalo para tomar fotos cuando quieras.',
  },
  {
    q: '¿Muestra nudos y millas náuticas?',
    a: 'Vela y Yachting muestran la velocidad en nudos y la distancia en millas náuticas. El remo y las demás actividades acuáticas usan kilómetros o millas, como prefieras.',
    link: { href: '/pace-speed-converter/', label: 'Convertir nudos a km/h' },
  },
  {
    q: '¿Puedo grabar un viaje en barco como pasajero?',
    a: 'Sí. Graba cualquier viaje en barco, un cruce en ferry, un tour para ver ballenas o un crucero por un río, y toma fotos y notas sobre la marcha. Si ninguna actividad encaja, crea la tuya, como «Ferry», con el tipo acuático.',
  },
  {
    q: '¿Qué actividades acuáticas hay?',
    a: 'Paddleboard de pie (SUP), Kayak, Canotaje, Deportes de pala, Remo, Rafting en aguas bravas, Vela, Yachting, Lancha a motor, Moto acuática / PWC, Pesca, Windsurf, Kitesurf / Kiteboarding, Surf, Natación, Buceo y Deportes acuáticos. También puedes crear todas las tuyas que quieras.',
  },
  {
    q: '¿Puedo hacer un video de la salida?',
    a: 'Sí. La ruta se dibuja sola sobre el agua y tus fotos aparecen donde las tomaste, hecho en tu iPhone.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes conservar hasta 5 viajes gratis, para siempre. Un solo pago desbloquea viajes y videos completos ilimitados. Sin suscripción.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'Una página de viaje de Traceata de un circuito de 5.4 km en paddleboard por el lago Bonnie, con tres fotos marcadas en la ruta sobre el agua',
  title: 'Registrador de SUP, kayak y paseos en barco en iPhone | Traceata',
  description:
    'Graba salidas en SUP, kayak, canoa, velero o barco en iPhone: tu ruta en el agua, tus fotos donde las tomaste y un video para compartir. Sin cuenta.',
  og: {
    title: 'Un registrador de SUP, kayak y paseos en barco para iPhone',
    description:
      'Tu ruta en el agua, con tus fotos donde las tomaste. Remando, navegando a vela, en lancha o solo de pasajero. Sin cuenta.',
  },
  kicker: 'En el agua',
  h1: 'Tu salida a remo, a vela o en barco, en el mapa con tus fotos.',
  dek: 'SUP, kayak, canoa, velero, una lancha o un ferry en el que solo vas de pasajero. Traceata graba tu ruta en el agua, pone tus fotos donde las tomaste y guarda todo en tu iPhone. Sin cuenta.',
  activitiesIntro:
    'Traceata tiene actividades para el agua. Elige una en Grabar; define con cuánto detalle se te sigue y qué unidades ves.',
  activities: [
    {
      name: 'A remo',
      detail:
        'Paddleboard de pie (SUP), Kayak, Canotaje, Remo, Rafting en aguas bravas y Deportes de pala para cualquier otra embarcación de pala.',
    },
    {
      name: 'A vela y a motor',
      detail: 'Vela y Yachting en nudos y millas náuticas, Lancha a motor, Moto acuática / PWC y Pesca.',
    },
    {
      name: 'Sobre y bajo las olas',
      detail: 'Windsurf, Kitesurf / Kiteboarding, Surf, Natación, Buceo y Deportes acuáticos para todo lo demás.',
    },
    {
      name: 'Las tuyas',
      detail:
        'un ferry, una lancha de canal, un crucero por un río: crea una actividad con el tipo acuático, todas las que quieras.',
    },
  ],
  stepsHeading: 'Así va una salida en el agua',
  steps: [
    '<b>Elige tu actividad y toca Grabar</b> en la orilla o en el muelle. Pon la ubicación en «Siempre».',
    '<b>Guarda el celular.</b> Una bolsa seca o una funda impermeable sirven: Traceata graba con la pantalla apagada.',
    '<b>Toma fotos cuando te detengas.</b> Usa cualquier app de cámara. Agrega una nota para marcar la playa, la foca o el lugar del almuerzo.',
    '<b>Toca Terminar ya en tierra.</b> Tu ruta en el agua queda guardada con distancia, tiempo y velocidad, y tus fotos donde las tomaste.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Videos de viaje', text: 'Tu ruta y tus fotos como un cortometraje.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Una semana de isla en isla como un solo viaje.',
    },
    {
      href: '/private-trip-journal/',
      title: 'Un diario de viaje privado',
      text: 'Cada viaje guardado solo en tu celular.',
    },
  ],
  activityTypes: {
    alt: 'El selector de actividades de Traceata con las actividades de Embarcaciones y náutica',
    heading: 'Una actividad para cada forma de salir al agua',
    body: 'Cada actividad define con cuánto detalle se te sigue y cuándo una parada cuenta como pausa. Vela y Yachting cuentan en nudos y millas náuticas. ¿No encuentras la tuya? Créala, con su propio nombre, ícono y color.',
  },
  shore: {
    alt: 'La salida a remo por el lago Bonnie en Traceata, desplazada hasta sus fotos: el paddleboard turquesa sobre el agua y la orilla de pinos del lago, sobre los 5.4 km del viaje y 1:31:23 de tiempo en movimiento',
    heading: 'De vuelta en la orilla, la salida y sus fotos',
    body: 'Este circuito por el lago Bonnie llegó desde Apple Health como un entrenamiento de Deportes de pala. Las fotos del lago están sobre la ruta, y el viaje conserva su distancia y su tiempo en movimiento. Grabar en el propio Traceata funciona igual, con cualquier actividad acuática.',
  },
  custom: {
    alt: 'Creando una actividad en Traceata: el nombre Island ferries, una descripción y el menú Tipo abierto con sus siete tipos',
    heading: 'Tus propias actividades, todas las que quieras',
    body: 'Crea «Ferry», «Lancha de canal» o «Bote dragón»: dale un nombre, una descripción, un ícono y un color, y elige su tipo, Embarcaciones y náutica, para que grabe como las demás actividades acuáticas. Luego convierte el viaje en un <a href="/trip-video/">video con tus fotos</a>.',
  },
};

export default copy;
