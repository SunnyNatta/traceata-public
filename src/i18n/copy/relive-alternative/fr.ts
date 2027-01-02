// Mots de la page « Alternative à Relive ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une alternative à Relive qui fonctionne sans compte ?',
    a: 'Traceata crée des vidéos de sortie avec vos photos et ne demande aucun compte. Il n’a pas de serveurs : vos sorties et vos photos restent sur votre iPhone, et la vidéo y est créée.',
  },
  {
    q: 'Existe-t-il une alternative à Relive sans abonnement ?',
    a: 'Traceata n’a pas d’abonnement. Vous gardez jusqu’à 5 sorties gratuitement ; un seul paiement débloque les sorties illimitées et les vidéos complètes : tous les formats, jusqu’à 60 secondes, la 4K ou 60 i/s, les cartes satellite et jusqu’à 20 photos.',
  },
  {
    q: 'En quoi une vidéo Traceata diffère-t-elle d’une vidéo Relive ?',
    a: 'Les deux montrent votre itinéraire avec des photos le long du parcours. Les vidéos Relive sont en 3D et, avec Relive Plus, peuvent avoir de la musique et des clips vidéo. Les vidéos Traceata n’ont pas de musique ; elles épinglent vos photos et vos notes aux endroits où vous les avez prises, et elles sont créées sur votre iPhone, sans rien à envoyer.',
  },
  {
    q: 'Combien de photos peut contenir une vidéo gratuite ?',
    a: 'Dans Traceata, une vidéo gratuite montre jusqu’à 3 photos et 3 notes, et le déblocage porte ce nombre à 20 photos. Le centre d’aide de Relive indique que sa version gratuite permet jusqu’à 10 photos et clips, et Relive Plus jusqu’à 100.',
  },
  {
    q: 'Puis-je transférer mes activités de Relive vers Traceata ?',
    a: 'Oui, en fichiers GPX. Le centre d’aide de Relive indique d’aller sur relive.com/settings/my-data et de cliquer sur Download GPX. Importez ensuite les fichiers dans Traceata. Si vos activités venaient d’Apple Health ou d’une Garmin, vous pouvez aussi les importer directement depuis la source.',
  },
  {
    q: 'Traceata importe-t-il automatiquement depuis Garmin, Suunto ou Polar comme Relive ?',
    a: 'Non. Traceata importe les entraînements Apple Health, automatiquement si vous l’activez, et ouvre les fichiers GPX, KML et FIT, comme les fichiers FIT des montres et compteurs vélo Garmin. Il ne se connecte pas aux comptes Garmin Connect, Suunto ou Polar.',
  },
  {
    q: 'Traceata existe-t-il sur Android ?',
    a: 'Non. Traceata est disponible uniquement sur iPhone.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Alternative à Relive : vidéos privées, sans compte | Traceata',
  description:
    'Vous cherchez une alternative à Relive ? Traceata fait de vos randos, balades et voyages des vidéos avec vos photos, sur iPhone. Sans compte ni abonnement.',
  og: {
    title: 'Une alternative privée à Relive : des vidéos de sortie créées sur votre iPhone',
    description:
      'Votre itinéraire se dessine et vos photos apparaissent là où vous les avez prises. Sans compte, sans abonnement, sans envoi.',
  },
  kicker: 'Alternative à Relive',
  h1: 'Une alternative privée à Relive : vos sorties en vidéo, créées sur votre iPhone.',
  dek: 'Traceata fait d’une randonnée, d’une balade ou d’un road trip une courte vidéo : l’itinéraire se dessine sur la carte et vos photos apparaissent là où vous les avez prises. Pas de compte, pas d’abonnement, et la vidéo est créée sur votre téléphone, sans rien à envoyer.',
  checked: 'décembre 2026',
  strengths: [
    'Des vidéos en 3D, avec musique et clips vidéo (Relive Plus).',
    'Plus de photos dans une vidéo gratuite : jusqu’à 10 photos et clips, contre 3 pour Traceata.',
    'L’import automatique depuis Garmin Connect, Suunto, Polar et d’autres services.',
    'Une app Android.',
  ],
  rows: [
    {
      label: 'Compte',
      other: 'Un compte Relive ; l’export GPX se fait sur relive.com',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other:
        'Santé et forme, position précise, nom et e-mail, contacts, photos et vidéos, historique de recherche, identifiants, utilisation et diagnostics',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Vidéo gratuite',
      other: 'Jusqu’à 10 photos et clips',
      traceata: 'Verticale, 15 secondes, 1080p, jusqu’à 3 photos et 3 notes',
    },
    {
      label: 'Vidéo payante',
      other: 'Relive Plus : jusqu’à 100 photos et clips, musique, HD, modifications aussi souvent que vous voulez',
      traceata: 'Tous les formats, jusqu’à 60 secondes, 4K ou 60 i/s, cartes satellite, jusqu’à 20 photos',
    },
    {
      label: 'Provenance des activités',
      other: 'Enregistrées dans l’app, ou importées d’Apple Health, Garmin Connect, Suunto, Polar et d’autres',
      traceata: 'Enregistrées dans l’app, ou importées d’Apple Health et de fichiers GPX, KML ou FIT',
    },
    {
      label: 'Prix',
      other: 'Relive Plus, un abonnement mensuel ou annuel',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveSteps: [
    '<b>Téléchargez votre GPX depuis Relive.</b> Le centre d’aide de Relive indique d’aller sur relive.com/settings/my-data et de cliquer sur Download GPX.',
    '<b>Ou passez par la source.</b> Si une activité venait d’Apple Health, importez-la plutôt dans Traceata depuis Apple Health. Les montres et compteurs vélo Garmin créent des fichiers FIT, que Traceata ouvre aussi.',
    '<b>Importez dans Traceata.</b> Touchez Importer dans l’onglet Sorties et choisissez les fichiers, ou ouvrez-les depuis Fichiers, Mail ou AirDrop. Si un fichier contient des heures, les photos de votre photothèque prises pendant l’activité la rejoignent sur la carte. <a href="/blog/import-gpx-fit-apple-health/">En savoir plus sur l’import</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Relive sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Aide Relive : nombre de photos et de vidéos dans votre vidéo Relive',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Aide Relive : comment exporter une activité',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: 'Les photos choisies pour une vidéo de sortie : des rails, un train rouillé, du sel dans une main, un cactus et des drapeaux',
      heading: 'La vidéo, sans l’envoi en ligne',
      paragraphs: [
        'Ouvrez une sortie et créez une vidéo. Traceata choisit pour vous parmi les photos prises pendant la sortie, selon le moment et l’endroit où vous les avez prises, et vous pouvez les changer. Prévisualisez-la, puis créez-la sur votre iPhone. Votre sortie n’est envoyée nulle part si vous ne la partagez pas. <a href="/trip-video/">Comment fonctionnent les vidéos de sortie →</a>',
      ],
    },
    journal: {
      alt: 'Une page de sortie lue comme un journal : un chapitre avec deux personnes levant les bras sur un salar, et 14 autres photos',
      heading: 'Et un carnet que vous gardez',
      paragraphs: [
        'La vidéo n’est qu’une partie. Chaque sortie est aussi une page à relire : l’itinéraire sur une carte, vos photos et vos notes là où elles ont eu lieu, la journée étape par étape, et les graphiques de vitesse et d’altitude. Tout reste sur votre téléphone.',
      ],
      more: '<a href="/private-trip-journal/">Ce que « privé » veut dire dans Traceata →</a>',
    },
  },
};

export default copy;
