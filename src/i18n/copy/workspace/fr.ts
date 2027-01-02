// The markup words of the GPX workspace (src/components/gpx/) and of the drop card every file tool starts from
// (src/components/tools/FileDropZone.astro). Words the scripts also write (tab names, Undo, join modes) are in
// src/i18n/ui/workspace/ and src/i18n/ui/gpx/, so each sentence has one home.
import type { WorkspaceCopy } from './en';

const copy: WorkspaceCopy = {
  dropZone: {
    /** Between the drop card's title and its button: "Drop a GPX file here / or / Choose a GPX file". */
    or: 'ou',
  },
  workspace: {
    /** The drop card's words when a page gives none (the GPX viewer). */
    dropTitle: 'Déposez un fichier GPX ici',
    dropButton: 'Choisir un fichier GPX',
    dropFine: 'Votre fichier est lu dans ce navigateur. Il n’est jamais envoyé et rien n’est conservé.',
    stageLabel: 'Espace de travail GPX',
    zoomIn: 'Zoom avant',
    zoomOut: 'Zoom arrière',
    fullScreen: 'Plein écran',
    mapLabel: 'Carte du fichier GPX',
    mapLoading: 'Chargement de la carte…',
    dismiss: 'Ignorer',
    undo: 'Annuler',
    closeMessage: 'Fermer le message',
    dropToOpen: 'Déposez pour ouvrir',
  },
  panel: {
    label: 'Détails du fichier',
    more: 'Plus',
    openAnother: 'Ouvrir un autre fichier',
    downloadGpx: 'Télécharger le GPX',
    closeFile: 'Fermer le fichier',
    close: 'Fermer',
    tabsLabel: 'Outils de l’espace de travail',
    units: 'Unités',
    /** The privacy line under the file's details. */
    note: 'Votre fichier a été lu dans ce navigateur. Il n’est ni envoyé ni conservé. Les tuiles de carte viennent d’<a href="/privacy/#map-tiles">OpenFreeMap</a>.',
  },
  actionBar: {
    cancel: 'Annuler',
  },
  dialog: {
    cancel: 'Annuler',
  },
  charts: {
    speed: 'Vitesse',
    elevation: 'Altitude',
    /** The charts' accessible names. */
    speedLabel: 'Vitesse le long du tracé. Utilisez les flèches du clavier pour vous y déplacer.',
    elevationLabel: 'Altitude le long du tracé. Utilisez les flèches du clavier pour vous y déplacer.',
  },
  coloring: {
    legend: 'Superposition sur la carte',
    solid: 'Uni',
    speed: 'Vitesse',
    elevation: 'Altitude',
    needsTimes: 'Nécessite des heures dans le fichier',
    needsElevation: 'Nécessite des altitudes dans le fichier',
    bands: { fast: 'Rapide', cruise: 'Croisière', slow: 'Lent', crawl: 'Très lent', stopped: 'À l’arrêt' },
    low: 'Bas',
    high: 'Haut',
    scale: 'Échelle de vitesse',
    scales: {
      foot: 'À pied',
      cycling: 'À vélo',
      driving: 'En voiture',
      'water-snow-air': 'Eau, neige et air',
    },
  },
  trim: {
    keepFrom: 'Garder de',
    /** The second slider's label, read after "Keep from …". */
    to: 'à',
    zones: 'Zones de confidentialité',
    startZone: 'Masquer autour du départ',
    endZone: 'Masquer autour de l’arrivée',
    routesKept: 'Les itinéraires planifiés du fichier restent tels quels.',
    alsoRemove: 'Supprimer aussi',
    times: 'Heures',
    timesHint:
      'Masque le moment où vous étiez là. La vitesse et la durée ne peuvent pas être calculées sans les heures.',
    sensor: 'Données des capteurs et de l’appareil',
    sensorHint: 'Fréquence cardiaque, cadence et données similaires.',
  },
  clean: {
    rules: 'Règles',
    spikes: 'Supprimer les pics GPS',
    activity: 'Activité',
    activities: {
      foot: 'À pied',
      cycling: 'À vélo',
      driving: 'En voiture',
      'water-snow-air': 'Bateau, neige ou avion',
    },
    stops: 'Fusionner les amas d’arrêt',
    radius: 'Rayon',
    duplicates: 'Supprimer les points en double',
    reduce: 'Réduire à au plus',
    budget: 'Points',
    showRemoved: 'Afficher les points supprimés',
    showRemovedHint: 'Les pics sont des points rouges, les arrêts fusionnés des anneaux dorés.',
    compare: 'Avant et après',
    before: 'Avant',
    after: 'Après',
    rows: { points: 'Points', distance: 'Distance', maxSpeed: 'Vitesse max.', climb: 'Dénivelé' },
  },
  split: {
    by: 'Diviser par',
    day: 'Jour',
    stops: 'Arrêts',
    equal: 'Parts égales',
    points: 'Points que je choisis',
    zone: 'Fuseau horaire',
    gap: 'Écart d’au moins',
    parts: 'Parties',
    cutAt: 'Couper à',
    addCut: 'Couper ici',
    cuts: 'Coupes',
    /** `{max}` is the most cuts allowed. */
    cutsHint: 'Touchez le tracé sur la carte pour y placer le curseur. Jusqu’à {max} coupes.',
    copyWaypoints: 'Copier les points de passage dans chaque partie',
    copyWaypointsHint: 'Désactivé : chaque point de passage va dans la partie la plus proche.',
    routesKept: 'Les itinéraires planifiés du fichier sont gardés dans la partie 1.',
    partsLabel: 'Les parties',
  },
  merge: {
    files: 'Fichiers',
    sort: 'Trier par heure',
    add: 'Ajouter des fichiers',
    join: 'Comment relier',
    name: 'Nom',
  },
  export: {
    format: 'Format',
    tcxNeedsTimes: 'TCX nécessite une heure sur chaque point.',
    carriesOver: 'Ce qui est repris',
  },
};

export default copy;
