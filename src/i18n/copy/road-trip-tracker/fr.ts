import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Quelle app choisir pour suivre un road trip sur iPhone ?',
    a: 'Traceata enregistre votre road trip et le garde comme une page de carnet : l’itinéraire sur une carte, les photos là où vous les avez prises, vos notes et la distance parcourue. Sans compte, et tout reste sur votre iPhone.',
  },
  {
    q: 'Comment enregistrer un road trip de plusieurs jours ?',
    a: 'Choisissez Aventure de plusieurs jours et touchez Enregistrer le premier matin. Tout le voyage est enregistré comme une seule sortie, de ville en ville, pour environ 5 % de batterie par jour quand vous restez sur place, et autour de 15 % sur une journée entière de route. Touchez Terminer le dernier soir.',
  },
  {
    q: 'Et une seule journée de route, en détail ?',
    a: 'Choisissez Voyage en voiture / overland. Le GPS reste pleinement actif d’Enregistrer à Terminer, pour que le tracé suive chaque virage de la route.',
  },
  {
    q: 'Mes photos seront-elles sur la carte ?',
    a: 'Oui. Les photos prises avec n’importe quelle app d’appareil photo apparaissent sur l’itinéraire, là où vous les avez prises. Elles restent dans votre photothèque et ne sont jamais envoyées en ligne.',
  },
  {
    q: 'Puis-je faire une vidéo de mon road trip ?',
    a: 'Oui. L’itinéraire se dessine sur la carte et vos photos apparaissent là où vous les avez prises, le tout créé sur votre iPhone. Une vidéo gratuite est verticale, dure 15 secondes et est en 1080p ; le déblocage ajoute les formats carré et panoramique, jusqu’à 60 secondes, la 4K et les cartes satellite.',
  },
  {
    q: 'Puis-je partager le voyage sans compte ?',
    a: 'Oui. Envoyez la vidéo ou une série de photos, une couverture et des diapositives tirées de vos photos, avec n’importe quelle app. Vous pouvez aussi exporter l’itinéraire en GPX, KML ou FIT. Rien n’est partagé si vous ne l’envoyez pas.',
  },
  {
    q: 'Est-ce gratuit ?',
    a: 'Vous pouvez garder jusqu’à 5 sorties gratuitement, pour toujours, et une Aventure de plusieurs jours compte pour une seule, quel que soit le nombre de semaines. Un seul paiement débloque les sorties illimitées et les vidéos complètes. Sans abonnement.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Suivi et carnet de road trip pour iPhone | Traceata',
  description:
    'Enregistrez un road trip sur iPhone, d’un jour ou de plusieurs semaines : l’itinéraire de ville en ville, vos photos et une vidéo à partager. Sans compte.',
  heroAlt:
    'La page Traceata d’un trajet de 122 km le long de la côte du Monténégro jusqu’au lac de Skadar, avec sept photos épinglées le long de l’itinéraire',
  og: {
    title: 'Un suivi et carnet de road trip pour iPhone',
    description:
      'Votre road trip sur une seule carte, avec vos photos là où vous les avez prises, et une vidéo à partager. Sans compte.',
  },
  kicker: 'Road trips',
  h1: 'Votre road trip sur une seule carte, chaque photo là où vous l’avez prise.',
  dek: 'Enregistrez une journée de route ou un mois sur les routes. Traceata dessine votre itinéraire, y place vos photos et en fait une vidéo à partager une fois de retour. Sans compte, et tout reste sur votre iPhone.',
  activityShotAlt:
    'Le sélecteur d’activités de Traceata sur Motorisé et sports mécaniques, avec Voyage en voiture / overland, Voyage en bus et Aventure de plusieurs jours',
  activitiesIntro: 'Choisissez sur Enregistrer la précision du suivi de votre voyage.',
  activities: [
    {
      name: 'Voyage en voiture / overland',
      detail: 'une journée de route en détail, de l’autoroute à l’overland.',
    },
    {
      name: 'Aventure de plusieurs jours',
      detail:
        'un voyage de plusieurs jours ou semaines en une seule sortie, de ville en ville, avec très peu de batterie.',
    },
    { name: 'Moto touring', detail: 'le même road trip, sur deux roues.' },
  ],
  stepsHeading: 'Un road trip, étape par étape',
  steps: [
    '<b>Planifiez la journée, si vous voulez.</b> Placez vos étapes dans l’onglet Itinéraires et Traceata calcule l’itinéraire routier avec Apple Maps, à suivre virage par virage.',
    '<b>Touchez Enregistrer et roulez.</b> Réglez la localisation sur « Toujours » et gardez votre app de cartes à l’écran si vous en utilisez une. Traceata enregistre derrière elle.',
    '<b>Arrêtez-vous pour les photos.</b> Prenez-les avec n’importe quelle app d’appareil photo, et ajoutez une note pour vous souvenir du petit resto, du point de vue ou du pneu crevé.',
    '<b>Touchez Terminer à l’arrivée.</b> Avec une Aventure de plusieurs jours, c’est le dernier soir du voyage.',
    '<b>Partagez-le.</b> Créez une <a href="/trip-video/">vidéo</a> ou une série de photos, et envoyez-la à tous ceux qui étaient dans la voiture.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Voyages de plusieurs jours',
      text: 'Une semaine sur la route en une seule sortie.',
    },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Un voyage, dix ans après',
      text: 'Le salar d’Uyuni, relu dans Traceata.',
    },
    { href: '/trip-video/', title: 'Vidéos de sortie', text: 'Votre itinéraire et vos photos en court film.' },
    {
      href: '/polarsteps-alternative/',
      title: 'Vous venez de Polarsteps',
      text: 'Un carnet de voyage sans compte.',
    },
  ],
  video: {
    name: 'Une journée sur la côte du Monténégro : une vidéo de road trip créée avec Traceata',
    description:
      'Un trajet de 122 km de la côte adriatique jusqu’au lac de Skadar, au Monténégro : l’itinéraire se dessine sur la carte et les photos de la journée apparaissent là où elles ont été prises. Créée sur iPhone avec Traceata.',
  },
  example: {
    heading: 'Une journée de route au Monténégro',
    alt: 'La vidéo du road trip au Monténégro : l’itinéraire se dessine le long de la côte puis dans les terres pendant que les photos apparaissent là où elles ont été prises',
    caption:
      'Verticale, 15 secondes d’itinéraire plus le titre et la carte finale, en 1080p sur la carte standard : les réglages d’une vidéo gratuite.',
    body: '122 km en voiture, de la côte adriatique par la route de montagne jusqu’au lac de Skadar, transformés en vidéo dans Traceata.',
  },
  page: {
    alt: 'La page du voyage au Monténégro, à la hauteur de ses photos : la côte vue depuis la route de montagne, et la voiture garée dans un virage sous une paroi rocheuse',
    heading: 'Le voyage, gardé comme une page',
    body: 'De retour à la maison, tout le road trip tient sur une seule carte, avec vos photos épinglées à chacun de vos arrêts. Lisez-le chapitre par chapitre, étape par étape. Des années plus tard, il est toujours sur votre téléphone, et toujours à vous.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Une page de voyage, dix ans après →' },
  },
  weeks: {
    alt: 'Partager en série de photos pour le voyage au Monténégro : une couverture en collage avec la carte de l’itinéraire, des diapositives des photos de la côte, et cinq des sept photos choisies',
    heading: 'Des semaines sur la route, une seule sortie',
    body: 'Une Aventure de plusieurs jours enregistre un long voyage, du premier matin au dernier soir, comme une seule sortie, et cesse d’utiliser la localisation quand vous êtes à l’arrêt. De retour, envoyez une série de photos, une couverture avec l’itinéraire et des diapositives de vos photos, à tous ceux qui étaient du voyage.',
    more: { href: '/blog/multi-day-adventure/', label: 'Comment enregistrer un voyage de plusieurs jours →' },
  },
};

export default copy;
