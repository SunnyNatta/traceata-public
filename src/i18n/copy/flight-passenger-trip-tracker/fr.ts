import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Puis-je enregistrer la trajectoire de mon vol comme passager sur iPhone ?',
    a: 'Oui. Choisissez Voyage en avion dans Traceata, conçu pour les vols en tant que passager, de porte à porte, et touchez Enregistrer. Votre itinéraire est enregistré sur une carte, avec les photos prises par le hublot là où vous les avez prises, et les notes que vous ajoutez.',
  },
  {
    q: 'Puis-je enregistrer un trajet en train ou en bus ?',
    a: 'Oui. Choisissez Voyage en train ou Voyage en bus. Installez-vous, prenez des photos par la fenêtre et ajoutez des notes ; Traceata dessine le trajet et les place sur la carte.',
  },
  {
    q: 'Quelles activités aériennes sont proposées ?',
    a: 'Voyage en avion pour les vols en tant que passager, Montgolfière, Parapente, Deltaplane, Paramoteur (PPG), Parachutisme et Aviation générale / pilotage. Les activités aériennes affichent la vitesse en nœuds et l’altitude en pieds.',
  },
  {
    q: 'Puis-je enregistrer un vol en montgolfière ?',
    a: 'Oui. Choisissez Montgolfière et touchez Enregistrer avant le décollage. La dérive du vol est dessinée sur la carte, avec l’altitude en pieds, et vos photos prises depuis la nacelle apparaissent là où vous les avez prises.',
  },
  {
    q: 'Et si mon type de voyage n’y est pas ?',
    a: 'Créez votre propre activité, autant que vous voulez : un téléphérique, un tour en hélicoptère, un trajet en tram. Donnez-lui un nom, une description, une icône et une couleur, et choisissez son type pour qu’elle enregistre comme il faut.',
  },
  {
    q: 'Puis-je faire une vidéo du trajet ?',
    a: 'Oui. L’itinéraire se dessine sur la carte et vos photos apparaissent là où vous les avez prises, le tout créé sur votre iPhone.',
  },
  {
    q: 'Est-ce gratuit ?',
    a: 'Vous pouvez garder jusqu’à 5 sorties gratuitement, pour toujours. Un seul paiement débloque les sorties illimitées et les vidéos complètes. Sans abonnement.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'La page Traceata d’un vol de 1 207 km vers Bratislava enregistré depuis un siège hublot, zoomée sur le dernier tronçon de Lublin à l’arrivée à Cracovie, avec une photo de l’aile au coucher du soleil épinglée sur le tracé',
  title: 'Avion, train, ballon : enregistrez-les sur iPhone | Traceata',
  description:
    'Enregistrez un vol, un trajet en train ou un vol en montgolfière comme passager sur iPhone, avec vos photos et notes sur la carte. Sans compte ni envoi.',
  og: {
    title: 'Enregistrez un vol, un trajet en train ou en montgolfière, comme passager',
    description:
      'Installez-vous, prenez des photos par la fenêtre, et retrouvez le trajet sur une carte avec vos photos là où vous les avez prises.',
  },
  kicker: 'Dans les airs, et en passager',
  h1: 'Enregistrez le trajet, même quand ce n’est pas vous qui conduisez.',
  dek: 'Un vol, un train à travers les montagnes, une montgolfière au lever du soleil. Pas besoin d’être aux commandes pour garder le voyage : touchez Enregistrer, prenez des photos par la fenêtre, ajoutez une note, et Traceata place tout sur la carte. Sans compte, et rien n’est envoyé en ligne.',
  activitiesIntro:
    'Traceata propose des activités pour voler et pour voyager en passager. Choisissez-en une sur Enregistrer.',
  activities: [
    {
      name: 'En passager',
      detail: 'Voyage en avion pour les vols de porte à porte, Voyage en train et Voyage en bus.',
    },
    {
      name: 'Dans les airs',
      detail:
        'Montgolfière, Parapente, Deltaplane, Paramoteur (PPG), Parachutisme et Aviation générale / pilotage, en nœuds et en pieds.',
    },
    {
      name: 'Les vôtres',
      detail: 'un téléphérique, un tour en hélicoptère, un ferry : créez une activité, autant que vous voulez.',
    },
  ],
  stepsHeading: 'Un trajet, étape par étape',
  steps: [
    '<b>Choisissez votre activité et touchez Enregistrer</b> avant de partir. Réglez la localisation sur « Toujours ».',
    '<b>Installez-vous.</b> Traceata enregistre en arrière-plan, donc le téléphone peut dormir dans votre poche ou votre sac entre deux photos.',
    '<b>Prenez des photos par la fenêtre.</b> Avec n’importe quelle app d’appareil photo. Ajoutez une note pour la montagne survolée ou la ville traversée par le train.',
    '<b>Touchez Terminer à l’arrivée.</b> Le trajet est sur la carte, avec vos photos et vos notes là où elles ont eu lieu.',
    '<b>Faites-en une vidéo.</b> L’itinéraire se dessine et vos photos apparaissent le long du parcours.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Voyages de plusieurs jours',
      text: 'Vols, trains et villes, en une seule sortie.',
    },
    { href: '/trip-video/', title: 'Vidéos de sortie', text: 'Votre itinéraire et vos photos en court film.' },
    {
      href: '/blog/how-to-record-a-trip/',
      title: 'Enregistrer une sortie',
      text: 'Les cinq étapes, pour tout type de sortie.',
    },
  ],
  activityTypes: {
    alt: 'Le sélecteur d’activités de Traceata montrant les activités Aérien et aviation, de Voyage en avion à Montgolfière',
    heading: 'Du siège hublot à la nacelle',
    body: 'Voyage en avion est conçu pour voler en passager. Les activités aériennes, de la montgolfière au petit avion, comptent la vitesse en nœuds et l’altitude en pieds. Pour un long voyage avec des vols, des trains et des villes entre les deux, une <a href="/blog/multi-day-adventure/">Aventure de plusieurs jours</a> garde tout le voyage comme une seule sortie, chaque vol étant une ligne droite entre deux aéroports.',
  },
  custom: {
    alt: 'Création d’une activité dans Traceata : le nom Island ferries, une description, et le menu Type ouvert sur ses sept types',
    heading: 'Créez vos propres activités',
    body: 'Un téléphérique vers le sommet, un tour en hélicoptère, le ferry de nuit : créez une activité, avec un nom, une description, une icône et une couleur. Son type, par exemple Aérien et aviation, détermine la façon dont elle enregistre. Créez-en autant que vous voulez.',
  },
};

export default copy;
