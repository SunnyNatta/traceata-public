import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Můžu v iPhonu zaznamenat trasu letu jako cestující?',
    a: 'Ano. V Traceata vyber „Letecká cesta“, aktivitu pro lety jako cestující od gatu ke gatu, a klepni na „Záznam“. Tvá trasa se uloží na mapu s fotkami z okénka tam, kde vznikly, a se všemi poznámkami, které přidáš.',
  },
  {
    q: 'Můžu zaznamenat cestu vlakem nebo autobusem?',
    a: 'Ano. Vyber „Cestování vlakem“ nebo „Cestování autobusem“. Ty se pohodlně opřeš, fotíš z okna a přidáváš poznámky; Traceata nakreslí cestu a všechno umístí na mapu.',
  },
  {
    q: 'Jaké letecké aktivity jsou k dispozici?',
    a: 'Letecká cesta pro lety jako cestující, Let balónem, Paragliding, Závěsné létání, Motorový paragliding (PPG), Parašutismus a Všeobecné letectví / pilotování. Letecké aktivity ukazují rychlost v uzlech a výšku ve stopách.',
  },
  {
    q: 'Můžu zaznamenat let horkovzdušným balónem?',
    a: 'Ano. Vyber „Let balónem“ a před vzletem klepni na „Záznam“. Unášení balónu se nakreslí na mapu s výškou ve stopách a fotky z koše se objeví tam, kde vznikly.',
  },
  {
    q: 'Co když tam můj druh cesty není?',
    a: 'Vytvoř si vlastní aktivitu, kolik chceš: lanovku, vyhlídkový let vrtulníkem, jízdu tramvají. Dej jí název, popis, ikonu a barvu a vyber její typ, aby zaznamenávala správně.',
  },
  {
    q: 'Můžu z cesty udělat video?',
    a: 'Ano. Trasa se sama kreslí přes mapu a fotky vyskakují tam, kde vznikly, a to přímo v iPhonu.',
  },
  {
    q: 'Je to zdarma?',
    a: 'Až 5 cest si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené cesty a plná videa. Žádné předplatné.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'Stránka cesty v Traceata: 1 207 km dlouhý let do Bratislavy zaznamenaný ze sedadla u okénka, přiblížený na poslední úsek z Lublinu do cíle v Krakově, s fotkou křídla při západu slunce připnutou na čáře',
  title: 'Zaznamenej let, cestu vlakem či balónem v iPhonu | Traceata',
  description:
    'Zaznamenej v iPhonu let, cestu vlakem nebo let balónem jako cestující, s fotkami a poznámkami na mapě. Bez účtu, bez nahrávání.',
  og: {
    title: 'Zaznamenej let, cestu vlakem nebo let balónem jako cestující',
    description: 'Opři se, foť z okna a dostaň cestu zpátky na mapě s fotkami tam, kde vznikly.',
  },
  kicker: 'Ve vzduchu a jako cestující',
  h1: 'Zaznamenej cestu, i když zrovna neřídíš.',
  dek: 'Let, vlak přes hory, horkovzdušný balón při východu slunce. Cestu si uchováš, i když neřídíš: klepni na „Záznam“, foť z okna, přidej poznámku a Traceata všechno umístí na mapu. Bez účtu a bez nahrávání.',
  activitiesIntro: 'Traceata má aktivity pro létání i pro cestování jako cestující. Vyber jednu na kartě Záznam.',
  activities: [
    {
      name: 'Jako cestující',
      detail: 'Letecká cesta pro lety od gatu ke gatu, Cestování vlakem a Cestování autobusem.',
    },
    {
      name: 'Ve vzduchu',
      detail:
        'Let balónem, Paragliding, Závěsné létání, Motorový paragliding (PPG), Parašutismus a Všeobecné letectví / pilotování, v uzlech a stopách.',
    },
    { name: 'Vlastní', detail: 'lanovka, let vrtulníkem, trajekt: vytvoř si aktivitu, kolik chceš.' },
  ],
  stepsHeading: 'Jak probíhá cesta',
  steps: [
    '<b>Vyber aktivitu a klepni na „Záznam“</b> ještě před odjezdem. Nastav polohu na „Vždy“.',
    '<b>Opři se.</b> Traceata zaznamenává na pozadí, takže telefon může mezi fotkami spát v kapse nebo v tašce.',
    '<b>Foť z okna.</b> Jakoukoli aplikací fotoaparátu. Přidej poznámku k hoře, nad kterou jste letěli, nebo k městu, kterým vlak projel.',
    '<b>Po příjezdu klepni na „Ukončit“.</b> Cesta je na mapě, s fotkami a poznámkami tam, kde se to stalo.',
    '<b>Udělej z ní video.</b> Trasa se sama nakreslí a fotky podél ní vyskakují.',
  ],
  faqs,
  related: [
    { href: '/blog/multi-day-adventure/', title: 'Vícedenní cesty', text: 'Lety, vlaky a města jako jedna cesta.' },
    { href: '/trip-video/', title: 'Videa z cest', text: 'Tvá trasa a fotky jako krátký film.' },
    { href: '/blog/how-to-record-a-trip/', title: 'Zaznamenej cestu', text: 'Pět kroků pro jakoukoli cestu.' },
  ],
  activityTypes: {
    alt: 'Výběr aktivit v Traceata s aktivitami kategorie Vzduch a létání, od Letecké cesty po Let balónem',
    heading: 'Od sedadla u okénka po koš balónu',
    body: 'Letecká cesta je stvořená pro let jako cestující. Letecké aktivity, od horkovzdušného balónu po malé letadlo, počítají rychlost v uzlech a výšku ve stopách. Na dlouhé cestě s lety, vlaky a městy mezi nimi uchová <a href="/blog/multi-day-adventure/">Vícedenní dobrodružství</a> celé putování jako jednu cestu, s každým letem jako přímou čarou mezi letišti.',
  },
  custom: {
    alt: 'Vytváření aktivity v Traceata: název Island ferries, popis a otevřená nabídka Typ se sedmi typy',
    heading: 'Vytvoř si vlastní aktivity',
    body: 'Lanovka na horu, vyhlídkový let vrtulníkem, noční trajekt: vytvoř si pro ně aktivitu s názvem, popisem, ikonou a barvou. Její typ, třeba Vzduch a létání, určuje, jak zaznamenává. Vytvoř si jich, kolik chceš.',
  },
};

export default copy;
