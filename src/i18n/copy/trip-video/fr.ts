import type { Faq } from '../../../site';
import type { TripVideoCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Comment faire une vidéo de ma sortie avec mes photos ?',
    a: 'Enregistrez la sortie dans Traceata, ou importez-la, puis ouvrez-la et créez une vidéo de sortie. Traceata choisit pour vous des photos de cette sortie. Choisissez le style, le format et la durée, et la vidéo est réalisée sur votre iPhone.',
  },
  {
    q: 'Faut-il un compte, ou dois-je envoyer ma sortie en ligne ?',
    a: 'Non. Traceata n’a ni compte ni serveurs. Votre itinéraire et vos photos sont lus sur votre iPhone et la vidéo y est rendue, sans envoi ni file d’attente. Votre sortie n’est envoyée nulle part tant que vous ne la partagez pas. Les images de carte viennent d’Apple Maps.',
  },
  {
    q: 'Comment sait-elle où placer mes photos ?',
    a: 'Traceata regarde quand et où chaque photo de votre photothèque a été prise, et la place sur l’itinéraire. Pas d’étiquetage, pas de glisser-déposer. Elle choisit des photos pour la vidéo, et vous pouvez décider lesquelles montrer. Vos photos restent dans votre photothèque ; Traceata ne les copie ni ne les envoie jamais.',
  },
  {
    q: 'Puis-je faire une vidéo d’une sortie d’il y a plusieurs années ?',
    a: 'Oui. Importez l’ancien tracé en fichier GPX, KML ou FIT. Si le fichier contient des horaires, les photos de votre photothèque rejoignent la sortie d’après l’heure, et la sortie peut devenir une vidéo comme n’importe quelle autre.',
  },
  {
    q: 'Puis-je transformer une séance Apple Health ou Apple Watch en vidéo de sortie ?',
    a: 'Oui. Traceata enregistre comme sorties les séances Apple Health qui ont un itinéraire GPS, comme une randonnée, une balade à vélo ou une sortie en kayak, et chaque sortie peut devenir une vidéo. L’import depuis Apple Health est gratuit.',
  },
  {
    q: 'Quels formats et quelles durées pour la vidéo ?',
    a: 'En gratuit : verticale pour les stories, 15 secondes, 1080p, avec jusqu’à 3 photos et 3 notes. Avec le déblocage unique : verticale, carrée ou panoramique, 15, 30 ou 60 secondes, jusqu’à la 4K ou 60 fps, cartes satellite et jusqu’à 20 photos.',
  },
  {
    q: 'Puis-je faire une vidéo d’une sortie de plusieurs jours ?',
    a: 'Oui. Une Aventure de plusieurs jours enregistre une sortie de plusieurs jours ou semaines comme une seule sortie, avec les photos prises en chemin sur la carte, pour que tout le périple devienne une seule vidéo.',
  },
  {
    q: 'Combien ça coûte ?',
    a: 'Traceata est gratuite à télécharger, et vous pouvez garder jusqu’à 5 sorties gratuitement, pour toujours. Les sorties illimitées et les vidéos de sortie et séries de photos complètes s’obtiennent en un seul paiement ; l’App Store affiche le prix dans votre devise. Sans abonnement.',
  },
];

const copy: TripVideoCopy = {
  title: 'Vidéo de sortie avec photos sur la carte, sur iPhone | Traceata',
  description:
    'Faites une vidéo d’une randonnée, d’une balade ou d’un road trip : l’itinéraire se dessine et vos photos surgissent là où vous les avez prises.',
  faqs,
  video: {
    name: 'Le Salar d’Uyuni en Land Cruiser : une vidéo de sortie Traceata',
    description:
      'Une journée de 160 km à travers le Salar d’Uyuni, en Bolivie, rejouée en vidéo : l’itinéraire se dessine sur une carte satellite et les photos de la sortie apparaissent là où elles ont été prises. Réalisée sur iPhone avec Traceata.',
  },
  og: {
    title: 'Votre sortie en vidéo, avec vos photos là où vous les avez prises',
    description:
      'L’itinéraire se dessine sur la carte et vos photos apparaissent tout du long. Réalisée sur votre iPhone, sans compte et sans envoi.',
  },
  kicker: 'Vidéos de sortie',
  heading: 'Votre sortie en vidéo, avec vos photos là où vous les avez prises.',
  dek: 'Choisissez une sortie et Traceata en fait un court film. L’itinéraire se dessine sur la carte, et vos photos et vos notes apparaissent aux endroits où tout s’est passé. Tout est réalisé sur votre iPhone, sans rien à envoyer.',
  fine: 'Gardez jusqu’à 5 sorties gratuitement.',
  example: {
    heading: 'Un exemple : une journée sur le Salar d’Uyuni',
    body: '160 km à travers le désert de sel en Land Cruiser, du cimetière de trains jusqu’au coucher du soleil, transformés en vidéo dans Traceata. Regardez les photos apparaître là où elles ont été prises pendant que l’itinéraire se dessine.',
  },
  how: {
    heading: 'Comment faire une vidéo d’une sortie',
    steps: [
      {
        title: 'Enregistrez la sortie, ou importez-la.',
        body: 'Touchez Enregistrer et rangez le téléphone, ou importez un ancien tracé depuis un fichier GPX, KML ou FIT, ou une séance Apple Health.',
      },
      {
        title: 'Prenez vos photos comme d’habitude.',
        body: 'N’importe quelle app d’appareil photo convient. Traceata les retrouve ensuite d’après le moment et le lieu où vous les avez prises.',
      },
      {
        title: 'Ouvrez la sortie et créez une vidéo.',
        body: 'Traceata choisit les photos pour vous. Une vidéo gratuite est verticale et dure 15 secondes ; le déblocage ajoute les formats carré et panoramique, 30 et 60 secondes, et les cartes satellite.',
      },
      {
        title: 'Prévisualisez-la, puis faites le rendu sur votre téléphone.',
        body: 'Sans envoi ni file d’attente, en 1080p, ou jusqu’en 4K avec le déblocage. Ensuite, partagez-la ou gardez-la pour vous.',
      },
    ],
    note: 'Vous avez un fichier GPX mais pas d’iPhone sous la main ? <a href="/gpx-to-video/">Créez une vidéo de sortie simple dans votre navigateur</a>.',
  },
  shape: {
    heading: 'Les photos sont choisies pour vous',
    body: 'Pas de timeline à monter, pas de clips à couper. Traceata choisit des photos de la sortie et épingle chacune à l’endroit où vous l’avez prise, pour que la vidéo suive la journée telle qu’elle s’est déroulée : le départ, la vue au sommet, le café sur le chemin du retour. Chaque photo et chaque note marque une courte pause, pour qu’on ait le temps de la voir. Changez les photos si vous voulez, choisissez le style et la durée, et elle s’occupe du reste.',
    more: 'Voir une vraie sortie, dix ans plus tard →',
    alt: 'Photos sélectionnées, choisies pour vous : des voies ferrées à travers le désert, un train rouillé, du sel dans une main, un cactus et une rangée de drapeaux, avec l’indication « Tap to remove, touch and hold to view »',
  },
  any: {
    heading: 'Pour une randonnée, une balade, un road trip ou tout un périple',
    body: 'Tout ce que vous enregistrez ou importez peut devenir une vidéo : une randonnée matinale, une balade à moto, une sortie en kayak, une journée de voile ou la traversée d’un pays en voiture. Une <a href="/blog/multi-day-adventure/">Aventure de plusieurs jours</a> garde une sortie de plusieurs jours ou semaines en une seule, pour que tout le périple devienne un seul film. Les anciens tracés fonctionnent aussi : importez-les depuis <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT ou Apple Health</a>, et les photos de ce jour-là trouvent leur place.',
    alt: 'Réglages vidéo : format 9:16, 1:1 ou 16:9, durée de 15, 30 ou 60 secondes, qualité 1080p30, 1080p60 ou 4K30, et une ligne indiquant « 5 pauses, 6.0 s of your 30 s video », au-dessus des boutons d’aperçu et de rendu',
  },
  private: {
    heading: 'Réalisée sur votre iPhone, pas sur le serveur de quelqu’un d’autre',
    intro:
      'Beaucoup d’outils de vidéo d’itinéraire fonctionnent en ligne : vous créez un compte, envoyez votre tracé et vos photos, puis attendez que la vidéo revienne. Traceata fait l’inverse.',
    table: {
      online: 'Créateurs de vidéos en ligne',
      traceata: 'Traceata',
      rows: [
        { label: 'Compte', online: 'Généralement obligatoire', traceata: 'Aucun, jamais' },
        { label: 'Votre tracé et vos photos', online: 'Envoyés pour le rendu', traceata: 'Restent sur votre iPhone' },
        {
          label: 'Rendu',
          online: 'Sur leurs serveurs, parfois avec une file d’attente',
          traceata: 'Sur votre téléphone, tout de suite',
        },
        {
          label: 'Prix',
          online: 'Souvent un abonnement',
          traceata: '5 sorties gratuites, ou un seul paiement pour l’illimité',
        },
      ],
    },
    servers:
      'Traceata n’a aucun serveur : vos sorties n’ont donc nulle part où aller. <a href="/private-trip-journal/">Pourquoi la confidentialité compte pour un carnet de voyage →</a>',
    compare:
      'Vous venez d’une autre app ? Voyez comment Traceata se compare à <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> et <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Questions',
  more: {
    heading: 'Aussi sur Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Un carnet de voyage privé',
        text: 'Chaque sortie gardée comme une page, sur votre téléphone uniquement.',
      },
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
