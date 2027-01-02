import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Kalkulačka východu, západu slunce a světla | Traceata',
  description:
    'Východ a západ slunce, soumrak a zlatá hodinka pro jakékoli místo a datum a jestli budeš zpátky před setměním. Počítá se ve tvém zařízení.',
  faqs: [
    {
      q: 'Co je občanský soumrak?',
      a: 'Doba těsně před východem a těsně po západu slunce, kdy je slunce méně než 6° pod obzorem. Je dost světla na chůzi nebo jízdu bez čelovky. Jeho začátku říkáme „první světlo“ a konci „poslední světlo“ a právě poslední světlo používá kontrola „zpátky před setměním“.',
    },
    {
      q: 'Jaký je rozdíl mezi zlatou a modrou hodinkou?',
      a: 'Zlatá hodinka je, když je slunce nízko, mezi 4° pod a 6° nad obzorem, a světlo je teplé a měkké. Modrá hodinka přichází ráno těsně před ní a večer těsně po ní, se sluncem mezi 6° a 4° pod obzorem, kdy obloha zmodrá do syta.',
    },
    {
      q: 'Proč musím vybrat časové pásmo?',
      a: 'Prohlížeč nepozná časové pásmo místa z jeho souřadnic bez velké mapy hranic pásem, kterou tato stránka nemá. Proto ukazuje časy v pásmu, které zvolíš: ve výchozím stavu v pásmu tvého zařízení, v jakémkoli pásmu ze seznamu nebo v posunu, který uvádí soubor GPX. Vyber pásmo místa, kam se chystáš. Pokud se pásmo zdá od místa daleko, stránka se zeptá.',
    },
    {
      q: 'Jak přesné jsou časy?',
      a: 'Do minuty od NOAA Solar Calculator až do 65° severní nebo jižní šířky a asi do pěti minut až do 72°, kde lom světla u obzoru dělá přesný okamžik nejistým. Platí pro rovný, volný obzor: hory a údolí nízké slunce zakrývají, takže v údolí slunce zapadá dřív a poslední světlo přijde dřív, než je uvedeno.',
    },
    {
      q: 'Posílá se moje poloha někam?',
      a: 'Ne. Časy se počítají v prohlížeči a žádná služba se nepoužívá. Když klepneš na „Použít moji polohu“, prohlížeč ji přečte a nechá ve tvém zařízení; když klepneš na „Vybrat na mapě“, prohlížeč načte mapové dlaždice z OpenFreeMap, které vidí oblast, na kterou se díváš, ale ne tvé souřadnice. Nic se neukládá.',
    },
    {
      q: 'Co se děje u pólů?',
      a: 'V létě může slunce zůstat nad obzorem celý den (půlnoční slunce) a v zimě celý den pod ním (polární noc). Stránka to pak uvede, ukáže délku dne 24 h nebo 0 h a i tak zobrazí soumrak, pokud nastane. U každého času, který nenastane, stojí „Tento den nenastává“.',
    },
  ],
  og: {
    title: 'Budeš zpátky před setměním?',
    description:
      'Vyber místo a datum a uvidíš východ a západ slunce, soumrak a zlatou hodinku, pak porovnej svůj plán s posledním světlem.',
  },
  toolName: 'Kalkulačka denního světla od Traceata',
  steps: [
    {
      title: 'Zvol místo.',
      body: 'Zadej souřadnice, vyber ho na mapě, použij svou polohu nebo přetáhni GPX.',
    },
    {
      title: 'Zvol datum a časové pásmo.',
      body: 'Časy se ukazují ve zvoleném pásmu: v pásmu místa, kam se chystáš.',
    },
    {
      title: 'Přečti si světlo.',
      body: 'Poslední světlo je konec občanského soumraku: potom už potřebuješ čelovku.',
    },
    { title: 'Zkontroluj svůj plán.', body: 'Zadej čas startu a jak dlouho budeš venku.' },
  ],
  privacy: [
    'Časy slunce se počítají v prohlížeči; žádná služba se nepoužívá. Tvá poloha, pokud ji sdílíš, zůstane ve tvém zařízení. Mapa je vypnutá, dokud ji neotevřeš; pak prohlížeč načte dlaždice z OpenFreeMap.',
  ],
  app: {
    heading: 'Uchovej si naplánovaný den',
    body: 'Traceata, naše aplikace pro iPhone, zaznamená tvou cestu v telefonu s trasou, časy a fotkami a uchová ji tam. Bez účtu.',
  },
  kicker: 'Bezplatná kalkulačka denního světla',
  heading: 'Budeš zpátky před setměním?',
  dek: 'Vyber místo a datum a uvidíš východ a západ slunce, soumrak a zlatou hodinku, pak porovnej svůj plán s posledním světlem. Vše se počítá ve tvém zařízení.',
  toolLabel: 'Kalkulačka denního světla',
  howToHeading: 'Jak plánovat podle denního světla',
  table: {
    heading: 'Jak dlouhý je den během roku',
    label: 'Délka dne podle měsíce a zeměpisné šířky',
    caption: 'Délka dne 21. každého měsíce, severní polokoule. Na jihu prohoď měsíce: červen ↔ prosinec.',
    month: 'Měsíc',
    latitude: '{n}° s. š.',
    note: 'Vypočteno pro 21. den v měsíci na nultém poledníku.',
    hiking: 'Spočítej, jak dlouho túra potrvá',
  },
  tool: {
    noScript:
      'Kalkulačka potřebuje JavaScript. Tabulka níže ukazuje, jak dlouhý je den během roku v několika zeměpisných šířkách.',
    formLabel: 'Místo, den a časové pásmo',
    placeHeading: 'Místo',
    lat: {
      label: 'Zeměpisná šířka',
      placeholder: 'např. 48,8584 N',
      hint: 'Stupně severní nebo jižní šířky, od -90 do 90.',
    },
    lon: {
      label: 'Zeměpisná délka',
      placeholder: 'např. 2,2945 E',
      hint: 'Stupně východní nebo západní délky, od -180 do 180.',
    },
    useLocation: 'Použít moji polohu',
    pickOnMap: 'Vybrat na mapě',
    mapTiles: 'Načte mapové dlaždice z OpenFreeMap.',
    dropTitle: 'Přetáhni sem GPX a použij jeho start',
    dayHeading: 'Den a časové pásmo',
    date: 'Datum',
    zone: 'Časové pásmo',
    zoneHint: 'Časy se ukazují v tomto pásmu. Vyber pásmo místa, kam se chystáš.',
    resultsHeading: 'Denní světlo',
    rows: {
      civil: 'Občanský soumrak',
      sunrise: 'Východ slunce',
      sunset: 'Západ slunce',
      length: 'Délka dne',
      noon: 'Pravé poledne',
      golden: 'Zlatá hodinka',
      blue: 'Modrá hodinka',
      nautical: 'Nautický soumrak (12° pod obzorem)',
      astronomical: 'Astronomický soumrak (18° pod obzorem)',
    },
    civilNote: 'Občanský soumrak je, když je slunce až 6° pod obzorem: dost světla na chůzi bez čelovky.',
    moreTwilight: 'Další časy soumraku',
    backHeading: 'Budu zpátky před setměním?',
    start: 'Čas startu',
    duration: { label: 'Doba trvání', placeholder: 'např. 5:30', hint: 'Hodiny a minuty, třeba 5:30.' },
    hiking: 'Spočítej čas své túry',
    year: {
      heading: 'Východ a západ slunce během roku',
      date: 'Datum',
      sunrise: 'Východ slunce',
      sunset: 'Západ slunce',
      length: 'Délka dne',
    },
    map: {
      label: 'Vyber místo na mapě',
      note: 'Klepnutím do mapy zvolíš místo. Pole výše fungují s klávesnicí.',
      done: 'Hotovo',
      mapLabel: 'Mapa pro výběr místa',
      unavailable: 'Mapu nejde v tomto prohlížeči zobrazit. Zadej místo toho souřadnice.',
    },
  },
};

export default copy;
