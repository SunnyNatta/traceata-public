// The fuel range calculator page (src/pages/[...lang]/motorcycle-fuel-range-calculator.astro) and its tool's markup
// (src/components/tools/FuelRange.astro). Words the script also shows are in src/i18n/ui/fuel.
import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Calcolo dell’autonomia della moto | Traceata',
  description:
    'Fin dove ti porta il serbatoio? Calcola l’autonomia della tua moto e dove fare rifornimento su un percorso GPX. Litri, galloni, mpg e L/100 km.',
  faqs: [
    {
      q: 'Quanta riserva dovrei tenere?',
      a: 'Dipende dal territorio in cui guidi. In una zona molto frequentata basta una riserva piccola, perché un distributore non è mai lontano. In territori deserti, sui passi alpini o lungo una costa lunga senza traghetti, tienine di più: qui il punto di partenza è il 15 %, e molti motociclisti tengono la riserva per le emergenze e pianificano di fare rifornimento prima di toccarla.',
    },
    {
      q: 'Come trovo il mio consumo reale?',
      a: 'Fai il pieno, guida, poi fai di nuovo il pieno. Dividi i litri che hai messo per la distanza percorsa, poi moltiplica per 100 per avere i L/100 km. Fallo su qualche pieno e sul tipo di strada che intendi percorrere, perché città, autostrada e montagna danno consumi diversi.',
    },
    {
      q: 'Perché la mia autonomia è più bassa di quella del manuale?',
      a: 'I costruttori misurano i consumi a velocità costanti e moderate, con un pilota leggero e senza bagagli. Velocità, vento contrario, un passeggero, i bagagli, il freddo e le salite aumentano tutti i consumi. Aggiungi nel calcolatore un margine per la guida impegnativa per vederne l’effetto.',
    },
    {
      q: 'Sa dove sono i distributori?',
      a: 'No. Calcola il punto del percorso in cui il serbatoio arriva alla riserva, e ti dice di fare rifornimento all’ultimo distributore prima di quel punto. Controlla i distributori sulla tua mappa, e pianificane uno prima dove il successivo è lontano.',
    },
    {
      q: 'Il mio GPX viene caricato?',
      a: 'No. Il file viene letto nel tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e chiudendo la pagina viene cancellato.',
    },
    {
      q: 'Funziona per auto e furgoni?',
      a: 'Sì. Il calcolo è lo stesso: carburante utilizzabile diviso per il consumo. La pagina è scritta per i motociclisti, ma i numeri valgono per qualsiasi veicolo con un serbatoio tra 1 e 60 litri.',
    },
  ],
  og: {
    title: 'Fin dove ti porta questo serbatoio?',
    description:
      'Inserisci serbatoio, consumo e riserva per vedere la tua autonomia, e trascina un GPX del percorso per vedere dove devi fare rifornimento.',
  },
  toolName: 'Calcolatore di autonomia di Traceata',
  steps: [
    { title: 'Carburante utilizzabile.', body: 'Il serbatoio meno la riserva che tieni.' },
    { title: 'Consumo reale.', body: 'La tua media, più un margine per la guida impegnativa.' },
    { title: 'Autonomia.', body: 'Il carburante utilizzabile diviso per il consumo.' },
    { title: 'Soste per il rifornimento.', body: 'Dove il serbatoio arriva alla riserva lungo il percorso.' },
  ],
  privacy: [
    'Il calcolatore funziona nel tuo browser. Un GPX che trascini viene letto sul tuo dispositivo e non viene mai caricato. La mappa carica le tessere da OpenFreeMap; il server delle tessere vede la zona, mai il file del tuo percorso.',
  ],
  app: {
    heading: 'Percorrilo, poi conservalo',
    body: 'Traceata, la nostra app per iPhone, registra i tuoi giri sul telefono con velocità, distanza e le tue foto sul percorso, e li trasforma in brevi video. Nessun account.',
  },
  kicker: 'Calcolatore di autonomia gratuito',
  heading: 'Fin dove ti porta questo serbatoio?',
  dek: 'Inserisci serbatoio, consumo e riserva per vedere la tua autonomia, e trascina un GPX del percorso per vedere dove devi fare rifornimento.',
  toolLabel: 'Calcolatore di autonomia',
  howToHeading: 'Come si calcola l’autonomia',
  table: {
    heading: 'Autonomia per i serbatoi più comuni',
    /** {pct} is the reserve kept, in percent. */
    caption: 'Autonomia con il pieno, tenendo il {pct} % di riserva, arrotondata a 5 km',
    tank: 'Serbatoio',
    note: '1 gal USA = 3,79 L, 1 gal UK = 4,55 L, 100 km = 62 mi.',
  },
  /** The calculator's markup (FuelRange.astro). */
  tool: {
    noScript:
      'Il calcolatore richiede JavaScript. La tabella qui sotto mostra l’autonomia dei serbatoi e dei consumi più comuni.',
    formLabel: 'La tua moto e il tuo percorso',
    bikeHeading: 'La tua moto',
    tank: 'Capacità del serbatoio',
    consumption: 'Consumo',
    reserveMode: { legend: 'Riserva', percent: 'Percentuale', amount: 'Quantità' },
    reserve: 'Riserva da tenere',
    reserveHint:
      'Quello che tieni nel serbatoio come margine di sicurezza. Molti motociclisti tengono la riserva per le emergenze.',
    margin: {
      label: 'Margine extra per la guida impegnativa',
      none: 'Nessuno',
      /** {n} is a percentage. */
      more: '+{n} % di consumo',
      hint: 'Guida veloce, vento contrario, un passeggero, i bagagli o la montagna consumano più carburante.',
    },
    distanceUnit: { label: 'Distanze in', km: 'Chilometri', mi: 'Miglia' },
    routeHeading: 'Il tuo percorso (facoltativo)',
    route: 'Distanza del percorso',
    routeHint: 'Lascialo vuoto per vedere solo la tua autonomia.',
    dropTitle: 'Trascina qui un GPX del tuo percorso',
    start: {
      label: 'Si parte con',
      full: 'Il pieno',
      threeQuarters: '3/4 di serbatoio',
      half: '1/2 serbatoio',
      quarter: '1/4 di serbatoio',
    },
    resultsHeading: 'La tua autonomia',
    rows: { full: 'Autonomia con il pieno', usable: 'Autonomia prima della riserva' },
    noRoute: 'Aggiungi la distanza di un percorso o un GPX per pianificare i rifornimenti.',
    routeResultsHeading: 'Il tuo percorso',
    stops: 'Soste per il rifornimento',
    tripFuel: 'Carburante per il viaggio',
    fillHeading: 'Fai rifornimento entro',
    fillNote:
      'Fai rifornimento all’ultimo distributore prima di ogni punto. Questo calcolatore non sa dove sono i distributori.',
    caveat:
      'Stime basate sui numeri che inserisci. Il consumo reale cambia con velocità, vento, carico e strada, quindi tieni un margine e controlla dov’è il prossimo distributore.',
    map: {
      label: 'Il tuo percorso con i punti entro cui fare rifornimento',
      unavailable: 'La mappa non può essere mostrata in questo browser. L’elenco qui sopra contiene ogni punto.',
    },
  },
};

export default copy;
