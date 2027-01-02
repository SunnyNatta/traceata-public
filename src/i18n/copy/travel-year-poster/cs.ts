import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Tvůj rok cest jako plakát ze souborů GPX | Traceata',
  description:
    'Proměň rok souborů GPX v plakát se všemi trasami, vzdáleností, stoupáním, dny na cestách a zeměmi. Zdarma, soukromě, v prohlížeči.',
  faqs: [
    {
      q: 'Nahrávají se moje soubory?',
      a: 'Ne. Nástroj čte tvé soubory GPX v prohlížeči, přímo ve tvém zařízení, a tam také kreslí plakát. Nic se nenahrává, neukládá ani nikam neposílá a po zavření stránky nic nezůstane. Nepoužívá se žádná mapová služba.',
    },
    {
      q: 'Odkud jsou hranice?',
      a: 'Z Natural Earth, volně dostupné mapové sady dat: země a v nich státy, provincie nebo kraje. Hranice jsou součástí tohoto webu a jsou zjednodušené, takže se kreslí ve tvém zařízení a stránka se žádné mapové služby na nic neptá. Regiony země se načtou, až když ji některá z tvých stop protne.',
    },
    {
      q: 'Co se počítá jako region?',
      a: 'První úroveň uvnitř země, jak ji kreslí Natural Earth: státy ve Spojených státech, provincie v Kanadě, spolkové země v Německu. Některé země jsou rozdělené jemněji, takže Spojené království ukazuje hrabství a Francie departementy. Region se počítá, když do něj padnou alespoň 3 body tvých zjednodušených stop. Když všechny tvé cesty zůstanou v jedné zemi, plakát místo země vypíše tvé regiony.',
    },
    {
      q: 'Proč v seznamu chybí země na mé trase?',
      a: 'Země se vypíše, když do ní padnou alespoň 3 body tvých zjednodušených stop, takže silnice, která se hranice jen dotkne, sousední zemi nepřidá. Zjednodušené jsou i hranice, takže velmi malá země nebo krátký úsek u pobřeží můžou chybět.',
    },
    {
      q: 'Můžu udělat plakát ze všech let?',
      a: 'Ano. V seznamu Rok zvol „Všechny roky“. Soubory bez časů se objeví jen tam, protože nástroj nepozná, do kterého roku patří.',
    },
    {
      q: 'Které aplikace umí exportovat soubory GPX?',
      a: 'Většina trackerů a cyklistických či turistických aplikací umí exportovat jízdu nebo túru jako GPX, obvykle ze stránky aktivity nebo z nabídky sdílení. Stránka o alternativě ke Stravě na tomto webu ukazuje jeden příklad, jak jízdy exportovat a přenést.',
    },
    {
      q: 'Můžu ho vytisknout?',
      a: 'Ano. Velikost Tisk je A3 na výšku ve 200 dpi (2339 × 3307 pixelů), takže se ostře vytiskne na A3 i menší formát. Čtverec a Story jsou určené ke sdílení na obrazovce.',
    },
  ],
  og: {
    title: 'Tvůj rok cest na jednom plakátu',
    description:
      'Přetáhni sem své soubory GPX a získej všechny trasy na jednom obrázku i se součty a zeměmi. Všechno se děje v prohlížeči: soubory nikdy neopustí tvé zařízení.',
  },
  tool: { name: 'Cestovatelský plakát roku od Traceata' },
  steps: [
    { title: 'Přidej soubory.', body: 'Přetáhni sem soubory GPX za rok, nebo za několik let.' },
    { title: 'Vyber rok a vzhled.', body: 'Night nebo Paper; čtverec, story nebo velikost pro tisk.' },
    { title: 'Zkontroluj čísla.', body: 'Součty, země a regiony vycházejí přímo ze souborů.' },
    { title: 'Stáhni.', body: 'PNG připravené ke sdílení nebo tisku.' },
  ],
  privacy: [
    'Tvé soubory se čtou v prohlížeči a nikdy se nenahrávají.',
    'Plakát se kreslí ve tvém zařízení. Nepoužívá se žádná mapová služba, takže se nikdo nedozví, kudy všude tvé cesty vedly.',
    'Začátek a konec každé stopy se ve výchozím stavu vynechá, aby nebylo vidět, kde bydlíš.',
  ],
  app: {
    heading: 'Příští rok si uchovej každou cestu i s fotkami',
    body: 'Traceata, naše aplikace pro iPhone, zaznamenává tvé cesty a uchovává je v telefonu s fotkami a poznámkami a dělá z nich krátká videa. Bez účtu.',
  },
  kicker: 'Bezplatný cestovatelský plakát',
  heading: 'Tvůj rok cest na jednom plakátu.',
  dek: 'Přetáhni sem své soubory GPX a získej všechny trasy na jednom obrázku, se vzdáleností, stoupáním, dny na cestách a zeměmi, kterými tvé cesty vedly. Vzniká v prohlížeči: soubory nikdy neopustí tvé zařízení.',
  toolLabel: 'Cestovatelský plakát roku',
  howToHeading: 'Jak vytvořit cestovatelský plakát',
  counted: {
    heading: 'Jak se čísla počítají',
    rows: [
      { id: 'distance' as const, body: 'Vzdálenosti mezi každými dvěma body ve všech souborech, sečtené dohromady.' },
      {
        id: 'climb' as const,
        body: 'Stoupání mezi body bez změn pod 3 metry, které jsou většinou jen šum GPS.',
      },
      {
        id: 'moving' as const,
        body: 'Od prvního bodu každého souboru po poslední, sečteno dohromady. Počítají se jen soubory, které mají časy.',
      },
      {
        id: 'days' as const,
        body: 'Různé kalendářní dny s alespoň jedním bodem, v časovém pásmu, které uvádí soubor, nebo v pásmu tvého zařízení, pokud žádné neuvádí.',
      },
      { id: 'trips' as const, body: 'Počet souborů na plakátu.' },
      {
        id: 'countries' as const,
        body: 'Země, do kterých padnou alespoň 3 body tvých zjednodušených stop, seřazené podle prvního příjezdu.',
      },
      {
        id: 'regions' as const,
        body: 'Státy, provincie nebo kraje, do kterých padnou alespoň 3 body tvých zjednodušených stop. Když každá cesta zůstane v jedné zemi, nahradí Regiony Země a plakát vypíše tvé regiony.',
      },
    ],
    note: 'Součet, který by byl 0, protože tvé soubory nemají časy nebo výšku, se na plakát nedává.',
  },
  workspace: {
    dropTitle: 'Přetáhni sem své soubory GPX',
    dropButton: 'Vybrat soubory GPX',
    dropFine: 'Tvé soubory se čtou v tomto prohlížeči. Nikdy se nenahrávají a nic se neuchovává.',
    addMore: 'Přidat další soubory',
    year: 'Rok',
    titleLabel: 'Název',
    subtitle: 'Podtitul',
    look: 'Vzhled',
    night: 'Night',
    paper: 'Paper',
    size: 'Velikost',
    square: 'Čtverec',
    story: 'Story',
    print: 'Tisk',
    units: 'Jednotky',
    kilometres: 'Kilometry',
    miles: 'Míle',
    nautical: 'Námořní míle',
    hide: 'Skrýt začátek a konec každé stopy',
    hideHint: 'Vynechá 200 m na každém konci, aby plakát neukazoval, kde bydlíš.',
    download: 'Stáhnout plakát (PNG)',
    share: 'Sdílet…',
    preview: 'Náhled plakátu',
    credit: 'Hranice zemí a regionů: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
