import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Questions' },
  appStoreBadge: { alt: 'Télécharger dans l’App Store' },
  privacyBadges: {
    label: 'Privé par défaut',
    items: [
      { bold: 'Aucun', rest: 'compte, jamais' },
      { bold: 'Ni', rest: 'cloud, ni fil d’actualité' },
      { bold: '100 %', rest: 'sur votre iPhone' },
      { bold: 'Aucun', rest: 'abonnement' },
    ],
  },
  relatedTools: { heading: 'Plus d’outils gratuits', seeAll: 'Voir tous les outils gratuits' },
  toolPage: {
    privateHeading: 'Privé dès la conception',
    privacyPolicy: 'Consultez la <a href="/privacy/">politique de confidentialité</a>.',
    getApp: 'Obtenir Traceata sur l’App Store',
  },
  tripVideoHook: {
    videoLabel:
      'Une vidéo de sortie Traceata : l’itinéraire se dessine sur la carte pendant que les photos apparaissent là où elles ont été prises',
    stillLabel:
      'Une page de sortie Traceata : l’itinéraire à travers un désert de sel, avec les photos épinglées là où elles ont été prises',
    videoCaption: 'L’itinéraire se dessine tout seul, et vos photos apparaissent là où vous les avez prises.',
    stillCaption:
      'Votre itinéraire, avec chaque photo épinglée là où vous l’avez prise. Dans la vidéo, elles apparaissent à mesure que l’itinéraire se dessine.',
  },
  routeMap: {
    label: 'Itinéraire et photos',
    hint: 'Touchez une épingle pour voir la photo prise à cet endroit. Le départ est le point blanc, l’arrivée le point orange.',
  },
  landing: {
    freeTrips: 'Gardez jusqu’à 5 sorties gratuitement.',
    ctaNote: 'Gratuit sur l’App Store. Gardez jusqu’à 5 sorties gratuitement, pour toujours.',
    more: 'Aussi sur Traceata',
    videoName: 'Une vidéo de sortie Traceata',
    videoDescription:
      'Une sortie rejouée en vidéo : l’itinéraire se dessine tout seul et les photos apparaissent là où elles ont été prises.',
  },
  activityPage: {
    activitiesHeading: 'Choisissez votre activité',
    activitiesMore:
      'Traceata propose 68 activités : à pied, sur roues, sur l’eau, sur la neige et dans les airs. Vous ne trouvez pas la vôtre ? Créez-la, avec un nom, une icône et une couleur, et choisissez son type pour qu’elle s’enregistre comme il faut. Créez-en autant que vous voulez.',
  },
  alternativePage: {
    moveHeading: 'Emportez votre historique {other} avec vous',
    compareHeading: '{other} et Traceata, côte à côte',
    compareNote:
      'Vérifié d’après les pages de l’app {other}, consultées en {checked}. Les apps évoluent : vérifiez les détails qui comptent pour vous.',
    strongerHeading: 'Là où {other} en fait plus',
    strongerIntro:
      'Traceata est un carnet privé, pas une communauté ni une suite de navigation complète. Restez sur {other} si vous comptez sur :',
    related: [
      { href: '/trip-video/', title: 'Vidéos de sortie', text: 'Votre itinéraire et vos photos en un court film.' },
      {
        href: '/private-trip-journal/',
        title: 'Un carnet de voyage privé',
        text: 'Chaque sortie gardée comme une page, sur votre téléphone uniquement.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Importer vos anciennes sorties',
        text: 'GPX, KML, FIT et Apple Health.',
      },
    ],
    sourcesHeading: 'Sources',
    sourcesNote:
      'Ce que cette page dit de l’app {other} provient de ces pages, consultées en {checked}. {other} est une marque de son propriétaire ; Traceata n’y est pas affilié.',
  },
};

export default copy;
