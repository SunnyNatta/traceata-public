import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Quelle app choisir pour suivre ses sorties à moto en privé sur iPhone ?',
    a: 'Traceata enregistre vos sorties sans compte et les garde sur votre iPhone. Chaque sortie est conservée avec son itinéraire, sa distance, sa durée, sa vitesse et son altitude, et les photos prises en chemin apparaissent sur la carte, là où vous les avez prises.',
  },
  {
    q: 'L’enregistrement continue-t-il pendant que j’utilise une app de navigation ?',
    a: 'Oui. Touchez Enregistrer et rangez le téléphone. Avec la localisation réglée sur « Toujours », Traceata enregistre en arrière-plan, derrière n’importe quelle app de navigation, et affiche la sortie sur l’écran verrouillé et dans la Dynamic Island.',
  },
  {
    q: 'Puis-je planifier une sortie et la suivre ?',
    a: 'Oui. Placez vos étapes et Traceata calcule l’itinéraire routier avec Apple Maps ; suivez-le virage par virage pendant l’enregistrement. Une fois l’itinéraire calculé, le suivi fonctionne hors ligne. Vous pouvez aussi importer un itinéraire depuis un fichier GPX, KML ou FIT. Vous gardez gratuitement 5 itinéraires planifiés.',
  },
  {
    q: 'Jusqu’où mon réservoir me mènera-t-il ?',
    a: 'Vous préparez une longue sortie dans des régions désertes ? Essayez le calculateur d’autonomie, qui calcule votre autonomie d’après votre réservoir, votre consommation et votre réserve, et vous dit où faire le plein le long du GPX de votre itinéraire.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Ouvrir le calculateur d’autonomie' },
  },
  {
    q: 'Puis-je faire une vidéo de ma sortie ?',
    a: 'Oui. Chaque sortie peut devenir une courte vidéo où l’itinéraire se dessine et où vos photos apparaissent là où vous les avez prises, créée sur votre iPhone. Une vidéo gratuite est verticale, dure 15 secondes et est en 1080p ; le déblocage ajoute les formats carré et panoramique, jusqu’à 60 secondes, la 4K et les cartes satellite.',
  },
  {
    q: 'Comment enregistrer un voyage à moto d’une semaine ?',
    a: 'Utilisez une Aventure de plusieurs jours. Elle enregistre tout le voyage comme une seule sortie, avec un tracé moins précis, pour environ 5 % de batterie par jour quand vous restez sur place. Pour une journée que vous voulez en détail, enregistrez-la comme une sortie à part avec Moto touring ou Moto d’aventure.',
  },
  {
    q: 'Puis-je exporter mes sorties ?',
    a: 'Oui. Exportez n’importe quelle sortie en GPX, KML ou FIT, gratuitement, ou sauvegardez tout dans un fichier que vous gardez.',
  },
  {
    q: 'Est-ce gratuit ?',
    a: 'Vous pouvez garder jusqu’à 5 sorties gratuitement, pour toujours. Un seul paiement débloque les sorties et itinéraires illimités et les vidéos complètes. Sans abonnement.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Suivi privé de vos sorties à moto sur iPhone | Traceata',
  description:
    'Enregistrez vos sorties à moto sur iPhone sans compte : itinéraire, vitesse et photos sur la carte, vidéos et export GPX. Tout reste sur votre téléphone.',
  og: {
    title: 'Un suivi privé de vos sorties à moto sur iPhone',
    description:
      'Enregistrez derrière votre app de navigation, retrouvez vos photos sur l’itinéraire et faites une vidéo de la sortie. Sans compte.',
  },
  heroAlt:
    'La page Traceata d’une sortie à moto de 209 km dans les Ontario Highlands, avec trois photos de la moto épinglées le long de l’itinéraire, après le parc Algonquin',
  kicker: 'Sorties à moto',
  h1: 'Un suivi privé pour vos sorties à moto.',
  dek: 'Enregistrez une sortie, rangez le téléphone, et retrouvez à la maison l’itinéraire sur une carte avec vos photos là où vous les avez prises. Traceata garde chaque sortie sur votre iPhone, sans compte et sans fil d’actualité.',
  activityShotAlt:
    'Le sélecteur d’activités de Traceata sur Motorisé et sports mécaniques : Moto d’aventure, Enduro, Moto touring et Voyage en voiture / overland',
  activitiesIntro:
    'Traceata propose des activités pour la moto. Choisissez-en une sur Enregistrer ; elle règle la précision du suivi.',
  activities: [
    { name: 'Moto touring', detail: 'longues distances sur autoroute, routes panoramiques et routes goudronnées.' },
    { name: 'Moto d’aventure (ADV)', detail: 'pilotage mixte sur asphalte, gravier et pistes.' },
    {
      name: 'Aventure de plusieurs jours',
      detail: 'un voyage de plusieurs jours ou semaines en une seule sortie, avec très peu de batterie.',
    },
  ],
  stepsHeading: 'Une sortie, étape par étape',
  steps: [
    '<b>Planifiez-la, si vous voulez.</b> Placez vos étapes dans l’onglet Itinéraires ; Traceata calcule l’itinéraire routier avec Apple Maps. Ou importez un itinéraire depuis un fichier GPX.',
    '<b>Touchez Enregistrer et roulez.</b> Réglez la localisation sur « Toujours », mettez le téléphone sur son support ou dans votre poche, et ouvrez votre app de navigation si vous en utilisez une. Traceata continue d’enregistrer derrière elle.',
    '<b>Jetez un œil quand vous voulez.</b> Un grand compteur de vitesse, une boussole, le temps en route ou la carte en direct, et la sortie sur l’écran verrouillé et dans la Dynamic Island. Vous suivez un itinéraire ? Le bandeau indique le prochain virage.',
    '<b>Arrêtez-vous pour les photos.</b> Prenez-les avec n’importe quelle app d’appareil photo. Touchez Ajouter une note pour épingler une pensée à l’endroit.',
    '<b>Touchez Terminer.</b> La sortie est enregistrée : l’itinéraire coloré selon la vitesse, la distance, la durée, l’altitude, et vos photos là où vous les avez prises.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Vous venez de REVER',
      text: 'Une comparaison honnête, et comment apporter vos sorties.',
    },
    {
      href: '/scenic-alternative/',
      title: 'Vous venez de Scenic',
      text: 'Import et export GPX gratuits, sans compte.',
    },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Voyages de plusieurs jours',
      text: 'Une semaine à moto en une seule sortie.',
    },
  ],
  ride: {
    alt: 'Enregistrement de nuit : une carte 3D avec un bandeau indiquant « Turn right onto Fv63 in 100 m », l’heure d’arrivée, et les boutons Pause et Ajouter une note',
    heading: 'Fait pour rouler avec vous',
    body: 'Traceata enregistre en arrière-plan d’Enregistrer à Terminer, GPS pleinement actif, pour que le tracé suive chaque virage. Si iOS ferme l’app, l’enregistrement reprend au dernier point enregistré. Quand vous suivez un itinéraire planifié, le bandeau de virage et l’heure d’arrivée restent à l’écran, et l’itinéraire fonctionne hors ligne une fois calculé.',
  },
  home: {
    alt: 'La page de la sortie, à la hauteur de ses photos : la moto près d’une glissière au-dessus d’un lac, puis garée devant une église de campagne blanche, et la distance de la sortie, 209,3 km',
    heading: 'De retour, toute la sortie',
    body: 'Ouvrez la sortie et vos photos y sont déjà, dans l’ordre de vos arrêts : le lac, l’église, le dernier plein. Parcourez les profils de vitesse et d’altitude pour voir n’importe quel point de la sortie. Faites-en une <a href="/trip-video/">vidéo</a> ou une série de photos à envoyer, ou exportez-la en GPX.',
  },
};

export default copy;
