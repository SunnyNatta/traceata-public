import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Prohlížeč historie polohy Google, soukromě | Traceata',
  description:
    'Otevři export Google Maps Timeline v prohlížeči: teplotní mapa, cesty, místa a země podle roků. Tvá historie polohy se nikdy nenahrává.',
  faqs: [
    {
      q: 'Nahrává se moje historie polohy?',
      a: 'Ne. Prohlížeč čte tvůj soubor v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a zavřením stránky se smaže. Jediné, co opustí tvé zařízení, je požadavek na mapové dlaždice, a to až po klepnutí na „Zobrazit na mapě“.',
    },
    {
      q: 'Jak exportovat Google Maps Timeline?',
      a: 'Google to vysvětluje na své vlastní stránce nápovědy. Postup se liší podle telefonu a verze aplikace, proto se řiď stránkou Googlu, ne její kopií tady.',
      link: { href: GOOGLE_HELP, label: 'Správa časové osy v Mapách Google (Nápověda Map Google)' },
    },
    {
      q: 'Jaké soubory umí otevřít?',
      a: 'Exporty Timeline z aplikace Mapy Google v obou podobách, které aplikace zapisuje (objekt se semanticSegments nebo seznam segmentů), a starší Records.json z Google Takeout. Jiné soubory JSON odmítne se zprávou.',
    },
    {
      q: 'Proč některé cesty chybí?',
      a: 'Cesta potřebuje alespoň jednu noc víc než 100 km od místa, kde bydlíš, a prohlížeč to určuje podle polohy ve 3 hodiny ráno. Pokud má export mezery nebo noc proběhla blíž než 100 km, žádná cesta se nevypíše.',
    },
    {
      q: 'Můj soubor je obrovský. Otevře se?',
      a: 'Otevřít jdou soubory až do 512 MB. Počítač to zvládá lépe než telefon: celý soubor se musí vejít do paměti prohlížeče. Pokud prohlížeči paměť dojde, stránka to oznámí.',
    },
    {
      q: 'Můžu cestu přenést do aplikace Traceata?',
      a: 'Ano. U cesty nebo dne klepni na „Uložit jako GPX“ a soubor pak importuj do aplikace Traceata, která GPX čte.',
    },
  ],
  og: {
    title: 'Prohlédni si historii polohy a nikomu ji nesvěřuj',
    description:
      'Otevři soubor Timeline exportovaný z Map Google a podívej se, kudy všude vedly tvé cesty, rok po roku. Čte se v prohlížeči a nikdy neopustí tvé zařízení.',
  },
  tool: { name: 'Prohlížeč historie polohy od Traceata' },
  steps: [
    {
      title: 'Exportuj svou Timeline.',
      body: `V aplikaci Mapy Google najdi možnost exportovat data časové osy (Timeline), nebo použij starší export z Google Takeout. Viz <a href="${GOOGLE_HELP}" rel="noopener">stránka nápovědy Googlu</a>.`,
    },
    { title: 'Otevři soubor tady.', body: 'Přetáhni ho na stránku, nebo ho vyber. Čte se ve tvém zařízení.' },
    { title: 'Vyber rok.', body: 'Uvidíš teplotní mapu, své cesty, místa a země.' },
    { title: 'Ulož cestu jako GPX.', body: 'Otevři ji v prohlížeči GPX nebo ji importuj do aplikace Traceata.' },
  ],
  privacy: [
    'Tvá historie polohy se čte v prohlížeči. Nikdy se nenahrává, neukládá ani nikam neposílá a zavřením stránky se smaže.',
    'Místo, kde bydlíš, se určí ve tvém zařízení, aby šlo najít tvé cesty. Nikdy se nezobrazuje a v uložených souborech GPX chybí.',
    'Mapa je vypnutá, dokud ji neotevřeš. Pak tvůj prohlížeč načte mapové dlaždice z OpenFreeMap pro oblasti, na které se díváš; server dlaždic vidí tyto oblasti, nikdy ale tvůj soubor.',
  ],
  app: {
    heading: 'Uchovej si cesty, ne každý svůj krok',
    body: 'Traceata, naše aplikace pro iPhone, zaznamenává cesty, které si vybereš, i s fotkami a poznámkami, a uchovává je v telefonu. Importuje soubory GPX, takže cesta uložená tady do ní může rovnou. <a href="/google-maps-timeline-alternative/">Porovnej ji s Google Maps Timeline</a>.',
  },
  kicker: 'Bezplatný prohlížeč historie polohy',
  heading: 'Prohlédni si historii polohy a nikomu ji nesvěřuj.',
  dek: 'Otevři soubor Timeline exportovaný z Map Google a podívej se, kudy všude vedly tvé kroky, rok po roku, i s cestami, místy a zeměmi. Soubor se čte tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Prohlížeč historie polohy',
  howToHeading: 'Jak zobrazit Google Maps Timeline',
  workspace: {
    dropTitle: 'Přetáhni sem soubor s historií polohy',
    dropButton: 'Vybrat soubor',
    dropFine:
      'Tvá historie polohy se čte v tomto prohlížeči. Nikdy se nenahrává a nic se neuchovává, ani po opětovném načtení.',
    again: 'Otevřít jiný soubor',
    units: 'Jednotky',
    kilometres: 'Kilometry',
    miles: 'Míle',
    nautical: 'Námořní míle',
    year: 'Rok',
    month: 'Měsíc',
    stats: {
      distance: 'Ujetá vzdálenost',
      places: 'Navštívená místa',
      countries: 'Země',
      days: 'Zaznamenané dny',
    },
    ways: 'Způsoby pohybu',
    waysEmpty: 'V tomto období nejsou žádné přesuny se vzdáleností.',
    waysCaption: 'Vzdálenost podle způsobu pohybu',
    wayColumn: 'Způsob pohybu',
    distanceColumn: 'Vzdálenost',
    shareColumn: 'Podíl',
    countries: 'Země',
    countriesEmpty: 'V tomto období se nenašly žádné země.',
    map: 'Mapa',
    mapShow: 'Zobrazit na mapě',
    mapHint:
      'Načte mapové dlaždice z OpenFreeMap pro oblasti, na které se díváš. Server dlaždic vidí tyto oblasti, nikdy ale tvůj soubor.',
    mapLabel: 'Mapa tvé historie polohy',
    mapUnavailable: 'Tento prohlížeč neumí mapu vykreslit. Čísla výše fungují dál.',
    fit: 'Zobrazit vše',
    trips: 'Cesty',
    tripsHint:
      'Cesta je řada nocí strávených víc než 100 km od místa, kde bydlíš. To se určí v tomto zařízení a nikdy se nezobrazuje.',
    tripsEmpty: 'V tomto období se nenašly žádné cesty.',
    day: 'Den',
    pickDay: 'Vyber den',
    dayEmpty: 'V tento den se nic nezaznamenalo.',
    hide: 'Skrýt okolí domova',
    hideHint:
      'Z uložených souborů GPX vynechá vše do 500 m od místa, kde bydlíš. To se nikdy nezobrazuje ani nezapisuje.',
  },
};

export default copy;
