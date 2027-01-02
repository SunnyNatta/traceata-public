// Mots de la page « Alternative à Scenic ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une alternative à Scenic sans compte ?',
    a: 'Traceata enregistre vos sorties à moto sans aucun compte. Il n’a pas de serveurs, donc vos sorties, vos photos et vos itinéraires restent sur votre iPhone.',
  },
  {
    q: 'Puis-je importer et exporter du GPX sans abonnement ?',
    a: 'Oui. Dans Traceata, importer des fichiers GPX, KML et FIT et exporter vos sorties en GPX, KML ou FIT est gratuit. Scenic classe l’import et l’export GPX parmi les fonctions Scenic Premium.',
  },
  {
    q: 'Puis-je transférer mes sorties et itinéraires de Scenic vers Traceata ?',
    a: 'Oui, en fichiers GPX. Exportez-les depuis Scenic, ce qui demande Scenic Premium, puis importez les sorties dans Traceata depuis l’onglet Sorties. Un itinéraire que vous aviez planifié peut arriver comme un plan, prêt à suivre.',
  },
  {
    q: 'Traceata trouve-t-il des routes sinueuses comme Scenic ?',
    a: 'Non. Traceata calcule avec Apple Maps l’itinéraire entre les étapes que vous placez, et peut le suivre virage par virage pendant l’enregistrement. Il n’a ni calcul de routes sinueuses ou panoramiques, ni base publique d’itinéraires. Scenic propose les deux.',
  },
  {
    q: 'Puis-je faire une vidéo de ma sortie ?',
    a: 'Oui. Chaque sortie peut devenir une courte vidéo où l’itinéraire se dessine et où vos photos apparaissent là où vous les avez prises, créée sur votre iPhone. Une vidéo gratuite est verticale, dure 15 secondes et est en 1080p ; le déblocage ajoute d’autres formats, jusqu’à 60 secondes et la 4K.',
  },
  {
    q: 'L’enregistrement continue-t-il derrière mon app de navigation ?',
    a: 'Oui. Touchez Enregistrer et rangez le téléphone. Traceata continue d’enregistrer en arrière-plan, même avec une autre app à l’écran, et affiche votre sortie sur l’écran verrouillé et dans la Dynamic Island.',
  },
  {
    q: 'Traceata est-il payant ?',
    a: 'Vous pouvez garder jusqu’à 5 sorties et 5 itinéraires planifiés gratuitement, pour toujours. Un seul paiement débloque les sorties et itinéraires illimités et les vidéos complètes. Sans abonnement.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternative à Scenic : journal de sorties privé | Traceata',
  description:
    'Vous cherchez une alternative à Scenic ? Traceata enregistre vos sorties à moto sur iPhone, avec import et export GPX gratuits et vidéos. Sans compte.',
  og: {
    title: 'Une alternative privée à Scenic : vos sorties, gardées sur votre iPhone',
    description:
      'Enregistrez vos sorties sans compte. Import et export GPX gratuits, et vidéos de sortie avec vos photos, créées sur votre iPhone.',
  },
  kicker: 'Alternative à Scenic',
  h1: 'Une alternative privée à Scenic pour garder la trace de vos sorties.',
  dek: 'Traceata enregistre vos sorties à moto et garde chacune comme une page à relire : l’itinéraire, vos photos là où vous les avez prises, et les chiffres. Pas de compte, l’import et l’export GPX sont gratuits, et tout reste sur votre iPhone.',
  checked: 'décembre 2026',
  strengths: [
    'La génération d’itinéraires sinueux et panoramiques, et des boucles aléatoires (Scenic Premium).',
    'Une base d’itinéraires publics partagés par d’autres motards.',
    'Cartes hors ligne, alertes radars, fermetures de routes et incidents (Scenic Premium).',
    'Apple CarPlay, et une app Android.',
  ],
  rows: [
    {
      label: 'Compte',
      other: 'Un compte Scenic, créé dans l’app ; vos données sont conservées dans la base de données de Scenic',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other: 'Position précise, e-mail, votre contenu, identifiant utilisateur et données d’utilisation',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Données utilisées pour vous suivre (confidentialité sur l’App Store)',
      other: 'Identifiants',
      traceata: 'Aucune',
    },
    {
      label: 'Import et export GPX',
      other: 'Scenic Premium',
      traceata: 'Gratuit : GPX, KML et FIT',
    },
    {
      label: 'Suivre un itinéraire planifié',
      other: 'Suivi de la ligne gratuit ; virage par virage avec Scenic Premium',
      traceata: 'Virage par virage ; 5 itinéraires planifiés gratuits',
    },
    {
      label: 'Vos photos',
      other: 'Ajout de photos pendant vos sorties',
      traceata:
        'Les photos de votre photothèque se placent d’elles-mêmes sur l’itinéraire, et peuvent devenir une vidéo de sortie',
    },
    {
      label: 'Prix',
      other: 'Gratuit, avec un abonnement Scenic Premium',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveSteps: [
    '<b>Exportez depuis Scenic.</b> Exportez vos sorties enregistrées et vos itinéraires planifiés en GPX. La page Premium de Scenic classe l’export parmi les fonctions Scenic Premium.',
    '<b>Importez vos sorties.</b> Dans Traceata, touchez Importer dans l’onglet Sorties et choisissez les fichiers, ou ouvrez-les depuis Fichiers, Mail ou AirDrop. Chaque fichier devient une sortie, et les photos prises pendant celle-ci la rejoignent sur la carte. <a href="/blog/import-gpx-fit-apple-health/">En savoir plus sur l’import</a>.',
    '<b>Apportez aussi vos itinéraires.</b> Dans l’onglet Itinéraires, choisissez Importer un itinéraire. Il est prêt à être suivi virage par virage lors de votre prochaine sortie.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium : fonctions gratuites et premium',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Politique de confidentialité de Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Connexion à l’app web de Scenic (« Create one in the Scenic mobile app »)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Enregistrement de nuit : une carte 3D avec un bandeau de virage, l’heure d’arrivée, et les boutons Pause et Ajouter une note',
      heading: 'Fait pour rouler avec vous',
      paragraphs: [
        'Choisissez Moto touring ou Moto d’aventure (ADV), touchez Enregistrer et rangez le téléphone. Traceata continue derrière votre app de navigation, avec la sortie sur l’écran verrouillé et dans la Dynamic Island. Préparez une journée de balade en plaçant vos étapes : Traceata calcule l’itinéraire routier avec Apple Maps, et une fois calculé, le suivi fonctionne hors ligne.',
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
