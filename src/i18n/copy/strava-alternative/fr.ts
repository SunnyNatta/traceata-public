// Mots de la page « Alternative à Strava ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une alternative à Strava sans compte ?',
    a: 'Traceata enregistre randonnées, sorties à vélo, courses et voyages sans aucun compte. Il n’a ni serveurs ni fil d’actualité : vos sorties restent sur votre iPhone, et personne ne les voit si vous ne les envoyez pas.',
  },
  {
    q: 'Existe-t-il une alternative à Strava sans fonctions sociales ?',
    a: 'Oui. Traceata n’a ni abonnés, ni kudos, ni clubs, ni classements. C’est un carnet privé : chaque sortie est une page avec votre itinéraire, vos photos là où vous les avez prises, et vos notes.',
  },
  {
    q: 'Traceata remplace-t-il Strava pour l’entraînement ?',
    a: 'Non. Traceata affiche la distance, la durée, la vitesse et l’altitude, mais il n’a ni segments, ni score de forme, ni analyse d’entraînement. Si vous vous entraînez avec Strava, gardez-le pour ça et utilisez Traceata pour les sorties dont vous voulez vous souvenir.',
  },
  {
    q: 'Puis-je transférer mes activités de Strava vers Traceata ?',
    a: 'Oui. Sur le site web de Strava, vous pouvez exporter une activité en GPX, ou télécharger tout votre compte depuis les Paramètres. Importez les fichiers dans Traceata depuis l’onglet Sorties. Les activités enregistrées avec une Apple Watch peuvent aussi venir directement d’Apple Health.',
  },
  {
    q: 'Puis-je faire une vidéo d’une activité avec mes photos ?',
    a: 'Oui. Chaque sortie dans Traceata peut devenir une courte vidéo où l’itinéraire se dessine et où vos photos apparaissent là où vous les avez prises. Elle est créée sur votre iPhone, sans rien envoyer en ligne.',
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

const copy: StravaAlternativeCopy = {
  title: 'Alternative privée à Strava : sans compte ni fil | Traceata',
  description:
    'Une alternative à Strava sans fil social ? Traceata enregistre vos randonnées, sorties et voyages et les garde sur votre iPhone. Sans compte ni abonnement.',
  og: {
    title: 'Une alternative privée à Strava : sans compte, sans fil d’actualité',
    description:
      'Enregistrez vos randonnées, sorties et voyages pour vous. Photos sur l’itinéraire, vidéos créées sur votre iPhone, rien d’envoyé en ligne.',
  },
  kicker: 'Alternative à Strava',
  h1: 'Une alternative privée à Strava, pour les sorties que vous gardez pour vous.',
  dek: 'Traceata enregistre vos randonnées, sorties à vélo, courses et voyages, et garde chacun comme une page à relire : l’itinéraire, vos photos là où vous les avez prises, et vos notes. Pas de compte, pas d’abonnés, pas de fil d’actualité. Tout reste sur votre iPhone.',
  checked: 'décembre 2026',
  strengths: [
    'Un réseau social pour sportifs : abonnés, kudos, clubs et activités de groupe.',
    'Segments et classements.',
    'L’entraînement : votre forme dans le temps, vos objectifs et l’analyse de vos séances.',
    'Des itinéraires créés pour vous et des cartes hors ligne (abonnement Strava).',
    'Des activités issues de nombreuses montres et compteurs vélo, et une app Android.',
  ],
  rows: [
    {
      label: 'Compte',
      other: 'Un compte Strava ; vos activités et photos sont conservées par Strava',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Qui voit vos activités',
      other:
        'Tout le monde, Abonnés ou Vous uniquement, par activité ; la visibilité de la carte peut masquer votre départ et votre arrivée',
      traceata: 'Seulement vous. Rien n’est partagé si vous ne l’envoyez pas',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other:
        'Santé et forme, position, nom et e-mail, contacts, photos et vidéos, achats, historique de recherche, identifiants, utilisation et diagnostics',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Données utilisées pour vous suivre (confidentialité sur l’App Store)',
      other: 'Achats et identifiants',
      traceata: 'Aucune',
    },
    {
      label: 'Export',
      other: 'GPX par activité, ou tout votre compte, depuis le site web de Strava',
      traceata: 'GPX, KML ou FIT depuis l’app, et une sauvegarde complète dans un fichier que vous gardez',
    },
    {
      label: 'Prix',
      other:
        'Gratuit, avec un abonnement Strava pour les itinéraires, les cartes hors ligne, les classements de segments et l’analyse d’entraînement',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveSteps: [
    '<b>Choisissez vos favorites, ou prenez tout.</b> Sur le site web de Strava, ouvrez une activité et choisissez Exporter en GPX dans son menu. Pour tout votre historique, allez dans Paramètres, puis Mon compte, et demandez le téléchargement de votre compte ; Strava vous envoie un lien par e-mail. Pour regarder un fichier d’abord, ouvrez-le dans la <a href="/gpx-viewer/">visionneuse GPX</a> gratuite.',
    '<b>Importez dans Traceata.</b> Touchez Importer dans l’onglet Sorties et choisissez les fichiers, ou ouvrez-les depuis Fichiers, Mail ou AirDrop. Si un fichier se termine par .gz, décompressez-le d’abord. Sans le déblocage, Traceata garde 5 sorties : commencez par celles qui comptent. <a href="/blog/import-gpx-fit-apple-health/">En savoir plus sur l’import</a>.',
    '<b>Ou passez directement par Apple Health.</b> Les entraînements d’une Apple Watch peuvent venir d’Apple Health, sans aucun fichier. <a href="/blog/import-gpx-fit-apple-health/">Vos itinéraires Apple Health avec vos photos</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Strava sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Aide Strava : exporter vos données et export groupé',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Aide Strava : réglages de confidentialité des activités',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Aide Strava : visibilité de la carte',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Abonnement Strava',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: 'Une page de sortie lue comme un journal : un chapitre avec deux personnes levant les bras sur un salar, et 14 autres photos',
      heading: 'Un carnet, pas un fil d’actualité',
      paragraphs: [
        'Strava est conçu pour partager. Traceata est conçu pour se souvenir. Chaque sortie est une page à relire des années plus tard : l’itinéraire sur une carte, les photos prises en chemin placées là où vous les avez prises, vos notes, et la journée étape par étape. Personne d’autre ne la voit, et il n’y a aucun public pour qui enregistrer.',
        'Vous préparez la prochaine ? <a href="/hiking-time-calculator/">Estimez votre temps de randonnée</a> dans votre navigateur, gratuitement et sans compte.',
      ],
      more: '<a href="/private-trip-journal/">Ce que « privé » veut dire dans Traceata →</a>',
    },
    video: {
      alt: 'Les photos choisies pour une vidéo de sortie, avec l’indication « Choisies pour vous. Touchez pour retirer, maintenez pour voir. »',
      heading: 'Votre sortie en vidéo, créée sur votre téléphone',
      paragraphs: [
        'Faites d’une randonnée ou d’une sortie à vélo un court film : l’itinéraire se dessine sur la carte et vos photos apparaissent là où vous les avez prises. Traceata choisit les photos et crée la vidéo sur votre iPhone. Partagez-la si vous voulez ; rien n’est envoyé en ligne si vous ne le faites pas. <a href="/trip-video/">Comment fonctionnent les vidéos de sortie →</a>',
      ],
    },
  },
};

export default copy;
