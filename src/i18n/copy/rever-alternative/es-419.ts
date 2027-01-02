// Words of the "REVER alternative" page in Latin American Spanish. Names of apps and services stay as they are.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a REVER sin cuenta ni suscripción?',
    a: 'Traceata graba rodadas en moto sin ninguna cuenta, y no tiene suscripción: puedes conservar hasta 5 viajes gratis, y un solo pago desbloquea viajes ilimitados. Tus rodadas se quedan en tu iPhone.',
  },
  {
    q: '¿Puedo pasar mis rodadas de REVER a Traceata?',
    a: 'Sí, como archivos GPX. Las preguntas frecuentes de REVER dicen que los miembros Pro pueden exportar rodadas como GPX desde el sitio web de REVER, incluida una exportación masiva. Importa esos archivos en Traceata desde la pestaña Viajes, o ábrelos desde Archivos o AirDrop.',
  },
  {
    q: '¿Traceata planea rutas con curvas como REVER?',
    a: 'No. Traceata te permite trazar una ruta con paradas en el mapa y seguirla giro a giro, o abrirla en Apple Maps, pero no tiene un motor de rutas para caminos con curvas ni recomendaciones de carreteras seleccionadas. REVER tiene las dos cosas.',
  },
  {
    q: '¿Puedo hacer un video de mi rodada?',
    a: 'Sí. Cualquier rodada puede convertirse en un video corto en el que la ruta se dibuja sola y tus fotos aparecen donde las tomaste. Se hace en tu iPhone. Un video gratis es vertical, de 15 segundos y en 1080p; el desbloqueo agrega otros formatos, hasta 60 segundos y 4K.',
  },
  {
    q: '¿Graba un viaje largo de varios días?',
    a: 'Sí. Una Aventura de varios días graba un recorrido de días o semanas como un solo viaje, con cerca del 5% de batería al día mientras no te mueves. Para una rodada de un solo día con todo detalle, usa Mototurismo o Motociclismo de aventura.',
  },
  {
    q: '¿Sigue grabando detrás de mi app de navegación?',
    a: 'Sí. Toca Grabar y guarda el celular; Traceata sigue grabando en segundo plano, incluso con otra app de navegación en pantalla, y muestra tu rodada en la pantalla bloqueada y en la Dynamic Island.',
  },
  {
    q: '¿Traceata está en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternativa a REVER sin cuenta ni suscripción | Traceata',
  description:
    '¿Buscas una alternativa a REVER? Traceata graba tus rodadas y las guarda en tu iPhone, con videos y exportación GPX. Sin cuenta ni suscripción.',
  og: {
    title: 'Una alternativa privada a REVER: tus rodadas, guardadas en tu iPhone',
    description:
      'Graba rodadas sin cuenta y sin suscripción. Conviértelas en videos con tus fotos y exporta GPX cuando quieras.',
  },
  kicker: 'Alternativa a REVER',
  h1: 'Una alternativa privada a REVER para conservar tus rodadas.',
  dek: 'Traceata graba tus rodadas en moto y guarda cada una como una página de diario: la ruta, tus fotos donde las tomaste y las cifras. No hay cuenta en la que iniciar sesión ni suscripción. Tus rodadas se quedan en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Una comunidad de motociclistas, donde comparten sus aventuras y compiten en retos.',
    'Planificación de rutas pensada para motociclistas: rutas por caminos con curvas y un planificador todoterreno.',
    'Recomendaciones de carreteras seleccionadas (Butler Maps, con REVER Pro).',
    'Mapas sin conexión, radar y alertas del clima, y LiveRIDE, que envía mensajes a un contacto cuando sales y cuando llegas (REVER Pro).',
    'Una app para Android.',
  ],
  rows: [
    {
      label: 'Cuenta',
      other: 'Una cuenta de REVER; las rodadas se sincronizan con los dispositivos que iniciaron sesión en ella',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other: 'Correo electrónico, ubicación precisa, contactos, fotos y videos, identificadores, datos de uso',
      traceata: 'Ninguno: Traceata no tiene servidores y no recopila nada',
    },
    {
      label: 'Videos de rodadas con tus fotos',
      other: 'No disponible; compartes un enlace o una imagen de la rodada',
      traceata: 'Hechos en tu iPhone',
    },
    {
      label: 'Exportación GPX',
      other: 'REVER Pro, desde el sitio web de REVER',
      traceata: 'GPX, KML o FIT, desde la app, gratis',
    },
    {
      label: 'Precio',
      other: 'Gratis, con una suscripción REVER Pro',
      traceata: 'Conserva 5 viajes gratis, o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Exporta desde REVER.</b> En el sitio web de REVER, exporta tus rodadas como GPX. Las preguntas frecuentes de REVER dicen que esto requiere REVER Pro y que hay una exportación masiva para muchas rodadas a la vez.',
    '<b>Importa en Traceata.</b> Toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Cada rodada se convierte en un viaje con su ruta, distancia y tiempo. <a href="/blog/import-gpx-fit-apple-health/">Más sobre importar</a>.',
    '<b>Mira cómo tus fotos encuentran su lugar.</b> Si el GPX tiene horas, las fotos de tu fototeca tomadas durante la rodada se suman a ella en el mapa.',
  ],
  faqs,
  sources: [
    {
      label: 'Preguntas frecuentes de REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER en el App Store, incluida la privacidad de la app',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Grabando de noche: un mapa 3D con un aviso de giro, la hora de llegada y los botones Pausa y Agregar nota',
      heading: 'Hecho para rodar contigo',
      paragraphs: [
        'Elige Mototurismo o Motociclismo de aventura (ADV), toca Grabar y guarda el celular. Traceata sigue grabando detrás de tu app de navegación, con la rodada en la pantalla bloqueada y en la Dynamic Island. Échale un ojo a un velocímetro grande, una brújula o el mapa en vivo. ¿Planeas una salida de un día? Traza la ruta con paradas y síguela giro a giro, o ábrela en Apple Maps.',
      ],
      more: '¿Una semana de viaje? <a href="/blog/multi-day-adventure/">Graba todo el viaje como una sola aventura →</a>',
    },
    rideVideo: {
      alt: 'Fotos seleccionadas para un video de viaje, elegidas para ti, con la indicación Toca para quitar, mantén presionado para ver',
      heading: 'Tu rodada como video, con tus fotos',
      paragraphs: [
        'De vuelta en casa, convierte la rodada en un cortometraje: la ruta se dibuja sola sobre el mapa y las fotos que tomaste en el camino aparecen donde te detuviste. Traceata elige las fotos y genera el video en tu iPhone, sin subir nada. <a href="/trip-video/">Cómo funcionan los videos de viaje →</a>',
      ],
    },
  },
};

export default copy;
