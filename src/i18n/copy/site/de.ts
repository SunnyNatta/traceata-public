import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'Über Traceata', footer: 'Über Traceata', menu: 'Über Traceata' },
    privacy: { nav: 'Datenschutz', footer: 'Datenschutzerklärung', menu: 'Datenschutzerklärung' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog: Touren, Anleitungen und News' },
    'trip-video': { nav: 'Tourvideo', footer: 'Tourvideo', menu: 'Tourvideos mit deinen Fotos' },
    'private-trip-journal': {
      nav: 'Privates Tagebuch',
      footer: 'Privates Reisetagebuch',
      menu: 'Ein privates Reisetagebuch',
    },
    tools: { nav: 'Gratis-Tools', footer: 'Gratis-Tools', menu: 'Alle Gratis-Tools' },
    'gpx-viewer': { nav: 'GPX-Viewer', footer: 'GPX-Viewer', menu: 'GPX-Viewer und -Editor' },
    'gpx-trimmer': { nav: 'GPX kürzen', footer: 'GPX kürzen' },
    'merge-gpx-files': { nav: 'GPX zusammenfügen', footer: 'GPX zusammenfügen' },
    'split-gpx-file': { nav: 'GPX teilen', footer: 'GPX teilen' },
    'gpx-cleaner': { nav: 'GPX bereinigen', footer: 'GPX bereinigen' },
    'gpx-converter': { nav: 'GPX-Konverter', footer: 'GPX-Konverter' },
    'photo-location-remover': {
      nav: 'Foto-Standorte',
      footer: 'Foto-Standorte',
      menu: 'Standort aus Fotos entfernen',
    },
    'geotag-photos': { nav: 'Fotos geotaggen', footer: 'Fotos geotaggen' },
    'gpx-to-video': { nav: 'GPX zu Video', footer: 'GPX zu Video' },
    'travel-year-poster': { nav: 'Reiseposter', footer: 'Reiseposter', menu: 'Dein Jahr als Poster' },
    'location-history-viewer': {
      nav: 'Standortverlauf',
      footer: 'Standortverlauf',
      menu: 'Standortverlauf ansehen',
    },
    'hiking-time-calculator': { nav: 'Wanderzeit', footer: 'Wanderzeit' },
    'motorcycle-fuel-range-calculator': { nav: 'Tankreichweite', footer: 'Tankreichweite' },
    'pace-speed-converter': { nav: 'Tempo-Rechner', footer: 'Tempo-Rechner' },
    'daylight-calculator': { nav: 'Tageslicht', footer: 'Tageslicht' },
    'rever-alternative': { nav: 'REVER-Alternative', footer: 'REVER-Alternative', menu: 'Umstieg von REVER' },
    'relive-alternative': { nav: 'Relive-Alternative', footer: 'Relive-Alternative', menu: 'Umstieg von Relive' },
    'strava-alternative': { nav: 'Strava-Alternative', footer: 'Strava-Alternative', menu: 'Umstieg von Strava' },
    'scenic-alternative': { nav: 'Scenic-Alternative', footer: 'Scenic-Alternative', menu: 'Umstieg von Scenic' },
    'alltrails-alternative': {
      nav: 'AllTrails-Alternative',
      footer: 'AllTrails-Alternative',
      menu: 'Umstieg von AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Polarsteps-Alternative',
      footer: 'Polarsteps-Alternative',
      menu: 'Umstieg von Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Timeline-Alternative',
      footer: 'Timeline-Alternative',
      menu: 'Umstieg von Google Maps Timeline',
    },
    'motorcycle-ride-tracker': { nav: 'Motorradtouren', footer: 'Motorradtouren', menu: 'Motorradtouren' },
    'hiking-journal': { nav: 'Wandern', footer: 'Wandern', menu: 'Wandern' },
    'road-trip-tracker': { nav: 'Roadtrips', footer: 'Roadtrips', menu: 'Roadtrips' },
    'paddling-boating-tracker': { nav: 'Auf dem Wasser', footer: 'Auf dem Wasser', menu: 'Auf dem Wasser' },
    'flight-passenger-trip-tracker': {
      nav: 'Flüge und Mitfahrten',
      footer: 'Flüge und Mitfahrten',
      menu: 'Flüge und Mitfahrten',
    },
  },
  menuHeadings: ['Was es kann', 'Gratis-Tools', 'Für deine Touren', 'App wechseln', 'Deine Daten'],
  toolGroups: {
    gpx: {
      heading: 'GPX-Dateien',
      intro: 'GPS-Spuren ansehen, kürzen, zusammenfügen, teilen, bereinigen und umwandeln.',
    },
    photos: {
      heading: 'Fotos',
      intro: 'Sieh, wo ein Foto entstanden ist, verbirg den Ort oder füge ihn aus deiner Spur hinzu.',
    },
    history: {
      heading: 'Deine Reisegeschichte',
      intro: 'Mach aus Jahren voller Spuren und Standortverlauf Karten und Zahlen.',
    },
    plan: {
      heading: 'Eine Tour planen',
      intro:
        'Schnelle Rechnungen fürs Wandern, fürs Fahren und für alle, die mit dem Sonnenuntergang um die Wette laufen.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'GPX-Viewer und -Editor',
      summary: 'Sieh eine GPX-Datei auf der Karte, kürze sie und lade eine saubere Kopie herunter.',
    },
    'gpx-trimmer': {
      name: 'GPX kürzen',
      summary: 'Schneide Anfang und Ende einer Spur ab und verbirg, wo du wohnst.',
    },
    'merge-gpx-files': {
      name: 'GPX-Dateien zusammenfügen',
      summary: 'Füge Tagesspuren oder eine in Teilen aufgezeichnete Fahrt zu einer GPX zusammen.',
    },
    'split-gpx-file': {
      name: 'GPX-Datei teilen',
      summary: 'Teile eine lange Spur in Tage, Etappen oder gleiche Teile.',
    },
    'gpx-cleaner': {
      name: 'GPX bereinigen',
      summary: 'Entferne GPS-Ausreißer und Punktwolken an Stopps und reduziere die Punkte.',
    },
    'gpx-converter': {
      name: 'GPS-Dateikonverter',
      summary: 'Wandle zwischen GPX, KML, KMZ, GeoJSON, TCX und CSV um.',
    },
    'gpx-to-video': {
      name: 'GPX zu Video',
      summary: 'Mach aus einer Spur ein Video: Die Route zeichnet sich selbst auf die Karte.',
    },
    'photo-location-remover': {
      name: 'Foto-Standort entfernen',
      summary: 'Sieh, wo deine Fotos entstanden sind, und entferne den Standort.',
    },
    'geotag-photos': {
      name: 'Fotos geotaggen',
      summary: 'Ergänze Kamerafotos um den Ort aus deiner GPX-Spur.',
    },
    'travel-year-poster': {
      name: 'Reisejahr-Poster',
      summary: 'Jede Route deines Jahres auf einem Poster, mit deinen Summen.',
    },
    'location-history-viewer': {
      name: 'Standortverlauf-Viewer',
      summary: 'Öffne deinen Export aus Google Maps Timeline: Touren, Orte, Länder.',
    },
    'hiking-time-calculator': {
      name: 'Wanderzeit-Rechner',
      summary: 'Wie lange eine Wanderung dauert, aus Strecke und Anstieg oder aus einer GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Tankreichweiten-Rechner',
      summary: 'Die Reichweite deines Motorrads und wo du auf einer Route tanken solltest.',
    },
    'pace-speed-converter': {
      name: 'Pace- und Tempo-Rechner',
      summary: 'Rechne min/km, min/mi, km/h, mph und Knoten um und ermittle die Zeit.',
    },
    'daylight-calculator': {
      name: 'Tageslicht-Rechner',
      summary: 'Sonnenaufgang, Sonnenuntergang und Dämmerung, und zurück vor der Dunkelheit.',
    },
  },
  nav: {
    mainNav: 'Hauptmenü',
    getApp: 'App laden',
    menu: 'Menü',
    closeMenu: 'Menü schließen',
    help: 'Hilfe',
    emailSupport: 'Support per E-Mail',
    downloadCta: 'Laden im App Store',
    language: 'Sprache',
    changeLanguage: 'Sprache: {language}. Sprache ändern',
  },
  footer: {
    siteNav: 'Website',
    home: 'Startseite',
    support: 'Support',
    tagline: 'Eine iPhone-App. Kein Konto, keine Cloud.',
  },
};

export default copy;
