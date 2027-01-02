// Mots de la page « Alternative à Google Maps Timeline ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Quelle alternative privée à Google Maps Timeline choisir ?',
    a: 'Traceata enregistre les sorties que vous choisissez et les garde sur votre iPhone, avec vos photos et vos notes sur l’itinéraire. Aucun compte n’est nécessaire. Contrairement à Timeline (Vos trajets), il n’enregistre pas vos journées tout seul : c’est vous qui touchez Enregistrer.',
  },
  {
    q: 'Traceata me suit-il toute la journée comme Timeline ?',
    a: 'Non. Il enregistre à partir du moment où vous touchez Enregistrer jusqu’à ce que vous touchiez Terminer. Pour des vacances, une Aventure de plusieurs jours enregistre tout le voyage comme une seule sortie, pendant des jours ou des semaines, et elle est conçue pour utiliser environ 5 % de batterie par jour quand vous restez surtout sur place.',
  },
  {
    q: 'Comment exporter ma Timeline sur un iPhone ?',
    a: 'Dans l’app Google Maps, touchez votre photo de profil, puis Paramètres, puis Contenu personnel, et touchez Exporter les données de Vos trajets. Google l’enregistre sous le nom location-history.json. Les menus peuvent changer : consultez la page d’aide de Google si les vôtres sont différents.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Gérer Vos trajets dans Google Maps (aide Google Maps)',
    },
  },
  {
    q: 'Puis-je importer ma Timeline dans Traceata ?',
    a: 'Une sortie à la fois, en GPX. Ouvrez votre export dans la visionneuse d’historique des positions gratuite de ce site, trouvez une sortie ou une journée, touchez Enregistrer en GPX et importez ce fichier dans Traceata. L’app n’ouvre pas elle-même le fichier Timeline.',
  },
  {
    q: 'Vais-je perdre ma Timeline si je supprime Google Maps ?',
    a: 'La page d’aide de Google indique que supprimer Google Maps, ou rétablir les réglages d’usine du téléphone, supprime les données de Timeline sur cet appareil. Activez d’abord sa sauvegarde chiffrée ou exportez-en une copie.',
  },
  {
    q: 'Traceata est-il payant ?',
    a: 'Traceata se télécharge gratuitement et vous gardez jusqu’à 5 sorties gratuitement, pour toujours. Un seul paiement débloque les sorties illimitées et les vidéos complètes. Il n’y a pas d’abonnement.',
  },
  {
    q: 'Traceata existe-t-il sur Android ?',
    a: 'Non. Traceata est disponible uniquement sur iPhone.',
  },
];

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternative à Google Maps Timeline pour iPhone | Traceata',
  description:
    'Une alternative privée à Google Maps Timeline : Traceata enregistre les sorties de votre choix, avec photos et notes, sur iPhone. Sans compte. Import en GPX.',
  og: {
    title: 'Une alternative à Google Maps Timeline pour les sorties qui comptent',
    description:
      'Enregistrez les sorties de votre choix, avec vos photos sur l’itinéraire. Sans compte, et tout reste sur votre iPhone.',
  },
  kicker: 'Alternative à Google Maps Timeline',
  h1: 'Une alternative à Google Maps Timeline pour les sorties qui comptent.',
  dek: 'Timeline note tous vos déplacements. Traceata garde les sorties dont vous voulez vous souvenir : vous touchez Enregistrer, et l’itinéraire, vos photos et vos notes deviennent une page à relire. Pas de compte, et tout reste sur votre iPhone.',
  checked: 'décembre 2026',
  strengths: [
    'Enregistrer tout seul, chaque jour, sans que vous ayez rien à lancer.',
    'Nommer les lieux visités, et les trier par lieux, villes et pays.',
    'Une sauvegarde chiffrée sur les serveurs de Google, que vous pouvez récupérer sur un nouveau téléphone.',
    'Une app Android.',
  ],
  rows: [
    {
      label: 'Ce qui est enregistré',
      other: 'Vos visites et vos trajets, automatiquement, une fois Timeline activée',
      traceata: 'Les sorties que vous choisissez, d’Enregistrer à Terminer',
    },
    {
      label: 'Compte',
      other: 'Un compte Google',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Où c’est conservé',
      other: 'Sur chaque appareil connecté, avec une sauvegarde chiffrée facultative sur les serveurs de Google',
      traceata: 'Sur votre iPhone, avec une sauvegarde complète dans un fichier que vous gardez',
    },
    {
      label: 'Si vous supprimez l’app',
      other: 'La Timeline de cet appareil est supprimée ; une sauvegarde peut être réimportée',
      traceata: 'Les sorties de l’app sont supprimées ; un fichier de sauvegarde que vous avez gardé peut être rouvert',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other:
        'Pour tout Google Maps : position, coordonnées, contacts, historique de recherche et de navigation, photos, achats, identifiants, utilisation et plus encore',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Export',
      other: 'Un seul fichier JSON avec votre Timeline',
      traceata: 'GPX, KML ou FIT pour chaque sortie',
    },
    {
      label: 'Prix',
      other: 'Gratuit',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveHeading: 'Apportez vos meilleures sorties de Timeline',
  moveSteps: [
    '<b>Exportez votre Timeline.</b> Dans Google Maps sur votre iPhone, touchez votre photo de profil, puis Paramètres, puis Contenu personnel, et touchez Exporter les données de Vos trajets. Enregistrez le fichier dans Fichiers.',
    '<b>Ouvrez-le dans la <a href="/location-history-viewer/">visionneuse d’historique des positions</a> gratuite.</b> Il lit le fichier dans votre navigateur et ne l’envoie jamais en ligne. Choisissez une année et retrouvez vos sorties.',
    '<b>Enregistrez une sortie en GPX et importez-la.</b> Touchez Enregistrer en GPX, puis touchez Importer dans l’onglet Sorties de Traceata. Les photos prises pendant la sortie la rejoignent sur la carte. L’itinéraire n’est pas plus détaillé que ce que Timeline a enregistré.',
  ],
  faqs,
  sources: [
    {
      label: 'Aide Google Maps : gérer Vos trajets dans Google Maps (iPhone et iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Une page de sortie dans Traceata : une note à l’allure manuscrite, That was an epic 3-day adventure!, au-dessus de photos de rails prises à 11:57 AM',
      heading: 'Vos sorties, pas chacun de vos mouvements',
      paragraphs: [
        'La plupart des journées n’ont pas besoin d’être enregistrées. Celles qui le méritent valent mieux qu’une ligne sur une carte. Touchez Enregistrer en partant et Traceata garde l’itinéraire, place vos photos là où vous les avez prises et conserve vos notes à côté.',
      ],
      more: '<a href="/private-trip-journal/">Ce que « privé » veut dire dans Traceata →</a>',
    },
    holiday: {
      alt: 'La page du voyage au Monténégro, à la hauteur de ses photos : la côte vue depuis la route de montagne, et la voiture garée dans un virage sous une paroi rocheuse',
      heading: 'Touchez Enregistrer une fois pour toutes les vacances',
      paragraphs: [
        'Choisissez Aventure de plusieurs jours et le voyage s’enregistre comme une seule sortie, pendant des jours ou des semaines. Elle cesse d’utiliser la localisation quand vous restez sur place, pour économiser la batterie. Touchez Terminer le dernier soir et les vacances tiennent sur une seule page. <a href="/blog/multi-day-adventure/">Comment fonctionnent les voyages de plusieurs jours →</a>',
      ],
    },
  },
};

export default copy;
