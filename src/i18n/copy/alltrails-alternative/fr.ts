// Mots de la page « Alternative à AllTrails ». Les noms d’apps et de services restent tels quels dans toutes les langues.
// Les textes de moveSteps, et des paragraphs et more des features, sont du HTML fiable du build (liens, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe-t-il une alternative à AllTrails sans compte ?',
    a: 'Traceata enregistre vos randonnées sans aucun compte. Il n’a ni serveurs ni fil communautaire : vos randonnées, vos photos et vos notes restent sur votre iPhone. Il n’a pas de base de sentiers : c’est vous qui apportez le sentier ou planifiez l’itinéraire.',
  },
  {
    q: 'Puis-je exporter gratuitement mes propres randonnées depuis AllTrails ?',
    a: 'Oui, depuis le site web d’AllTrails. Le centre d’aide d’AllTrails indique que les membres peuvent y exporter leurs propres activités dans plusieurs formats de fichier. L’export dans l’app mobile, et l’export de sentiers vérifiés ou d’itinéraires personnalisés, demandent AllTrails Plus ou Peak.',
  },
  {
    q: 'Comment transférer mes randonnées AllTrails vers Traceata ?',
    a: 'Sur le site web d’AllTrails, ouvrez votre profil, allez dans Activités, ouvrez une randonnée et choisissez Télécharger l’itinéraire dans son menu. Choisissez GPX Track, puis importez le fichier dans Traceata depuis l’onglet Sorties.',
  },
  {
    q: 'Traceata peut-il trouver des sentiers près de chez moi ?',
    a: 'Non. Traceata n’a ni base de sentiers, ni avis, ni état des sentiers. Utilisez AllTrails, le site d’un parc ou un topoguide pour choisir le sentier, et Traceata pour enregistrer la journée et vous en souvenir.',
  },
  {
    q: 'Puis-je suivre un sentier dans Traceata ?',
    a: 'Oui, si vous l’avez en fichier GPX, KML ou FIT ; vous pouvez aussi placer les points par lesquels vous voulez passer et Traceata calcule un itinéraire à pied avec Apple Maps. Suivez-le pendant l’enregistrement ; une fois l’itinéraire calculé, le suivi fonctionne hors ligne.',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternative à AllTrails : carnet de rando privé | Traceata',
  description:
    'Une alternative à AllTrails pour vos propres randonnées ? Traceata les enregistre sur votre iPhone, photos sur l’itinéraire et export GPX gratuit. Sans compte.',
  og: {
    title: 'Une alternative privée à AllTrails pour les randonnées que vous gardez',
    description:
      'Enregistrez vos randonnées sans compte. Photos sur l’itinéraire, import et export GPX gratuits, tout sur votre iPhone.',
  },
  kicker: 'Alternative à AllTrails',
  h1: 'Une alternative privée à AllTrails pour les randonnées dont vous voulez vous souvenir.',
  dek: 'AllTrails vous aide à trouver un sentier. Traceata garde la journée que vous y avez passée : l’itinéraire, vos photos là où vous les avez prises, vos notes et le dénivelé. Pas de compte, pas d’abonnement, et tout reste sur votre iPhone.',
  checked: 'décembre 2026',
  strengths: [
    'Trouver un sentier : plus de 500 000, avec avis, photos et état des sentiers partagés par d’autres randonneurs.',
    'Cartes hors ligne des sentiers et des zones, alertes de mauvaise direction et partage en direct avec vos proches (Plus ou Peak).',
    'Un créateur d’itinéraires avancé (Peak) et des cartes de chaleur communautaires (Plus ou Peak).',
    'L’envoi d’itinéraires vers les montres Garmin et COROS (Plus ou Peak).',
    'Une app Android et la prise en charge de Wear OS.',
  ],
  rows: [
    {
      label: 'Conçu pour',
      other: 'Trouver des sentiers et s’y orienter',
      traceata: 'Enregistrer vos propres randonnées et les relire',
    },
    {
      label: 'Compte',
      other: 'Un compte AllTrails pour garder et exporter vos activités',
      traceata: 'Aucun, jamais',
    },
    {
      label: 'Qui voit vos randonnées',
      other: 'Vous choisissez un réglage de confidentialité pour chaque activité, comme abonnés ou Moi uniquement',
      traceata: 'Seulement vous. Rien n’est partagé si vous ne l’envoyez pas',
    },
    {
      label: 'Données associées à vous (confidentialité sur l’App Store)',
      other: 'Position, coordonnées, contacts, identifiants, données d’utilisation et diagnostics',
      traceata: 'Aucune : Traceata n’a pas de serveurs et ne collecte rien',
    },
    {
      label: 'Exporter vos propres randonnées',
      other: 'Gratuit sur le site web ; dans l’app mobile avec Plus ou Peak',
      traceata: 'Gratuit dans l’app : GPX, KML ou FIT',
    },
    {
      label: 'Exporter un sentier ou un itinéraire planifié',
      other: 'Plus ou Peak, jusqu’à 10 fichiers par 24 heures et 50 par 7 jours',
      traceata: 'Pas de base de sentiers. Importez un fichier de sentier que vous avez déjà et suivez-le',
    },
    {
      label: 'Prix',
      other: 'Gratuit avec des publicités occasionnelles, ou un abonnement annuel Plus ou Peak',
      traceata: '5 sorties gratuites, ou un seul paiement',
    },
  ],
  moveSteps: [
    '<b>Téléchargez vos randonnées depuis le site web d’AllTrails.</b> Sur un ordinateur, connectez-vous, ouvrez votre profil et allez dans Activités. Ouvrez une randonnée, choisissez Télécharger l’itinéraire dans le menu à trois points et choisissez GPX Track. C’est gratuit pour vos propres activités. Pour regarder un fichier d’abord, ouvrez-le dans la <a href="/gpx-viewer/">visionneuse GPX</a> gratuite.',
    '<b>Importez dans Traceata.</b> Touchez Importer dans l’onglet Sorties et choisissez les fichiers, ou ouvrez-les depuis Fichiers, Mail ou AirDrop. Si un fichier contient des heures, les photos prises pendant la randonnée la rejoignent sur la carte. Sans le déblocage, Traceata garde 5 sorties : commencez par vos préférées. <a href="/blog/import-gpx-fit-apple-health/">En savoir plus sur l’import</a>.',
    '<b>Enregistrée avec une Apple Watch ?</b> Si la randonnée est un entraînement dans Apple Health, importez-la depuis là, sans aucun fichier.',
  ],
  faqs,
  sources: [
    {
      label: 'Aide AllTrails : télécharger et exporter des fichiers',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Aide AllTrails : les avantages de l’abonnement premium',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Aide AllTrails : qui peut voir mes photos publiées',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails sur l’App Store, y compris la confidentialité de l’app',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'La randonnée du Machu Picchu lue comme un journal : un chapitre à 12:54 PM avec les terrasses incas plongeant vers la vallée et une photo prise dans les ruines',
      heading: 'Pour après le sentier',
      paragraphs: [
        'Une randonnée terminée devient une page à relire : l’itinéraire sur une carte, les photos prises en chemin placées là où vous les avez prises, vos notes, et la journée étape par étape. Rien à évaluer, personne à suivre.',
        'Vous en préparez une ? <a href="/hiking-time-calculator/">Estimez votre temps de randonnée</a> dans votre navigateur, gratuitement et sans compte.',
      ],
      more: '<a href="/hiking-journal/">Traceata pour la randonnée →</a>',
    },
    both: {
      alt: 'Le profil d’altitude de la randonnée, de 2 384 m à environ 2 000 m sur 6 km, au-dessus d’une photo d’un lama devant les ruines',
      heading: 'Vous pouvez utiliser les deux',
      paragraphs: [
        'Choisissez le sentier dans AllTrails, puis touchez Enregistrer dans Traceata et rangez le téléphone. Il continue d’enregistrer en arrière-plan, même avec une autre app à l’écran. Ensuite, le dénivelé, la distance et vos photos sont sur votre téléphone, et vous pouvez exporter le tracé quand vous voulez.',
      ],
    },
  },
};

export default copy;
