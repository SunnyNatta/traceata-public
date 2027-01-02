import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'Chi siamo', footer: 'Chi siamo', menu: 'Cos’è Traceata' },
    privacy: { nav: 'Privacy', footer: 'Informativa sulla privacy', menu: 'Informativa sulla privacy' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog: viaggi, guide e novità' },
    'trip-video': { nav: 'Video del viaggio', footer: 'Video del viaggio', menu: 'Video dei viaggi con le tue foto' },
    'private-trip-journal': {
      nav: 'Diario privato',
      footer: 'Diario di viaggio privato',
      menu: 'Un diario di viaggio privato',
    },
    tools: { nav: 'Strumenti gratuiti', footer: 'Strumenti gratuiti', menu: 'Tutti gli strumenti gratuiti' },
    'gpx-viewer': { nav: 'Visualizzatore GPX', footer: 'Visualizzatore GPX', menu: 'Visualizzatore ed editor GPX' },
    'gpx-trimmer': { nav: 'Taglia GPX', footer: 'Taglia GPX' },
    'merge-gpx-files': { nav: 'Unisci GPX', footer: 'Unisci GPX' },
    'split-gpx-file': { nav: 'Dividi GPX', footer: 'Dividi GPX' },
    'gpx-cleaner': { nav: 'Pulisci GPX', footer: 'Pulisci GPX' },
    'gpx-converter': { nav: 'Convertitore GPX', footer: 'Convertitore GPX' },
    'photo-location-remover': {
      nav: 'Posizione foto',
      footer: 'Posizione foto',
      menu: 'Rimuovi la posizione dalle foto',
    },
    'geotag-photos': { nav: 'Geotagga foto', footer: 'Geotagga foto' },
    'gpx-to-video': { nav: 'Da GPX a video', footer: 'Da GPX a video' },
    'travel-year-poster': { nav: 'Poster dei viaggi', footer: 'Poster dei viaggi', menu: 'Il tuo anno in un poster' },
    'location-history-viewer': {
      nav: 'Cronologia posizioni',
      footer: 'Cronologia posizioni',
      menu: 'Visualizzatore della cronologia delle posizioni',
    },
    'hiking-time-calculator': { nav: 'Tempi di escursione', footer: 'Tempi di escursione' },
    'motorcycle-fuel-range-calculator': { nav: 'Autonomia', footer: 'Autonomia' },
    'pace-speed-converter': { nav: 'Convertitore di passo', footer: 'Convertitore di passo' },
    'daylight-calculator': { nav: 'Ore di luce', footer: 'Ore di luce' },
    'rever-alternative': { nav: 'Alternativa a REVER', footer: 'Alternativa a REVER', menu: 'Arrivi da REVER' },
    'relive-alternative': { nav: 'Alternativa a Relive', footer: 'Alternativa a Relive', menu: 'Arrivi da Relive' },
    'strava-alternative': { nav: 'Alternativa a Strava', footer: 'Alternativa a Strava', menu: 'Arrivi da Strava' },
    'scenic-alternative': { nav: 'Alternativa a Scenic', footer: 'Alternativa a Scenic', menu: 'Arrivi da Scenic' },
    'alltrails-alternative': {
      nav: 'Alternativa ad AllTrails',
      footer: 'Alternativa ad AllTrails',
      menu: 'Arrivi da AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Alternativa a Polarsteps',
      footer: 'Alternativa a Polarsteps',
      menu: 'Arrivi da Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Alternativa a Timeline',
      footer: 'Alternativa a Timeline',
      menu: 'Arrivi da Google Maps Timeline',
    },
    'motorcycle-ride-tracker': { nav: 'Giri in moto', footer: 'Giri in moto', menu: 'Giri in moto' },
    'hiking-journal': { nav: 'Escursionismo', footer: 'Escursionismo', menu: 'Escursionismo' },
    'road-trip-tracker': { nav: 'Viaggi in auto', footer: 'Viaggi in auto', menu: 'Viaggi in auto' },
    'paddling-boating-tracker': { nav: 'Sull’acqua', footer: 'Sull’acqua', menu: 'Sull’acqua' },
    'flight-passenger-trip-tracker': {
      nav: 'Voli e passeggeri',
      footer: 'Voli e passeggeri',
      menu: 'Voli e passeggeri',
    },
  },
  menuHeadings: ['Cosa fa', 'Strumenti gratuiti', 'Per i tuoi viaggi', 'Cambiare app', 'I tuoi dati'],
  toolGroups: {
    gpx: { heading: 'File GPX', intro: 'Visualizza, taglia, unisci, dividi, pulisci e converti tracce GPS.' },
    photos: {
      heading: 'Foto',
      intro: 'Scopri dove è stata scattata una foto, nascondi il luogo o aggiungilo dalla tua traccia.',
    },
    history: {
      heading: 'La tua storia di viaggio',
      intro: 'Trasforma anni di tracce e di cronologia delle posizioni in mappe e numeri.',
    },
    plan: {
      heading: 'Pianifica un viaggio',
      intro: 'Calcoli rapidi per escursionisti, motociclisti e chiunque faccia a gara con il tramonto.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'Visualizzatore ed editor GPX',
      summary: 'Guarda un file GPX su una mappa, taglialo e scarica una copia pulita.',
    },
    'gpx-trimmer': {
      name: 'Taglia GPX',
      summary: 'Taglia l’inizio e la fine di una traccia e nascondi dove abiti.',
    },
    'merge-gpx-files': {
      name: 'Unisci file GPX',
      summary: 'Unisci in un solo GPX le tracce di ogni giorno o un giro registrato a pezzi.',
    },
    'split-gpx-file': {
      name: 'Dividi un file GPX',
      summary: 'Dividi una traccia lunga in giorni, tappe o parti uguali.',
    },
    'gpx-cleaner': {
      name: 'Pulisci GPX',
      summary: 'Elimina i picchi del GPS e i grumi di punti delle soste, e riduci i punti.',
    },
    'gpx-converter': {
      name: 'Convertitore di file GPS',
      summary: 'Converti tra GPX, KML, KMZ, GeoJSON, TCX e CSV.',
    },
    'gpx-to-video': {
      name: 'Da GPX a video',
      summary: 'Trasforma una traccia in un video: il percorso si disegna da solo sulla mappa.',
    },
    'photo-location-remover': {
      name: 'Rimuovi posizione dalle foto',
      summary: 'Scopri dove sono state scattate le tue foto e rimuovi la posizione.',
    },
    'geotag-photos': {
      name: 'Geotagga le foto',
      summary: 'Aggiungi il luogo alle foto della fotocamera dalla tua traccia GPX.',
    },
    'travel-year-poster': {
      name: 'Poster del tuo anno di viaggi',
      summary: 'Tutti i percorsi del tuo anno in un solo poster, con i tuoi totali.',
    },
    'location-history-viewer': {
      name: 'Visualizzatore della cronologia delle posizioni',
      summary: 'Apri l’esportazione di Google Maps Timeline: viaggi, luoghi, paesi.',
    },
    'hiking-time-calculator': {
      name: 'Calcolatore dei tempi di escursione',
      summary: 'Quanto dura un’escursione, da distanza e dislivello o da un GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Calcolatore di autonomia',
      summary: 'L’autonomia della tua moto e dove fare rifornimento lungo un percorso.',
    },
    'pace-speed-converter': {
      name: 'Convertitore di passo e velocità',
      summary: 'Converti min/km, min/mi, km/h, mph e nodi, e calcola il tempo.',
    },
    'daylight-calculator': {
      name: 'Calcolatore delle ore di luce',
      summary: 'Alba, tramonto e crepuscolo, per rientrare prima che faccia buio.',
    },
  },
  nav: {
    mainNav: 'Principale',
    getApp: 'Scarica l’app',
    menu: 'Menu',
    closeMenu: 'Chiudi il menu',
    help: 'Aiuto',
    emailSupport: 'Scrivi all’assistenza',
    downloadCta: 'Scarica su App Store',
    language: 'Lingua',
    changeLanguage: 'Lingua: {language}. Cambia lingua',
  },
  footer: {
    siteNav: 'Sito',
    home: 'Home',
    support: 'Assistenza',
    tagline: 'Un’app per iPhone. Niente account, niente cloud.',
  },
};

export default copy;
