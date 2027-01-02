import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Bezplatný prohlížeč a editor GPX, bez nahrávání | Traceata',
  description:
    'Zobraz soubor GPX na mapě i se statistikami, ořízni ho, skryj svůj domov nebo ho spoj s dalšími soubory. Zdarma a nic se nenahrává.',

  faqs: [
    {
      q: 'Nahrává se můj soubor GPX někam?',
      a: 'Ne. Soubor čte tvůj prohlížeč přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a po zavření stránky z něj nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Stojí to něco, nebo potřebuji účet?',
      a: 'Ne. Prohlížeč GPX je zdarma, nepotřebuje účet a nemá žádný limit, kolik souborů otevřeš. Další soubor jednoduše nahradí ten, který je zrovna na obrazovce.',
    },
    {
      q: 'Funguje to na iPhonu?',
      a: 'Ano. Klepni na „Vybrat soubor GPX“ a vyber ho v aplikaci Soubory, na iCloud Drive nebo ve složce, kam se uložil z Mailu nebo přes AirDrop. Mapou pohybuj dvěma prsty, takže jedním prstem můžeš dál posouvat stránku.',
    },
    {
      q: 'Proč je stoupání nižší než v jiné aplikaci?',
      a: 'Každá aplikace vyhlazuje výšku jinak. Tento prohlížeč počítá stoupání a klesání stejně jako aplikace Traceata: sčítá změny mezi body a přehlíží každou změnu menší než 3 metry, čímž odfiltruje šum GPS.',
    },
    {
      q: 'Proč nevidím čas ani rychlost?',
      a: 'Čas a rychlost potřebují čas u každého bodu. Soubory z plánovacích nástrojů nebo z tvůrců tras mají často jen polohy, takže prohlížeč ukáže vzdálenost a výšku a čas s rychlostí vynechá.',
    },
    {
      q: 'Můžu tu soubor GPX upravit?',
      a: 'Ano. Karta Oříznout zkrátí začátek a konec stopy, skryje vše poblíž tvého domova nebo místa, kde stopa končí, a odstraní časy nebo údaje o tepové frekvenci. Karta Vyčistit odstraní výkyvy GPS a shluky bodů z dlouhých zastávek a umí stopu zmenšit na zvolený počet bodů. Karta Rozdělit rozdělí jednu dlouhou stopu na dny, etapy nebo stejné díly. Karta Fotky umístí tvé fotky na stopu podle času a umí je přidat jako body trasy. Každou změnu jde vrátit a „Stáhnout GPX“ uloží výsledek jako nový soubor.',
    },
    {
      q: 'Můžu ze své stopy udělat video?',
      a: 'Ano. Karta Video promění stopu v MP4, ve kterém se trasa sama kreslí na mapě a vzdálenost, čas i stoupání přibývají. Vzniká v tvém prohlížeči a nic se nenahrává.',
    },
    {
      q: 'Můžu vidět své fotky na stopě?',
      a: 'Ano. Přidej fotky JPEG na kartě Fotky. Každá se podle času umístí tam, kde byla pořízena, stejně jako to dělá aplikace Traceata. Tvé fotky se nenahrávají ani nemění.',
    },
    {
      q: 'Můžu tu spojit soubory GPX?',
      a: 'Ano. Přetáhni sem několik souborů najednou, nebo jeden otevři a ostatní přidej na kartě Sloučit. Seřadí se podle času, ty zvolíš, jak je napojit, a „Stáhnout GPX“ uloží celou cestu jako jeden soubor.',
    },
    {
      q: 'Změní se původní soubor?',
      a: 'Ne. Do tvého souboru se nikdy nic nezapisuje. „Stáhnout GPX“ uloží novou kopii a otevřený soubor zůstane přesně takový, jaký byl.',
    },
    {
      q: 'Otevře soubory KML, FIT nebo TCX?',
      a: 'KML, KMZ, GeoJSON, TCX a CSV ano: otevřou se stejně jako GPX a Export je uloží v jiném formátu. FIT zatím podporován není; aplikace Traceata v iPhonu soubory FIT importuje.',
    },
    {
      q: 'Jak velký soubor otevře?',
      a: 'Až 100 MB, stejný limit jako v aplikaci Traceata. Jednodenní túra se otevře hned; soubory s body za několik týdnů můžou v telefonu trvat pár sekund.',
    },
  ],

  og: {
    title: 'Bezplatný prohlížeč GPX: tvá stopa na mapě, nikdy nenahraná',
    description:
      'Přetáhni soubor GPX a uvidíš trasu, vzdálenost, čas, rychlost, stoupání a výšku. Všechno se děje ve tvém prohlížeči.',
  },
  tool: {
    name: 'Prohlížeč a editor GPX od Traceata',
    requirements: 'Pro mapu je potřeba prohlížeč s WebGL',
  },
  steps: [
    {
      title: 'Vyber soubor.',
      body: 'Přetáhni soubor .gpx do pole výše, nebo ho vyber (otevřou se i KML, KMZ, GeoJSON, TCX a CSV). V iPhonu se otevírá z aplikace Soubory, takže fungují i soubory GPX uložené z Mailu, přes AirDrop nebo na iCloud Drive.',
    },
    {
      title: 'Prohlédni si ho na mapě.',
      body: 'Každá stopa a trasa má vlastní barvu, trasy jsou čárkované. Kulatá značka je start a vlajka cíl. Klepnutím na špendlík bodu trasy si přečteš jeho název a poznámku.',
    },
    {
      title: 'Přečti si panel.',
      body: 'Vzdálenost, čas, rychlost, stoupání a nejvyšší a nejnižší bod najdeš v informačním panelu. V telefonu ho vytáhni nahoru pro další údaje, nebo stáhni dolů a uvidíš víc mapy. Pohybem po grafech rychlosti a výšky uvidíš, kde se která část cesty odehrála.',
    },
    {
      title: 'Uprav ho, pokud potřebuješ.',
      body: 'Karty v horní části panelu ti umožní soubor oříznout, vyčistit od výkyvů GPS, rozdělit na dny nebo etapy, spojit s dalšími nebo ho exportovat jako KML, GeoJSON, TCX nebo CSV. Každou změnu jde vrátit a „Stáhnout GPX“ uloží výsledek.',
    },
    {
      title: 'Otevři další.',
      body: 'Nový soubor nahradí ten na obrazovce. Chceš-li místo toho spojit několik souborů, přetáhni je najednou nebo použij kartu Sloučit, případně přidej své fotky a uvidíš je na trase. Nic se neukládá.',
    },
  ],
  privacy: [
    'Většina online prohlížečů GPX nahraje tvůj soubor na svůj server, aby ho mohla vykreslit. Tento ne: soubor čte tvůj prohlížeč ve tvém zařízení a po zavření stránky zmizí. Žádný účet, žádné cookies, žádná uložená kopie.',
    'Aby mohl vykreslit ulice a terén, stahuje tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Jako u každého webu vidí server dlaždic tvou IP adresu a část mapy, na kterou se díváš, ale nikdy tvou stopu.',
  ],
  app: {
    heading: 'Uchovej si cesty spolu s fotkami',
    body: 'Traceata, naše aplikace pro iPhone, importuje soubory GPX, KML a FIT i tréninky z Apple Health (<a href="/blog/import-gpx-fit-apple-health/">jak přenést staré cesty</a>) a umístí na trasu fotky pořízené cestou. Stejně jako tento prohlížeč uchovává vše ve tvém zařízení.',
  },
  kicker: 'Bezplatný prohlížeč a editor GPX',
  heading: 'Prohlédni si a uprav soubor GPX bez nahrávání.',
  dek: 'Přetáhni sem soubor GPX a uvidíš trasu, její čísla a grafy, pak ji ořízni, skryj, kde bydlíš, a stáhni si čistou kopii. Soubor se čte přímo tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Pracovní plocha GPX',
  howToHeading: 'Jak zobrazit soubor GPX',
  reference: {
    heading: 'Co čísla znamenají',
    intro:
      'Prohlížeč počítá každé číslo stejně jako aplikace Traceata při importu GPX, takže soubor ukazuje tady i v aplikaci stejné hodnoty. Všechny stopy, segmenty a trasy v souboru se počítají jako jedna cesta.',
    rows: [
      {
        label: 'Vzdálenost',
        body: 'Vzdálenosti mezi každými dvěma body, měřené po zemském povrchu, sečtené dohromady.',
      },
      { label: 'Čas', body: 'Od času prvního bodu po čas posledního. Potřebuje čas u každého bodu.' },
      { label: 'Průměrná rychlost', body: 'Vzdálenost dělená časem.' },
      {
        label: 'Max. rychlost',
        body: 'Nejrychlejší úsek o délce 5 až 10 sekund po vyřazení skoků GPS, takže jeden chybný bod nemůže ukázat 300 km/h.',
      },
      {
        label: 'Stoupání a klesání',
        body: 'Výstupy a sestupy mezi body bez změn pod 3 metry, které jsou většinou jen šum GPS.',
      },
      { label: 'Nejvyšší a nejnižší bod', body: 'Nejvyšší a nejnižší nadmořská výška v souboru.' },
      {
        label: 'Vrstva na mapě',
        body: 'Obarví trasu podle rychlosti (od rychlé po zastavení, na stupnici pro chůzi, kolo nebo auto) nebo podle výšky. Potřebuje v souboru časy nebo výšku.',
      },
    ],
  },
};

export default copy;
