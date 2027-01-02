import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Kalkulačka dojezdu motorky na nádrž | Traceata',
  description:
    'Kam až tě nádrž dovede? Spočítej dojezd své motorky a kde tankovat na trase GPX. Litry, galony, mpg i L/100 km.',
  faqs: [
    {
      q: 'Jakou rezervu si nechat?',
      a: 'Záleží na zemi, kde jezdíš. V hustě osídlené krajině stačí malá rezerva, protože benzinka nikdy není daleko. V liduprázdné krajině, v alpských vysokých průsmycích nebo na dlouhém pobřeží bez trajektů si nech víc: výchozí hodnota je tady 15 % a mnoho motorkářů si rezervu drží pro nouzi a plánuje natankovat dřív, než na ni sáhne.',
    },
    {
      q: 'Jak zjistit skutečnou spotřebu?',
      a: 'Natankuj plnou nádrž, jeď a pak ji zase dotankuj do plna. Natankované litry vyděl ujetou vzdáleností a vynásob 100, tím dostaneš L/100 km. Dělej to několik nádrží a na takových silnicích, po jakých chceš jezdit, protože město, dálnice a hory se liší.',
    },
    {
      q: 'Proč mám menší dojezd, než uvádí návod?',
      a: 'Výrobci měří spotřebu při stálé, mírné rychlosti, s lehkým jezdcem a bez zavazadel. Rychlost, protivítr, spolujezdec, zavazadla, chladné počasí i stoupání spotřebu zvyšují. Přidej v kalkulačce rezervu na ostrou jízdu a uvidíš, co to udělá.',
    },
    {
      q: 'Ví, kde jsou čerpací stanice?',
      a: 'Ne. Vypočítá bod na trase, kde nádrž klesne na rezervu, a doporučí natankovat na poslední stanici před ním. Stanice si ověř v mapě, a kde je další daleko, naplánuj si tankování dřív.',
    },
    {
      q: 'Nahrává se moje GPX?',
      a: 'Ne. Soubor se čte v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a zavřením stránky se smaže.',
    },
    {
      q: 'Funguje to i pro auta a dodávky?',
      a: 'Ano. Výpočet je stejný: využitelné palivo dělené spotřebou. Stránka je psaná pro motorkáře, ale čísla platí pro každé vozidlo s nádrží mezi 1 a 60 litry.',
    },
  ],
  og: {
    title: 'Kam až tě tahle nádrž dovede?',
    description:
      'Zadej nádrž, spotřebu a rezervu a uvidíš dojezd, a přetáhni GPX své trasy a uvidíš, kde musíš tankovat.',
  },
  toolName: 'Kalkulačka dojezdu od Traceata',
  steps: [
    { title: 'Využitelné palivo.', body: 'Nádrž minus rezerva, kterou si necháváš.' },
    { title: 'Skutečná spotřeba.', body: 'Tvůj průměr plus rezerva na ostrou jízdu.' },
    { title: 'Dojezd.', body: 'Využitelné palivo dělené spotřebou.' },
    { title: 'Tankovací zastávky.', body: 'Místa na trase, kde nádrž klesne na rezervu.' },
  ],
  privacy: [
    'Kalkulačka běží v tvém prohlížeči. GPX, které sem přetáhneš, se čte ve tvém zařízení a nikdy se nenahrává. Mapa načítá dlaždice z OpenFreeMap; server dlaždic vidí oblast, nikdy ale soubor s tvou trasou.',
  ],
  app: {
    heading: 'Projeď ji a pak si ji uchovej',
    body: 'Traceata, naše aplikace pro iPhone, zaznamenává tvé jízdy v telefonu s rychlostí, vzdáleností a fotkami na trase a dělá z nich krátká videa. Bez účtu.',
  },
  kicker: 'Bezplatná kalkulačka dojezdu',
  heading: 'Kam až tě tahle nádrž dovede?',
  dek: 'Zadej nádrž, spotřebu a rezervu a uvidíš dojezd, a přetáhni GPX své trasy a uvidíš, kde musíš tankovat.',
  toolLabel: 'Kalkulačka dojezdu',
  howToHeading: 'Jak se dojezd počítá',
  table: {
    heading: 'Dojezd pro běžné nádrže',
    caption: 'Dojezd na plnou nádrž s rezervou {pct} %, zaokrouhleno na 5 km',
    tank: 'Nádrž',
    note: '1 US gal = 3,79 L, 1 UK gal = 4,55 L, 100 km = 62 mi.',
  },
  tool: {
    noScript: 'Kalkulačka potřebuje JavaScript. Tabulka níže ukazuje dojezd běžných nádrží a spotřeb.',
    formLabel: 'Tvá motorka a tvá trasa',
    bikeHeading: 'Tvá motorka',
    tank: 'Objem nádrže',
    consumption: 'Spotřeba',
    reserveMode: { legend: 'Rezerva', percent: 'Procenta', amount: 'Množství' },
    reserve: 'Rezerva v nádrži',
    reserveHint: 'Co si v nádrži necháváš jako bezpečnostní rezervu. Mnoho motorkářů si rezervu drží pro nouzi.',
    margin: {
      label: 'Přirážka na ostrou jízdu',
      none: 'Žádná',
      more: '+{n} % spotřeby',
      hint: 'Rychlá jízda, protivítr, spolujezdec, zavazadla nebo hory spotřebují víc paliva.',
    },
    distanceUnit: { label: 'Vzdálenosti v', km: 'Kilometrech', mi: 'Mílích' },
    routeHeading: 'Tvá trasa (nepovinné)',
    route: 'Délka trasy',
    routeHint: 'Nech prázdné a uvidíš jen svůj dojezd.',
    dropTitle: 'Přetáhni sem GPX své trasy',
    start: {
      label: 'Na startu',
      full: 'Plná nádrž',
      threeQuarters: '3/4 nádrže',
      half: '1/2 nádrže',
      quarter: '1/4 nádrže',
    },
    resultsHeading: 'Tvůj dojezd',
    rows: { full: 'Dojezd na plnou nádrž', usable: 'Dojezd do rezervy' },
    noRoute: 'Přidej délku trasy nebo GPX a naplánuj si tankování.',
    routeResultsHeading: 'Tvá trasa',
    stops: 'Tankovací zastávky',
    tripFuel: 'Palivo na cestu',
    fillHeading: 'Natankuj nejpozději do',
    fillNote: 'Natankuj na poslední stanici před každým bodem. Tato kalkulačka neví, kde stanice jsou.',
    caveat:
      'Odhady z čísel, která zadáš. Skutečná spotřeba se mění s rychlostí, větrem, zatížením a silnicí, takže si nech rezervu a ověř si, kde je další stanice.',
    map: {
      label: 'Tvá trasa s body, do kterých je třeba natankovat',
      unavailable: 'Mapu nejde v tomto prohlížeči zobrazit. V seznamu výše je každý bod.',
    },
  },
};

export default copy;
