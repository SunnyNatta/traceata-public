// Mots de la page « Alternative à REVER ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une alternative à REVER sans compte ni abonnement ?',
    a: 'Traceata enregistre vos sorties à moto sans aucun compte, et sans abonnement : vous gardez jusqu’à 5 sorties gratuitement, et un seul paiement débloque les sorties illimitées. Vos sorties restent sur votre iPhone.',
  },
  {
    q: 'Puis-je transférer mes sorties de REVER vers Traceata ?',
    a: 'Oui, en fichiers GPX. La FAQ de REVER indique que les membres Pro peuvent exporter leurs sorties en GPX depuis le site web de REVER, y compris en export groupé. Importez ces fichiers dans Traceata depuis l’onglet Sorties, ou ouvrez-les depuis Fichiers ou AirDrop.',
  },
  {
    q: 'Traceata planifie-t-il des itinéraires sinueux comme REVER ?',
    a: 'Non. Traceata vous permet de tracer un itinéraire avec des étapes sur la carte et de le suivre virage par virage, ou de l’ouvrir dans Apple Maps, mais il n’a ni moteur de calcul de routes sinueuses ni recommandations de routes sélectionnées. REVER propose les deux.',
  },
  {
    q: 'Puis-je faire une vidéo de ma sortie ?',
    a: 'Oui. Chaque sortie peut devenir une courte vidéo où l’itinéraire se dessine et où vos photos apparaissent là où vous les avez prises. Elle est créée sur votre iPhone. Une vidéo gratuite est verticale, dure 15 secondes et est en 1080p ; le déblocage ajoute d’autres formats, jusqu’à 60 secondes et la 4K.',
  },
  {
    q: 'Peut-il enregistrer un long voyage de plusieurs jours ?',
    a: 'Oui. Une Aventure de plusieurs jours enregistre un voyage de plusieurs jours ou semaines comme une seule sortie, pour environ 5 % de batterie par jour quand vous ne bougez pas. Pour une seule journée de route en détail, utilisez Moto touring ou Moto d’aventure.',
  },
  {
    q: 'L’enregistrement continue-t-il derrière mon app de navigation ?',
    a: 'Oui. Touchez Enregistrer et rangez le téléphone ; Traceata continue d’enregistrer en arrière-plan, même avec une autre app de navigation à l’écran, et affiche votre sortie sur l’écran verrouillé et dans la Dynamic Island.',
  },
  {
    q: 'Traceata existe-t-il sur Android ?',
    a: 'Non. Traceata est disponible uniquement sur iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternative à REVER sans compte ni abonnement | Traceata',
  description:
    'Vous cherchez une alternative à REVER ? Traceata enregistre vos sorties et les garde sur votre iPhone, avec vidéos et export GPX. Sans compte ni abonnement.',
  og: {
    title: 'Une alternative privée à REVER : vos sorties, gardées sur votre iPhone',
    description:
      'Enregistrez vos sorties sans compte ni abonnement. Faites-en des vidéos avec vos photos, et exportez en GPX quand vous voulez.',
  },
  kicker: 'Alternative à REVER',
  h1: 'Une alternative privée à REVER pour garder vos sorties.',
  dek: 'Traceata enregistre vos sorties à moto et garde chacune comme une page de carnet : l’itinéraire, vos photos là où vous les avez prises, et les chiffres. Pas de compte à créer, pas d’abonnement. Vos sorties restent sur votre iPhone.',
  checked: 'décembre 2026',
  strengths: [
    'Une communauté de motards, qui partagent leurs aventures et relèvent des défis.',
    'Une planification d’itinéraires pensée pour les motards : calcul de routes sinueuses et planificateur tout-terrain.',
    'Des recommandations de routes sélectionnées (Butler Maps, avec REVER Pro).',
    'Cartes hors ligne, radar et alertes météo, et LiveRIDE, qui envoie un SMS à un contact au départ et à l’arrivée (REVER Pro).',
    'Une app Android.',
  ],
  rows: [
    {
      label: 'Compte',
      other: 'Un compte REVER ; les sorties se synchronisent sur les appareils connectés à ce compte',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other: 'E-mail, position précise, contacts, photos et vidéos, identifiants, données d’utilisation',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Vidéos de sortie avec vos photos',
      other: 'Non proposé ; vous partagez un lien ou une image de la sortie',
      traceata: 'Créées sur votre iPhone',
    },
    {
      label: 'Export GPX',
      other: 'REVER Pro, depuis le site web de REVER',
      traceata: 'GPX, KML ou FIT, depuis l’app, gratuit',
    },
    {
      label: 'Prix',
      other: 'Gratuit, avec un abonnement REVER Pro',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveSteps: [
    '<b>Exportez depuis REVER.</b> Sur le site web de REVER, exportez vos sorties en GPX. La FAQ de REVER indique qu’il faut REVER Pro, et propose un export groupé pour de nombreuses sorties à la fois.',
    '<b>Importez dans Traceata.</b> Touchez Importer dans l’onglet Sorties et choisissez les fichiers, ou ouvrez-les depuis Fichiers, Mail ou AirDrop. Chaque fichier devient une sortie avec son itinéraire, sa distance et sa durée. <a href="/blog/import-gpx-fit-apple-health/">En savoir plus sur l’import</a>.',
    '<b>Regardez vos photos trouver leur place.</b> Si le GPX contient des heures, les photos de votre photothèque prises pendant la sortie la rejoignent sur la carte.',
  ],
  faqs,
  sources: [
    {
      label: 'FAQ de REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Enregistrement de nuit : une carte 3D avec un bandeau de virage, l’heure d’arrivée, et les boutons Pause et Ajouter une note',
      heading: 'Fait pour rouler avec vous',
      paragraphs: [
        'Choisissez Moto touring ou Moto d’aventure (ADV), touchez Enregistrer et rangez le téléphone. Traceata continue derrière votre app de navigation, avec la sortie sur l’écran verrouillé et dans la Dynamic Island. Un coup d’œil suffit pour voir un grand compteur de vitesse, une boussole ou la carte en direct. Vous préparez une journée de balade ? Tracez l’itinéraire avec des étapes et suivez-le virage par virage, ou ouvrez-le dans Apple Maps.',
      ],
      more: 'Un voyage d’une semaine ? <a href="/blog/multi-day-adventure/">Enregistrez tout le voyage comme une seule aventure →</a>',
    },
    rideVideo: {
      alt: 'Les photos choisies pour une vidéo de sortie, avec l’indication « Choisies pour vous. Touchez pour retirer, maintenez pour voir. »',
      heading: 'Votre sortie en vidéo, avec vos photos',
      paragraphs: [
        'De retour, faites de la sortie un court film : l’itinéraire se dessine sur la carte et les photos prises en chemin apparaissent à chacun de vos arrêts. Traceata choisit les photos et crée la vidéo sur votre iPhone, sans rien envoyer en ligne. <a href="/trip-video/">Comment fonctionnent les vidéos de sortie →</a>',
      ],
    },
  },
};

export default copy;
