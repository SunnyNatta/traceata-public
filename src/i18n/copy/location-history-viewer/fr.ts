import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Visionneuse d’historique des positions Google, privée | Traceata',
  description:
    'Ouvrez votre export Google Maps Timeline dans le navigateur : carte de chaleur, sorties, lieux et pays par année. Votre historique n’est jamais envoyé.',
  faqs: [
    {
      q: 'Mon historique des positions est-il envoyé ?',
      a: 'Non. La visionneuse lit votre fichier dans votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et fermer la page l’efface. La seule chose qui quitte votre appareil est une demande de tuiles de carte, et seulement après que vous avez touché Afficher sur une carte.',
    },
    {
      q: 'Comment exporter mon Google Maps Timeline ?',
      a: 'Google l’explique sur sa propre page d’aide. Les étapes varient selon le téléphone et la version de l’app : suivez la page de Google plutôt qu’une copie ici.',
      link: { href: GOOGLE_HELP, label: 'Gérer votre Google Maps Timeline (aide Google Maps)' },
    },
    {
      q: 'Quels fichiers peut-elle ouvrir ?',
      a: 'Les exports Timeline de l’app Google Maps, dans les deux formes que l’app écrit (un objet avec semanticSegments, ou une liste de segments), et l’ancien Records.json de Google Takeout. Les autres fichiers JSON sont refusés avec un message.',
    },
    {
      q: 'Pourquoi manque-t-il des sorties ?',
      a: 'Une sortie demande au moins une nuit à plus de 100 km de chez vous, et la visionneuse le déduit de l’endroit où vous étiez à 3 heures du matin. Si l’export a des trous, ou si vous avez passé la nuit à moins de 100 km, aucune sortie n’est listée.',
    },
    {
      q: 'Mon fichier est énorme. Va-t-il s’ouvrir ?',
      a: 'Les fichiers jusqu’à 512 MB peuvent s’ouvrir. Un ordinateur s’en sort mieux qu’un téléphone : tout le fichier doit tenir dans la mémoire de votre navigateur. Si le navigateur en manque, la page le signale.',
    },
    {
      q: 'Puis-je mettre une sortie dans l’app Traceata ?',
      a: 'Oui. Touchez Enregistrer en GPX sur une sortie ou une journée, puis importez le fichier dans l’app Traceata, qui lit le GPX.',
    },
  ],
  og: {
    title: 'Voyez votre historique des positions sans le confier à personne',
    description:
      'Ouvrez le fichier Timeline exporté depuis Google Maps et voyez où vous avez été, année par année. Il est lu dans votre navigateur et ne quitte jamais votre appareil.',
  },
  tool: { name: 'Visionneuse d’historique des positions Traceata' },
  steps: [
    {
      title: 'Exportez votre Timeline.',
      body: `Dans l’app Google Maps, cherchez l’option pour exporter vos données Timeline, ou utilisez un ancien export Google Takeout. Consultez <a href="${GOOGLE_HELP}" rel="noopener">la page d’aide de Google</a>.`,
    },
    {
      title: 'Ouvrez le fichier ici.',
      body: 'Déposez-le sur la page ou choisissez-le. Il est lu sur votre appareil.',
    },
    { title: 'Choisissez une année.', body: 'Voyez la carte de chaleur, vos sorties, vos lieux et vos pays.' },
    {
      title: 'Enregistrez une sortie en GPX.',
      body: 'Ouvrez-la dans la visionneuse GPX ou importez-la dans l’app Traceata.',
    },
  ],
  privacy: [
    'Votre historique des positions est lu dans votre navigateur. Il n’est jamais envoyé, stocké ni transmis, et fermer la page l’efface.',
    'Votre domicile est déduit sur votre appareil pour trouver vos sorties. Il n’est jamais affiché, et il est retiré des fichiers GPX que vous enregistrez.',
    'La carte reste désactivée tant que vous ne l’ouvrez pas. Ensuite, votre navigateur charge des tuiles de carte depuis OpenFreeMap pour les zones que vous regardez ; le serveur de tuiles voit ces zones, jamais votre fichier.',
  ],
  app: {
    heading: 'Gardez vos sorties, pas chacun de vos déplacements',
    body: 'Traceata, notre app iPhone, enregistre les sorties que vous choisissez, avec vos photos et vos notes, et les garde sur votre téléphone. Elle importe les fichiers GPX : une sortie enregistrée ici peut y entrer directement. <a href="/google-maps-timeline-alternative/">Comparez-la avec Google Maps Timeline</a>.',
  },
  kicker: 'Visionneuse d’historique des positions gratuite',
  heading: 'Voyez votre historique des positions sans le confier à personne.',
  dek: 'Ouvrez le fichier Timeline exporté depuis Google Maps et voyez où vous avez été, année après année, avec vos sorties, vos lieux et vos pays. Le fichier est lu ici, dans votre navigateur, et ne quitte jamais votre appareil.',
  toolLabel: 'Visionneuse d’historique des positions',
  howToHeading: 'Comment afficher votre Google Maps Timeline',
  /** The tool itself (components/tools/LocationHistory.astro). */
  workspace: {
    dropTitle: 'Déposez ici votre fichier d’historique des positions',
    dropButton: 'Choisir le fichier',
    dropFine:
      'Votre historique des positions est lu dans ce navigateur. Il n’est jamais envoyé et rien n’est conservé, pas même après un rechargement.',
    again: 'Ouvrir un autre fichier',
    units: 'Unités',
    kilometres: 'Kilomètres',
    miles: 'Miles',
    nautical: 'Milles marins',
    year: 'Année',
    month: 'Mois',
    stats: {
      distance: 'Distance parcourue',
      places: 'Lieux visités',
      countries: 'Pays',
      days: 'Jours enregistrés',
    },
    ways: 'Modes de déplacement',
    waysEmpty: 'Aucun déplacement avec une distance sur cette période.',
    waysCaption: 'Distance par mode de déplacement',
    wayColumn: 'Mode de déplacement',
    distanceColumn: 'Distance',
    shareColumn: 'Part',
    countries: 'Pays',
    countriesEmpty: 'Aucun pays trouvé sur cette période.',
    map: 'Carte',
    mapShow: 'Afficher sur une carte',
    mapHint:
      'Charge des tuiles de carte depuis OpenFreeMap pour les zones que vous regardez. Le serveur de tuiles voit ces zones, jamais votre fichier.',
    mapLabel: 'Carte de votre historique des positions',
    mapUnavailable: 'Ce navigateur ne peut pas dessiner la carte. Les chiffres ci-dessus restent valables.',
    fit: 'Tout afficher',
    trips: 'Sorties',
    tripsHint:
      'Une sortie est une suite de nuits passées à plus de 100 km de chez vous. Votre domicile est déduit sur cet appareil et n’est jamais affiché.',
    tripsEmpty: 'Aucune sortie trouvée sur cette période.',
    day: 'Une journée',
    pickDay: 'Choisir une journée',
    dayEmpty: 'Rien n’a été enregistré ce jour-là.',
    hide: 'Masquer autour du domicile',
    hideHint:
      'Retire des fichiers GPX que vous enregistrez tout ce qui se trouve à moins de 500 m de votre domicile. Celui-ci n’est jamais affiché ni écrit.',
  },
};

export default copy;
