import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Quelle app de carnet de randonnée choisir sur iPhone ?',
    a: 'Traceata enregistre vos randonnées et garde chacune comme une page de carnet : l’itinéraire sur une carte, les photos prises là où vous les avez prises, vos notes et le profil d’altitude. Sans compte, et tout reste sur votre iPhone.',
  },
  {
    q: 'Puis-je voir ma randonnée avec mes photos sur la carte ?',
    a: 'Oui. Prenez des photos avec n’importe quelle app d’appareil photo pendant la randonnée. Quand vous l’ouvrez dans Traceata, les photos de votre photothèque prises pendant la randonnée sont sur l’itinéraire, là où vous les avez prises. Elles restent dans votre photothèque et ne sont jamais envoyées en ligne.',
  },
  {
    q: 'L’altitude est-elle affichée ?',
    a: 'Oui. Chaque randonnée a un profil d’altitude que vous pouvez parcourir, avec les points le plus haut et le plus bas et le dénivelé positif.',
  },
  {
    q: 'J’enregistre mes randonnées avec mon Apple Watch. Puis-je les utiliser ?',
    a: 'Oui. Importez les entraînements Apple Watch depuis Apple Health, à la main ou automatiquement pour les types que vous choisissez. Chacun devient une randonnée dans Traceata, avec vos photos sur son itinéraire. L’import depuis Apple Health est gratuit.',
  },
  {
    q: 'Puis-je planifier une randonnée et la suivre ?',
    a: 'Oui. Placez les points par lesquels vous voulez passer et Traceata calcule un itinéraire à pied avec Apple Maps, ou importez un sentier depuis un fichier GPX, KML ou FIT. Suivez-le pendant l’enregistrement ; une fois l’itinéraire calculé, le suivi fonctionne hors ligne.',
  },
  {
    q: 'Combien de temps durera ma randonnée ?',
    a: 'Vous préparez une randonnée à la journée ? Essayez le calculateur de temps de randonnée, qui estime votre temps de marche d’après la distance et le dénivelé, ou d’après le GPX de l’itinéraire.',
    link: { href: '/hiking-time-calculator/', label: 'Ouvrir le calculateur de temps de randonnée' },
  },
  {
    q: 'Et une randonnée de plusieurs jours ?',
    a: 'Choisissez Trek en autonomie pour l’enregistrer en détail. Pour un long trek d’une semaine ou plus, où la batterie compte plus que chaque lacet, une Aventure de plusieurs jours enregistre tout le voyage comme une seule sortie, pour environ 5 % de batterie par jour quand vous restez sur place.',
  },
  {
    q: 'Est-ce gratuit ?',
    a: 'Vous pouvez garder jusqu’à 5 randonnées gratuitement, pour toujours. Un seul paiement débloque les randonnées illimitées et les vidéos complètes. Sans abonnement.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Carnet de randonnée pour iPhone, avec vos photos | Traceata',
  description:
    'Enregistrez vos randonnées sur iPhone et gardez chacune comme une page de carnet : itinéraire, altitude et photos là où vous les avez prises. Sans compte.',
  og: {
    title: 'Un carnet de randonnée privé pour iPhone',
    description:
      'Vos randonnées avec leur itinéraire, leur altitude et les photos prises en chemin, gardées sur votre iPhone.',
  },
  heroAlt:
    'La page Traceata d’une randonnée de 6 km autour du Machu Picchu, avec trois photos épinglées sur le sentier sous le Huayna Picchu',
  kicker: 'Randonnée',
  h1: 'Un carnet de randonnée qui garde vos photos sur le sentier.',
  dek: 'Enregistrez une randonnée, ou importez-la depuis votre Apple Watch. Traceata la garde comme une page à relire : le sentier sur une carte, les photos là où vous les avez prises, l’altitude et vos notes. Sans compte, et rien n’est envoyé en ligne.',
  activityShotAlt:
    'Le sélecteur d’activités de Traceata sur À pied et au sol : Trek en autonomie, Escalade, Randonnée, Marche nordique, Course sur route et Cheminement en rocher',
  activitiesIntro:
    'Traceata propose des activités pour marcher. Choisissez-en une sur Enregistrer ; elle règle la précision du suivi de votre itinéraire.',
  activities: [
    { name: 'Randonnée', detail: 'sur sentier, en forêt, en montagne et en pleine nature.' },
    {
      name: 'Trek en autonomie',
      detail: 'trek de plusieurs jours en pleine nature, avec votre équipement sur le dos.',
    },
    { name: 'Trail', detail: 'course hors route sur terrain naturel.' },
    { name: 'Marche et exploration urbaine', detail: 'flâneries en ville, promenades au parc et visites.' },
  ],
  stepsHeading: 'Une randonnée, étape par étape',
  steps: [
    '<b>Planifiez-la, si vous voulez.</b> Placez les points par lesquels vous voulez passer dans l’onglet Itinéraires et Traceata calcule un itinéraire à pied, ou importez un sentier depuis un fichier GPX.',
    '<b>Touchez Enregistrer au départ du sentier.</b> Réglez la localisation sur « Toujours » et rangez le téléphone. Traceata continue d’enregistrer écran éteint.',
    '<b>Prenez des photos en chemin.</b> Avec n’importe quelle app d’appareil photo. Touchez Ajouter une note pour épingler une pensée à un point de vue ou à un croisement.',
    '<b>Jetez un œil quand vous voulez.</b> La boussole, le temps en route ou la carte en direct.',
    '<b>Touchez Terminer à l’arrivée.</b> La randonnée est enregistrée avec son itinéraire, sa distance, sa durée et son altitude, et vos photos là où vous les avez prises.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Randonnées Apple Watch',
      text: 'Vos itinéraires Apple Health avec vos photos.',
    },
    { href: '/strava-alternative/', title: 'Vous venez de Strava', text: 'Un carnet plutôt qu’un fil d’actualité.' },
    {
      href: '/alltrails-alternative/',
      title: 'Vous venez d’AllTrails',
      text: 'Apportez vos randonnées enregistrées.',
    },
    { href: '/trip-video/', title: 'Vidéos de sortie', text: 'Votre randonnée et vos photos en court film.' },
  ],
  page: {
    alt: 'La randonnée du Machu Picchu lue comme un journal : un chapitre à 12:54 PM avec les terrasses incas plongeant vers la vallée et une photo prise dans les ruines',
    heading: 'Une page pour chaque randonnée',
    body: 'Traceata regroupe vos photos en chapitres le long du chemin, pour qu’une randonnée se lise comme un journal : le départ, la montée, la vue au sommet. Vos notes restent là où vous les avez écrites. Des années plus tard, tout est encore là, sur votre téléphone.',
    more: { href: '/private-trip-journal/', label: 'Ce que « privé » veut dire dans Traceata →' },
  },
  elevation: {
    alt: 'Le profil d’altitude de la randonnée, de 2 384 m à environ 2 000 m sur 6 km, au-dessus de la première de ses trois photos, un lama devant les ruines',
    heading: 'Chaque montée, sur le profil',
    body: [
      'Parcourez le profil d’altitude pour voir à quelle hauteur vous étiez à chaque instant, et à quelle vitesse vous alliez. La randonnée montre ses points le plus haut et le plus bas et le dénivelé positif total. Vous raisonnez en allure ? <a href="/pace-speed-converter/">Convertissez votre allure en km/h</a>.',
      'Faites de votre randonnée une <a href="/trip-video/">vidéo où vos photos apparaissent le long du sentier</a>, ou exportez-la en GPX, KML ou FIT.',
    ],
  },
};

export default copy;
