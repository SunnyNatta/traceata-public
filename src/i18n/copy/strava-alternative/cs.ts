// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existuje alternativa ke Stravě bez účtu?',
    a: 'Traceata zaznamenává túry, jízdy, běhy a cesty úplně bez účtu. Nemá servery ani feed: tvé cesty zůstávají v tvém iPhonu a nikdo je neuvidí, pokud je nepošleš.',
  },
  {
    q: 'Existuje alternativa ke Stravě bez sociálních funkcí?',
    a: 'Ano. Traceata nemá sledující, kudos, kluby ani žebříčky. Je to soukromý deník: každá cesta je stránka s tvou trasou, fotkami tam, kde vznikly, a tvými poznámkami.',
  },
  {
    q: 'Nahradí Traceata trénink ve Stravě?',
    a: 'Ne. Traceata ukazuje vzdálenost, čas, rychlost a převýšení, ale nemá segmenty, skóre kondice ani analýzu tréninku. Pokud trénuješ se Stravou, nech si ji na to a Traceata používej na cesty, které si chceš pamatovat.',
  },
  {
    q: 'Můžu své aktivity přenést ze Stravy do Traceata?',
    a: 'Ano. Na webu Strava můžeš exportovat jednotlivou aktivitu jako GPX, nebo si v nastavení stáhnout celý účet. Soubory importuj do Traceata z karty Cesty. Aktivity zaznamenané na Apple Watch můžou místo toho přijít rovnou z Apple Health.',
  },
  {
    q: 'Můžu z aktivity udělat video s mými fotkami?',
    a: 'Ano. Z každé cesty v Traceata může vzniknout krátké video, ve kterém se trasa sama kreslí a fotky vyskakují tam, kde vznikly. Vzniká v tvém iPhonu, bez nahrávání.',
  },
  {
    q: 'Stojí Traceata peníze?',
    a: 'Traceata si stáhneš zdarma a až 5 cest si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené cesty a plná videa. Žádné předplatné.',
  },
  {
    q: 'Je Traceata pro Android?',
    a: 'Ne. Traceata je jen pro iPhone.',
  },
];

const copy: StravaAlternativeCopy = {
  title: 'Soukromá alternativa ke Stravě: bez účtu a feedu | Traceata',
  description:
    'Chceš alternativu ke Stravě bez sociálního feedu? Traceata zaznamenává túry, jízdy a cesty a nechává je v iPhonu. Bez účtu, bez předplatného.',
  og: {
    title: 'Soukromá alternativa ke Stravě: bez účtu, bez feedu',
    description:
      'Zaznamenávej túry, jízdy a cesty jen pro sebe. Fotky na trase, videa vytvořená v iPhonu, nic se nenahrává.',
  },
  kicker: 'Alternativa ke Stravě',
  h1: 'Soukromá alternativa ke Stravě pro cesty, které si necháš pro sebe.',
  dek: 'Traceata zaznamenává tvé túry, jízdy, běhy a cesty a každou uchová jako stránku, ke které se můžeš vracet: trasu, fotky tam, kde vznikly, a tvé poznámky. Žádný účet, žádní sledující, žádný feed. Všechno zůstává v tvém iPhonu.',
  checked: 'prosinec 2026',
  strengths: [
    'Sociální síť pro sportovce: sledující, kudos, kluby a skupinové aktivity.',
    'Segmenty a žebříčky.',
    'Trénink: vývoj kondice v čase, cíle a analýzu tréninků.',
    'Trasy vytvořené na míru a offline mapy (předplatné Strava).',
    'Aktivity z mnoha hodinek a cyklopočítačů a aplikaci pro Android.',
  ],
  rows: [
    {
      label: 'Účet',
      other: 'Účet Strava; tvé aktivity a fotky uchovává Strava',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Kdo vidí tvé aktivity',
      other:
        'Všichni, sledující nebo jen ty, u každé aktivity zvlášť; viditelnost mapy může skrýt, kde začínáš a končíš',
      traceata: 'Jen ty. Nic se nesdílí, dokud to nepošleš',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other:
        'Zdraví a fitness, poloha, jméno a e-mail, kontakty, fotky a videa, nákupy, historie hledání, identifikátory, používání a diagnostika',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Data používaná ke sledování (údaje o soukromí v App Storu)',
      other: 'Nákupy a identifikátory',
      traceata: 'Žádná',
    },
    {
      label: 'Export',
      other: 'GPX po jednotlivých aktivitách, nebo celý účet, z webu Strava',
      traceata: 'GPX, KML nebo FIT z aplikace a úplná záloha do souboru, který si necháš',
    },
    {
      label: 'Cena',
      other: 'Zdarma, s předplatným Strava pro trasy, offline mapy, žebříčky segmentů a analýzu tréninku',
      traceata: '5 cest zdarma, nebo jednorázová platba',
    },
  ],
  moveSteps: [
    '<b>Vyber si oblíbené, nebo vezmi všechno.</b> Na webu Strava otevři aktivitu a v jejím menu vyber Export GPX. Pro celou historii jdi do Settings, pak My Account, a požádej o stažení svého účtu; Strava ti pošle odkaz e-mailem. Chceš se na soubor nejdřív podívat? Otevři ho v bezplatném <a href="/gpx-viewer/">prohlížeči GPX</a>.',
    '<b>Importuj do Traceata.</b> Na kartě Cesty klepni na „Importovat“ a vyber soubory, nebo je otevři z aplikace Soubory, Mail či přes AirDrop. Pokud soubor končí na .gz, nejdřív ho rozbal. Bez odemknutí si Traceata nechá 5 cest, tak začni s těmi, na kterých ti záleží. <a href="/blog/import-gpx-fit-apple-health/">Víc o importu</a>.',
    '<b>Nebo jdi rovnou do Apple Health.</b> Tréninky z Apple Watch můžou přijít ze Zdraví, úplně bez souborů. <a href="/blog/import-gpx-fit-apple-health/">Trasy z Apple Health s tvými fotkami</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Strava v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Nápověda Strava: export dat a hromadný export',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Nápověda Strava: nastavení soukromí aktivit',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Nápověda Strava: viditelnost mapy',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Předplatné Strava',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: 'Stránka cesty čtená jako deník: kapitola se dvěma lidmi se zdviženýma rukama na solné pláni a dalších 14 fotek',
      heading: 'Deník, ne feed',
      paragraphs: [
        'Strava je postavená na sdílení. Traceata je postavená na vzpomínání. Každá cesta je stránka, ke které se můžeš vrátit i po letech: trasa na mapě, fotky z cesty umístěné tam, kde vznikly, tvé poznámky a den zastávku po zastávce. Nikdo jiný ji nevidí a nezaznamenáváš pro žádné publikum.',
        'Plánuješ další? <a href="/hiking-time-calculator/">Odhadni čas túry</a> v prohlížeči, zdarma a bez účtu.',
      ],
      more: '<a href="/private-trip-journal/">Co v Traceata znamená soukromí →</a>',
    },
    video: {
      alt: 'Vybrané fotky pro video z cesty, zvolené za tebe, s nápovědou Klepnutím odebereš, podržením zobrazíš',
      heading: 'Tvá cesta jako video, vytvořené v telefonu',
      paragraphs: [
        'Udělej z túry nebo jízdy krátký film: trasa se sama kreslí přes mapu a fotky vyskakují tam, kde vznikly. Traceata fotky vybere a video vytvoří v tvém iPhonu. Sdílej ho, jestli chceš; nic se nenahrává, dokud to neuděláš. <a href="/trip-video/">Jak fungují videa z cest →</a>',
      ],
    },
  },
};

export default copy;
