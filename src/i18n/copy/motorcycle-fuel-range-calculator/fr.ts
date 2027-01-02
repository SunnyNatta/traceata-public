// The fuel range calculator page (src/pages/[...lang]/motorcycle-fuel-range-calculator.astro) and its tool's markup
// (src/components/tools/FuelRange.astro). Words the script also shows are in src/i18n/ui/fuel.
import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Calculateur d’autonomie en carburant pour moto | Traceata',
  description:
    'Jusqu’où ira votre réservoir ? Calculez l’autonomie de votre moto et où faire le plein sur un itinéraire GPX. Litres, gallons, mpg et L/100 km.',
  faqs: [
    {
      q: 'Quelle réserve faut-il garder ?',
      a: 'Cela dépend du pays où vous roulez. Dans une région animée, une petite réserve suffit, car une station n’est jamais loin. Dans les régions désertes, sur les hauts cols des Alpes ou le long d’une côte sans ferry, gardez-en davantage : 15 % est le point de départ ici, et beaucoup de motards gardent la réserve pour les urgences et prévoient de faire le plein avant d’y toucher.',
    },
    {
      q: 'Comment connaître ma consommation réelle ?',
      a: 'Faites le plein complet, roulez, puis refaites le plein complet. Divisez les litres ajoutés par la distance parcourue, puis multipliez par 100 pour obtenir des L/100 km. Faites-le sur plusieurs pleins et sur le type de route que vous prévoyez, car la ville, l’autoroute et la montagne donnent des résultats différents.',
    },
    {
      q: 'Pourquoi mon autonomie est-elle plus faible que celle du manuel ?',
      a: 'Les constructeurs mesurent la consommation à vitesse stable et modérée, avec un pilote léger et sans bagages. La vitesse, le vent de face, un passager, les bagages, le froid et les montées augmentent tous la consommation. Ajoutez une marge pour conduite soutenue dans le calculateur pour en voir l’effet.',
    },
    {
      q: 'Sait-il où se trouvent les stations-service ?',
      a: 'Non. Il calcule le point de votre itinéraire où le réservoir atteint la réserve, et vous indique de faire le plein à la dernière station avant celui-ci. Repérez les stations sur votre carte, et prévoyez-en une plus tôt quand la suivante est loin.',
    },
    {
      q: 'Mon GPX est-il envoyé ?',
      a: 'Non. Le fichier est lu dans votre navigateur, sur votre propre appareil. Il n’est jamais envoyé, stocké ni transmis, et fermer la page l’efface.',
    },
    {
      q: 'Est-ce que ça marche pour les voitures et les fourgons ?',
      a: 'Oui. Le calcul est le même : le carburant utilisable divisé par la consommation. La page est écrite pour les motards, mais les chiffres valent pour tout véhicule dont le réservoir fait entre 1 et 60 litres.',
    },
  ],
  og: {
    title: 'Jusqu’où ira ce réservoir ?',
    description:
      'Saisissez votre réservoir, votre consommation et votre réserve pour voir votre autonomie, et déposez le GPX de votre itinéraire pour voir où faire le plein.',
  },
  toolName: 'Calculateur d’autonomie en carburant Traceata',
  steps: [
    { title: 'Carburant utilisable.', body: 'Le réservoir moins la réserve que vous gardez.' },
    { title: 'Consommation réelle.', body: 'Votre moyenne, plus une marge pour la conduite soutenue.' },
    { title: 'Autonomie.', body: 'Le carburant utilisable divisé par la consommation.' },
    { title: 'Arrêts carburant.', body: 'Les points de votre itinéraire où le réservoir atteint la réserve.' },
  ],
  privacy: [
    'Le calculateur fonctionne dans votre navigateur. Un GPX que vous déposez est lu sur votre appareil et n’est jamais envoyé. La carte charge des tuiles depuis OpenFreeMap ; le serveur de tuiles voit la zone, jamais votre fichier d’itinéraire.',
  ],
  app: {
    heading: 'Roulez, puis gardez-la',
    body: 'Traceata, notre app iPhone, enregistre vos sorties à moto sur votre téléphone avec la vitesse, la distance et vos photos sur l’itinéraire, et les transforme en courtes vidéos. Sans compte.',
  },
  kicker: 'Calculateur d’autonomie gratuit',
  heading: 'Jusqu’où ira ce réservoir ?',
  dek: 'Saisissez votre réservoir, votre consommation et votre réserve pour voir votre autonomie, et déposez le GPX de votre itinéraire pour voir où faire le plein.',
  toolLabel: 'Calculateur d’autonomie en carburant',
  howToHeading: 'Comment l’autonomie est calculée',
  table: {
    heading: 'Autonomie des réservoirs courants',
    /** {pct} is the reserve kept, in percent. */
    caption: 'Autonomie avec un plein, {pct} % de réserve gardée, arrondie à 5 km près',
    tank: 'Réservoir',
    note: '1 gal US = 3,79 L, 1 gal UK = 4,55 L, 100 km = 62 mi.',
  },
  /** The calculator's markup (FuelRange.astro). */
  tool: {
    noScript:
      'Le calculateur a besoin de JavaScript. Le tableau ci-dessous donne l’autonomie de réservoirs et de consommations courants.',
    formLabel: 'Votre moto et votre itinéraire',
    bikeHeading: 'Votre moto',
    tank: 'Capacité du réservoir',
    consumption: 'Consommation',
    reserveMode: { legend: 'Réserve', percent: 'Pourcentage', amount: 'Quantité' },
    reserve: 'Réserve à garder',
    reserveHint:
      'Ce que vous gardez dans le réservoir comme marge de sécurité. Beaucoup de motards gardent la réserve pour les urgences.',
    margin: {
      label: 'Marge pour conduite soutenue',
      none: 'Aucune',
      /** {n} is a percentage. */
      more: '+{n} % de consommation',
      hint: 'La conduite rapide, le vent de face, un passager, les bagages ou la montagne consomment plus.',
    },
    distanceUnit: { label: 'Distances en', km: 'Kilomètres', mi: 'Miles' },
    routeHeading: 'Votre itinéraire (facultatif)',
    route: 'Distance de l’itinéraire',
    routeHint: 'Laissez vide pour ne voir que votre autonomie.',
    dropTitle: 'Déposez le GPX de votre itinéraire',
    start: {
      label: 'Au départ',
      full: 'Réservoir plein',
      threeQuarters: '3/4 de réservoir',
      half: '1/2 réservoir',
      quarter: '1/4 de réservoir',
    },
    resultsHeading: 'Votre autonomie',
    rows: { full: 'Autonomie avec un plein', usable: 'Autonomie avant la réserve' },
    noRoute: 'Ajoutez une distance d’itinéraire ou un GPX pour planifier vos arrêts carburant.',
    routeResultsHeading: 'Votre itinéraire',
    stops: 'Arrêts carburant',
    tripFuel: 'Carburant pour la sortie',
    fillHeading: 'Faire le plein avant',
    fillNote:
      'Faites le plein à la dernière station avant chaque point. Ce calculateur ne sait pas où se trouvent les stations.',
    caveat:
      'Estimations à partir des chiffres que vous saisissez. La consommation réelle varie avec la vitesse, le vent, la charge et la route : gardez une marge et vérifiez où se trouve la prochaine station.',
    map: {
      label: 'Votre itinéraire avec les points avant lesquels faire le plein',
      unavailable: 'La carte ne peut pas s’afficher dans ce navigateur. La liste ci-dessus donne chaque point.',
    },
  },
};

export default copy;
