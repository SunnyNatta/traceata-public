import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Votre année de sorties en affiche, depuis vos GPX | Traceata',
  description:
    'Transformez une année de fichiers GPX en affiche de tous vos itinéraires, avec distance, dénivelé, jours en route et pays. Gratuit, privé, en ligne.',
  faqs: [
    {
      q: 'Mes fichiers sont-ils envoyés ?',
      a: 'Non. L’outil lit vos fichiers GPX dans votre navigateur, sur votre propre appareil, et y dessine aussi l’affiche. Rien n’est envoyé, stocké ni transmis, et rien n’est conservé une fois la page fermée. Aucun service de cartographie n’est utilisé.',
    },
    {
      q: 'D’où viennent les frontières ?',
      a: 'De Natural Earth, un jeu de données cartographiques du domaine public : les pays, et les États, provinces ou comtés qu’ils contiennent. Les frontières sont fournies avec ce site et simplifiées : elles sont donc dessinées sur votre appareil, et la page ne demande rien à aucun service de cartographie. Les régions d’un pays ne sont chargées qu’une fois qu’un de vos tracés le traverse.',
    },
    {
      q: 'Qu’est-ce qui compte comme une région ?',
      a: 'Le premier niveau à l’intérieur d’un pays, tel que Natural Earth le dessine : les États aux États-Unis, les provinces au Canada, les Länder en Allemagne. Certains pays sont découpés plus finement : le Royaume-Uni affiche des comtés et la France des départements. Une région compte dès qu’au moins 3 points de vos tracés simplifiés s’y trouvent. Quand toutes vos sorties restent dans un seul pays, l’affiche nomme vos régions au lieu du pays.',
    },
    {
      q: 'Pourquoi un pays que j’ai traversé n’apparaît-il pas ?',
      a: 'Un pays apparaît dès qu’au moins 3 points de vos tracés simplifiés s’y trouvent : une route qui ne fait que toucher une frontière n’ajoute donc pas le pays voisin. Les frontières sont simplifiées aussi : un très petit pays, ou un court passage près d’une côte, peut donc être manqué.',
    },
    {
      q: 'Puis-je faire une affiche de toutes mes années ?',
      a: 'Oui. Choisissez Toutes les années dans la liste Année. Les fichiers sans heures n’apparaissent que là, car l’outil ne peut pas savoir à quelle année ils appartiennent.',
    },
    {
      q: 'Quelles apps peuvent exporter des fichiers GPX ?',
      a: 'La plupart des apps de suivi, de vélo ou de randonnée peuvent exporter une sortie à vélo ou une randonnée en GPX, en général depuis la page de l’activité ou le menu de partage. La page alternative à Strava de ce site montre un exemple pour exporter vos sorties et les rapatrier.',
    },
    {
      q: 'Puis-je l’imprimer ?',
      a: 'Oui. Le format Impression est un A3 portrait à 200 dpi (2339 × 3307 pixels) : il s’imprime net en A3 et en plus petit. Carré et Story sont faits pour le partage sur un écran.',
    },
  ],
  og: {
    title: 'Votre année de sorties sur une seule affiche',
    description:
      'Déposez vos fichiers GPX et obtenez tous vos itinéraires sur une seule image, avec vos totaux et vos pays. Tout se passe dans votre navigateur : vos fichiers ne quittent jamais votre appareil.',
  },
  tool: { name: 'Affiche de votre année de voyage Traceata' },
  steps: [
    { title: 'Ajoutez vos fichiers.', body: 'Déposez une année de fichiers GPX, ou plusieurs années.' },
    {
      title: 'Choisissez l’année et le style.',
      body: 'Night ou Paper ; format carré, story ou impression.',
    },
    {
      title: 'Vérifiez les chiffres.',
      body: 'Les totaux, les pays et les régions viennent des fichiers eux-mêmes.',
    },
    { title: 'Téléchargez.', body: 'Un PNG prêt à partager ou à imprimer.' },
  ],
  privacy: [
    'Vos fichiers sont lus dans votre navigateur et ne sont jamais envoyés.',
    'L’affiche est dessinée sur votre appareil. Aucun service de cartographie n’est utilisé : personne ne sait où vous avez voyagé.',
    'Le début et la fin de chaque tracé sont retirés par défaut, pour que votre domicile n’apparaisse pas.',
  ],
  app: {
    heading: 'L’an prochain, gardez chaque sortie avec ses photos',
    body: 'Traceata, notre app iPhone, enregistre vos sorties et les garde sur votre téléphone avec vos photos et vos notes, et les transforme en courtes vidéos. Sans compte.',
  },
  kicker: 'Affiche de voyage gratuite',
  heading: 'Votre année de sorties sur une seule affiche.',
  dek: 'Déposez vos fichiers GPX et obtenez tous vos itinéraires sur une seule image, avec votre distance, votre dénivelé, vos jours en route et les pays traversés. Créée dans votre navigateur : vos fichiers ne quittent jamais votre appareil.',
  toolLabel: 'Affiche de votre année de voyage',
  howToHeading: 'Comment créer votre affiche de voyage',
  counted: {
    heading: 'Comment les chiffres sont calculés',
    /** Each row is labelled with the poster's own label for that number (i18n/ui/poster totals). */
    rows: [
      {
        id: 'distance' as const,
        body: 'La distance entre chaque paire de points de chaque fichier, additionnée.',
      },
      {
        id: 'climb' as const,
        body: 'Les montées entre les points, sans les écarts de moins de 3 mètres, qui sont surtout du bruit GPS.',
      },
      {
        id: 'moving' as const,
        body: 'Du premier au dernier point de chaque fichier, additionné. Seuls les fichiers qui ont des heures comptent.',
      },
      {
        id: 'days' as const,
        body: 'Les jours calendaires différents qui ont au moins un point, dans le fuseau horaire indiqué par le fichier, ou celui de votre appareil s’il n’en indique aucun.',
      },
      { id: 'trips' as const, body: 'Le nombre de fichiers sur l’affiche.' },
      {
        id: 'countries' as const,
        body: 'Les pays où se trouvent au moins 3 points de vos tracés simplifiés, dans l’ordre où vous les avez atteints pour la première fois.',
      },
      {
        id: 'regions' as const,
        body: 'Les États, provinces ou comtés où se trouvent au moins 3 points de vos tracés simplifiés. Quand chaque sortie reste dans un seul pays, Régions remplace Pays et l’affiche liste vos régions.',
      },
    ],
    note: 'Un total qui serait de 0 parce que vos fichiers n’ont ni heures ni altitude ne figure pas sur l’affiche.',
  },
  /** The tool itself (components/tools/TravelPoster.astro). */
  workspace: {
    dropTitle: 'Déposez vos fichiers GPX ici',
    dropButton: 'Choisir des fichiers GPX',
    dropFine: 'Vos fichiers sont lus dans ce navigateur. Ils ne sont jamais envoyés et rien n’est conservé.',
    addMore: 'Ajouter des fichiers',
    year: 'Année',
    titleLabel: 'Titre',
    subtitle: 'Sous-titre',
    look: 'Style',
    night: 'Night',
    paper: 'Paper',
    size: 'Format',
    square: 'Carré',
    story: 'Story',
    print: 'Impression',
    units: 'Unités',
    kilometres: 'Kilomètres',
    miles: 'Miles',
    nautical: 'Milles marins',
    hide: 'Masquer le début et la fin de chaque tracé',
    hideHint: 'Retire 200 m à chaque extrémité, pour que l’affiche ne montre pas où vous habitez.',
    download: 'Télécharger l’affiche (PNG)',
    share: 'Partager…',
    preview: 'Aperçu de l’affiche',
    credit: 'Frontières des pays et des régions : <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
