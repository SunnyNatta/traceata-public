// The photo tools' words, in French. `{n}`, `{done}`, `{total}` are numbers; `{name}` is a photo's file name.
import type { PluralForms } from '../../../lib/calc/words';
import type { PhotosUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: PhotosUi = {
  messages: {
    unsupported: {
      heic: 'Les photos HEIC ne peuvent pas encore être lues. Partagez-les ou exportez-les en JPEG (sur iPhone\u00a0: Réglages › Appareil photo › Formats › Le plus compatible, ou partagez-les depuis Photos).',
      unsupported: 'Seules les photos JPEG sont prises en charge pour le moment.',
      damaged: 'Impossible de lire cette photo. Elle est peut-être endommagée.',
    },
    tooBig: '{name} dépasse 50 MB et n’a pas été ajoutée.',
    tooMany: forms({
      one: 'Vous pouvez vérifier au plus 500 photos à la fois. {n} photo n’a pas été ajoutée.',
      many: 'Vous pouvez vérifier au plus 500 photos à la fois. {n} de photos n’ont pas été ajoutées.',
      other: 'Vous pouvez vérifier au plus 500 photos à la fois. {n} photos n’ont pas été ajoutées.',
    }),
    summary: {
      noneOne: 'Cette photo n’indique pas où elle a été prise.',
      noneMany: forms({
        one: 'Aucune de ces {n} photos n’indique où elle a été prise.',
        many: 'Aucune de ces {n} de photos n’indique où elle a été prise.',
        other: 'Aucune de ces {n} photos n’indique où elle a été prise.',
      }),
      lead: forms({
        one: '{located} photo sur {total}',
        many: '{located} sur {total} photos',
        other: '{located} sur {total} photos',
      }),
      rest: forms({
        one: ' indique où elle a été prise.',
        many: '\u00a0: lieu de prise de vue connu.',
        other: '\u00a0: lieu de prise de vue connu.',
      }),
    },
    cleaned: forms({
      one: '{n} copie nettoyée créée. Vos photos d’origine ne sont pas modifiées.',
      many: '{n} de copies nettoyées créées. Vos photos d’origine ne sont pas modifiées.',
      other: '{n} copies nettoyées créées. Vos photos d’origine ne sont pas modifiées.',
    }),
    download: {
      empty: 'Télécharger les photos nettoyées',
      count: forms({
        one: 'Télécharger {n} photo nettoyée',
        many: 'Télécharger {n} de photos nettoyées',
        other: 'Télécharger {n} photos nettoyées',
      }),
    },
    tooBigBatch:
      'Ces photos dépassent 1 GB au total. Décochez-en quelques-unes pour les télécharger en plus petits lots.',
    shareLimit: 'Partagez au plus 50 photos à la fois.',
    shareFailed:
      'La feuille de partage ne s’est pas ouverte. Appuyez de nouveau sur Enregistrer ou partager, ou utilisez Télécharger.',
    cleanFailed: 'Certaines photos n’ont pas pu être nettoyées. Elles sont signalées dans la liste.',
    cleaning: forms({
      one: 'Nettoyage de {done} photo sur {total}…',
      many: 'Nettoyage de {done} photos sur {total}…',
      other: 'Nettoyage de {done} photos sur {total}…',
    }),
    reading: forms({
      one: 'Lecture de {done} photo sur {total}…',
      many: 'Lecture de {done} photos sur {total}…',
      other: 'Lecture de {done} photos sur {total}…',
    }),
    coordinate: '{lat}° {ns}, {lon}° {ew}',
    hemisphere: { north: 'N', south: 'S', east: 'E', west: 'O' },
    archive: { location: 'photos-sans-position.zip', all: 'photos-sans-metadonnees.zip' },
  },

  place: {
    before: 'Prise {duration} avant le début du tracé',
    after: 'Prise {duration} après la fin du tracé',
    gap: 'Prise pendant une interruption de {duration} du tracé',
    gapUnknown: 'Prise pendant une interruption du tracé',
    summary: {
      onTrack: forms({
        one: '{n} photo sur le tracé',
        many: '{n} de photos sur le tracé',
        other: '{n} photos sur le tracé',
      }),
      own: forms({
        one: '{n} avec sa propre position',
        many: '{n} avec leur propre position',
        other: '{n} avec leur propre position',
      }),
      withoutTime: forms({ one: '{n} sans heure', many: '{n} sans heure', other: '{n} sans heure' }),
      separator: ' · ',
    },
    waypoints: forms({
      one: '{n} point de passage photo ajouté',
      many: '{n} de points de passage photo ajoutés',
      other: '{n} points de passage photo ajoutés',
    }),
  },

  geotag: {
    archiveSuffix: 'photos-geolocalisees',
    failed: 'Certaines photos n’ont pas pu être écrites. Elles sont signalées dans la liste.',
    download: {
      empty: 'Télécharger les photos géolocalisées',
      count: forms({
        one: 'Télécharger {n} photo géolocalisée',
        many: 'Télécharger {n} de photos géolocalisées',
        other: 'Télécharger {n} photos géolocalisées',
      }),
    },
    tooMuchData: '{name} contient trop de données pour y ajouter une position.',
    done: forms({
      one: '{n} copie géolocalisée créée. Vos photos d’origine ne sont pas modifiées.',
      many: '{n} de copies géolocalisées créées. Vos photos d’origine ne sont pas modifiées.',
      other: '{n} copies géolocalisées créées. Vos photos d’origine ne sont pas modifiées.',
    }),
    progress: forms({
      one: 'Ajout de la position à {done} photo sur {total}…',
      many: 'Ajout de la position à {done} photos sur {total}…',
      other: 'Ajout de la position à {done} photos sur {total}…',
    }),
    failedNote: 'Impossible de lire {name} pour y ajouter une position. Elle est peut-être endommagée.',
  },

  remover: {
    dropTitle: 'Déposez vos photos ici',
    dropButton: 'Choisir les photos',
    dropFine:
      'Vos photos sont lues dans ce navigateur. Elles ne sont jamais envoyées, et les images elles-mêmes ne sont jamais modifiées.',
    addMore: 'Ajouter des photos',
    clear: 'Vider la liste',
    unitsLegend: 'Unités d’altitude',
    metres: 'Mètres',
    feet: 'Pieds',
    showMap: 'Afficher les photos sur une carte',
    hideMap: 'Masquer la carte',
    mapHint: 'Charge des tuiles de carte depuis OpenFreeMap pour les lieux où vos photos ont été prises.',
    mapLabel: 'Carte des lieux où les photos ont été prises',
    mapUnavailable: 'Ce navigateur ne peut pas afficher la carte. La liste indique chaque lieu.',
    cleanTitle: 'Créer des copies sans ces données',
    removeLegend: 'Ce qu’il faut supprimer',
    locationOnly: 'La position seulement',
    allData: 'Toutes les données cachées',
    hintLocation: 'Le choix le plus sûr pour partager, qui garde les détails de vos photos.',
    hintAll: 'Supprime aussi la date, l’appareil photo et tout le reste.',
    share: 'Enregistrer ou partager…',
    include: 'Inclure {name}',
    badge: 'Position',
    noLocation: 'Sans position',
    cleanedRow: 'Nettoyée',
    showOnMap: 'Afficher sur la carte',
    showOnMapLabel: 'Afficher sur la carte\u00a0: {name}',
    pinLabel: '{name}, prise le {taken}',
  },

  mode: {
    heading: 'Photos',
    add: 'Ajouter des photos',
    hint: 'Des photos JPEG, jusqu’à 500. Chacune est placée là où vous étiez quand vous l’avez prise, d’après l’heure.',
    clockLegend: 'L’horloge de l’appareil photo',
    zoneLabel: 'L’horloge de l’appareil photo était réglée sur',
    correctionTitle: 'L’horloge de l’appareil photo était',
    minutes: 'minutes',
    seconds: 'secondes',
    directionLabel: 'En avance ou en retard',
    ahead: 'en avance',
    behind: 'en retard',
    correctionHint: 'Si l’horloge de l’appareil photo avançait de 2 minutes, choisissez 2 minutes en avance.',
    pickTitle: 'Où cette photo a-t-elle été prise\u202f?',
    placeLabel: 'Lieu sur le tracé',
    set: 'Valider',
    cancel: 'Annuler',
    listLabel: 'Photos',
    geotagHeading: 'Copies géolocalisées',
    geotagHint:
      'Téléchargez des copies de vos photos avec le lieu inscrit dedans, pour que d’autres apps puissent les afficher sur une carte. Seules les photos sans position propre sont incluses.',
    replace: 'Remplacer les positions existantes',
    share: 'Enregistrer ou partager…',
    copiesNote: 'Vos fichiers photo ne sont pas modifiés\u00a0: un téléchargement est toujours une copie.',
    appLine:
      'Traceata, notre app iPhone, le fait automatiquement pour chaque sortie. <a href="{href}">Téléchargez-la sur l’App Store</a>.',
    unsorted:
      'Les horaires du tracé ne sont pas dans l’ordre\u202f; les photos ont été placées selon les horaires triés.',
    noTime: 'Aucune heure de prise de vue dans cette photo',
    ownLocation: 'A sa propre position',
    fromPhoto: '{taken} (d’après la photo)',
    tooFar: 'C’est à plus d’une semaine du tracé. Vérifiez d’abord le fuseau horaire de l’appareil photo.',
    nothingToAdd: 'Ajoutez des photos qui ont une heure pour les ajouter comme points de passage.',
    showOnMap: 'Afficher sur la carte',
    showOnMapLabel: 'Afficher sur la carte\u00a0: {name}',
    takenHere: 'Cette photo a été prise ici',
    takenHereLabel: 'Cette photo a été prise ici\u00a0: {name}',
    include: 'Inclure',
    includeLabel: 'Inclure {name} dans les copies géolocalisées',
    placedAt: 'Placée à {place}',
    pinLabel: '{name}, prise le {taken}',
    noPhotos: 'Aucune photo ajoutée pour l’instant.',
    addAsWaypoints: 'Ajouter comme points de passage',
    pickTitleNamed: 'Où {name} a-t-elle été prise\u202f?',
    pickGuide: 'Choisissez l’endroit du tracé où {name} a été prise.',
    clockSet: {
      ahead: 'Horloge de l’appareil photo réglée sur {minutes} minutes {seconds} secondes d’avance.',
      behind: 'Horloge de l’appareil photo réglée sur {minutes} minutes {seconds} secondes de retard.',
    },
    photoAlt: 'Photo {name}',
  },
};

export default ui;
