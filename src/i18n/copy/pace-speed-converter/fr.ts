// The pace and speed converter page (src/pages/[...lang]/pace-speed-converter.astro) and its tool's markup
// (src/components/tools/PaceSpeed.astro). Words the script also shows are in src/i18n/ui/pace.
import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'Convertir une allure en km/h : min/km, km/h et mph | Traceata',
  description:
    'Convertissez une allure en km/h ou mph, et des km/h en min/km : 12 km/h font 5:00 au km. Saisissez une allure ou une vitesse, ou lisez le tableau. Gratuit.',
  faqs: [
    {
      q: 'Comment convertir des min/km en km/h ?',
      a: 'Divisez 60 par l’allure en minutes. Une allure de 5:30 fait 5,5 minutes, donc 60 ÷ 5,5 = 10,9 km/h. Dans l’autre sens, divisez 60 par la vitesse : 12 km/h font 60 ÷ 12 = 5 minutes par kilomètre, soit 5:00. Saisissez l’une ou l’autre ci-dessus, et la seconde se remplit.',
    },
    {
      q: 'Quelle est une bonne allure de marche ?',
      a: 'La plupart des adultes marchent entre 4 et 6 km/h sur terrain plat, soit de 15:00 à 10:00 par kilomètre, ou de 2,5 à 3,7 mph. En montée, avec un sac ou sur terrain accidenté, on va moins vite. Il n’y a pas de bon chiffre : c’est l’allure que vous pouvez tenir confortablement.',
    },
    {
      q: 'Qu’est-ce qu’un nœud ?',
      a: 'Un mille marin par heure. Un mille marin fait 1 852 mètres : un nœud vaut donc 1,852 km/h, soit environ 1,15 mph. Les bateaux, les navires et les avions utilisent les nœuds, tout comme la vitesse dans la visionneuse Traceata quand vous choisissez les unités marines.',
    },
    {
      q: 'À combien de min/mi correspondent 10 km/h ?',
      a: '10 km/h font 6:00 par kilomètre, et un mile mesure 1,609 km : cela fait donc 9:39 par mile, soit 6,2 mph. Les boutons de choix rapide et le convertisseur donnent la même réponse pour n’importe quelle vitesse.',
    },
    {
      q: 'Qu’est-ce qu’un temps au 500 m ?',
      a: 'Le temps que met un rameur ou un pagayeur pour parcourir 500 mètres, la façon standard de lire une allure sur un rameur et en bateau. Un temps de 2:00 au 500 m correspond à 15,0 km/h. Plus le temps est bas, plus c’est rapide, comme pour les min/km.',
    },
  ],
  og: {
    title: 'Convertissez une allure en km/h, mph et min/km',
    description:
      'Saisissez une allure en min/km ou min/mi pour la voir en km/h, mph et nœuds, ou passez des km/h aux min/km. Calculez ensuite votre temps, votre distance ou votre allure.',
  },
  toolName: 'Convertisseur d’allure et de vitesse Traceata',
  steps: [
    {
      title: 'L’allure est un temps par distance.',
      body: '5:00 au km signifie cinq minutes pour chaque kilomètre.',
    },
    { title: 'La vitesse est une distance par temps.', body: '12 km/h signifie douze kilomètres en une heure.' },
    {
      title: 'L’une est l’inverse de l’autre.',
      body: '60 divisé par l’allure en minutes donne la vitesse.',
    },
    { title: 'Les nœuds sont des milles marins par heure.', body: 'Un nœud vaut 1,852 km/h.' },
  ],
  privacy: ['Le convertisseur fonctionne dans votre navigateur. Rien de ce que vous saisissez n’est envoyé.'],
  app: {
    heading: 'Voyez votre vraie allure à chaque sortie',
    body: 'Traceata, notre app iPhone, enregistre vos marches, vos sorties à vélo et en pagaie avec la vitesse, la distance et la durée, et les garde sur votre téléphone avec vos photos. Sans compte.',
  },
  kicker: 'Convertisseur d’allure gratuit',
  heading: 'Convertissez une allure en km/h, mph et min/km.',
  dek: 'Saisissez une allure en min/km ou min/mi pour la voir en km/h, mph et nœuds, ou passez des km/h aux min/km. Calculez ensuite votre temps, votre distance ou votre allure.',
  toolLabel: 'Convertisseur d’allure et de vitesse',
  howToHeading: 'Le lien entre allure et vitesse',
  tables: {
    pace: {
      heading: 'Allure en km/h et mph',
      caption: 'De 3:00 à 12:00 par kilomètre, par pas de 30 secondes',
    },
    kmh: {
      heading: 'km/h en min/km',
      caption: 'De 8 à 21 km/h, avec l’allure par kilomètre et par mile',
    },
    mph: {
      heading: 'mph en min/km et min/mi',
      caption: 'De 3 à 13 mph, avec l’allure par kilomètre et par mile',
      note: '1 mile = 1,609 km, 1 nœud = 1,852 km/h.',
    },
  },
  /** The converter's markup (PaceSpeed.astro). */
  tool: {
    noScript:
      'Le convertisseur a besoin de JavaScript. Les tableaux ci-dessous convertissent des allures courantes entre min/km, min/mi, km/h et mph.',
    convertLabel: 'Convertir allure et vitesse',
    pace: 'Allure',
    speed: 'Vitesse',
    /** Example values in the empty fields. */
    placeholders: {
      paceKm: 'ex. 5:30',
      paceMi: 'ex. 8:50',
      pace500m: 'ex. 2:45',
      kmh: 'ex. 11',
      mph: 'ex. 6,8',
      knots: 'ex. 5,9',
      mps: 'ex. 3,03',
      time: 'ex. 1:45:00',
    },
    /** The knots field's label (a unit written as a word). */
    knots: 'nœuds',
    moreUnits: 'Plus d’unités',
    picksLabel: 'Vitesses courantes',
    solveHeading: 'Temps, distance, allure',
    workOut: 'Calculer',
    time: 'Temps',
    distance: 'Distance',
    presetLabel: 'Distance prédéfinie',
    showSplits: 'Afficher les temps intermédiaires',
    splitsLimit: 'Les temps intermédiaires s’affichent pour les distances jusqu’à 200.',
    splitsLabel: 'Temps intermédiaires à allure régulière',
  },
};

export default copy;
