import type { Faq } from '../../../site';
import type { PrivateTripJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une app de carnet de voyage qui fonctionne sans compte ?',
    a: 'Oui. Traceata n’a aucun compte. Vous l’ouvrez et vous arrivez sur Enregistrer. Rien à quoi s’inscrire, ni e-mail, ni mot de passe.',
  },
  {
    q: 'Où mes sorties sont-elles stockées ?',
    a: 'Uniquement sur votre iPhone, dans le stockage privé de l’app : tracés, notes, titres, lieux enregistrés et sorties importées d’Apple Health. Traceata n’a pas de serveurs, elle ne reçoit donc jamais vos sorties. Si vous sauvegardez votre iPhone sur iCloud ou sur un ordinateur, les données de l’app figurent dans cette sauvegarde comme celles de n’importe quelle autre app.',
  },
  {
    q: 'Traceata envoie-t-elle ou copie-t-elle mes photos ?',
    a: 'Non. Vos photos restent dans votre photothèque. Traceata les lit sur place, sur votre iPhone, pour afficher celles prises pendant une sortie, là où elles ont été prises.',
  },
  {
    q: 'Fonctionne-t-elle hors ligne ?',
    a: 'L’enregistrement utilise le GPS de votre iPhone, et vos sorties, vos notes et vos statistiques sont sur le téléphone : il n’y a ni compte ni serveur à joindre. Les images de carte sont chargées depuis Apple Maps.',
  },
  {
    q: 'Puis-je enregistrer une sortie sans vider ma batterie ?',
    a: 'Pour une randonnée, une balade à vélo ou à moto ou une sortie en kayak, Traceata garde le GPS pleinement actif pour un itinéraire détaillé. Pour une sortie de plusieurs jours ou semaines, une Aventure de plusieurs jours enregistre un itinéraire plus approximatif et cesse d’utiliser la localisation tant que vous restez sur place. Elle est conçue pour consommer environ 5 % de batterie par jour quand vous restez surtout sur place.',
  },
  {
    q: 'Puis-je récupérer mes sorties ?',
    a: 'Oui. Traceata utilise des formats ouverts : vous pouvez exporter vos sorties en GPX, KML ou FIT, et importer des tracés d’autres apps, d’autres appareils et d’Apple Health. Les exports n’ont lieu que lorsque vous les lancez.',
  },
  {
    q: 'Puis-je quand même partager une sortie ?',
    a: 'Si vous le souhaitez. Faites d’une sortie une vidéo ou une série de photos et envoyez-la où vous voulez. Votre sortie n’est envoyée nulle part tant que vous ne la partagez pas, et il n’y a ni fil d’actualité public ni profil.',
  },
  {
    q: 'Combien ça coûte ?',
    a: 'Le téléchargement est gratuit, et vous pouvez garder jusqu’à 5 sorties gratuitement, pour toujours. Les sorties illimitées et les vidéos de sortie et séries de photos complètes s’obtiennent en un seul paiement ; l’App Store affiche le prix dans votre devise. Sans abonnement.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Carnet de voyage privé et enregistreur GPS pour iPhone | Traceata',
  description:
    'Un carnet de voyage rien que pour vous : itinéraire, photos et notes gardés sur votre iPhone. Sans compte, ni cloud, ni fil. Faites-en une vidéo.',
  faqs,
  video: {
    name: 'Une vidéo de sortie Traceata',
    description:
      'Une sortie tirée d’un carnet de voyage privé, rejouée en vidéo : l’itinéraire se dessine tout seul et les photos apparaissent là où elles ont été prises.',
  },
  og: {
    title: 'Un carnet de voyage privé : vos sorties, gardées sur votre iPhone',
    description:
      'Itinéraire, photos et notes sur une seule page, sans compte, sans cloud et sans fil d’actualité. Faites de chaque sortie une vidéo ou une série de photos.',
  },
  kicker: 'Carnet de voyage privé',
  heading: 'Un carnet de voyage rien que pour vous.',
  dek: 'Traceata enregistre vos chemins et garde chaque sortie comme une page de carnet : l’itinéraire, vos photos et vos notes là où tout s’est passé, et les chiffres. Tout reste sur votre iPhone. Il n’y a ni compte, ni cloud, ni fil d’actualité, car Traceata n’a aucun serveur.',
  fine: 'Gardez jusqu’à 5 sorties gratuitement.',
  private: {
    heading: 'Ce que « privé » veut dire ici',
    intro:
      'Beaucoup d’apps se disent privées et veulent dire « profil privé ». Pour Traceata, cela veut dire qu’il n’y a personne à l’autre bout.',
    points: [
      {
        title: 'Aucun compte.',
        body: 'Ni e-mail, ni mot de passe, ni écran d’inscription. Ouvrez l’app et vous êtes sur Enregistrer.',
      },
      {
        title: 'Aucun serveur.',
        body: 'Vos itinéraires, notes, lieux et séances importées sont stockés uniquement sur votre iPhone. Nous ne pouvons ni les voir, ni les vendre, ni les perdre, car nous ne les avons jamais.',
      },
      {
        title: 'Aucune copie de vos photos.',
        body: 'Elles restent dans votre photothèque et sont lues sur place pour les afficher dans la sortie.',
      },
      {
        title: 'Aucun fil d’actualité.',
        body: 'Ni abonnés, ni « j’aime », ni profil public. Vous ne partagez une sortie que si vous le décidez.',
      },
      {
        title: 'Ni statistiques d’usage ni publicité dans l’app.',
        body: '<a href="/privacy/">La politique de confidentialité</a> est courte, et c’est voulu.',
      },
    ],
  },
  journal: {
    heading: 'Chaque sortie devient une page que vous relirez',
    body: 'Quand vous terminez, la sortie devient une page de carnet : l’itinéraire sur une carte, coloré selon la vitesse, avec la distance, la durée et l’altitude. Vos photos et vos notes sont placées là où tout s’est passé, et la journée se déroule étape par étape, comme un journal intime. Aucun étiquetage : Traceata retrouve les photos d’après le moment et le lieu où vous les avez prises.',
    more: 'Voir une vraie page de sortie →',
    alt: 'Une page de sortie lue comme un journal : un chapitre de 1:30 PM avec deux personnes bras levés sur un désert de sel et 14 autres photos, suivi du chapitre suivant',
  },
  log: {
    heading: 'Aussi un enregistreur GPS privé',
    body: 'Randonnée, vélo, moto, kayak, voiture, voile ou une place côté fenêtre dans un train : touchez Enregistrer et rangez le téléphone. Traceata continue d’enregistrer en arrière-plan, même derrière votre app de navigation. Vous partez plus longtemps ? Une <a href="/blog/multi-day-adventure/">Aventure de plusieurs jours</a> garde des jours ou des semaines en une seule sortie, avec environ 5 % de batterie par jour quand vous restez sur place. Vos anciens tracés arrivent depuis <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT et Apple Health</a>, et repartent dans les mêmes formats ouverts.',
    alt: 'Enregistrement de nuit : une carte 3D avec un bandeau de direction, l’heure d’arrivée, et les boutons Pause et Ajouter une note',
  },
  share: {
    heading: 'Privé ne veut pas dire que vous ne pouvez pas partager',
    body: 'Faites de n’importe quelle sortie une <a href="/trip-video/">vidéo de sortie</a>, où l’itinéraire se dessine tout seul et vos photos apparaissent là où vous les avez prises, ou une série de photos pour une discussion de groupe. Les deux sont créées sur votre iPhone. C’est vous qui décidez de ce qui en sort, et où cela va.',
    alts: [
      'Création d’une vidéo de sortie : carte ou satellite, et quatre photos de la sortie choisies pour vous',
      'Une série de photos : une couverture en collage avec une carte de l’itinéraire et des photos, et les boutons Partager et Enregistrer dans Photos',
    ],
  },
  faqHeading: 'Questions',
  more: {
    heading: 'Aussi sur Traceata',
    links: [
      { href: '/trip-video/', title: 'Vidéos de sortie', text: 'Votre itinéraire et vos photos en un court film.' },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Aventures de plusieurs jours',
        text: 'Une seule sortie pour une semaine loin de chez vous, avec peu de batterie.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Importer vos anciennes sorties',
        text: 'GPX, KML, FIT et Apple Health.',
      },
    ],
  },
  cta: 'Gratuit sur l’App Store. Gardez jusqu’à 5 sorties gratuitement, pour toujours.',
};

export default copy;
