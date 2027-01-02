import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Fusionner des fichiers GPX en ligne, gratuit et privé | Traceata',
  description:
    'Réunissez plusieurs fichiers GPX en un seul tracé, par ordre chronologique, points de passage compris. Gratuit, dans votre navigateur, sans envoi.',

  faqs: [
    {
      q: 'Mes fichiers GPX sont-ils envoyés ?',
      a: 'Non. L’outil lit vos fichiers dans votre navigateur, sur votre propre appareil. Ils ne sont jamais envoyés, stockés ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      /** Not translated: the merge tool links to this answer by its id. */
      id: 'why-do-two-of-my-files-overlap',
      q: 'Pourquoi deux de mes fichiers se chevauchent-ils ?',
      a: 'En général, deux appareils ont enregistré la même sortie, par exemple une montre et un téléphone, ou un enregistrement a été lancé avant que le précédent soit arrêté. La fusion fonctionne quand même, mais le passage commun est dessiné deux fois. Pour n’avoir la sortie qu’une fois, retirez l’un des deux fichiers de la liste.',
    },
    {
      q: 'La fusion conserve-t-elle la fréquence cardiaque et les autres données ?',
      a: 'Oui. Chaque point garde sa fréquence cardiaque, sa cadence, sa température et ses autres extensions exactement comme elles avaient été écrites. Si deux fichiers utilisent le même préfixe pour des extensions différentes, le préfixe du fichier le plus récent est renommé pour que les deux restent valides.',
    },
    {
      q: 'Que deviennent les points de passage ?',
      a: 'Les points de passage de tous les fichiers sont conservés, dans l’ordre de la liste. Un point de passage qui porte le même nom qu’un précédent et se trouve à moins de 10 mètres de lui compte comme un doublon et n’est pas repris. Tous les itinéraires planifiés sont conservés.',
    },
    {
      q: 'Combien de fichiers puis-je fusionner ?',
      a: 'Jusqu’à 50 fichiers à la fois et 200 MB au total, avec au plus 100 MB par fichier. Cela représente quelques mois de sorties quotidiennes.',
    },
    {
      q: 'Puis-je fusionner des fichiers GPX sur iPhone ?',
      a: 'Oui. Touchez Choisir des fichiers GPX et sélectionnez plusieurs fichiers d’un coup dans Fichiers, ou choisissez-en un et ajoutez les autres avec Ajouter des fichiers.',
    },
  ],

  og: {
    title: 'Fusionner des GPX : toute une sortie en un tracé, sans envoi',
    description:
      'Déposez plusieurs fichiers GPX, vérifiez leur ordre et téléchargez un seul fichier. Tout se passe dans votre navigateur.',
  },
  tool: {
    name: 'Outil Traceata pour fusionner des GPX',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    {
      title: 'Ajoutez les fichiers.',
      body: 'Déposez-les tous ci-dessus, ou choisissez-les ; vous pouvez en ajouter à tout moment.',
    },
    {
      title: 'Vérifiez l’ordre.',
      body: 'Les fichiers sont classés par heure. Montez ou descendez un fichier si besoin.',
    },
    {
      title: 'Choisissez comment les relier.',
      body: 'Un seul tracé garde les écarts entre les fichiers ; une seule ligne les relie ; des tracés séparés gardent chaque fichier à part.',
    },
    {
      title: 'Appliquez et téléchargez.',
      body: 'Vérifiez toute la sortie, puis utilisez Télécharger le GPX. Vos fichiers d’origine ne sont pas modifiés.',
    },
  ],
  privacy: [
    'L’outil lit vos fichiers dans votre navigateur. Ils ne sont jamais envoyés, stockés ni transmis.',
    'Vos fichiers d’origine ne sont pas modifiés. Télécharger le GPX enregistre un nouveau fichier.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais vos fichiers.',
  ],
  app: {
    heading: 'Toute la sortie au même endroit',
    body: 'Traceata, notre app iPhone, importe les fichiers GPX, KML et FIT dans des sorties que vous gardez sur votre téléphone, avec vos photos sur l’itinéraire. Sans compte.',
  },
  kicker: 'Outil gratuit pour fusionner des GPX',
  heading: 'Fusionnez des fichiers GPX en une seule sortie.',
  dek: 'Réunissez une semaine de tracés quotidiens, ou une sortie enregistrée en plusieurs morceaux, dans un seul fichier GPX. Les fichiers sont lus ici, dans votre navigateur, et ne quittent jamais votre appareil.',
  toolLabel: 'Fusionner des GPX',
  howToHeading: 'Comment fusionner des fichiers GPX',
  dropTitle: 'Déposez des fichiers GPX à fusionner',
  dropButton: 'Choisir des fichiers GPX',
};

export default copy;
