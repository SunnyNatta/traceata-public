// The Video mode's words, in French, including the words drawn into the video frame itself.
import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'Titre',
    shape: 'Format',
    length: 'Durée',
    quality: 'Qualité',
    map: 'Carte',
    show: 'Afficher',
    makeVideo: 'Créer la vidéo',
    makingVideo: 'Création de la vidéo…',
    downloadMp4: 'Télécharger le MP4',
    share: 'Partager',
    changeSettings: 'Modifier les réglages et en créer une autre',
    tooShort: 'Ce tracé est trop court pour être dessiné.',
  },
  shapes: { tall: 'Vertical 9:16', square: 'Carré', wide: 'Horizontal 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Titre', hint: 'Le titre et la date en haut' },
    stats: { hint: 'Défilent à mesure que l’itinéraire se dessine' },
    elevation: { label: 'Profil d’altitude', hint: 'Se remplit en bas de l’image' },
    photos: { label: 'Photos' },
  },
  notes: {
    noTimes: 'Ce tracé n’a pas d’horaires, le temps est donc omis',
    noElevation: 'Ce tracé n’a pas d’altitude',
    addPhotos: 'Ajoutez des photos dans l’onglet Photos',
    photosNeedTimes: 'Le tracé doit contenir des horaires pour placer les photos',
  },
  stats: {
    all: 'Distance, temps et dénivelé',
    time: 'Distance et temps',
    climb: 'Distance et dénivelé',
    distance: 'Distance',
  },
  photosHint: forms({
    one: '{n} photo placée dans l’onglet Photos',
    many: '{n} de photos placées dans l’onglet Photos',
    other: '{n} photos placées dans l’onglet Photos',
  }),
  make: {
    underAMinute: 'Moins d’une minute de création',
    minutes: forms({
      one: 'Environ {n} minute de création',
      many: 'Environ {n} minutes de création',
      other: 'Environ {n} minutes de création',
    }),
  },
  summary: '{width} × {height}, {seconds} s. {make}, environ {size}.',
  preview: {
    heading: 'Aperçu',
    play: 'Lire l’aperçu',
    pause: 'Mettre l’aperçu en pause',
    position: 'Position dans l’aperçu',
    updating: 'Mise à jour de la carte…',
    credit: '© OpenMapTiles © contributeurs d’OpenStreetMap',
    note: 'L’aperçu utilise le vrai moteur de rendu, en petit format. Carte © OpenMapTiles © contributeurs d’OpenStreetMap, mention aussi inscrite dans la vidéo.',
    size: '{width} × {height} · {fps} i/s',
    canvasLabel: 'Un aperçu de la vidéo',
  },
  making: {
    heading: 'Création de votre vidéo',
    mapLoaded: 'Carte chargée',
    drawing: 'Dessin des images',
    saving: 'Enregistrement du MP4',
    keepOpen:
      'Gardez cet onglet ouvert. C’est plus rapide quand l’onglet est au premier plan\u202f; en arrière-plan, le navigateur ralentit la création.',
    cancel: 'Annuler',
    noUpload: 'Rien n’est envoyé. La vidéo est créée sur cet appareil.',
    workingOut: 'Calcul du temps restant…',
    line: '{width} × {height}, {seconds} s, carte {map}',
    secondsLeft: 'Environ {n} s restantes',
    minutesLeft: 'Environ {n} min restantes',
  },
  ready: {
    heading: 'Votre vidéo est prête',
    appTitle: 'Vos photos, choisies pour vous.',
    appBody:
      ' L’app Traceata crée cette vidéo sur iPhone avec des cartes satellite, des notes et jusqu’à 20 photos, retrouvées selon le moment et le lieu où vous les avez prises.',
    appLink: { label: 'Voir les vidéos de sortie', href: '/trip-video/' },
    madeIn: 'Créée en {duration} sur cet appareil.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Votre vidéo terminée',
    fileSuffix: 'video',
    stepLabel: 'Vidéo créée',
  },
  frame: {
    distance: 'Distance',
    time: 'Temps',
    climb: 'Dénivelé',
    madeWith: 'Créé avec Traceata · traceata.com',
    total: '{value} {unit}',
    climbTotal: '{value} {unit} de dénivelé',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'Ce navigateur ne peut pas créer de vidéos',
    body: 'Il peut afficher l’aperçu, mais pas enregistrer de MP4. Une version récente de Chrome, Edge, Safari ou Firefox le peut.',
  },
  no1080: { title: 'Ce navigateur ne peut pas créer de vidéo en 1080p.', body: 'Choisissez 720p.' },
  backToSettings: 'Retour aux réglages',
  tryAgain: 'Réessayer',
  tryAt720: 'Réessayer en 720p',
  failures: {
    mapTitle: 'La carte ne s’est pas chargée',
    mapBody: 'La vidéo a besoin du fond de carte. Vérifiez votre connexion, puis réessayez.',
    finishTitle: 'La vidéo n’a pas pu être terminée',
    memory1080: 'Le navigateur a manqué de mémoire en 1080p. Essayez en 720p, ou une vidéo plus courte.',
    memory: 'Le navigateur a manqué de mémoire. Essayez une vidéo plus courte.',
    other: 'Un problème est survenu pendant la création de la vidéo. Réessayez.',
  },
};

export default ui;
