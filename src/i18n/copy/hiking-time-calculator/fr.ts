// The hiking time calculator page (src/pages/[...lang]/hiking-time-calculator.astro) and its tool's markup
// (src/components/tools/HikingTime.astro). Words the script shows are in src/i18n/ui/hiking.
import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Calcul du temps de randonnée en km ou miles, dénivelé | Traceata',
  description:
    'Combien de temps pour 5 miles de randonnée ? Environ 1 h 37 min sur le plat, 2 h 7 min avec 1 000 ft de montée. Calculez selon distance, dénivelé et allure.',
  faqs: [
    {
      q: 'Combien de temps faut-il pour randonner 5 miles ?',
      a: 'Environ 1 h 37 min sur terrain plat à une allure moyenne, et environ 2 h 7 min avec 1 000 ft de montée, selon la règle de Naismith et sans pauses. Un terrain accidenté, un sac lourd ou un groupe prennent plus de temps.',
    },
    {
      q: 'Quelle est l’allure moyenne en randonnée ?',
      a: 'La règle de Naismith retient 5 km/h, soit 3,1 mph, sur le plat. Cela fait 12:00 par kilomètre ou 19:19 par mile, avant d’ajouter le temps de montée et les pauses.',
      link: { href: '/pace-speed-converter/', label: 'Convertissez votre allure de marche en km/h ou mph' },
    },
    {
      q: 'Qu’est-ce que la règle de Naismith ?',
      a: 'Une règle empirique de 1892 : comptez une heure pour 5 km sur le plat, et ajoutez une heure pour 600 m de montée. Langmuir a ensuite ajouté des corrections pour la descente : une descente douce fait gagner un peu de temps, une descente raide en fait perdre.',
    },
    {
      q: 'Laquelle est la plus précise, Naismith ou Tobler ?',
      a: 'Elles calculent différemment, donc les deux temps diffèrent. Naismith n’a besoin que de la distance et de la montée totale. Tobler calcule une vitesse pour chaque pente : avec un GPX, elle suit les vraies montées et descentes de l’itinéraire, et c’est en général la plus proche des deux sur un long sentier varié. Considérez les deux comme des estimations.',
    },
    {
      q: 'Comment compter la montée sur une carte ?',
      a: 'Additionnez chaque portion en montée le long de votre itinéraire, pas seulement l’écart entre le départ et le point le plus haut. Sur une carte, comptez chaque courbe de niveau que vous franchissez en montant. Un itinéraire qui monte et descend toute la journée a bien plus de dénivelé que ne le laissent penser son point haut et son point bas.',
    },
    {
      q: 'Pourquoi un GPX donne-t-il un autre dénivelé que ma carte ?',
      a: 'L’altitude GPS est bruitée, et un enregistrement compte chaque petite oscillation comme de la montée. Comme la visionneuse GPX, le calculateur ignore les écarts de moins de 3 m, mais un fichier peut tout de même indiquer plus ou moins qu’une carte. Comparez avec la carte, et saisissez votre propre chiffre si vous lui faites davantage confiance.',
    },
    {
      q: 'Est-ce que ça marche pour le trail ?',
      a: 'Non. Les deux règles concernent la marche. Un coureur parcourt le même terrain bien plus vite, et la montée le ralentit différemment : ces temps seraient trop longs.',
    },
    {
      q: 'Mon GPX est-il envoyé ?',
      a: 'Non. Le fichier est lu dans votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et fermer la page l’efface.',
    },
  ],
  og: {
    title: 'Combien de temps va durer cette randonnée ?',
    description:
      'Saisissez la distance et la montée, ou déposez le GPX de l’itinéraire, et voyez votre temps de marche, pauses comprises, et l’heure de votre retour.',
  },
  toolName: 'Calculateur de temps de randonnée Traceata',
  steps: [
    {
      title: 'La règle de Naismith.',
      body: '5 km à l’heure sur le plat, plus une heure pour 600 m de montée.',
    },
    {
      title: 'Les corrections de Langmuir.',
      body: 'Les descentes douces sont un peu plus rapides, les raides plus lentes.',
    },
    {
      title: 'La fonction de Tobler.',
      body: 'Une vitesse de marche pour chaque pente, la plus rapide en légère descente.',
    },
    {
      title: 'Votre allure et vos pauses.',
      body: 'Ajustez selon votre façon de marcher et la fréquence de vos arrêts.',
    },
  ],
  privacy: [
    'Le calculateur fonctionne dans votre navigateur. Un fichier GPX que vous déposez est lu sur votre appareil et n’est jamais envoyé.',
  ],
  app: {
    heading: 'Gardez la randonnée, pas seulement le plan',
    body: 'Traceata, notre app iPhone, enregistre votre randonnée sur votre téléphone avec la distance, la durée et le dénivelé, et place vos photos sur l’itinéraire. Sans compte.',
  },
  kicker: 'Calculateur de temps de randonnée gratuit',
  heading: 'Temps de randonnée : combien de temps va durer cette sortie ?',
  dek: 'Saisissez la distance en kilomètres ou en miles et la montée, ou déposez le GPX de l’itinéraire, et voyez votre temps de marche, pauses comprises, et l’heure de votre retour.',
  toolLabel: 'Calculateur de temps de randonnée',
  howToHeading: 'Comment le temps de randonnée est calculé',
  tables: {
    miles: {
      heading: 'Combien de temps pour randonner de 2 à 12 miles ?',
      caption: 'Temps de marche selon Naismith en miles et en pieds, allure moyenne, sans pauses',
      /** A column heading; {n} is a climb in feet. */
      climb: '{n} ft de montée',
    },
    km: {
      heading: 'Temps de Naismith en kilomètres',
      caption: 'Temps de marche selon Naismith, allure moyenne, sans pauses',
      /** A column heading; {n} is a climb in metres. */
      climb: '{n} m de montée',
      note: '1 km = 0,62 mi, 100 m = 328 ft.',
    },
    distance: 'Distance',
  },
  /** The calculator's markup (HikingTime.astro). */
  tool: {
    noScript:
      'Le calculateur a besoin de JavaScript. Les tableaux ci-dessous donnent les temps de Naismith pour des randonnées courantes.',
    formLabel: 'Votre randonnée',
    hikeHeading: 'Votre randonnée',
    distance: 'Distance',
    climb: 'Montée totale',
    descent: 'Descente totale',
    descentHint:
      'Identique à la montée, sauf si vous la modifiez (la plupart des randonnées finissent là où elles commencent).',
    steepness: {
      label: 'Pente de la descente',
      gentle: 'Douce (5–12°)',
      steep: 'Raide (plus de 12°)',
      mixed: 'Mixte',
    },
    gpxHeading: 'Ou utilisez un fichier GPX',
    dropTitle: 'Déposez le GPX de l’itinéraire',
    paceHeading: 'Allure et pauses',
    pace: {
      label: 'Allure',
      relaxed: 'Tranquille',
      average: 'Moyenne',
      fit: 'Sportive',
      hint: 'Moyenne correspond aux 5 km/h de Naismith sur le plat.',
    },
    breaks: {
      label: 'Pauses',
      none: 'Aucune',
      /** {n} is minutes. */
      every: '{n} min par heure',
    },
    lunch: {
      label: 'Pause déjeuner',
      none: 'Aucune',
      /** {n} is minutes. */
      minutes: '{n} min',
    },
    start: 'Heure de départ',
    resultsHeading: 'Votre temps',
    methods: {
      naismith: { name: 'Règle de Naismith', note: 'avec les corrections de Langmuir' },
      tobler: { name: 'Fonction de Tobler', note: 'pente par pente' },
    },
    rows: { moving: 'Temps de marche', total: 'Avec les pauses', back: 'Retour vers' },
    caveat:
      'Estimations pour un adulte en forme sur un bon sentier. Un terrain accidenté, la neige, la chaleur, un sac lourd et les groupes prennent plus de temps. Vérifiez la météo et la durée du jour avant de partir.',
    daylight: 'Vérifier la durée du jour',
  },
};

export default copy;
