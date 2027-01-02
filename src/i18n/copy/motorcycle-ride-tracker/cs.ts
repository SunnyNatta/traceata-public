import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaký je dobrý soukromý záznamník motocyklových jízd pro iPhone?',
    a: 'Traceata zaznamenává tvé jízdy bez účtu a nechává je v tvém iPhonu. Každá jízda se uloží s trasou, vzdáleností, časem, rychlostí a převýšením a fotky z cesty se objeví na mapě tam, kde vznikly.',
  },
  {
    q: 'Zaznamenává dál, i když používám navigaci?',
    a: 'Ano. Klepni na „Záznam“ a dej telefon pryč. S polohou nastavenou na „Vždy“ Traceata zaznamenává na pozadí, za jakoukoli navigační aplikací, a ukazuje jízdu na zamknuté obrazovce a v Dynamic Islandu.',
  },
  {
    q: 'Můžu si jízdu naplánovat a jet podle ní?',
    a: 'Ano. Zadej zastávky a Traceata sestaví silniční trasu pomocí Apple Maps; během záznamu podle ní jeď s pokyny odbočku po odbočce. Jakmile je trasa sestavená, navigace funguje i offline. Trasu můžeš také importovat ze souboru GPX, KML nebo FIT. Zdarma si můžeš nechat 5 naplánovaných tras.',
  },
  {
    q: 'Jak daleko dojedu na jednu nádrž?',
    a: 'Plánuješ dlouhou jízdu liduprázdnou krajinou? Vyzkoušej kalkulačku dojezdu, která spočítá dojezd z nádrže, spotřeby a rezervy a podle GPX tvé trasy ukáže, kde tankovat.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Otevřít kalkulačku dojezdu' },
  },
  {
    q: 'Můžu z jízdy udělat video?',
    a: 'Ano. Z každé jízdy může vzniknout krátké video, ve kterém se trasa sama kreslí a fotky vyskakují tam, kde vznikly, a to přímo v iPhonu. Bezplatné video je na výšku, 15 sekund a v 1080p; odemknutí přidá čtvercový a širokoúhlý formát, až 60 sekund, 4K a satelitní mapy.',
  },
  {
    q: 'Jak zaznamenat motocyklovou cestu, která trvá týden?',
    a: 'Použij „Vícedenní dobrodružství“. Zaznamená celou cestu jako jednu, s hrubší čarou, s asi 5 % baterie denně, když stojíš na místě. Den, který chceš mít do detailu, zaznamenej jako samostatnou jízdu s aktivitou „Motocyklová turistika“ nebo „Cestovní enduro (ADV)“.',
  },
  {
    q: 'Můžu své jízdy exportovat?',
    a: 'Ano. Každou jízdu exportuješ zdarma jako GPX, KML nebo FIT, nebo všechno zálohuješ do souboru, který si necháš.',
  },
  {
    q: 'Je to zdarma?',
    a: 'Až 5 jízd si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené jízdy, trasy a plná videa. Žádné předplatné.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Soukromý záznam motocyklových jízd pro iPhone | Traceata',
  description:
    'Zaznamenávej motocyklové jízdy v iPhonu bez účtu: trasa, rychlost a fotky na mapě, videa z jízd a export GPX. Jízdy zůstanou v telefonu.',
  og: {
    title: 'Soukromý záznam motocyklových jízd pro iPhone',
    description: 'Zaznamenávej jízdy za navigací, prohlížej si fotky na trase a udělej z jízdy video. Bez účtu.',
  },
  heroAlt:
    'Stránka cesty v Traceata: 209 km dlouhá jízda na motorce přes Ontario Highlands se třemi fotkami motorky připnutými podél trasy kolem Algonquin Parku',
  kicker: 'Jízdy na motorce',
  h1: 'Soukromý záznam jízd pro tvou motorku.',
  dek: 'Zaznamenej jízdu, dej telefon pryč a doma najdeš trasu na mapě s fotkami přesně tam, kde vznikly. Traceata nechává každou jízdu v tvém iPhonu, bez účtu a bez feedu.',
  activityShotAlt:
    'Výběr aktivit v Traceata v kategorii Motory a motorsporty: Cestovní enduro (ADV), Enduro / motokros, Motocyklová turistika a Cesty autem / overland',
  activitiesIntro:
    'Traceata má aktivity pro jízdu na motorce. Vyber jednu na kartě Záznam; určuje, jak podrobně se jízda sleduje.',
  activities: [
    { name: 'Motocyklová turistika', detail: 'dálková jízda po dálnicích, vyhlídkových a zpevněných silnicích.' },
    { name: 'Cestovní enduro (ADV)', detail: 'dual-sport jízda po asfaltu, šotolině i stezkách.' },
    { name: 'Vícedenní dobrodružství', detail: 'cesta na dny nebo týdny jako jedna cesta, s minimem baterie.' },
  ],
  stepsHeading: 'Jak probíhá jízda',
  steps: [
    '<b>Naplánuj si ji, jestli chceš.</b> Na kartě Plány zadej zastávky; Traceata sestaví silniční trasu pomocí Apple Maps. Nebo trasu importuj ze souboru GPX.',
    '<b>Klepni na „Záznam“ a jeď.</b> Nastav polohu na „Vždy“, dej telefon do držáku nebo do kapsy a otevři navigaci, jestli ji používáš. Traceata zaznamenává dál za ní.',
    '<b>Podívej se, kdy chceš.</b> Velký tachometr, kompas, čas na cestě nebo živá mapa a jízda na zamknuté obrazovce a v Dynamic Islandu. Jedeš podle plánu? Pruh s odbočkou ukazuje další odbočku.',
    '<b>Zastav na fotky.</b> Foť jakoukoli aplikací fotoaparátu. Klepnutím na „Přidat poznámku“ připneš myšlenku k místu.',
    '<b>Klepni na „Ukončit“.</b> Jízda je uložená: trasa obarvená podle rychlosti, vzdálenost, čas, převýšení a tvé fotky tam, kde vznikly.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Přecházíš z REVER',
      text: 'Poctivé srovnání a jak si přenést jízdy.',
    },
    { href: '/scenic-alternative/', title: 'Přecházíš ze Scenic', text: 'Import a export GPX zdarma, bez účtu.' },
    { href: '/blog/multi-day-adventure/', title: 'Vícedenní cesty', text: 'Týden na motorce jako jedna cesta.' },
  ],
  ride: {
    alt: 'Záznam v noci: 3D mapa s pruhem odbočky s textem Turn right onto Fv63 in 100 m, čas příjezdu a tlačítka Pauza a Přidat poznámku',
    heading: 'Stvořeno pro jízdu',
    body: 'Traceata zaznamenává na pozadí od „Záznam“ po „Ukončit“ s plně zapnutou GPS, takže čára kopíruje každou zatáčku. Když iOS aplikaci zavře, záznam pokračuje od posledního uloženého bodu. Při jízdě podle naplánované trasy zůstává na obrazovce pruh s odbočkou a čas příjezdu a sestavená trasa funguje i offline.',
  },
  home: {
    alt: 'Stránka jízdy posunutá k fotkám: motorka u svodidel nad jezerem, pak zaparkovaná před bílým venkovským kostelem a vzdálenost jízdy 209,3 km',
    heading: 'Doma celá jízda',
    body: 'Otevři jízdu a fotky už na ní jsou, v pořadí zastávek: jezero, kostel, poslední tankování. Přejížděj prstem po profilu rychlosti a výšky a uvidíš kterýkoli bod jízdy. Udělej z jízdy <a href="/trip-video/">video</a> nebo sadu fotek k odeslání, nebo ji exportuj jako GPX.',
  },
};

export default copy;
