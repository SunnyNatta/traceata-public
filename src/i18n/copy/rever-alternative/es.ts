// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a REVER sin cuenta ni suscripción?',
    a: 'Traceata graba salidas en moto sin ninguna cuenta y no tiene suscripción: puedes guardar hasta 5 viajes gratis, y un único pago desbloquea viajes ilimitados. Tus salidas se quedan en tu iPhone.',
  },
  {
    q: '¿Puedo pasar mis salidas de REVER a Traceata?',
    a: 'Sí, como archivos GPX. Las preguntas frecuentes de REVER dicen que los miembros Pro pueden exportar salidas en GPX desde la web de REVER, incluida una exportación masiva. Importa esos archivos en Traceata desde la pestaña Viajes, o ábrelos desde Archivos o AirDrop.',
  },
  {
    q: '¿Traceata planifica rutas reviradas como REVER?',
    a: 'No. Traceata te permite trazar una ruta con paradas en el mapa y seguirla giro a giro, o abrirla en Apple Maps, pero no tiene un motor de rutas por carreteras con curvas ni recomendaciones de carreteras seleccionadas. REVER tiene las dos cosas.',
  },
  {
    q: '¿Puedo hacer un vídeo de mi salida?',
    a: 'Sí. Cualquier salida puede convertirse en un vídeo corto en el que la ruta se dibuja sola y tus fotos aparecen donde las hiciste. Se crea en tu iPhone. Un vídeo gratis es vertical, de 15 segundos y 1080p; el desbloqueo añade otros formatos, hasta 60 segundos y 4K.',
  },
  {
    q: '¿Graba un viaje largo de varios días?',
    a: 'Sí. Una Aventura de varios días graba un viaje de días o semanas como uno solo, gastando alrededor de un 5 % de batería al día mientras no te mueves. Para una salida de un día con todo detalle, usa Moto turismo o Moto aventura.',
  },
  {
    q: '¿Sigue grabando detrás de mi app de navegación?',
    a: 'Sí. Pulsa Grabar y guarda el móvil; Traceata sigue grabando en segundo plano, incluso con otra app de navegación en pantalla, y muestra tu salida en la pantalla de bloqueo y en la Dynamic Island.',
  },
  {
    q: '¿Está Traceata en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternativa a REVER sin cuenta ni suscripción | Traceata',
  description:
    '¿Buscas una alternativa a REVER? Traceata graba tus salidas y las guarda en tu iPhone, con vídeos y exportación GPX. Sin cuenta ni suscripción.',
  og: {
    title: 'Una alternativa privada a REVER: tus salidas, guardadas en tu iPhone',
    description:
      'Graba salidas sin cuenta ni suscripción. Conviértelas en vídeos con tus fotos y exporta en GPX cuando quieras.',
  },
  kicker: 'Alternativa a REVER',
  h1: 'Una alternativa privada a REVER para guardar tus salidas.',
  dek: 'Traceata graba tus salidas en moto y guarda cada una como una página de diario: la ruta, tus fotos donde las hiciste y las cifras. No hay cuenta en la que iniciar sesión ni suscripción. Tus salidas se quedan en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Una comunidad de moteros, donde comparten sus aventuras y compiten en retos.',
    'Planificación de rutas pensada para moteros: rutas por carreteras con curvas y un planificador off-road.',
    'Recomendaciones de carreteras seleccionadas (Butler Maps, con REVER Pro).',
    'Mapas sin conexión, radar y alertas meteorológicas, y LiveRIDE, que envía mensajes a un contacto al empezar y al terminar (REVER Pro).',
    'Una app para Android.',
  ],
  rows: [
    {
      label: 'Cuenta',
      other: 'Una cuenta de REVER; las salidas se sincronizan con los dispositivos con esa sesión iniciada',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other: 'Correo electrónico, ubicación precisa, contactos, fotos y vídeos, identificadores, datos de uso',
      traceata: 'Ninguno: Traceata no tiene servidores y no recoge nada',
    },
    {
      label: 'Vídeos de salidas con tus fotos',
      other: 'No disponibles; compartes un enlace o una imagen de la salida',
      traceata: 'Creados en tu iPhone',
    },
    {
      label: 'Exportación GPX',
      other: 'REVER Pro, desde la web de REVER',
      traceata: 'GPX, KML o FIT, desde la app, gratis',
    },
    {
      label: 'Precio',
      other: 'Gratis, con una suscripción REVER Pro',
      traceata: 'Guarda 5 viajes gratis o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Exporta desde REVER.</b> En la web de REVER, exporta tus salidas en GPX. Las preguntas frecuentes de REVER dicen que esto requiere REVER Pro y ofrecen una exportación masiva para muchas salidas a la vez.',
    '<b>Importa en Traceata.</b> Toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Cada salida se convierte en un viaje con su ruta, distancia y tiempo. <a href="/blog/import-gpx-fit-apple-health/">Más sobre la importación</a>.',
    '<b>Mira cómo tus fotos encuentran su sitio.</b> Si el GPX tiene horas, las fotos de tu fototeca hechas durante la salida se unen a ella en el mapa.',
  ],
  faqs,
  sources: [
    {
      label: 'Preguntas frecuentes de REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER en el App Store, con la privacidad de la app',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Grabando de noche: un mapa 3D con un aviso de giro, la hora de llegada y los botones Pausa y Añadir nota',
      heading: 'Hecho para rodar',
      paragraphs: [
        'Elige Moto turismo o Moto aventura (ADV), pulsa Grabar y guarda el móvil. Traceata sigue grabando detrás de tu app de navegación, con la salida en la pantalla de bloqueo y en la Dynamic Island. Echa un vistazo para ver un velocímetro grande, una brújula o el mapa en directo. ¿Planeas una salida de un día? Traza la ruta con paradas y síguela giro a giro, o ábrela en Apple Maps.',
      ],
      more: '¿Una semana de viaje? <a href="/blog/multi-day-adventure/">Graba todo el viaje como una sola aventura →</a>',
    },
    rideVideo: {
      alt: 'Fotos seleccionadas para un vídeo de viaje, elegidas para ti, con la indicación Toca para quitar, mantén pulsado para ver',
      heading: 'Tu salida en vídeo, con tus fotos',
      paragraphs: [
        'De vuelta en casa, convierte la salida en una película corta: la ruta se dibuja sola sobre el mapa y las fotos que hiciste por el camino aparecen donde paraste. Traceata elige las fotos y crea el vídeo en tu iPhone, sin subir nada. <a href="/trip-video/">Cómo funcionan los vídeos de viaje →</a>',
      ],
    },
  },
};

export default copy;
