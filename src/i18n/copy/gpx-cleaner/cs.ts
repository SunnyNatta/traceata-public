import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Čištění GPX: oprav výkyvy GPS a uber body | Traceata',
  description:
    'Odstraň ze stopy GPX výkyvy GPS a shluky bodů ze zastávek a zmenši ji na 500, 2 000 nebo 10 000 bodů. Zdarma v prohlížeči, bez nahrávání.',

  faqs: [
    {
      q: 'Nahrává se můj soubor?',
      a: 'Ne. Čistič čte tvůj soubor v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a po zavření stránky z něj nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Proč má moje stopa výkyvy?',
      a: 'Signál GPS se může odrážet od budov, v tunelech a od stěn kaňonů, takže jeden bod přistane stovky metrů od skutečné polohy. Stopa vyskočí ven a hned zase zpátky. Výkyvy přidávají vzdálenost, která se nikdy neujela, a maximální rychlost, které se nikdy nedosáhlo.',
    },
    {
      q: 'Změní čištění moji vzdálenost?',
      a: 'Obvykle bude o trochu kratší, a když tam byly výkyvy, tak o hodně. Tabulka „Před a po“ ukazuje body, vzdálenost, max. rychlost a stoupání obou verzí a označí každý údaj, který se změní o víc než 1 procento.',
    },
    {
      q: 'Kolik bodů zvládne moje zařízení GPS?',
      a: 'Záleží na zařízení. V jeho návodu nebo na stránce podpory najdi nejvyšší počet bodů v jedné stopě a pak zvol limit, který je stejný nebo nižší. Čistič zachová důležité zatáčky a vždy ponechá začátek a konec každého segmentu, takže tvar trasy vydrží.',
    },
    {
      q: 'Zachová údaje o tepové frekvenci?',
      a: 'Ano, u každého bodu, který ponechá. Odstraněný bod si s sebou vezme vlastní tepovou frekvenci, kadenci a další údaje ze senzorů a ponechané body se nemění. Bodů trasy ani plánovaných tras se nikdy nedotkne.',
    },
    {
      q: 'Umí doplnit chybějící výšku?',
      a: 'Ne. K tomu by byla potřeba výšková služba, a to znamená poslat tvou stopu na cizí server. Čistič body jen odebírá; nikdy žádná data nepřidává ani nemění.',
    },
  ],

  og: {
    title: 'Čištění GPX: odstraň výkyvy GPS a uber body, bez nahrávání',
    description:
      'Přetáhni soubor GPX, podívej se, které výkyvy a shluky zastávek by se odstranily, a stáhni si čistší stopu. Všechno se děje ve tvém prohlížeči.',
  },
  tool: {
    name: 'Čištění GPX od Traceata',
    requirements: 'Pro mapu je potřeba prohlížeč s WebGL',
  },
  steps: [
    { title: 'Vyber soubor.', body: 'Přetáhni soubor .gpx do pole výše, nebo ho vyber.' },
    { title: 'Zkontroluj, co se odstraní.', body: 'Výkyvy se na mapě zobrazí jako červené tečky.' },
    { title: 'Zmenši, pokud je třeba.', body: 'Zvol limit bodů pro starší zařízení GPS nebo weby.' },
    { title: 'Použij a stáhni.', body: 'Když si to rozmyslíš, je tu tlačítko „Zpět“.' },
  ],
  privacy: [
    'Čistič čte tvůj soubor v prohlížeči. Nikdy se nenahrává, neukládá ani nikam neposílá.',
    'Tvůj původní soubor se nezmění. Stažení uloží nový soubor.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvůj soubor.',
  ],
  app: {
    heading: 'Stopy, které vypadají dobře od začátku',
    body: 'Traceata, naše aplikace pro iPhone, zaznamenává tvé cesty v telefonu a uchovává je tam i s fotkami a poznámkami. Importuje také soubory GPX, KML a FIT.',
  },
  kicker: 'Bezplatné čištění GPX',
  heading: 'Vyčisti stopu GPX.',
  dek: 'Odstraň skoky GPS a změť bodů z dlouhých zastávek a zmenši stopu na počet bodů, který tvé zařízení zvládne. Soubor se čte tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Čištění GPX',
  howToHeading: 'Jak vyčistit soubor GPX',
  dropTitle: 'Přetáhni sem soubor GPX k vyčištění',
  dropButton: 'Vybrat soubor GPX',
  reference: {
    heading: 'Co které pravidlo dělá',
    intro: 'Pravidla se použijí v tomto pořadí. Každé ukazuje, kolik bodů odstraní, a tabulka ukazuje čísla před a po.',
    rows: [
      {
        label: 'Odstranit výkyvy GPS',
        body: 'Bod je výkyv, když na něj stopa skočí a zase zpět mnohem rychleji, než tvá aktivita dovoluje (30 km/h pěšky, 120 km/h na kole, 300 km/h autem, 1 000 km/h na lodi, na sněhu nebo ve vzduchu), nebo, bez časů, když je víc než 50 m od obou sousedů a mnohem dál, než jsou sousedé od sebe navzájem. První nebo poslední bod se odstraní, jen když je víc než 500 m od zbytku stopy.',
      },
      {
        label: 'Sloučit shluky zastávek',
        body: 'Řada bodů, která alespoň minutu (nebo pět bodů, bez časů) zůstává do 5, 10 nebo 25 m od místa, kde začala, si ponechá jen první a poslední bod, takže délka zastávky v souboru zůstane.',
      },
      {
        label: 'Odstranit duplicitní body',
        body: 'Bod na stejném místě a ve stejném čase jako ten před ním.',
      },
      {
        label: 'Zmenšit nejvýše na',
        body: 'Vynechá body, které pro tvar znamenají nejméně, dokud se stopa nevejde do zvoleného limitu. Začátek a konec každého segmentu zůstanou. Nápověda říká, jak široká musí zatáčka být, aby zůstala.',
      },
    ],
  },
};

export default copy;
