import type { PrivateTripJournalCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Existuje aplikace na cestovní deník, která funguje bez účtu?',
    a: 'Ano. Traceata nemá vůbec žádné účty. Otevřeš ji a ocitneš se na kartě Zaznamenat. Není se kam registrovat, žádný e-mail, žádné heslo.',
  },
  {
    q: 'Kde jsou mé cesty uložené?',
    a: 'Jen v tvém iPhonu, v soukromém úložišti aplikace: stopy, poznámky, názvy, uložená místa i cesty importované z Apple Health. Traceata nemá žádné servery, takže tvé cesty nikdy nedostane. Pokud zálohuješ iPhone na iCloud nebo do počítače, data aplikace jsou v té záloze stejně jako data kterékoli jiné aplikace.',
  },
  {
    q: 'Nahrává nebo kopíruje Traceata moje fotky?',
    a: 'Ne. Tvé fotky zůstávají v knihovně Fotky. Traceata je čte na místě v tvém iPhonu, aby ukázala ty, které vznikly během cesty, a to tam, kde byly pořízeny.',
  },
  {
    q: 'Funguje i offline?',
    a: 'Záznam využívá GPS tvého iPhonu a tvé cesty, poznámky a statistiky jsou uložené v telefonu, takže není potřeba se připojovat k žádnému účtu ani serveru. Mapové podklady se načítají z Apple Maps.',
  },
  {
    q: 'Můžu zaznamenat cestu a nevybít si přitom baterii?',
    a: 'Na túru, jízdu nebo pádlování nechává Traceata GPS plně zapnuté pro podrobnou trasu. Na cestu trvající dny nebo týdny zaznamená Vícedenní dobrodružství hrubší trasu a nepoužívá polohu, dokud zůstáváš na místě. Je navržené tak, aby spotřebovalo zhruba 5 % baterie denně, když většinou zůstáváš na místě.',
  },
  {
    q: 'Dostanu své cesty zase ven?',
    a: 'Ano. Traceata používá otevřené formáty: cesty můžeš exportovat jako GPX, KML nebo FIT a importovat stopy z jiných aplikací, zařízení a Apple Health. Export proběhne, jen když na něj klepneš.',
  },
  {
    q: 'Můžu cestu přesto sdílet?',
    a: 'Pokud chceš. Udělej z cesty video nebo sadu fotek a pošli je, kam chceš. Tvá cesta se nenahrává, dokud ji nesdílíš, a neexistuje žádný veřejný feed ani profil.',
  },
  {
    q: 'Kolik to stojí?',
    a: 'Ke stažení zdarma a až 5 cest si můžeš nechat zdarma, navždy. Neomezené cesty a plná videa z cest a sady fotek získáš jednou platbou; App Store ti cenu ukáže ve tvé měně. Žádné předplatné.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Soukromý cestovní deník a GPS záznamník pro iPhone | Traceata',
  description:
    'Cestovní deník, který čteš jen ty: trasa, fotky a poznámky v tvém iPhonu. Bez účtu, cloudu a feedu. Zaznamenej cestu a udělej z ní video.',
  faqs,
  video: {
    name: 'Video z cesty v Traceata',
    description:
      'Cesta ze soukromého cestovního deníku přehraná jako video: trasa se kreslí sama a fotky se objevují tam, kde byly pořízeny.',
  },
  og: {
    title: 'Soukromý cestovní deník: tvé cesty jen v tvém iPhonu',
    description:
      'Trasa, fotky a poznámky na jedné stránce, bez účtu, bez cloudu a bez feedu. Udělej z jakékoli cesty video nebo sadu fotek.',
  },
  kicker: 'Soukromý cestovní deník',
  heading: 'Cestovní deník, který čteš jen ty.',
  dek: 'Traceata zaznamená, kudy vedla tvá cesta, a každou uchová jako stránku deníku: trasu, tvé fotky a poznámky tam, kde vznikly, a čísla. Všechno je v tvém iPhonu. Žádný účet, žádný cloud a žádný feed, protože Traceata nemá vůbec žádné servery.',
  fine: 'Až 5 cest si necháš zdarma.',
  private: {
    heading: 'Co tu znamená „soukromé“',
    intro:
      'Spousta aplikací říká „soukromé“ a myslí tím „soukromý profil“. Traceata tím myslí, že na druhé straně nikdo není.',
    points: [
      {
        title: 'Žádný účet.',
        body: 'Žádný e-mail, žádné heslo, žádná registrace. Otevřeš aplikaci a jsi na kartě Zaznamenat.',
      },
      {
        title: 'Žádné servery.',
        body: 'Tvé trasy, poznámky, místa a importované tréninky jsou uložené jen v tvém iPhonu. Nevidíme je, nemůžeme je prodat ani ztratit, protože je nikdy nemáme.',
      },
      {
        title: 'Žádné kopie tvých fotek.',
        body: 'Zůstávají v knihovně Fotky a čtou se na místě, aby se ukázaly v cestě.',
      },
      {
        title: 'Žádný feed.',
        body: 'Žádní sledující, lajky ani veřejný profil. Cestu sdílíš, jen když se tak rozhodneš.',
      },
      {
        title: 'Žádná analytika ani reklamy v aplikaci.',
        body: '<a href="/privacy/">Zásady ochrany soukromí</a> jsou schválně krátké.',
      },
    ],
  },
  journal: {
    heading: 'Z každé cesty je stránka, ke které se vrátíš',
    body: 'Po skončení se z cesty stane stránka deníku: trasa na mapě obarvená podle rychlosti, se vzdáleností, časem a převýšením. Fotky a poznámky jsou tam, kde vznikly, a den se odvíjí zastávku po zastávce jako v deníku. Žádné označování: Traceata najde fotky podle toho, kdy a kde vznikly.',
    more: 'Podívej se na skutečnou stránku cesty →',
    alt: 'Stránka cesty čtená jako deník: kapitola z 1:30 PM se dvěma lidmi se zdviženými pažemi na solné pláni a dalšími 14 fotkami, pak další kapitola',
  },
  log: {
    heading: 'A k tomu soukromý GPS záznamník cest',
    body: 'Túra, jízda, pádlování, auto, plachtění nebo sezení u okna vlaku: stiskni Zaznamenat a telefon schovej. Traceata zaznamenává dál na pozadí, i za navigační aplikací. Odjíždíš na delší dobu? <a href="/blog/multi-day-adventure/">Vícedenní dobrodružství</a> uchová dny nebo týdny jako jednu cestu se spotřebou zhruba 5 % baterie denně, dokud zůstáváš na místě. Staré stopy přineseš z <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT a Apple Health</a> a ven je dostaneš ve stejných otevřených formátech.',
    alt: 'Záznam v noci: 3D mapa s pruhem odbočky, časem příjezdu a tlačítky Pauza a Přidat poznámku',
  },
  share: {
    heading: 'Soukromé neznamená, že nemůžeš sdílet',
    body: 'Udělej z jakékoli cesty <a href="/trip-video/">video z cesty</a>, ve kterém se trasa kreslí sama a tvé fotky se objevují tam, kde vznikly, nebo sadu fotek do skupinového chatu. Obojí vzniká v tvém iPhonu. Ty rozhoduješ, co z něj odejde a kam.',
    alts: [
      'Vytváření videa z cesty: mapa nebo satelit a čtyři fotky z cesty vybrané za tebe',
      'Sada fotek: titulní koláž s mapou trasy a fotkami a tlačítka Sdílet a Uložit do Fotek',
    ],
  },
  faqHeading: 'Otázky',
  more: {
    heading: 'Další od Traceata',
    links: [
      { href: '/trip-video/', title: 'Videa z cest', text: 'Tvá trasa a fotky jako krátký film.' },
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
