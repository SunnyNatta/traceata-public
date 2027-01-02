import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'Acerca de', footer: 'Acerca de', menu: 'Acerca de Traceata' },
    privacy: { nav: 'Privacidad', footer: 'Política de privacidad', menu: 'Política de privacidad' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog: viajes, guías y novedades' },
    'trip-video': { nav: 'Video del viaje', footer: 'Video del viaje', menu: 'Videos de viaje con tus fotos' },
    'private-trip-journal': {
      nav: 'Diario privado',
      footer: 'Diario de viaje privado',
      menu: 'Un diario de viaje privado',
    },
    tools: { nav: 'Herramientas gratis', footer: 'Herramientas gratis', menu: 'Todas las herramientas gratis' },
    'gpx-viewer': { nav: 'Visor GPX', footer: 'Visor GPX', menu: 'Visor y editor GPX' },
    'gpx-trimmer': { nav: 'Recortar GPX', footer: 'Recortar GPX' },
    'merge-gpx-files': { nav: 'Unir GPX', footer: 'Unir GPX' },
    'split-gpx-file': { nav: 'Dividir GPX', footer: 'Dividir GPX' },
    'gpx-cleaner': { nav: 'Limpiar GPX', footer: 'Limpiar GPX' },
    'gpx-converter': { nav: 'Convertidor GPX', footer: 'Convertidor GPX' },
    'photo-location-remover': {
      nav: 'Ubicación de fotos',
      footer: 'Ubicación de fotos',
      menu: 'Quitar la ubicación de las fotos',
    },
    'geotag-photos': { nav: 'Geoetiquetar fotos', footer: 'Geoetiquetar fotos' },
    'gpx-to-video': { nav: 'GPX a video', footer: 'GPX a video' },
    'travel-year-poster': { nav: 'Póster de viajes', footer: 'Póster de viajes', menu: 'Tu año en un póster' },
    'location-history-viewer': {
      nav: 'Historial de ubicaciones',
      footer: 'Historial de ubicaciones',
      menu: 'Visor del historial de ubicaciones',
    },
    'hiking-time-calculator': { nav: 'Tiempo de caminata', footer: 'Tiempo de caminata' },
    'motorcycle-fuel-range-calculator': { nav: 'Autonomía', footer: 'Autonomía' },
    'pace-speed-converter': { nav: 'Convertidor de ritmo', footer: 'Convertidor de ritmo' },
    'daylight-calculator': { nav: 'Luz del día', footer: 'Luz del día' },
    'rever-alternative': { nav: 'Alternativa a REVER', footer: 'Alternativa a REVER', menu: 'Si vienes de REVER' },
    'relive-alternative': {
      nav: 'Alternativa a Relive',
      footer: 'Alternativa a Relive',
      menu: 'Si vienes de Relive',
    },
    'strava-alternative': {
      nav: 'Alternativa a Strava',
      footer: 'Alternativa a Strava',
      menu: 'Si vienes de Strava',
    },
    'scenic-alternative': {
      nav: 'Alternativa a Scenic',
      footer: 'Alternativa a Scenic',
      menu: 'Si vienes de Scenic',
    },
    'alltrails-alternative': {
      nav: 'Alternativa a AllTrails',
      footer: 'Alternativa a AllTrails',
      menu: 'Si vienes de AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Alternativa a Polarsteps',
      footer: 'Alternativa a Polarsteps',
      menu: 'Si vienes de Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Alternativa a Timeline',
      footer: 'Alternativa a Timeline',
      menu: 'Si vienes de Google Maps Timeline',
    },
    'motorcycle-ride-tracker': { nav: 'En moto', footer: 'En moto', menu: 'En moto' },
    'hiking-journal': { nav: 'Senderismo', footer: 'Senderismo', menu: 'Senderismo' },
    'road-trip-tracker': { nav: 'Viajes por carretera', footer: 'Viajes por carretera', menu: 'Viajes por carretera' },
    'paddling-boating-tracker': { nav: 'En el agua', footer: 'En el agua', menu: 'En el agua' },
    'flight-passenger-trip-tracker': {
      nav: 'Vuelos y pasajeros',
      footer: 'Vuelos y pasajeros',
      menu: 'Vuelos y pasajeros',
    },
  },
  menuHeadings: ['Qué hace', 'Herramientas gratis', 'Para tus viajes', 'Si cambias de app', 'Tus datos'],
  toolGroups: {
    gpx: { heading: 'Archivos GPX', intro: 'Ve, recorta, une, divide, limpia y convierte tracks GPS.' },
    photos: { heading: 'Fotos', intro: 'Mira dónde se tomó una foto, oculta la ubicación o agrégala desde tu track.' },
    history: {
      heading: 'Tu historial de viajes',
      intro: 'Convierte años de tracks e historial de ubicaciones en mapas y cifras.',
    },
    plan: {
      heading: 'Planea un viaje',
      intro: 'Cálculos rápidos para senderistas, motociclistas y quien quiera ganarle al atardecer.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'Visor y editor GPX',
      summary: 'Ve un archivo GPX en un mapa, recórtalo y descarga una copia limpia.',
    },
    'gpx-trimmer': {
      name: 'Recortador de GPX',
      summary: 'Corta el inicio y el final de un track y oculta dónde vives.',
    },
    'merge-gpx-files': {
      name: 'Unir archivos GPX',
      summary: 'Une tracks diarios o una salida grabada por partes en un solo GPX.',
    },
    'split-gpx-file': {
      name: 'Dividir un archivo GPX',
      summary: 'Corta un track largo en días, etapas o partes iguales.',
    },
    'gpx-cleaner': {
      name: 'Limpiador de GPX',
      summary: 'Quita saltos del GPS y puntos amontonados en las paradas, y reduce los puntos.',
    },
    'gpx-converter': {
      name: 'Convertidor de archivos GPS',
      summary: 'Convierte entre GPX, KML, KMZ, GeoJSON, TCX y CSV.',
    },
    'gpx-to-video': {
      name: 'GPX a video',
      summary: 'Convierte un track en un video: la ruta se dibuja sola en el mapa.',
    },
    'photo-location-remover': {
      name: 'Quitar la ubicación de las fotos',
      summary: 'Mira dónde se tomaron tus fotos y quita la ubicación.',
    },
    'geotag-photos': {
      name: 'Geoetiquetar fotos',
      summary: 'Agrega el lugar a las fotos de tu cámara a partir de tu track GPX.',
    },
    'travel-year-poster': {
      name: 'Póster de tu año de viajes',
      summary: 'Todas las rutas de tu año en un póster, con tus totales.',
    },
    'location-history-viewer': {
      name: 'Visor del historial de ubicaciones',
      summary: 'Abre tu exportación de Google Maps Timeline: viajes, lugares, países.',
    },
    'hiking-time-calculator': {
      name: 'Calculadora de tiempo de caminata',
      summary: 'Cuánto dura una caminata, según la distancia y el desnivel o un GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Calculadora de autonomía',
      summary: 'La autonomía de tu moto y dónde cargar gasolina en una ruta.',
    },
    'pace-speed-converter': {
      name: 'Convertidor de ritmo y velocidad',
      summary: 'Convierte min/km, min/mi, km/h, mph y nudos, y calcula el tiempo.',
    },
    'daylight-calculator': {
      name: 'Calculadora de luz del día',
      summary: 'Amanecer, atardecer y crepúsculo, y volver antes de que oscurezca.',
    },
  },
  nav: {
    mainNav: 'Principal',
    getApp: 'Descargar la app',
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    help: 'Ayuda',
    emailSupport: 'Escribir a soporte',
    downloadCta: 'Descargar en el App Store',
    language: 'Idioma',
    changeLanguage: 'Idioma: {language}. Cambiar idioma',
  },
  footer: {
    siteNav: 'Sitio',
    home: 'Inicio',
    support: 'Soporte',
    tagline: 'Una app para iPhone. Sin cuenta, sin nube.',
  },
};

export default copy;
