import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaký je dobrý záznamník road tripů pro iPhone?',
    a: 'Traceata zaznamená tvůj road trip a uchová ho jako stránku deníku: trasu na mapě, fotky tam, kde vznikly, tvé poznámky a ujetou vzdálenost. Nepotřebuje účet a všechno nechává v tvém iPhonu.',
  },
  {
    q: 'Jak zaznamenat road trip na několik dní?',
    a: 'Vyber „Vícedenní dobrodružství“ a první ráno klepni na „Záznam“. Zaznamená celou cestu jako jednu, z města do města, s asi 5 % baterie denně, když stojíš na místě, a kolem 15 % za celý den za volantem. Poslední večer klepni na „Ukončit“.',
  },
  {
    q: 'A jednodenní jízda do detailu?',
    a: 'Vyber „Cesty autem / overland“. GPS zůstává plně zapnutá od „Záznam“ po „Ukončit“, takže čára kopíruje každou zatáčku silnice.',
  },
  {
    q: 'Budou moje fotky na mapě?',
    a: 'Ano. Fotky z jakékoli aplikace fotoaparátu se objeví na trase tam, kde vznikly. Zůstávají v tvé knihovně Fotky a nikdy se nenahrávají.',
  },
  {
    q: 'Můžu z road tripu udělat video?',
    a: 'Ano. Trasa se sama kreslí přes mapu a fotky vyskakují tam, kde vznikly, a to přímo v iPhonu. Bezplatné video je na výšku, 15 sekund a v 1080p; odemknutí přidá čtvercový a širokoúhlý formát, až 60 sekund, 4K a satelitní mapy.',
  },
  {
    q: 'Můžu cestu sdílet bez účtu?',
    a: 'Ano. Pošli video nebo sadu fotek, tedy obálku a snímky z tvých fotek, jakoukoli aplikací. Trasu můžeš také exportovat jako GPX, KML nebo FIT. Nic se nesdílí, dokud to neodešleš.',
  },
  {
    q: 'Je to zdarma?',
    a: 'Až 5 cest si můžeš nechat zdarma, navždy, a „Vícedenní dobrodružství“ se počítá jako jedna, ať trvá kolik týdnů chce. Jednorázová platba odemkne neomezené cesty a plná videa. Žádné předplatné.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Záznam a deník road tripů pro iPhone | Traceata',
  description:
    'Zaznamenej road trip v iPhonu, na den i na několik týdnů: trasa z města do města, fotky tam, kde vznikly, a video ke sdílení. Bez účtu.',
  heroAlt:
    'Stránka cesty v Traceata: 122 km dlouhá jízda podél pobřeží Černé Hory a nahoru ke Skadarskému jezeru se sedmi fotkami připnutými podél trasy',
  og: {
    title: 'Záznam a deník road tripů pro iPhone',
    description: 'Tvůj road trip na jedné mapě, s fotkami tam, kde vznikly, a s videem ke sdílení. Bez účtu.',
  },
  kicker: 'Road tripy',
  h1: 'Tvůj road trip na jedné mapě, s každou fotkou tam, kde vznikla.',
  dek: 'Zaznamenej jednodenní jízdu nebo měsíc na cestách. Traceata nakreslí tvou trasu, rozmístí podél ní fotky a po návratu z ní udělá video ke sdílení. Bez účtu a všechno zůstává v tvém iPhonu.',
  activityShotAlt:
    'Výběr aktivit v Traceata v kategorii Motory a motorsporty s aktivitami Cesty autem / overland, Cestování autobusem a Vícedenní dobrodružství',
  activitiesIntro: 'Na kartě Záznam vyber, jak podrobně se má cesta sledovat.',
  activities: [
    {
      name: 'Cesty autem / overland',
      detail: 'den za volantem do detailu, od dálničních přejezdů po overlanding.',
    },
    {
      name: 'Vícedenní dobrodružství',
      detail: 'cesta na dny nebo týdny jako jedna, z města do města, s minimem baterie.',
    },
    { name: 'Motocyklová turistika', detail: 'stejný road trip, jen na dvou kolech.' },
  ],
  stepsHeading: 'Jak probíhá road trip',
  steps: [
    '<b>Naplánuj si den, jestli chceš.</b> Na kartě Plány zadej zastávky a Traceata sestaví silniční trasu pomocí Apple Maps, podle které pojedeš odbočku po odbočce.',
    '<b>Klepni na „Záznam“ a jeď.</b> Nastav polohu na „Vždy“ a nech si na obrazovce mapovou aplikaci, jestli ji používáš. Traceata zaznamenává za ní.',
    '<b>Zastav na fotky.</b> Foť jakoukoli aplikací fotoaparátu a přidej poznámku, ať si zapamatuješ bistro, vyhlídku nebo píchlou pneumatiku.',
    '<b>Po příjezdu klepni na „Ukončit“.</b> U „Vícedenního dobrodružství“ je to poslední večer cesty.',
    '<b>Sdílej ji.</b> Udělej <a href="/trip-video/">video</a> nebo sadu fotek a pošli je všem, kdo seděli v autě.',
  ],
  faqs,
  related: [
    { href: '/blog/multi-day-adventure/', title: 'Vícedenní cesty', text: 'Týden na cestách jako jedna cesta.' },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Cesta po deseti letech',
      text: 'Salar de Uyuni znovu v Traceata.',
    },
    { href: '/trip-video/', title: 'Videa z cest', text: 'Tvá trasa a fotky jako krátký film.' },
    { href: '/polarsteps-alternative/', title: 'Přecházíš z Polarsteps', text: 'Cestovní deník bez účtu.' },
  ],
  video: {
    name: 'Den na pobřeží Černé Hory: video z road tripu vytvořené v Traceata',
    description:
      '122 km jízdy od jadranského pobřeží nahoru ke Skadarskému jezeru v Černé Hoře: trasa se sama kreslí na mapě a fotky z toho dne vyskakují tam, kde vznikly. Vytvořeno v iPhonu v Traceata.',
  },
  example: {
    heading: 'Den za volantem v Černé Hoře',
    alt: 'Video z road tripu po Černé Hoře: trasa se kreslí podél pobřeží a do vnitrozemí a fotky vyskakují tam, kde vznikly',
    caption:
      'Na výšku, 15 sekund trasy plus název a závěrečná mapa, 1080p na standardní mapě: nastavení, které používá bezplatné video.',
    body: '122 km autem, od jadranského pobřeží po horské silnici nahoru a dolů ke Skadarskému jezeru, proměněné ve video v Traceata.',
  },
  page: {
    alt: 'Stránka cesty po Černé Hoře posunutá k fotkám: pobřeží z horské silnice a auto zaparkované v zatáčce pod skalní stěnou',
    heading: 'Cesta uložená jako stránka',
    body: 'Doma máš celý road trip na jedné mapě s fotkami připnutými tam, kde jste zastavili. Čti ho kapitolu po kapitole, zastávku po zastávce. Ani po letech nezmizí: pořád je v tvém telefonu a pořád je tvůj.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Stránka cesty po deseti letech →' },
  },
  weeks: {
    alt: 'Sdílet jako sadu fotek u cesty po Černé Hoře: koláž na obálce s mapou trasy, snímky fotek z pobřeží a vybraných pět ze sedmi fotek',
    heading: 'Týdny na cestách, jedna cesta',
    body: '„Vícedenní dobrodružství“ zaznamená dlouhou cestu od prvního rána po poslední večer jako jedinou cestu a když parkuješ, polohu nepoužívá. Po návratu pošli sadu fotek, tedy obálku s trasou a snímky tvých fotek, všem, kdo jeli s tebou.',
    more: { href: '/blog/multi-day-adventure/', label: 'Jak zaznamenat vícedenní cestu →' },
  },
};

export default copy;
