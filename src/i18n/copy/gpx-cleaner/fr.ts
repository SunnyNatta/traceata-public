import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Nettoyer un GPX : pics GPS et moins de points | Traceata',
  description:
    'Supprimez les pics GPS et les amas de points d’un tracé GPX, et ramenez-le à 500, 2 000 ou 10 000 points. Gratuit, dans votre navigateur, sans envoi.',

  faqs: [
    {
      q: 'Mon fichier est-il envoyé ?',
      a: 'Non. L’outil lit votre fichier dans votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      q: 'Pourquoi mon tracé a-t-il des pics ?',
      a: 'Le signal GPS peut rebondir sur les bâtiments, dans les tunnels et contre les parois des canyons : un point isolé se retrouve alors à des centaines de mètres de l’endroit où vous étiez. Le tracé part d’un coup et revient aussitôt. Les pics ajoutent une distance que vous n’avez jamais parcourue et une vitesse max. que vous n’avez jamais atteinte.',
    },
    {
      q: 'Le nettoyage va-t-il changer ma distance ?',
      a: 'En général, elle raccourcit un peu, et beaucoup s’il y avait des pics. Le tableau Avant et après indique les points, la distance, la vitesse max. et le dénivelé positif des deux versions, et signale chaque valeur qui change de plus de 1 %.',
    },
    {
      q: 'Combien de points mon GPS accepte-t-il ?',
      a: 'Cela dépend de l’appareil. Cherchez dans son manuel ou sur sa page d’assistance le nombre maximal de points par tracé, puis choisissez une limite égale ou inférieure. L’outil garde les virages qui comptent et conserve toujours le début et la fin de chaque segment : la forme de l’itinéraire est préservée.',
    },
    {
      q: 'Les données de fréquence cardiaque sont-elles conservées ?',
      a: 'Oui, sur chaque point conservé. Un point supprimé emporte avec lui sa fréquence cardiaque, sa cadence et ses autres données de capteurs, et les points qui restent ne sont pas modifiés. Les points de passage et les itinéraires planifiés ne sont jamais touchés.',
    },
    {
      q: 'Peut-il compléter une altitude manquante ?',
      a: 'Non. Il faudrait un service d’altitude, donc envoyer votre tracé sur le serveur de quelqu’un d’autre. L’outil ne fait que supprimer des points ; il n’ajoute ni ne modifie jamais de données.',
    },
  ],

  og: {
    title: 'Nettoyer un GPX : moins de pics GPS et de points, sans envoi',
    description:
      'Déposez un fichier GPX, voyez les pics et les amas de points qui seraient supprimés, et téléchargez un tracé plus propre. Tout se passe dans votre navigateur.',
  },
  tool: {
    name: 'Outil Traceata pour nettoyer un GPX',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    { title: 'Choisissez le fichier.', body: 'Déposez un fichier .gpx ci-dessus, ou choisissez-en un.' },
    { title: 'Vérifiez ce qui est supprimé.', body: 'Les pics apparaissent en points rouges sur la carte.' },
    {
      title: 'Réduisez si besoin.',
      body: 'Choisissez une limite de points pour les anciens GPS ou certains sites web.',
    },
    { title: 'Appliquez et téléchargez.', body: 'Vous pouvez annuler si vous changez d’avis.' },
  ],
  privacy: [
    'L’outil lit votre fichier dans votre navigateur. Il n’est jamais envoyé, stocké ni transmis.',
    'Votre fichier d’origine n’est pas modifié. Télécharger enregistre un nouveau fichier.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais votre fichier.',
  ],
  app: {
    heading: 'Des tracés justes dès le départ',
    body: 'Traceata, notre app iPhone, enregistre vos sorties sur votre téléphone et les y garde, avec vos photos et vos notes. Elle importe aussi les fichiers GPX, KML et FIT.',
  },
  kicker: 'Outil gratuit pour nettoyer un GPX',
  heading: 'Nettoyez un tracé GPX.',
  dek: 'Supprimez les sauts GPS et les enchevêtrements de points des longs arrêts, et ramenez le tracé au nombre de points que votre appareil accepte. Votre fichier est lu ici, dans votre navigateur, et ne quitte jamais votre appareil.',
  toolLabel: 'Nettoyer un GPX',
  howToHeading: 'Comment nettoyer un fichier GPX',
  dropTitle: 'Déposez un fichier GPX à nettoyer',
  dropButton: 'Choisir un fichier GPX',
  reference: {
    heading: 'Ce que fait chaque règle',
    intro:
      'Les règles s’appliquent dans cet ordre. Chacune indique combien de points elle supprime, et le tableau montre les chiffres avant et après.',
    rows: [
      {
        label: 'Supprimer les pics GPS',
        body: 'Un point est un pic quand le tracé y saute puis en repart bien plus vite que votre activité ne le permet (30 km/h à pied, 120 km/h à vélo, 300 km/h en voiture, 1 000 km/h en bateau, sur la neige ou en avion), ou, sans heures, quand il est à plus de 50 m de ses deux voisins et bien plus loin d’eux qu’ils ne le sont l’un de l’autre. Le premier ou le dernier point n’est retiré que s’il est à plus de 500 m du reste du tracé.',
      },
      {
        label: 'Fusionner les amas d’arrêt',
        body: 'Une suite de points qui reste à moins de 5, 10 ou 25 m de son point de départ pendant au moins une minute (ou cinq points, sans heures) ne garde que son premier et son dernier point : la durée de l’arrêt reste dans le fichier.',
      },
      {
        label: 'Supprimer les points en double',
        body: 'Un point au même endroit, et à la même heure, que le précédent.',
      },
      {
        label: 'Réduire à au plus',
        body: 'Retire les points qui comptent le moins pour la forme, jusqu’à ce que le tracé tienne dans la limite choisie. Le début et la fin de chaque segment restent. L’indication précise quelle largeur un virage doit avoir pour être conservé.',
      },
    ],
  },
};

export default copy;
