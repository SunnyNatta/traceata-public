import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Kalkulačka času túry: míle nebo km, se stoupáním | Traceata',
  description:
    'Jak dlouho trvá ujít 5 mil? Po rovině asi 1 h 37 min, s 1 000 ft stoupání 2 h 7 min. Spočítej si túru podle vzdálenosti, stoupání a tempa.',
  faqs: [
    {
      q: 'Jak dlouho trvá ujít 5 mil?',
      a: 'Po rovině průměrným tempem asi 1 h 37 min a s 1 000 ft stoupání asi 2 h 7 min, podle Naismithova pravidla a bez přestávek. Nerovný terén, těžký batoh nebo skupina to prodlouží.',
    },
    {
      q: 'Jaké je průměrné turistické tempo?',
      a: 'Naismithovo pravidlo počítá s 5 km/h, tedy 3,1 mph, po rovině. To je 12:00 na kilometr nebo 19:19 na míli, než přidáš čas na stoupání a přestávky.',
      link: { href: '/pace-speed-converter/', label: 'Převeď své turistické tempo na km/h nebo mph' },
    },
    {
      q: 'Co je Naismithovo pravidlo?',
      a: 'Orientační pravidlo z roku 1892: na každých 5 km po rovině počítej hodinu a na každých 600 m stoupání přidej další hodinu. Langmuir později doplnil korekce pro cestu dolů: mírný sestup trochu času ušetří, prudký nějaký čas stojí.',
    },
    {
      q: 'Co je přesnější, Naismith, nebo Tobler?',
      a: 'Každý počítá jinak, takže se oba časy liší. Naismithovi stačí vzdálenost a celkové stoupání. Tobler určí rychlost pro každý sklon, takže se s GPX drží skutečných výstupů a sestupů trasy a na dlouhé, členité stezce bývá z obou blíž pravdě. Ber oba jako odhady.',
    },
    {
      q: 'Jak spočítat stoupání z mapy?',
      a: 'Sečti každý úsek do kopce na své trase, ne jen rozdíl mezi startem a nejvyšším bodem. Na mapě počítej každou vrstevnici, kterou cestou nahoru překročíš. Trasa, která se celý den vlní nahoru a dolů, má mnohem víc stoupání, než napovídá její nejvyšší a nejnižší bod.',
    },
    {
      q: 'Proč GPX ukazuje jiné stoupání než moje mapa?',
      a: 'Výška z GPS je zašuměná a záznam sčítá každé drobné zakolísání jako stoupání. Stejně jako prohlížeč GPX kalkulačka přehlíží kroky menší než 3 m, ale soubor může i tak ukazovat víc nebo míň než mapa. Porovnej ho s mapou, a pokud víc věříš vlastnímu číslu, zadej ho.',
    },
    {
      q: 'Funguje to i pro trailový běh?',
      a: 'Ne. Obě pravidla jsou pro chůzi. Běžec urazí stejný terén mnohem rychleji a stoupání ho zpomaluje jinak, takže by tyto časy byly příliš dlouhé.',
    },
    {
      q: 'Nahrává se moje GPX?',
      a: 'Ne. Soubor se čte v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a zavřením stránky se smaže.',
    },
  ],
  og: {
    title: 'Jak dlouho bude tahle túra trvat?',
    description:
      'Zadej vzdálenost a stoupání, nebo přetáhni GPX trasy, a uvidíš čas chůze včetně přestávek a kdy budeš zpátky.',
  },
  toolName: 'Kalkulačka času túry od Traceata',
  steps: [
    {
      title: 'Naismithovo pravidlo.',
      body: '5 km za hodinu po rovině a k tomu hodina na každých 600 m stoupání.',
    },
    { title: 'Langmuirovy korekce.', body: 'Mírné sestupy jsou o něco rychlejší, prudké pomalejší.' },
    {
      title: 'Toblerova funkce.',
      body: 'Rychlost chůze pro každý sklon, nejrychlejší v mírném klesání.',
    },
    { title: 'Tvé tempo a přestávky.', body: 'Přizpůsob výpočet tomu, jak chodíš a jak často zastavuješ.' },
  ],
  privacy: [
    'Kalkulačka běží v tvém prohlížeči. Soubor GPX, který sem přetáhneš, se čte ve tvém zařízení a nikdy se nenahrává.',
  ],
  app: {
    heading: 'Uchovej si túru, nejen plán',
    body: 'Traceata, naše aplikace pro iPhone, zaznamená tvou túru v telefonu se vzdáleností, časem a stoupáním a umístí na trasu tvé fotky. Bez účtu.',
  },
  kicker: 'Bezplatná kalkulačka času túry',
  heading: 'Kalkulačka času túry: jak dlouho bude trvat?',
  dek: 'Zadej vzdálenost v mílích nebo kilometrech a stoupání, nebo přetáhni GPX trasy, a uvidíš čas chůze včetně přestávek a kdy budeš zpátky.',
  toolLabel: 'Kalkulačka času túry',
  howToHeading: 'Jak se čas túry počítá',
  tables: {
    miles: {
      heading: 'Jak dlouho trvá ujít 2 až 12 mil?',
      caption: 'Čas chůze podle Naismitha v mílích a stopách, průměrné tempo, bez přestávek',
      climb: '{n} ft stoupání',
    },
    km: {
      heading: 'Časy podle Naismitha v kilometrech',
      caption: 'Čas chůze podle Naismitha, průměrné tempo, bez přestávek',
      climb: '{n} m stoupání',
      note: '1 km = 0,62 mi, 100 m = 328 ft.',
    },
    distance: 'Vzdálenost',
  },
  tool: {
    noScript: 'Kalkulačka potřebuje JavaScript. Tabulky níže ukazují časy podle Naismitha pro běžné túry.',
    formLabel: 'Tvá túra',
    hikeHeading: 'Tvá túra',
    distance: 'Vzdálenost',
    climb: 'Celkové stoupání',
    descent: 'Celkové klesání',
    descentHint: 'Stejné jako stoupání, pokud ho nezměníš (většina túr končí tam, kde začala).',
    steepness: {
      label: 'Sklon cesty dolů',
      gentle: 'Mírný (5–12°)',
      steep: 'Prudký (přes 12°)',
      mixed: 'Smíšený',
    },
    gpxHeading: 'Nebo použij soubor GPX',
    dropTitle: 'Přetáhni sem GPX trasy',
    paceHeading: 'Tempo a odpočinek',
    pace: {
      label: 'Tempo',
      relaxed: 'Pohodové',
      average: 'Průměrné',
      fit: 'Svižné',
      hint: 'Průměrné je Naismithových 5 km/h po rovině.',
    },
    breaks: {
      label: 'Přestávky',
      none: 'Žádné',
      every: '{n} min každou hodinu',
    },
    lunch: {
      label: 'Přestávka na oběd',
      none: 'Žádná',
      minutes: '{n} min',
    },
    start: 'Čas startu',
    resultsHeading: 'Tvůj čas',
    methods: {
      naismith: { name: 'Naismithovo pravidlo', note: 's Langmuirovými korekcemi' },
      tobler: { name: 'Toblerova funkce', note: 'sklon po sklonu' },
    },
    rows: { moving: 'Čas v pohybu', total: 'S přestávkami', back: 'Návrat do' },
    caveat:
      'Odhady pro zdatného dospělého na dobré cestě. Nerovný terén, sníh, horko, těžké batohy a skupiny to prodlouží. Před odchodem zkontroluj počasí a denní světlo.',
    daylight: 'Zkontrolovat denní světlo',
  },
};

export default copy;
