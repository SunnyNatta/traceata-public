import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'À propos', footer: 'À propos', menu: 'À propos de Traceata' },
    privacy: { nav: 'Confidentialité', footer: 'Politique de confidentialité', menu: 'Politique de confidentialité' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog : sorties, guides et nouveautés' },
    'trip-video': { nav: 'Vidéo de sortie', footer: 'Vidéo de sortie', menu: 'Vidéos de sortie avec vos photos' },
    'private-trip-journal': {
      nav: 'Carnet privé',
      footer: 'Carnet de voyage privé',
      menu: 'Un carnet de voyage privé',
    },
    tools: { nav: 'Outils gratuits', footer: 'Outils gratuits', menu: 'Tous les outils gratuits' },
    'gpx-viewer': { nav: 'Visionneuse GPX', footer: 'Visionneuse GPX', menu: 'Visionneuse et éditeur GPX' },
    'gpx-trimmer': { nav: 'Rogner un GPX', footer: 'Rogner un GPX' },
    'merge-gpx-files': { nav: 'Fusionner des GPX', footer: 'Fusionner des GPX' },
    'split-gpx-file': { nav: 'Diviser un GPX', footer: 'Diviser un GPX' },
    'gpx-cleaner': { nav: 'Nettoyer un GPX', footer: 'Nettoyer un GPX' },
    'gpx-converter': { nav: 'Convertisseur GPX', footer: 'Convertisseur GPX' },
    'photo-location-remover': {
      nav: 'Position des photos',
      footer: 'Position des photos',
      menu: 'Retirer la position des photos',
    },
    'geotag-photos': { nav: 'Géolocaliser des photos', footer: 'Géolocaliser des photos' },
    'gpx-to-video': { nav: 'GPX en vidéo', footer: 'GPX en vidéo' },
    'travel-year-poster': { nav: 'Affiche de voyage', footer: 'Affiche de voyage', menu: 'Votre année en affiche' },
    'location-history-viewer': {
      nav: 'Historique des positions',
      footer: 'Historique des positions',
      menu: 'Visionneuse d’historique des positions',
    },
    'hiking-time-calculator': { nav: 'Temps de randonnée', footer: 'Temps de randonnée' },
    'motorcycle-fuel-range-calculator': { nav: 'Autonomie en carburant', footer: 'Autonomie en carburant' },
    'pace-speed-converter': { nav: 'Convertisseur d’allure', footer: 'Convertisseur d’allure' },
    'daylight-calculator': { nav: 'Lumière du jour', footer: 'Lumière du jour' },
    'rever-alternative': { nav: 'Alternative à REVER', footer: 'Alternative à REVER', menu: 'Vous venez de REVER' },
    'relive-alternative': {
      nav: 'Alternative à Relive',
      footer: 'Alternative à Relive',
      menu: 'Vous venez de Relive',
    },
    'strava-alternative': {
      nav: 'Alternative à Strava',
      footer: 'Alternative à Strava',
      menu: 'Vous venez de Strava',
    },
    'scenic-alternative': {
      nav: 'Alternative à Scenic',
      footer: 'Alternative à Scenic',
      menu: 'Vous venez de Scenic',
    },
    'alltrails-alternative': {
      nav: 'Alternative à AllTrails',
      footer: 'Alternative à AllTrails',
      menu: 'Vous venez d’AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Alternative à Polarsteps',
      footer: 'Alternative à Polarsteps',
      menu: 'Vous venez de Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Alternative à Timeline',
      footer: 'Alternative à Timeline',
      menu: 'Vous venez de Google Maps Timeline',
    },
    'motorcycle-ride-tracker': { nav: 'Balades à moto', footer: 'Balades à moto', menu: 'Balades à moto' },
    'hiking-journal': { nav: 'Randonnée', footer: 'Randonnée', menu: 'Randonnée' },
    'road-trip-tracker': { nav: 'Road trips', footer: 'Road trips', menu: 'Road trips' },
    'paddling-boating-tracker': { nav: 'Sur l’eau', footer: 'Sur l’eau', menu: 'Sur l’eau' },
    'flight-passenger-trip-tracker': {
      nav: 'Vols et passagers',
      footer: 'Vols et passagers',
      menu: 'Vols et trajets en passager',
    },
  },
  menuHeadings: ['Ce que fait l’app', 'Outils gratuits', 'Pour vos sorties', 'Changer d’app', 'Vos données'],
  toolGroups: {
    gpx: {
      heading: 'Fichiers GPX',
      intro: 'Affichez, rognez, fusionnez, divisez, nettoyez et convertissez vos tracés GPS.',
    },
    photos: {
      heading: 'Photos',
      intro: 'Voyez où une photo a été prise, masquez ce lieu ou ajoutez-le depuis votre tracé.',
    },
    history: {
      heading: 'Votre historique de voyage',
      intro: 'Transformez des années de tracés et d’historique des positions en cartes et en chiffres.',
    },
    plan: {
      heading: 'Préparer une sortie',
      intro:
        'Des calculs rapides pour randonneurs, cyclistes, motards et tous ceux qui courent après le soleil couchant.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'Visionneuse et éditeur GPX',
      summary: 'Affichez un fichier GPX sur une carte, rognez-le et téléchargez une copie propre.',
    },
    'gpx-trimmer': {
      name: 'Rogner un GPX',
      summary: 'Coupez le début et la fin d’un tracé et cachez l’endroit où vous habitez.',
    },
    'merge-gpx-files': {
      name: 'Fusionner des fichiers GPX',
      summary: 'Réunissez les tracés de chaque jour, ou une balade enregistrée en plusieurs morceaux, en un seul GPX.',
    },
    'split-gpx-file': {
      name: 'Diviser un fichier GPX',
      summary: 'Découpez un long tracé en jours, en étapes ou en parts égales.',
    },
    'gpx-cleaner': {
      name: 'Nettoyer un GPX',
      summary: 'Supprimez les pics GPS et les amas de points à l’arrêt, et allégez le tracé.',
    },
    'gpx-converter': {
      name: 'Convertisseur de fichiers GPS',
      summary: 'Convertissez entre GPX, KML, KMZ, GeoJSON, TCX et CSV.',
    },
    'gpx-to-video': {
      name: 'GPX en vidéo',
      summary: 'Transformez un tracé en vidéo : l’itinéraire se dessine tout seul sur la carte.',
    },
    'photo-location-remover': {
      name: 'Retirer la position des photos',
      summary: 'Voyez où vos photos ont été prises et supprimez la position.',
    },
    'geotag-photos': {
      name: 'Géolocaliser des photos',
      summary: 'Ajoutez le lieu aux photos de votre appareil photo grâce à votre tracé GPX.',
    },
    'travel-year-poster': {
      name: 'Affiche de votre année de voyage',
      summary: 'Tous les itinéraires de votre année sur une seule affiche, avec vos totaux.',
    },
    'location-history-viewer': {
      name: 'Visionneuse d’historique des positions',
      summary: 'Ouvrez votre export Google Maps Timeline : sorties, lieux, pays.',
    },
    'hiking-time-calculator': {
      name: 'Calculateur de temps de randonnée',
      summary: 'Combien de temps dure une randonnée, d’après la distance et le dénivelé, ou un GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Calculateur d’autonomie en carburant',
      summary: 'L’autonomie de votre moto et où faire le plein sur un itinéraire.',
    },
    'pace-speed-converter': {
      name: 'Convertisseur d’allure et de vitesse',
      summary: 'Convertissez min/km, min/mi, km/h, mph et nœuds, et calculez le temps.',
    },
    'daylight-calculator': {
      name: 'Calculateur de lumière du jour',
      summary: 'Lever et coucher du soleil, crépuscule, et retour avant la nuit.',
    },
  },
  nav: {
    mainNav: 'Principal',
    getApp: 'Obtenir l’app',
    menu: 'Menu',
    closeMenu: 'Fermer le menu',
    help: 'Aide',
    emailSupport: 'Écrire à l’assistance',
    downloadCta: 'Télécharger dans l’App Store',
    language: 'Langue',
    changeLanguage: 'Langue : {language}. Changer de langue',
  },
  footer: {
    siteNav: 'Site',
    home: 'Accueil',
    support: 'Assistance',
    tagline: 'Une app pour iPhone. Sans compte, sans cloud.',
  },
};

export default copy;
