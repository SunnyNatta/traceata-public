import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Puis-je suivre une sortie en SUP, kayak ou canoë sur mon iPhone ?',
    a: 'Oui. Choisissez Stand-up paddle, Kayak ou Canoë dans Traceata et touchez Enregistrer. Votre itinéraire sur l’eau est enregistré avec la distance, la durée et la vitesse, et les photos prises en chemin apparaissent sur la carte, là où vous les avez prises. Aucun compte nécessaire.',
  },
  {
    q: 'Ça marche avec le téléphone dans un sac étanche ?',
    a: 'Oui. Traceata enregistre en arrière-plan, écran éteint, donc le téléphone peut rester dans un sac étanche ou une housse étanche pendant toute la sortie. Sortez-le pour les photos quand vous voulez.',
  },
  {
    q: 'Les nœuds et les milles nautiques sont-ils affichés ?',
    a: 'Voile et Yachting affichent la vitesse en nœuds et la distance en milles nautiques. La pagaie et les autres activités nautiques utilisent les kilomètres ou les miles, selon votre choix.',
    link: { href: '/pace-speed-converter/', label: 'Convertir des nœuds en km/h' },
  },
  {
    q: 'Puis-je enregistrer une sortie en bateau comme passager ?',
    a: 'Oui. Enregistrez n’importe quelle sortie en bateau, une traversée en ferry, une excursion d’observation des baleines ou une croisière fluviale, et prenez photos et notes en chemin. Si aucune activité ne convient, créez la vôtre, par exemple « Ferry », avec le type nautique.',
  },
  {
    q: 'Quelles activités nautiques sont proposées ?',
    a: 'Stand-up paddle, Kayak, Canoë, Sports de pagaie, Aviron, Rafting en eaux vives, Voile, Yachting, Bateau à moteur, Jet-ski, Pêche, Planche à voile, Kitesurf, Surf, Natation, Plongée sous-marine et Sports nautiques. Vous pouvez aussi créer autant d’activités à vous que vous voulez.',
  },
  {
    q: 'Puis-je faire une vidéo de la sortie ?',
    a: 'Oui. L’itinéraire se dessine sur l’eau et vos photos apparaissent là où vous les avez prises, le tout créé sur votre iPhone.',
  },
  {
    q: 'Est-ce gratuit ?',
    a: 'Vous pouvez garder jusqu’à 5 sorties gratuitement, pour toujours. Un seul paiement débloque les sorties illimitées et les vidéos complètes. Sans abonnement.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'La page Traceata d’une boucle de 5,4 km en paddle sur le lac Bonnie, avec trois photos épinglées sur l’itinéraire sur l’eau',
  title: 'Suivi de sorties en SUP, kayak et bateau sur iPhone | Traceata',
  description:
    'Enregistrez vos sorties en SUP, kayak, canoë, voilier ou bateau sur iPhone : l’itinéraire sur l’eau, vos photos et une vidéo à partager. Sans compte.',
  og: {
    title: 'Un suivi de sorties en SUP, kayak et bateau pour iPhone',
    description:
      'Votre itinéraire sur l’eau, avec vos photos là où vous les avez prises. À la pagaie, à la voile, au moteur ou en passager. Sans compte.',
  },
  kicker: 'Sur l’eau',
  h1: 'Votre sortie à la pagaie, à la voile ou en bateau, sur la carte avec vos photos.',
  dek: 'SUP, kayak, canoë, voile, bateau à moteur, ou un ferry où vous êtes simple passager. Traceata enregistre votre itinéraire sur l’eau, place vos photos là où vous les avez prises et garde tout sur votre iPhone. Sans compte.',
  activitiesIntro:
    'Traceata propose des activités pour l’eau. Choisissez-en une sur Enregistrer ; elle règle la précision du suivi et les unités affichées.',
  activities: [
    {
      name: 'À la pagaie',
      detail:
        'Stand-up paddle (SUP), Kayak, Canoë, Aviron, Rafting en eaux vives, et Sports de pagaie pour toute autre embarcation à pagaie.',
    },
    {
      name: 'À la voile et au moteur',
      detail: 'Voile et Yachting en nœuds et milles nautiques, Bateau à moteur, Jet-ski et Pêche.',
    },
    {
      name: 'Sur et dans les vagues',
      detail: 'Planche à voile, Kitesurf, Surf, Natation, Plongée sous-marine, et Sports nautiques pour tout le reste.',
    },
    {
      name: 'Les vôtres',
      detail:
        'un ferry, une péniche, une croisière fluviale : créez une activité avec le type nautique, autant que vous voulez.',
    },
  ],
  stepsHeading: 'Une sortie sur l’eau, étape par étape',
  steps: [
    '<b>Choisissez votre activité et touchez Enregistrer</b> sur la rive ou au ponton. Réglez la localisation sur « Toujours ».',
    '<b>Rangez le téléphone.</b> Un sac étanche ou une housse étanche convient : Traceata enregistre écran éteint.',
    '<b>Prenez des photos à chaque arrêt.</b> Avec n’importe quelle app d’appareil photo. Ajoutez une note pour épingler la plage, le phoque ou le coin du pique-nique.',
    '<b>Touchez Terminer de retour à terre.</b> Votre itinéraire sur l’eau est enregistré avec la distance, la durée et la vitesse, et vos photos là où vous les avez prises.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Vidéos de sortie', text: 'Votre itinéraire et vos photos en court film.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Voyages de plusieurs jours',
      text: 'Une semaine d’île en île en une seule sortie.',
    },
    {
      href: '/private-trip-journal/',
      title: 'Un carnet de voyage privé',
      text: 'Chaque sortie gardée sur votre téléphone, et nulle part ailleurs.',
    },
  ],
  activityTypes: {
    alt: 'Le sélecteur d’activités de Traceata montrant les activités Embarcations et nautisme',
    heading: 'Une activité pour chaque façon d’aller sur l’eau',
    body: 'Chaque activité règle la précision du suivi et le moment où un arrêt compte comme une pause. Voile et Yachting comptent en nœuds et en milles nautiques. Vous ne trouvez pas la vôtre ? Créez-la, avec son nom, son icône et sa couleur.',
  },
  shore: {
    alt: 'La sortie en paddle sur le lac Bonnie dans Traceata, à la hauteur de ses photos : le paddle turquoise sur l’eau et la rive bordée de pins, au-dessus des 5,4 km de la sortie et de son temps en mouvement de 1:31:23',
    heading: 'De retour sur la rive, la sortie et ses photos',
    body: 'Cette boucle sur le lac Bonnie est arrivée d’Apple Health comme un entraînement Sports de pagaie. Les photos du lac sont sur l’itinéraire, et la sortie garde sa distance et son temps en mouvement. Enregistrer directement dans Traceata fonctionne de la même façon, avec n’importe quelle activité nautique.',
  },
  custom: {
    alt: 'Création d’une activité dans Traceata : le nom Island ferries, une description, et le menu Type ouvert sur ses sept types',
    heading: 'Vos propres activités, autant que vous voulez',
    body: 'Créez « Ferry », « Péniche » ou « Bateau-dragon » : donnez-lui un nom, une description, une icône et une couleur, et choisissez son type, Embarcations et nautisme, pour qu’elle enregistre comme les autres activités nautiques. Puis faites de la sortie une <a href="/trip-video/">vidéo avec vos photos</a>.',
  },
};

export default copy;
