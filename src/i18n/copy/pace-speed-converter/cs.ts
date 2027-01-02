import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'Převod tempa na km/h: min/km, km/h a mph | Traceata',
  description:
    'Převeď tempo na km/h nebo mph a km/h na min/km: 12 km/h je 5:00 na km. Zadej libovolné tempo či rychlost, nebo je najdi v tabulce. Zdarma, v prohlížeči.',
  faqs: [
    {
      q: 'Jak převést min/km na km/h?',
      a: 'Vyděl 60 tempem v minutách. Tempo 5:30 je 5,5 minuty, takže 60 ÷ 5,5 je 10,9 km/h. Opačně vyděl 60 rychlostí: 12 km/h je 60 ÷ 12 = 5 minut na kilometr, tedy 5:00. Zadej nahoře jedno z nich a druhé se doplní.',
    },
    {
      q: 'Jaké je dobré tempo chůze?',
      a: 'Většina dospělých chodí po rovině 4 až 6 km/h, což je 15:00 až 10:00 na kilometr, nebo 2,5 až 3,7 mph. Do kopce, s batohem nebo v nerovném terénu je chůze pomalejší. Žádné správné číslo neexistuje: je to tempo, které pohodlně udržíš.',
    },
    {
      q: 'Co je uzel?',
      a: 'Jedna námořní míle za hodinu. Námořní míle má 1 852 metrů, takže jeden uzel je 1,852 km/h neboli asi 1,15 mph. Uzly používají lodě a letadla a také rychlost v prohlížeči Traceata, když zvolíš námořní jednotky.',
    },
    {
      q: 'Kolik je 10 km/h v min/mi?',
      a: '10 km/h je 6:00 na kilometr a míle má 1,609 km, takže je to 9:39 na míli neboli 6,2 mph. Tlačítka rychlé volby i převodník dají stejnou odpověď pro jakoukoli rychlost.',
    },
    {
      q: 'Co je mezičas na 500 m?',
      a: 'Čas, za který veslař nebo pádler urazí 500 metrů, běžný způsob, jak číst tempo na veslovacím trenažéru i na lodi. Mezičas 2:00 odpovídá 15,0 km/h. Nižší mezičas je rychlejší, stejně jako u min/km.',
    },
  ],
  og: {
    title: 'Převod tempa na km/h, mph a min/km',
    description:
      'Zadej tempo v min/km nebo min/mi a uvidíš ho v km/h, mph a uzlech, nebo převeď km/h na min/km. Pak si spočítej čas, vzdálenost nebo tempo.',
  },
  toolName: 'Převodník tempa a rychlosti od Traceata',
  steps: [
    { title: 'Tempo je čas na vzdálenost.', body: '5:00 na km znamená pět minut na každý kilometr.' },
    { title: 'Rychlost je vzdálenost za čas.', body: '12 km/h znamená dvanáct kilometrů za hodinu.' },
    { title: 'Jedno je převrácené druhé.', body: '60 dělené tempem v minutách dá rychlost.' },
    { title: 'Uzly jsou námořní míle za hodinu.', body: 'Jeden uzel je 1,852 km/h.' },
  ],
  privacy: ['Převodník běží v tvém prohlížeči. Nic z toho, co zadáš, se nikam neposílá.'],
  app: {
    heading: 'Uvidíš skutečné tempo na každé cestě',
    body: 'Traceata, naše aplikace pro iPhone, zaznamenává tvé procházky, jízdy i pádlování s rychlostí, vzdáleností a časem a uchovává je v telefonu i s fotkami. Bez účtu.',
  },
  kicker: 'Bezplatný převodník tempa',
  heading: 'Převeď tempo na km/h, mph a min/km.',
  dek: 'Zadej tempo v min/km nebo min/mi a uvidíš ho v km/h, mph a uzlech, nebo převeď km/h na min/km. Pak si spočítej čas, vzdálenost nebo tempo.',
  toolLabel: 'Převodník tempa a rychlosti',
  howToHeading: 'Jak spolu tempo a rychlost souvisí',
  tables: {
    pace: {
      heading: 'Tempo na km/h a mph',
      caption: 'Od 3:00 do 12:00 na kilometr, po 30 sekundách',
    },
    kmh: {
      heading: 'km/h na min/km',
      caption: 'Od 8 do 21 km/h, s tempem na kilometr a na míli',
    },
    mph: {
      heading: 'mph na min/km a min/mi',
      caption: 'Od 3 do 13 mph, s tempem na kilometr a na míli',
      note: '1 míle = 1,609 km, 1 uzel = 1,852 km/h.',
    },
  },
  tool: {
    noScript: 'Převodník potřebuje JavaScript. Tabulky níže převádějí běžná tempa mezi min/km, min/mi, km/h a mph.',
    convertLabel: 'Převod tempa a rychlosti',
    pace: 'Tempo',
    speed: 'Rychlost',
    placeholders: {
      paceKm: 'např. 5:30',
      paceMi: 'např. 8:50',
      pace500m: 'např. 2:45',
      kmh: 'např. 11',
      mph: 'např. 6,8',
      knots: 'např. 5,9',
      mps: 'např. 3,03',
      time: 'např. 1:45:00',
    },
    knots: 'uzly',
    moreUnits: 'Další jednotky',
    picksLabel: 'Běžné rychlosti',
    solveHeading: 'Čas, vzdálenost, tempo',
    workOut: 'Spočítat',
    time: 'Čas',
    distance: 'Vzdálenost',
    presetLabel: 'Předvolená vzdálenost',
    showSplits: 'Zobrazit mezičasy',
    splitsLimit: 'Mezičasy se zobrazují pro vzdálenosti do 200.',
    splitsLabel: 'Mezičasy při rovnoměrném tempu',
  },
};

export default copy;
