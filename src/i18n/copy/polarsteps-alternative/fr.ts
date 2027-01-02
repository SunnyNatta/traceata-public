// Mots de la page « Alternative à Polarsteps ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une alternative à Polarsteps sans compte ?',
    a: 'Traceata tient un carnet de voyage sans aucun compte. Il n’a ni serveurs, ni abonnés, ni profil public : vos sorties, vos photos et vos notes restent sur votre iPhone, sauf si vous les envoyez à quelqu’un.',
  },
  {
    q: 'Puis-je exporter un voyage Polarsteps en GPX ?',
    a: 'Le centre d’aide de Polarsteps ne mentionne pas le GPX. Son téléchargement de données contient vos photos et des fichiers JSON, dont vos positions et le texte de vos étapes.',
  },
  {
    q: 'Puis-je transférer mes voyages Polarsteps vers Traceata ?',
    a: 'Pas directement. Traceata ouvre les fichiers GPX, KML et FIT, et Polarsteps vous donne du JSON. Si vous avez aussi enregistré le voyage avec une montre ou une autre app, importez plutôt ce tracé : les photos de votre photothèque le rejoignent d’après l’heure où elles ont été prises.',
  },
  {
    q: 'Mes proches peuvent-ils suivre mon voyage en direct dans Traceata ?',
    a: 'Non. Traceata n’a pas de partage en direct. Vous pouvez envoyer une vidéo, des cartes postales ou une série de photos en cours de route, avec n’importe quelle app. Si vos proches veulent suivre votre carte au fil du voyage, Polarsteps le fait bien.',
  },
  {
    q: 'Traceata peut-il enregistrer un voyage de plusieurs semaines ?',
    a: 'Oui. Choisissez Aventure de plusieurs jours et touchez Enregistrer le premier jour. Elle enregistre tout le voyage d’un seul tenant et est conçue pour utiliser environ 5 % de batterie par jour quand vous restez surtout sur place. Elle compte pour une seule sortie.',
  },
  {
    q: 'Puis-je faire un livre de mon voyage ?',
    a: 'En PDF, oui. Réunissez les sorties d’un même séjour dans un voyage, lisez-le comme un livre dans l’app et partagez-le en PDF dans l’un des cinq styles, gratuitement. Traceata n’imprime ni n’expédie de livres. Polarsteps vend des Travel Books imprimés.',
  },
  {
    q: 'Traceata est-il payant ?',
    a: 'Traceata se télécharge gratuitement et vous gardez jusqu’à 5 sorties gratuitement, pour toujours. Un seul paiement débloque les sorties illimitées et les vidéos complètes. Il n’y a pas d’abonnement, et l’app est disponible uniquement sur iPhone.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Alternative à Polarsteps : carnet de voyage privé | Traceata',
  description:
    'Une alternative privée à Polarsteps ? Traceata garde votre carnet de voyage sur votre iPhone : itinéraire, photos, notes et livres PDF. Sans compte ni abonnés.',
  og: {
    title: 'Une alternative privée à Polarsteps : vos voyages, gardés sur votre iPhone',
    description:
      'Un carnet de voyage sans compte et sans abonnés. Votre itinéraire, vos photos et vos notes, sur votre téléphone.',
  },
  kicker: 'Alternative à Polarsteps',
  h1: 'Une alternative privée à Polarsteps pour les voyages que vous gardez pour vous.',
  dek: 'Traceata enregistre votre voyage et en fait un carnet : l’itinéraire, vos photos là où vous les avez prises, et vos notes. Pas de compte, pas d’abonnés, pas de profil, et tout reste sur votre iPhone.',
  checked: 'décembre 2026',
  strengths: [
    'Vos proches qui suivent votre voyage en temps réel, même sans compte.',
    'Des Travel Books imprimés à couverture rigide, livrés chez vous.',
    'Voyager ensemble : plusieurs personnes qui alimentent un même voyage.',
    'La préparation : un planificateur d’itinéraire et des idées d’autres voyageurs.',
    'Une app Android et un site web, avec vos voyages sur les deux.',
  ],
  rows: [
    {
      label: 'Compte',
      other: 'Un compte Polarsteps ; vos voyages sont conservés par Polarsteps',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Qui voit vos voyages',
      other:
        'Moi uniquement, Abonnés ou Tout le monde, par voyage. Les nouveaux voyages commencent en Abonnés, et vous approuvez qui vous suit',
      traceata: 'Seulement vous. Rien n’est partagé si vous ne l’envoyez pas',
    },
    {
      label: 'Profil public',
      other:
        'Votre nom, votre photo, votre ville et votre pays peuvent être trouvés par d’autres ; un pseudonyme est autorisé',
      traceata: 'Aucun',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other:
        'Achats, informations financières, position, coordonnées, contacts, photos et vidéos, historique de recherche, identifiants, utilisation et diagnostics',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Données utilisées pour vous suivre (confidentialité sur l’App Store)',
      other: 'Achats, identifiants et données d’utilisation',
      traceata: 'Aucune',
    },
    {
      label: 'Comment l’itinéraire est enregistré',
      other: 'Sur iPhone, surtout à partir du Wi-Fi et des réseaux mobiles, pour environ 4 % de batterie par jour',
      traceata:
        'GPS complet pour une randonnée, une sortie à vélo ou en voiture ; un itinéraire plus léger et moins précis avec une Aventure de plusieurs jours, environ 5 % par jour en restant surtout sur place',
    },
    {
      label: 'Export',
      other: 'Vos photos et des fichiers JSON, par lien envoyé par e-mail',
      traceata: 'GPX, KML ou FIT depuis l’app, et une sauvegarde complète dans un fichier que vous gardez',
    },
    {
      label: 'Livres',
      other: 'Des Travel Books imprimés, vendus à l’unité',
      traceata: 'Des livres PDF en cinq styles, gratuits',
    },
    {
      label: 'Prix',
      other:
        'Gratuit, avec un abonnement Plus facultatif pour les cartes 3D, des statistiques en plus et d’autres fonctions',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveHeading: 'Ce que vous pouvez apporter de Polarsteps',
  moveSteps: [
    '<b>Enregistrez d’abord une copie de vos données.</b> Dans Polarsteps, ouvrez Paramètres, puis Compte, et touchez Télécharger mes données. Vous recevez un e-mail avec un lien vers vos photos, vos positions et le texte de vos étapes. Mieux vaut l’avoir, quelle que soit votre décision.',
    '<b>Connaissez la limite.</b> Les positions sont dans un fichier JSON, et Traceata n’ouvre pas le JSON. Il importe les fichiers GPX, KML et FIT, donc un voyage Polarsteps ne peut pas être transféré directement.',
    '<b>Utilisez un autre tracé si vous en avez un.</b> Une montre, un compteur vélo ou une autre app a peut-être enregistré les mêmes jours. Importez ce fichier, ou l’entraînement depuis Apple Health, et les photos prises à ce moment-là le rejoignent sur la carte. <a href="/blog/import-gpx-fit-apple-health/">En savoir plus sur l’import</a>.',
    '<b>Ou commencez par le prochain voyage.</b> Laissez les anciens là où ils sont et enregistrez le prochain dans Traceata. <a href="/blog/multi-day-adventure/">Comment enregistrer un voyage de plusieurs jours</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Aide Polarsteps : exporter une copie de mes données',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Aide Polarsteps : qui peut voir ma position',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Aide Polarsteps : quelles parties de mon profil sont publiques',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Aide Polarsteps : comment fonctionne le Travel Tracker',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Aide Polarsteps : combien de batterie l’app utilise',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Aide Polarsteps : Polarsteps est-il gratuit',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: 'Une page de sortie lue comme un journal : un chapitre avec deux personnes levant les bras sur un salar, et 14 autres photos',
      heading: 'Écrit pour vous, pas pour des abonnés',
      paragraphs: [
        'Chaque sortie est une page à relire des années plus tard : l’itinéraire sur une carte, les photos placées là où vous les avez prises, et vos notes. Vos photos restent dans votre photothèque ; Traceata les y lit et ne les envoie jamais en ligne.',
      ],
      more: '<a href="/private-trip-journal/">Ce que « privé » veut dire dans Traceata →</a>',
    },
    book: {
      alt: 'Une page du PDF d’un voyage dans le style Livre photo : une grande photo à fond perdu au-dessus d’un chapitre et d’une petite carte',
      heading: 'Un livre de tout le voyage',
      paragraphs: [
        'Réunissez les sorties qui vont ensemble dans un voyage et lisez-le comme un seul livre, avec une couverture, une carte et une partie pour chaque sortie. Partagez-le en PDF dans cinq styles : Livre photo, Récit, Magazine, Atlas ou Album. Les cinq sont gratuits. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Voir les cinq styles →</a>',
      ],
    },
  },
};

export default copy;
