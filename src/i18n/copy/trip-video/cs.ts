import type { TripVideoCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Jak udělám ze své cesty video s fotkami?',
    a: 'Zaznamenej cestu v Traceata nebo ji importuj, pak ji otevři a vytvoř video z cesty. Traceata za tebe vybere fotky z té cesty. Zvol vzhled, formát a délku a video vznikne v tvém iPhonu.',
  },
  {
    q: 'Potřebuju účet, nebo musím cestu nahrát?',
    a: 'Ne. Traceata nemá žádný účet ani servery. Trasa a fotky se čtou v tvém iPhonu a video se vykreslí tam, bez nahrávání a bez čekání ve frontě. Tvá cesta se nenahrává, dokud ji nesdílíš. Mapové podklady pocházejí z Apple Maps.',
  },
  {
    q: 'Jak ví, kam mé fotky patří?',
    a: 'Traceata se podívá, kdy a kde byla každá fotka v knihovně pořízena, a umístí ji na trasu. Žádné označování a žádné přetahování. Vybere fotky do videa a ty si můžeš zvolit, které ukázat. Fotky zůstávají v knihovně Fotky; Traceata je nikdy nekopíruje ani nenahrává.',
  },
  {
    q: 'Můžu udělat video z cesty, která proběhla před lety?',
    a: 'Ano. Importuj starou stopu jako soubor GPX, KML nebo FIT. Pokud soubor obsahuje časy, fotky z knihovny se k cestě přiřadí podle času a z cesty může být video jako z kterékoli jiné.',
  },
  {
    q: 'Můžu udělat video z cesty z tréninku v Apple Health nebo Apple Watch?',
    a: 'Ano. Traceata ukládá tréninky z Apple Health, které mají trasu GPS, třeba túru, jízdu nebo pádlování, jako cesty, a z každé cesty může být video. Import z Apple Health je zdarma.',
  },
  {
    q: 'Jaký formát a délku může video mít?',
    a: 'Zdarma: na výšku pro stories, 15 sekund, 1080p, až 3 fotky a 3 poznámky. S jednorázovým odemčením: na výšku, čtverec nebo širokoúhlé, 15, 30 nebo 60 sekund, až 4K nebo 60 fps, satelitní mapy a až 20 fotek.',
  },
  {
    q: 'Můžu udělat video z vícedenní cesty?',
    a: 'Ano. Vícedenní dobrodružství zaznamená cestu trvající dny nebo týdny jako jednu cestu, s fotkami pořízenými po cestě na mapě, takže z celé výpravy může být jedno video.',
  },
  {
    q: 'Kolik to stojí?',
    a: 'Traceata je ke stažení zdarma a až 5 cest si můžeš nechat zdarma, navždy. Neomezené cesty a plná videa z cest a sady fotek získáš jednou platbou; App Store ti cenu ukáže ve tvé měně. Žádné předplatné.',
  },
];

const copy: TripVideoCopy = {
  title: 'Video z cesty s fotkami na mapě, vytvořené v iPhonu | Traceata',
  description:
    'Udělej z túry, jízdy nebo cesty autem video: trasa se kreslí sama a fotky se objevují tam, kde vznikly. Vytvořené v iPhonu. Bez účtu.',
  faqs,
  video: {
    name: 'Salar de Uyuni v Land Cruiseru: video z cesty v Traceata',
    description:
      'Den a 160 km přes Salar de Uyuni v Bolívii, přehrané jako video: trasa se kreslí po satelitní mapě a fotky z cesty se objevují tam, kde byly pořízeny. Vytvořeno v iPhonu s Traceata.',
  },
  og: {
    title: 'Tvá cesta jako video, s fotkami tam, kde vznikly',
    description:
      'Trasa se sama kreslí po mapě a tvé fotky se objevují podél ní. Vytvořené v tvém iPhonu, bez účtu a bez nahrávání.',
  },
  kicker: 'Videa z cest',
  heading: 'Tvá cesta jako video, s fotkami tam, kde vznikly.',
  dek: 'Vyber cestu a Traceata z ní udělá krátký film. Trasa se sama kreslí po mapě a tvé fotky a poznámky se objevují na místech, kde vznikly. Všechno se vytvoří v tvém iPhonu a nic se nenahrává.',
  fine: 'Až 5 cest si necháš zdarma.',
  example: {
    heading: 'Příklad: den na Salar de Uyuni',
    body: '160 km přes solnou pláň v Land Cruiseru, od hřbitova vlaků až po západ slunce, jako video v Traceata. Sleduj, jak se fotky objevují tam, kde byly pořízeny, zatímco se trasa kreslí.',
  },
  how: {
    heading: 'Jak udělat z cesty video',
    steps: [
      {
        title: 'Zaznamenej cestu, nebo ji přines.',
        body: 'Stiskni Zaznamenat a telefon schovej, nebo importuj starou stopu ze souboru GPX, KML nebo FIT či trénink z Apple Health.',
      },
      {
        title: 'Foť jako obvykle.',
        body: 'Poslouží jakákoli aplikace fotoaparátu. Traceata fotky později najde podle toho, kdy a kde vznikly.',
      },
      {
        title: 'Otevři cestu a vytvoř video.',
        body: 'Traceata za tebe vybere fotky. Video zdarma je na výšku a má 15 sekund; odemčení přidá čtverec a širokoúhlý formát, 30 a 60 sekund a satelitní mapy.',
      },
      {
        title: 'Prohlédni si náhled a pak ho vykresli v telefonu.',
        body: 'Bez nahrávání a bez fronty, v 1080p, nebo s odemčením až ve 4K. Pak ho sdílej, nebo si ho nech pro sebe.',
      },
    ],
    note: 'Máš soubor GPX a iPhone zrovna po ruce nemáš? <a href="/gpx-to-video/">Vytvoř jednoduché video z cesty v prohlížeči</a>.',
  },
  shape: {
    heading: 'Fotky se vyberou za tebe',
    body: 'Žádná časová osa k úpravám a žádné klipy ke stříhání. Traceata vybere fotky z cesty a každou připne na místo, kde vznikla, takže video sleduje den tak, jak proběhl: start, výhled z vrcholu, kavárnu cestou domů. U každé fotky a poznámky se jízda na chvíli zastaví, aby vynikla. Jestli chceš, fotky vyměň, vyber vzhled a délku a o zbytek se postará sama.',
    more: 'Podívej se na skutečnou cestu po deseti letech →',
    alt: 'Vybrané fotky, vybrané za tebe: železniční koleje přes poušť, rezavý vlak, sůl v dlani, kaktus a řada vlajek, s nápovědou „Tap to remove, touch and hold to view“',
  },
  any: {
    heading: 'Na túru, jízdu, cestu autem i celou výpravu',
    body: 'Video může být ze všeho, co zaznamenáš nebo importuješ: z ranní túry, vyjížďky na motorce, pádlování, dne pod plachtami nebo jízdy napříč zemí. <a href="/blog/multi-day-adventure/">Vícedenní dobrodružství</a> uchová cestu trvající dny nebo týdny jako jednu, takže z celé výpravy je jeden film. Fungují i staré stopy: přines je z <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT nebo Apple Health</a> a fotky z toho dne najdou své místo.',
    alt: 'Nastavení videa: formát 9:16, 1:1 nebo 16:9, délka 15, 30 nebo 60 sekund, kvalita 1080p30, 1080p60 nebo 4K30 a řádek „5 pauz, 6,0 s z tvého 30s videa“ nad tlačítky Náhled a Vykreslit',
  },
  private: {
    heading: 'Vytvořené v tvém iPhonu, ne na cizím serveru',
    intro:
      'Mnoho nástrojů na videa z tras funguje online: zaregistruješ se, nahraješ stopu a fotky a čekáš, až se video vrátí. Traceata to dělá obráceně.',
    table: {
      online: 'Online tvůrci videí',
      traceata: 'Traceata',
      rows: [
        { label: 'Účet', online: 'Obvykle nutný', traceata: 'Žádný, nikdy' },
        { label: 'Tvá stopa a fotky', online: 'Nahrávají se k vykreslení', traceata: 'Zůstávají v tvém iPhonu' },
        { label: 'Vykreslení', online: 'Na jejich serverech, někdy ve frontě', traceata: 'V tvém telefonu, hned' },
        { label: 'Cena', online: 'Často předplatné', traceata: '5 cest zdarma, nebo jedna platba za neomezené' },
      ],
    },
    servers:
      'Traceata nemá vůbec žádné servery, takže tvé cesty nemají kam odejít. <a href="/private-trip-journal/">Proč na soukromí u cestovního deníku záleží →</a>',
    compare:
      'Přecházíš z jiné aplikace? Podívej se, jak si Traceata stojí ve srovnání s aplikacemi <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> a <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Otázky',
  more: {
    heading: 'Další od Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Soukromý cestovní deník',
        text: 'Každá cesta uložená jako stránka, jen v tvém telefonu.',
      },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Vícedenní dobrodružství',
        text: 'Jedna cesta na týden pryč, s malou spotřebou baterie.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Přines staré cesty',
        text: 'GPX, KML, FIT a Apple Health.',
      },
    ],
  },
  cta: 'Zdarma v App Storu. Až 5 cest si necháš zdarma, navždy.',
};

export default copy;
