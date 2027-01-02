import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Puedo registrar una salida en paddle surf, kayak o canoa con el iPhone?',
    a: 'Sí. Elige Paddle surf (SUP), Kayak o Piragüismo en canoa en Traceata y toca Grabar. Tu ruta sobre el agua se guarda con la distancia, el tiempo y la velocidad, y las fotos que hagas por el camino aparecen en el mapa donde las hiciste. No necesitas cuenta.',
  },
  {
    q: '¿Funciona con el móvil en una bolsa estanca?',
    a: 'Sí. Traceata graba en segundo plano con la pantalla apagada, así que el móvil puede quedarse en una bolsa estanca o en una funda impermeable durante toda la salida. Sácalo para hacer fotos cuando quieras.',
  },
  {
    q: '¿Muestra nudos y millas náuticas?',
    a: 'Vela y Navegación en yate muestran la velocidad en nudos y la distancia en millas náuticas. El remo y las demás actividades acuáticas usan kilómetros o millas, como prefieras.',
    link: { href: '/pace-speed-converter/', label: 'Convertir nudos a km/h' },
  },
  {
    q: '¿Puedo grabar un viaje en barco como pasajero?',
    a: 'Sí. Graba cualquier viaje en barco, un trayecto en ferri, una excursión para ver ballenas o un crucero fluvial, y haz fotos y notas por el camino. Si ninguna actividad encaja, crea la tuya, como «Ferri», con el tipo acuático.',
  },
  {
    q: '¿Qué actividades acuáticas hay?',
    a: 'Paddle surf (SUP), Kayak, Piragüismo en canoa, Deportes de pala, Remo, Rafting en aguas bravas, Vela, Navegación en yate, Lancha motora, Moto acuática, Pesca, Windsurf, Kitesurf, Surf, Natación, Buceo y Deportes acuáticos. También puedes crear tantas actividades propias como quieras.',
  },
  {
    q: '¿Puedo hacer un vídeo de la salida?',
    a: 'Sí. La ruta se dibuja sola sobre el agua y tus fotos aparecen donde las hiciste, creado en tu iPhone.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes guardar hasta 5 viajes gratis, para siempre. Un único pago desbloquea viajes ilimitados y vídeos completos. Sin suscripción.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'Una página de viaje de Traceata de una vuelta de 5,4 km en paddle surf por el lago Bonnie, con tres fotos fijadas en la ruta sobre el agua',
  title: 'Registro de paddle surf, kayak y barco para iPhone | Traceata',
  description:
    'Graba salidas en paddle surf, kayak, canoa, vela y barco con el iPhone: tu ruta sobre el agua, tus fotos donde las hiciste y un vídeo. Sin cuenta.',
  og: {
    title: 'Un registro de salidas en paddle surf, kayak y barco para iPhone',
    description:
      'Tu ruta sobre el agua, con tus fotos donde las hiciste. Remando, navegando a vela o a motor, o de pasajero. Sin cuenta.',
  },
  kicker: 'En el agua',
  h1: 'Tu salida en remo, vela o barco, en el mapa con tus fotos.',
  dek: 'Paddle surf, kayak, canoa, vela, una lancha motora o un ferri en el que solo vas de pasajero. Traceata graba tu ruta sobre el agua, coloca tus fotos donde las hiciste y lo guarda todo en tu iPhone. Sin cuenta.',
  activitiesIntro:
    'Traceata tiene actividades para el agua. Elige una en Grabar; define con cuánto detalle se te sigue y qué unidades ves.',
  activities: [
    {
      name: 'Remo y pala',
      detail:
        'Paddle surf (SUP), Kayak, Piragüismo en canoa, Remo, Rafting en aguas bravas y Deportes de pala para cualquier otra embarcación de pala.',
    },
    {
      name: 'A vela y a motor',
      detail: 'Vela y Navegación en yate en nudos y millas náuticas, Lancha motora, Moto acuática y Pesca.',
    },
    {
      name: 'Sobre y entre las olas',
      detail: 'Windsurf, Kitesurf, Surf, Natación, Buceo y Deportes acuáticos para todo lo demás.',
    },
    {
      name: 'Las tuyas',
      detail:
        'un ferri, una barcaza por un canal, un crucero fluvial: crea una actividad con el tipo acuático, tantas como quieras.',
    },
  ],
  stepsHeading: 'Cómo va una salida en el agua',
  steps: [
    '<b>Elige tu actividad y toca Grabar</b> en la orilla o en el embarcadero. Pon la ubicación en «Siempre».',
    '<b>Guarda el móvil.</b> Una bolsa estanca o una funda impermeable sirven: Traceata graba con la pantalla apagada.',
    '<b>Haz fotos cuando pares.</b> Usa cualquier app de cámara. Añade una nota para fijar la playa, la foca o el sitio de la comida.',
    '<b>Toca Terminar ya en tierra.</b> Tu ruta sobre el agua se guarda con la distancia, el tiempo y la velocidad, y tus fotos donde las hiciste.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Vídeos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Una semana saltando de isla en isla como un solo viaje.',
    },
    {
      href: '/private-trip-journal/',
      title: 'Un diario de viaje privado',
      text: 'Cada viaje, guardado solo en tu móvil.',
    },
  ],
  activityTypes: {
    alt: 'El selector de actividades de Traceata con las actividades de Embarcaciones y náutica',
    heading: 'Una actividad para cada forma de salir al agua',
    body: 'Cada actividad define con cuánto detalle se te sigue y cuándo una parada cuenta como pausa. Vela y Navegación en yate cuentan en nudos y millas náuticas. ¿No encuentras la tuya? Créala, con su propio nombre, icono y color.',
  },
  shore: {
    alt: 'La salida en paddle surf por el lago Bonnie en Traceata, desplazada hasta sus fotos: la tabla de paddle surf turquesa sobre el agua y la orilla de pinos del lago, sobre los 5,4 km y 1:31:23 de tiempo en movimiento del viaje',
    heading: 'De vuelta en la orilla, la salida y sus fotos',
    body: 'Esta vuelta por el lago Bonnie llegó desde Apple Health como un entrenamiento de Deportes de pala. Las fotos del lago están sobre la ruta, y el viaje conserva su distancia y su tiempo en movimiento. Grabar en el propio Traceata funciona igual, con cualquier actividad acuática.',
  },
  custom: {
    alt: 'Creando una actividad en Traceata: el nombre Island ferries, una descripción y el menú Tipo abierto con sus siete tipos',
    heading: 'Tus propias actividades, tantas como quieras',
    body: 'Crea «Ferri», «Barcaza» o «Barco dragón»: ponle un nombre, una descripción, un icono y un color, y elige su tipo, Embarcaciones y náutica, para que grabe como las demás actividades acuáticas. Después convierte el viaje en un <a href="/trip-video/">vídeo con tus fotos</a>.',
  },
};

export default copy;
