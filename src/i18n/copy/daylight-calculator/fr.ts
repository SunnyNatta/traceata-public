// The daylight calculator page (src/pages/[...lang]/daylight-calculator.astro) and its tool's markup
// (src/components/tools/Daylight.astro). Words the script also shows are in src/i18n/ui/daylight.
import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Lever et coucher du soleil, durée du jour | Traceata',
  description:
    'Lever, coucher du soleil, crépuscule et heure dorée pour tout lieu et toute date, et si vous rentrerez avant la nuit. Calculé sur votre appareil.',
  faqs: [
    {
      q: 'Qu’est-ce que le crépuscule civil ?',
      a: 'Le moment juste avant le lever et juste après le coucher du soleil où celui-ci est à moins de 6° sous l’horizon. Il fait assez clair pour marcher ou rouler sans lampe. Nous appelons son début « premières lueurs » et sa fin « dernières lueurs », et ce sont les dernières lueurs qu’utilise la vérification « de retour avant la nuit ».',
    },
    {
      q: 'Quelle différence entre l’heure dorée et l’heure bleue ?',
      a: 'L’heure dorée, c’est quand le soleil est bas, entre 4° sous l’horizon et 6° au-dessus, et que la lumière est chaude et douce. L’heure bleue vient juste avant le matin et juste après le soir, avec le soleil entre 6° et 4° sous l’horizon, quand le ciel prend un bleu profond.',
    },
    {
      q: 'Pourquoi dois-je choisir un fuseau horaire ?',
      a: 'Un navigateur ne peut pas déduire le fuseau horaire d’un lieu de ses coordonnées sans une grande carte des limites de fuseaux, que cette page n’embarque pas. Elle affiche donc les heures dans le fuseau que vous choisissez : celui de votre appareil par défaut, n’importe quel fuseau de la liste, ou le décalage indiqué par un fichier GPX. Choisissez le fuseau du lieu où vous allez. Si le fuseau semble loin du lieu, la page vous le demande.',
    },
    {
      q: 'Quelle est la précision des heures ?',
      a: 'À une minute près par rapport au NOAA Solar Calculator jusqu’à 65° nord ou sud, et à environ cinq minutes près jusqu’à 72°, où la réfraction de la lumière près de l’horizon rend l’instant exact incertain. Elles valent pour un horizon plat et dégagé : les montagnes et les vallées masquent le soleil bas, donc dans une vallée le soleil se couche plus tôt et les dernières lueurs arrivent plus tôt qu’indiqué.',
    },
    {
      q: 'Ma position est-elle envoyée quelque part ?',
      a: 'Non. Les heures sont calculées dans votre navigateur et aucun service n’est sollicité. Si vous touchez « Utiliser ma position », votre navigateur la lit et la garde sur votre appareil ; si vous touchez « Choisir sur une carte », votre navigateur charge des tuiles de carte depuis OpenFreeMap, qui voit la zone affichée mais pas vos coordonnées. Rien n’est conservé.',
    },
    {
      q: 'Que se passe-t-il près des pôles ?',
      a: 'En été, le soleil peut rester levé toute la journée (le soleil de minuit) et en hiver, rester couché toute la journée (la nuit polaire). La page l’indique alors, affiche 24 h ou 0 h pour la durée du jour, et montre quand même le crépuscule s’il a lieu. Chaque moment qui n’a pas lieu indique « N’a pas lieu ce jour-là ».',
    },
  ],
  og: {
    title: 'Serez-vous de retour avant la nuit ?',
    description:
      'Choisissez un lieu et une date pour voir le lever et le coucher du soleil, le crépuscule et l’heure dorée, puis comparez votre plan aux dernières lueurs.',
  },
  toolName: 'Calculateur de lumière du jour Traceata',
  steps: [
    {
      title: 'Choisissez le lieu.',
      body: 'Saisissez des coordonnées, choisissez-le sur la carte, utilisez votre position ou déposez un GPX.',
    },
    {
      title: 'Choisissez la date et le fuseau horaire.',
      body: 'Les heures s’affichent dans le fuseau choisi : celui du lieu où vous allez.',
    },
    {
      title: 'Lisez la lumière.',
      body: 'Les dernières lueurs marquent la fin du crépuscule civil : après, il vous faut une lampe.',
    },
    {
      title: 'Vérifiez votre plan.',
      body: 'Saisissez votre heure de départ et la durée de votre sortie.',
    },
  ],
  privacy: [
    'Les heures du soleil sont calculées dans votre navigateur ; aucun service n’est sollicité. Votre position, si vous la partagez, reste sur votre appareil. La carte reste désactivée tant que vous ne l’ouvrez pas ; ensuite, votre navigateur charge des tuiles depuis OpenFreeMap.',
  ],
  app: {
    heading: 'Gardez la journée que vous avez prévue',
    body: 'Traceata, notre app iPhone, enregistre votre sortie sur votre téléphone avec son itinéraire, ses heures et ses photos, et l’y garde. Sans compte.',
  },
  kicker: 'Calculateur de lumière du jour gratuit',
  heading: 'Serez-vous de retour avant la nuit ?',
  dek: 'Choisissez un lieu et une date pour voir le lever et le coucher du soleil, le crépuscule et l’heure dorée, puis comparez votre plan aux dernières lueurs. Tout est calculé sur votre appareil.',
  toolLabel: 'Calculateur de lumière du jour',
  howToHeading: 'Comment planifier avec la lumière du jour',
  table: {
    heading: 'La durée du jour au fil de l’année',
    label: 'Durée du jour par mois et par latitude',
    caption:
      'Durée du jour le 21 de chaque mois, hémisphère Nord. Dans l’hémisphère Sud, inversez les mois : juin ↔ décembre.',
    month: 'Mois',
    /** A column heading; {n} is a latitude in degrees north. */
    latitude: '{n}° N',
    note: 'Calculé pour le 21 du mois sur le méridien d’origine.',
    hiking: 'Calculez la durée d’une randonnée',
  },
  /** The calculator's markup (Daylight.astro). */
  tool: {
    noScript:
      'Le calculateur a besoin de JavaScript. Le tableau ci-dessous montre la durée du jour au fil de l’année à plusieurs latitudes.',
    formLabel: 'Lieu, jour et fuseau horaire',
    placeHeading: 'Lieu',
    lat: { label: 'Latitude', placeholder: 'ex. 48,8584 N', hint: 'Degrés nord ou sud, de -90 à 90.' },
    lon: { label: 'Longitude', placeholder: 'ex. 2,2945 E', hint: 'Degrés est ou ouest, de -180 à 180.' },
    useLocation: 'Utiliser ma position',
    pickOnMap: 'Choisir sur une carte',
    mapTiles: 'Charge des tuiles de carte depuis OpenFreeMap.',
    dropTitle: 'Déposez un GPX pour utiliser son départ',
    dayHeading: 'Jour et fuseau horaire',
    date: 'Date',
    zone: 'Fuseau horaire',
    zoneHint: 'Les heures s’affichent dans ce fuseau. Choisissez le fuseau du lieu où vous allez.',
    resultsHeading: 'Lumière du jour',
    rows: {
      civil: 'Crépuscule civil',
      sunrise: 'Lever du soleil',
      sunset: 'Coucher du soleil',
      length: 'Durée du jour',
      noon: 'Midi solaire',
      golden: 'Heure dorée',
      blue: 'Heure bleue',
      nautical: 'Crépuscule nautique (12° sous l’horizon)',
      astronomical: 'Crépuscule astronomique (18° sous l’horizon)',
    },
    civilNote:
      'Le crépuscule civil, c’est quand le soleil est jusqu’à 6° sous l’horizon : il fait assez clair pour marcher sans lampe.',
    moreTwilight: 'Autres heures de crépuscule',
    backHeading: 'Serai-je de retour avant la nuit ?',
    start: 'Heure de départ',
    duration: { label: 'Durée', placeholder: 'ex. 5:30', hint: 'Heures et minutes, par exemple 5:30.' },
    hiking: 'Calculez la durée de votre randonnée',
    year: {
      heading: 'Lever et coucher du soleil au fil de l’année',
      date: 'Date',
      sunrise: 'Lever du soleil',
      sunset: 'Coucher du soleil',
      length: 'Durée du jour',
    },
    map: {
      label: 'Choisissez le lieu sur une carte',
      note: 'Touchez la carte pour choisir le lieu. Les champs ci-dessus fonctionnent au clavier.',
      done: 'OK',
      mapLabel: 'Carte pour choisir le lieu',
      unavailable: 'La carte ne peut pas s’afficher dans ce navigateur. Saisissez plutôt les coordonnées.',
    },
  },
};

export default copy;
