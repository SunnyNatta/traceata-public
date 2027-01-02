import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaká je dobrá aplikace na turistický deník pro iPhone?',
    a: 'Traceata zaznamenává tvé túry a každou uchová jako stránku deníku: trasu na mapě, fotky tam, kde vznikly, tvé poznámky a výškový profil. Nepotřebuje účet a všechno nechává v tvém iPhonu.',
  },
  {
    q: 'Uvidím túru s fotkami na mapě?',
    a: 'Ano. Během túry foť jakoukoli aplikací fotoaparátu. Když túru otevřeš v Traceata, fotky z knihovny pořízené během túry jsou na trase tam, kde vznikly. Zůstávají v tvé knihovně Fotky a nikdy se nenahrávají.',
  },
  {
    q: 'Ukazuje převýšení?',
    a: 'Ano. Každá túra má výškový profil, po kterém můžeš přejíždět prstem, s nejvyšším a nejnižším bodem a celkovým stoupáním.',
  },
  {
    q: 'Túry zaznamenávám na Apple Watch. Můžu je použít?',
    a: 'Ano. Importuj tréninky z Apple Watch přes Apple Health, ručně nebo automaticky pro druhy, které si vybereš. Z každého se v Traceata stane túra s tvými fotkami na trase. Import z Apple Health je zdarma.',
  },
  {
    q: 'Můžu si túru naplánovat a jít podle ní?',
    a: 'Ano. Zadej body, kterými chceš projít, a Traceata sestaví pěší trasu pomocí Apple Maps, nebo importuj stezku ze souboru GPX, KML nebo FIT. Během záznamu jdi podle ní; jakmile je trasa sestavená, navigace funguje i offline.',
  },
  {
    q: 'Jak dlouho mi túra potrvá?',
    a: 'Plánuješ jednodenní túru? Vyzkoušej kalkulačku času túry, která spočítá čas chůze ze vzdálenosti a stoupání, nebo z GPX trasy.',
    link: { href: '/hiking-time-calculator/', label: 'Otevřít kalkulačku času túry' },
  },
  {
    q: 'A co túra na několik dní?',
    a: 'Vyber „Trekking s batohem“ a zaznamenáš ji do detailu. Na dlouhý trek na týden a víc, kde záleží víc na baterii než na každé serpentině, zaznamená „Vícedenní dobrodružství“ celý trek jako jednu cestu s asi 5 % baterie denně, když stojíš na místě.',
  },
  {
    q: 'Je to zdarma?',
    a: 'Až 5 túr si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené túry a plná videa. Žádné předplatné.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Turistický deník pro iPhone: túry s fotkami | Traceata',
  description:
    'Zaznamenávej túry v iPhonu a každou si nech jako stránku deníku: trasa, převýšení a fotky tam, kde vznikly. Bez účtu, bez nahrávání.',
  og: {
    title: 'Soukromý turistický deník pro iPhone',
    description: 'Tvé túry s trasou, převýšením a fotkami pořízenými cestou, uložené v tvém iPhonu.',
  },
  heroAlt:
    'Stránka cesty v Traceata: 6 km dlouhá túra kolem Machu Picchu se třemi fotkami připnutými na stezce pod Huayna Picchu',
  kicker: 'Turistika',
  h1: 'Turistický deník, který nechává fotky na stezce.',
  dek: 'Zaznamenej túru, nebo ji přenes z Apple Watch. Traceata ji uchová jako stránku, ke které se můžeš vracet: stezku na mapě, fotky tam, kde vznikly, převýšení a tvé poznámky. Bez účtu a bez nahrávání.',
  activityShotAlt:
    'Výběr aktivit v Traceata v kategorii Pěšky a po zemi: Trekking s batohem, Lezení, Turistika, Nordic walking, Silniční běh a Skalní scrambling',
  activitiesIntro:
    'Traceata má aktivity pro pohyb pěšky. Vyber jednu na kartě Záznam; určuje, jak podrobně se tvá trasa sleduje.',
  activities: [
    { name: 'Turistika', detail: 'pěší túry po stezkách v lese, na horách i v divočině.' },
    { name: 'Trekking s batohem', detail: 'vícedenní trek divočinou s výbavou na zádech.' },
    { name: 'Trailový běh', detail: 'běh mimo silnice v přírodním terénu.' },
    { name: 'Chůze a objevování města', detail: 'toulky městem, procházky parkem a prohlídky památek.' },
  ],
  stepsHeading: 'Jak probíhá túra',
  steps: [
    '<b>Naplánuj si ji, jestli chceš.</b> Na kartě Plány zadej body, kterými chceš projít, a Traceata sestaví pěší trasu, nebo importuj stezku ze souboru GPX.',
    '<b>Na začátku stezky klepni na „Záznam“.</b> Nastav polohu na „Vždy“ a dej telefon pryč. Traceata zaznamenává i se zhasnutým displejem.',
    '<b>Foť cestou.</b> Jakoukoli aplikací fotoaparátu. Klepnutím na „Přidat poznámku“ připneš myšlenku k vyhlídce nebo rozcestí.',
    '<b>Podívej se, kdy chceš.</b> Kompas, čas na cestě nebo živá mapa.',
    '<b>Na konci klepni na „Ukončit“.</b> Túra se uloží s trasou, vzdáleností, časem a převýšením a s fotkami tam, kde vznikly.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Túry z Apple Watch',
      text: 'Tvé trasy z Apple Health s tvými fotkami.',
    },
    { href: '/strava-alternative/', title: 'Přecházíš ze Stravy', text: 'Deník místo feedu.' },
    { href: '/alltrails-alternative/', title: 'Přecházíš z AllTrails', text: 'Vezmi si zaznamenané túry s sebou.' },
    { href: '/trip-video/', title: 'Videa z cest', text: 'Tvá túra a fotky jako krátký film.' },
  ],
  page: {
    alt: 'Túra na Machu Picchu čtená jako deník: kapitola ve 12:54 PM s inckými terasami spadajícími do údolí a fotka pořízená v ruinách',
    heading: 'Stránka pro každou túru',
    body: 'Traceata seskupí tvé fotky podél cesty do kapitol, takže se túra čte jako deník: začátek, výstup, výhled z vrcholu. Poznámky jsou tam, kde vznikly. Ani po letech nezmizí, pořád je máš v telefonu.',
    more: { href: '/private-trip-journal/', label: 'Co v Traceata znamená soukromí →' },
  },
  elevation: {
    alt: 'Výškový profil túry, z 2 384 m dolů zhruba na 2 000 m na 6 km, nad první ze tří fotek, lamou před ruinami',
    heading: 'Každé stoupání na profilu',
    body: [
      'Přejížděj prstem po výškovém profilu a uvidíš výšku a rychlost v kterémkoli bodě. Túra ukazuje nejvyšší a nejnižší bod a celkové stoupání. Počítáš raději v tempu? <a href="/pace-speed-converter/">Převeď tempo na km/h</a>.',
      'Udělej z túry <a href="/trip-video/">video, ve kterém fotky vyskakují podél stezky</a>, nebo ji exportuj jako GPX, KML nebo FIT.',
    ],
  },
};

export default copy;
