import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'Diviser un GPX par jour ou par distance, gratuit | Traceata',
  description:
    'Divisez un tracé GPX en jours, en étapes ou en parts égales, ou coupez-le où vous voulez. Gratuit, dans votre navigateur : le fichier n’est jamais envoyé.',

  faqs: [
    {
      q: 'Mon fichier GPX est-il envoyé ?',
      a: 'Non. L’outil lit votre fichier dans votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et rien n’est conservé une fois la page fermée. La seule chose que la page télécharge, c’est le fond de carte, depuis OpenFreeMap.',
    },
    {
      q: 'Quel fuseau horaire utilise la division par jour ?',
      a: 'Par défaut, le fuseau horaire inscrit dans les heures du fichier : une journée se termine donc à minuit là où vous rouliez. Vous pouvez choisir à la place le fuseau horaire de cet appareil. Les jours sans aucun point ne donnent pas de partie.',
    },
    {
      q: 'Pourquoi le point de coupe est-il dans les deux parties ?',
      a: 'Quand vous divisez en parts égales ou aux points que vous choisissez, le point de coupe termine une partie et commence la suivante : les parties se rejoignent donc sur la carte, sans trou. Une division par jour ou aux arrêts place chaque point dans une seule partie.',
    },
    {
      q: 'Que deviennent les points de passage et les itinéraires ?',
      a: 'Chaque point de passage va dans la partie qui contient le point le plus proche de lui, ou dans toutes les parties si vous cochez Copier les points de passage dans chaque partie. Les itinéraires planifiés du fichier sont gardés dans la partie 1. La fréquence cardiaque, la cadence et les autres extensions restent sur chaque point.',
    },
    {
      q: 'Comment ouvrir le ZIP sur iPhone ?',
      a: 'Touchez le ZIP dans l’app Fichiers : l’iPhone le décompresse dans un dossier. Pour utiliser une partie, ouvrez-la depuis ce dossier, ou utilisez plutôt Télécharger sur une seule partie.',
    },
    {
      q: 'Y a-t-il une limite de taille ?',
      a: 'Jusqu’à 100 MB pour le fichier que vous ouvrez, la même limite que l’app Traceata. Une division en 100 parties au maximum est possible.',
    },
  ],

  og: {
    title: 'Diviser un GPX : un fichier par jour ou par étape, sans envoi',
    description:
      'Déposez un fichier GPX, choisissez comment le couper et téléchargez les parties une à une ou dans un ZIP. Tout se passe dans votre navigateur.',
  },
  tool: {
    name: 'Outil Traceata pour diviser un GPX',
    requirements: 'Nécessite un navigateur compatible WebGL pour la carte',
  },
  steps: [
    { title: 'Choisissez le fichier.', body: 'Déposez un fichier .gpx ci-dessus, ou choisissez-en un.' },
    {
      title: 'Choisissez comment diviser.',
      body: 'Par jour, aux arrêts, en parts égales ou aux points que vous choisissez sur la carte.',
    },
    {
      title: 'Vérifiez les parties.',
      body: 'Chaque partie est listée avec sa distance et sa durée, et dessinée dans sa propre couleur.',
    },
    { title: 'Téléchargez.', body: 'Une partie à la fois, ou toutes ensemble dans un ZIP.' },
  ],
  privacy: [
    'L’outil lit votre fichier dans votre navigateur. Il n’est jamais envoyé, stocké ni transmis.',
    'Votre fichier d’origine n’est pas modifié. Chaque téléchargement est un nouveau fichier.',
    'Pour dessiner la carte, votre navigateur charge des tuiles de carte depuis <a href="https://openfreemap.org/">OpenFreeMap</a>. Le serveur de tuiles voit la zone que vous regardez, jamais votre fichier.',
  ],
  app: {
    heading: 'Une sortie, et chacun de ses jours',
    body: 'Traceata, notre app iPhone, importe les fichiers GPX, KML et FIT et garde chaque sortie avec ses photos et ses notes, sur votre téléphone. Sans compte.',
  },
  kicker: 'Outil gratuit pour diviser un GPX',
  heading: 'Divisez un fichier GPX en jours ou en étapes.',
  dek: 'Coupez un long enregistrement en un fichier par jour, aux longs arrêts, en parts égales ou où vous voulez. Le fichier est lu ici, dans votre navigateur, et ne quitte jamais votre appareil.',
  toolLabel: 'Diviser un GPX',
  howToHeading: 'Comment diviser un fichier GPX',
  dropTitle: 'Déposez un fichier GPX à diviser',
  dropButton: 'Choisir un fichier GPX',
};

export default copy;
