// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existuje alternativa ke Scenic bez účtu?',
    a: 'Traceata zaznamenává tvé jízdy na motorce úplně bez účtu. Nemá servery, takže tvé jízdy, fotky a trasy zůstávají v tvém iPhonu.',
  },
  {
    q: 'Můžu importovat a exportovat GPX bez předplatného?',
    a: 'Ano. V Traceata je import souborů GPX, KML a FIT i export jízd jako GPX, KML nebo FIT zdarma. Scenic uvádí import a export GPX jako funkce Scenic Premium.',
  },
  {
    q: 'Můžu své jízdy a trasy přenést ze Scenic do Traceata?',
    a: 'Ano, jako soubory GPX. Exportuj je ze Scenic, což vyžaduje Scenic Premium, a pak jízdy importuj do Traceata z karty Cesty. Naplánovaná trasa může přijít jako plán, připravený k navigaci.',
  },
  {
    q: 'Najde Traceata klikaté silnice jako Scenic?',
    a: 'Ne. Traceata sestaví trasu mezi zastávkami, které zadáš, pomocí Apple Maps a během záznamu podle ní můžeš jet odbočku po odbočce. Nemá plánování klikatých ani malebných tras a nemá veřejnou databázi tras. Scenic umí obojí.',
  },
  {
    q: 'Můžu z jízdy udělat video?',
    a: 'Ano. Z každé jízdy může vzniknout krátké video, ve kterém se trasa sama kreslí a fotky vyskakují tam, kde vznikly, a to přímo v iPhonu. Bezplatné video je na výšku, 15 sekund a v 1080p; odemknutí přidá další formáty, až 60 sekund a 4K.',
  },
  {
    q: 'Zaznamenává dál za mou navigací?',
    a: 'Ano. Klepni na „Záznam“ a dej telefon pryč. Traceata zaznamenává dál na pozadí, i když je na obrazovce jiná aplikace, a ukazuje jízdu na zamknuté obrazovce a v Dynamic Islandu.',
  },
  {
    q: 'Stojí Traceata peníze?',
    a: 'Až 5 jízd a 5 naplánovaných tras si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené jízdy a trasy a plná videa. Žádné předplatné.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternativa ke Scenic: soukromý deník jízd bez účtu | Traceata',
  description:
    'Hledáš alternativu ke Scenic? Traceata zaznamenává tvé jízdy na motorce v iPhonu, s importem a exportem GPX zdarma a videi z jízd. Bez účtu.',
  og: {
    title: 'Soukromá alternativa ke Scenic: tvé jízdy uložené v iPhonu',
    description:
      'Zaznamenávej jízdy bez účtu. Import a export GPX zdarma a videa z jízd s tvými fotkami, vytvořená v iPhonu.',
  },
  kicker: 'Alternativa ke Scenic',
  h1: 'Soukromá alternativa ke Scenic pro deník tvých jízd.',
  dek: 'Traceata zaznamenává tvé jízdy na motorce a každou uchová jako stránku, ke které se můžeš vracet: trasu, fotky tam, kde vznikly, a čísla. Žádný účet, import a export GPX zdarma a všechno zůstává v tvém iPhonu.',
  checked: 'prosinec 2026',
  strengths: [
    'Generování klikatých a malebných tras a náhodných okruhů (Scenic Premium).',
    'Databázi veřejných tras, které sdílejí ostatní jezdci.',
    'Offline mapy, upozornění na radary a uzavírky a nehody na silnicích (Scenic Premium).',
    'Apple CarPlay a aplikaci pro Android.',
  ],
  rows: [
    {
      label: 'Účet',
      other: 'Účet Scenic vytvořený v aplikaci; tvá data jsou uložená v databázi Scenic',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other: 'Přesná poloha, e-mail, tvůj obsah, ID uživatele a údaje o používání',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Data používaná ke sledování (údaje o soukromí v App Storu)',
      other: 'Identifikátory',
      traceata: 'Žádná',
    },
    {
      label: 'Import a export GPX',
      other: 'Scenic Premium',
      traceata: 'Zdarma: GPX, KML a FIT',
    },
    {
      label: 'Jízda podle naplánované trasy',
      other: 'Sledování čáry zdarma; navigace odbočku po odbočce se Scenic Premium',
      traceata: 'Odbočku po odbočce; 5 naplánovaných tras zdarma',
    },
    {
      label: 'Tvé fotky',
      other: 'Fotky přidáváš během jízdy',
      traceata: 'Fotky z knihovny se na trasu dostanou samy a může z nich vzniknout video z jízdy',
    },
    {
      label: 'Cena',
      other: 'Zdarma, s předplatným Scenic Premium',
      traceata: '5 jízd zdarma, nebo jednorázová platba',
    },
  ],
  moveSteps: [
    '<b>Exportuj ze Scenic.</b> Exportuj zaznamenané jízdy a naplánované trasy jako GPX. Stránka Scenic Premium uvádí export jako funkci Scenic Premium.',
    '<b>Importuj své jízdy.</b> V Traceata klepni na kartě Cesty na „Importovat“ a vyber soubory, nebo je otevři z aplikace Soubory, Mail či přes AirDrop. Z každé jízdy se stane cesta a fotky pořízené během ní se k ní přidají na mapě. <a href="/blog/import-gpx-fit-apple-health/">Víc o importu</a>.',
    '<b>Vezmi s sebou i trasy.</b> Na kartě Plány vyber „Importovat trasu“. Při další jízdě podle ní můžeš jet odbočku po odbočce.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: bezplatné a prémiové funkce',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Zásady ochrany soukromí Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Přihlášení do webové aplikace Scenic („Create one in the Scenic mobile app“)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Záznam v noci: 3D mapa s pruhem odbočky, čas příjezdu a tlačítka Pauza a Přidat poznámku',
      heading: 'Stvořeno pro jízdu',
      paragraphs: [
        'Vyber „Motocyklová turistika“ nebo „Cestovní enduro (ADV)“, klepni na „Záznam“ a dej telefon pryč. Traceata jede dál za tvou navigací a jízdu ukazuje na zamknuté obrazovce a v Dynamic Islandu. Výlet na celý den naplánuješ zadáním zastávek: Traceata sestaví silniční trasu pomocí Apple Maps a jakmile je sestavená, navigace funguje i offline.',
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
