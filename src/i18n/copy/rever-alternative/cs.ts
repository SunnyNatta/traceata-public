// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existuje alternativa k REVER bez účtu a bez předplatného?',
    a: 'Traceata zaznamenává jízdy na motorce úplně bez účtu a nemá žádné předplatné: až 5 cest si můžeš nechat zdarma a jednorázová platba odemkne neomezené cesty. Tvé jízdy zůstávají v tvém iPhonu.',
  },
  {
    q: 'Můžu své jízdy přenést z REVER do Traceata?',
    a: 'Ano, jako soubory GPX. Podle FAQ aplikace REVER můžou členové Pro exportovat jízdy jako GPX z webu REVER, včetně hromadného exportu. Tyto soubory importuj do Traceata z karty Cesty, nebo je otevři z aplikace Soubory či přes AirDrop.',
  },
  {
    q: 'Plánuje Traceata klikaté trasy jako REVER?',
    a: 'Ne. V Traceata můžeš nakreslit trasu se zastávkami na mapě a jet podle ní odbočku po odbočce, nebo ji otevřít v Apple Maps, ale nemá plánovač tras pro klikaté silnice ani vybraná doporučení silnic. REVER umí obojí.',
  },
  {
    q: 'Můžu z jízdy udělat video?',
    a: 'Ano. Z každé jízdy může vzniknout krátké video, ve kterém se trasa sama kreslí a fotky vyskakují tam, kde vznikly. Vzniká přímo v iPhonu. Bezplatné video je na výšku, 15 sekund a v 1080p; odemknutí přidá další formáty, až 60 sekund a 4K.',
  },
  {
    q: 'Zaznamená dlouhou cestu na několik dní?',
    a: 'Ano. „Vícedenní dobrodružství“ zaznamená cestu na dny nebo týdny jako jednu, s asi 5 % baterie denně, když se nehýbeš. Jednodenní jízdu do detailu zaznamenej s aktivitou „Motocyklová turistika“ nebo „Cestovní enduro (ADV)“.',
  },
  {
    q: 'Zaznamenává dál za mou navigací?',
    a: 'Ano. Klepni na „Záznam“ a dej telefon pryč; Traceata zaznamenává dál na pozadí, i když je na obrazovce jiná navigační aplikace, a ukazuje jízdu na zamknuté obrazovce a v Dynamic Islandu.',
  },
  {
    q: 'Je Traceata pro Android?',
    a: 'Ne. Traceata je jen pro iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternativa k REVER bez účtu a předplatného | Traceata',
  description:
    'Hledáš alternativu k REVER? Traceata zaznamenává tvé jízdy a nechává je v iPhonu, s videi z jízd a exportem GPX. Bez účtu, bez předplatného.',
  og: {
    title: 'Soukromá alternativa k REVER: tvé jízdy uložené v iPhonu',
    description:
      'Zaznamenávej jízdy bez účtu a bez předplatného. Dělej z nich videa s tvými fotkami a exportuj GPX, kdykoli chceš.',
  },
  kicker: 'Alternativa k REVER',
  h1: 'Soukromá alternativa k REVER pro uchování tvých jízd.',
  dek: 'Traceata zaznamenává tvé jízdy na motorce a každou uchová jako stránku deníku: trasu, fotky tam, kde vznikly, a čísla. Žádný účet, žádné přihlašování a žádné předplatné. Tvé jízdy zůstávají v tvém iPhonu.',
  checked: 'prosinec 2026',
  strengths: [
    'Komunitu jezdců, kde sdílejí svá dobrodružství a soutěží ve výzvách.',
    'Plánování tras pro motorkáře: trasy po klikatých silnicích a plánovač terénních tras.',
    'Vybraná doporučení silnic (Butler Maps, s REVER Pro).',
    'Offline mapy, meteoradar a výstrahy a LiveRIDE, který pošle kontaktu zprávu, když vyjíždíš a když končíš (REVER Pro).',
    'Aplikaci pro Android.',
  ],
  rows: [
    {
      label: 'Účet',
      other: 'Účet REVER; jízdy se synchronizují do zařízení, která jsou k němu přihlášená',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other: 'E-mail, přesná poloha, kontakty, fotky a videa, identifikátory, údaje o používání',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Videa z jízd s tvými fotkami',
      other: 'Nenabízí; sdílíš odkaz nebo obrázek jízdy',
      traceata: 'Vznikají v tvém iPhonu',
    },
    {
      label: 'Export GPX',
      other: 'REVER Pro, z webu REVER',
      traceata: 'GPX, KML nebo FIT, z aplikace, zdarma',
    },
    {
      label: 'Cena',
      other: 'Zdarma, s předplatným REVER Pro',
      traceata: '5 cest zdarma, nebo jednorázová platba',
    },
  ],
  moveSteps: [
    '<b>Exportuj z REVER.</b> Na webu REVER exportuj své jízdy jako GPX. Podle FAQ aplikace REVER k tomu potřebuješ REVER Pro a je k dispozici hromadný export mnoha jízd najednou.',
    '<b>Importuj do Traceata.</b> Na kartě Cesty klepni na „Importovat“ a vyber soubory, nebo je otevři z aplikace Soubory, Mail či přes AirDrop. Z každé jízdy se stane cesta s trasou, vzdáleností a časem. <a href="/blog/import-gpx-fit-apple-health/">Víc o importu</a>.',
    '<b>Sleduj, jak fotky najdou své místo.</b> Pokud má GPX časy, fotky z knihovny pořízené během jízdy se k ní na mapě přidají.',
  ],
  faqs,
  sources: [
    {
      label: 'FAQ aplikace REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Záznam v noci: 3D mapa s pruhem odbočky, čas příjezdu a tlačítka Pauza a Přidat poznámku',
      heading: 'Stvořeno pro jízdu',
      paragraphs: [
        'Vyber „Motocyklová turistika“ nebo „Cestovní enduro (ADV)“, klepni na „Záznam“ a dej telefon pryč. Traceata jede dál za tvou navigací a jízdu ukazuje na zamknuté obrazovce a v Dynamic Islandu. Stačí pohled dolů a vidíš velký tachometr, kompas nebo živou mapu. Plánuješ výlet na celý den? Nakresli trasu se zastávkami a jeď podle ní odbočku po odbočce, nebo ji otevři v Apple Maps.',
      ],
      more: 'Vyrážíš na týden? <a href="/blog/multi-day-adventure/">Zaznamenej celou cestu jako jedno dobrodružství →</a>',
    },
    rideVideo: {
      alt: 'Vybrané fotky pro video z cesty, zvolené za tebe, s nápovědou Klepnutím odebereš, podržením zobrazíš',
      heading: 'Tvá jízda jako video s tvými fotkami',
      paragraphs: [
        'Doma z jízdy udělej krátký film: trasa se sama kreslí přes mapu a fotky z cesty vyskakují tam, kde byly zastávky. Traceata fotky vybere a video vytvoří v tvém iPhonu, bez nahrávání. <a href="/trip-video/">Jak fungují videa z cest →</a>',
      ],
    },
  },
};

export default copy;
