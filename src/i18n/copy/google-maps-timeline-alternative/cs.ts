// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaká je soukromá alternativa ke Google Maps Timeline?',
    a: 'Traceata zaznamenává cesty, které si vybereš, a nechává je v tvém iPhonu, s fotkami a poznámkami na trase. Nepotřebuje účet. Na rozdíl od Timeline nezapisuje tvé dny sama od sebe: klepneš na „Záznam“.',
  },
  {
    q: 'Sleduje mě Traceata celý den jako Timeline?',
    a: 'Ne. Zaznamenává od chvíle, kdy klepneš na „Záznam“, do chvíle, kdy klepneš na „Ukončit“. Na dovolenou zaznamená „Vícedenní dobrodružství“ celou cestu jako jednu, na dny nebo týdny, a je navržené tak, aby spotřebovalo asi 5 % baterie denně, když většinou zůstáváš na místě.',
  },
  {
    q: 'Jak v iPhonu exportovat Timeline?',
    a: 'V aplikaci Mapy Google klepni na svou profilovou fotku, pak na Nastavení, otevři nastavení polohy a soukromí a klepni na export dat časové osy (Timeline). Google je uloží jako location-history.json. Nabídky se můžou měnit, takže pokud u tebe vypadají jinak, podívej se na stránku nápovědy Googlu.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Správa Google Maps Timeline (nápověda Map Google)',
    },
  },
  {
    q: 'Můžu svou Timeline importovat do Traceata?',
    a: 'Po jedné cestě, jako GPX. Otevři export v bezplatném Prohlížeči historie polohy na tomto webu, najdi cestu nebo den, klepni na „Uložit jako GPX“ a ten soubor importuj do Traceata. Samotný soubor Timeline aplikace neotevírá.',
  },
  {
    q: 'Přijdu o Timeline, když smažu Mapy Google?',
    a: 'Podle stránky nápovědy Googlu smazání Map Google nebo obnovení telefonu do továrního nastavení smaže data Timeline v tom zařízení. Nejdřív zapni její šifrovanou zálohu, nebo si exportuj kopii.',
  },
  {
    q: 'Stojí Traceata peníze?',
    a: 'Traceata si stáhneš zdarma a až 5 cest si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené cesty a plná videa. Žádné předplatné.',
  },
  {
    q: 'Je Traceata pro Android?',
    a: 'Ne. Traceata je jen pro iPhone.',
  },
];

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternativa ke Google Maps Timeline pro iPhone | Traceata',
  description:
    'Soukromá alternativa ke Google Maps Timeline: Traceata zaznamená cesty, které vybereš, s fotkami a poznámkami v iPhonu. Bez účtu. Staré cesty přes GPX.',
  og: {
    title: 'Alternativa ke Google Maps Timeline pro cesty, na kterých záleží',
    description: 'Zaznamenávej cesty, které si vybereš, s fotkami na trase. Bez účtu a všechno zůstává v tvém iPhonu.',
  },
  kicker: 'Alternativa ke Google Maps Timeline',
  h1: 'Alternativa ke Google Maps Timeline pro cesty, na kterých záleží.',
  dek: 'Timeline zapisuje, kudy všude chodíš a jezdíš. Traceata uchová cesty, které si chceš pamatovat: klepneš na „Záznam“ a z trasy, fotek a poznámek vznikne stránka, ke které se můžeš vracet. Žádný účet a všechno zůstává v tvém iPhonu.',
  checked: 'prosinec 2026',
  strengths: [
    'Zaznamenávání samo od sebe, každý den, bez nutnosti cokoli spouštět.',
    'Pojmenování navštívených míst a jejich řazení podle míst, měst a zemí.',
    'Šifrovanou zálohu na serverech Googlu, kterou si přeneseš do nového telefonu.',
    'Aplikaci pro Android.',
  ],
  rows: [
    {
      label: 'Co zaznamenává',
      other: 'Tvé návštěvy a trasy, automaticky, jakmile je Timeline zapnutá',
      traceata: 'Cesty, které si vybereš, od „Záznam“ po „Ukončit“',
    },
    {
      label: 'Účet',
      other: 'Účet Google',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Kde jsou data uložená',
      other: 'V každém přihlášeném zařízení, s volitelnou šifrovanou zálohou na serverech Googlu',
      traceata: 'V tvém iPhonu, s úplnou zálohou do souboru, který si necháš',
    },
    {
      label: 'Když aplikaci smažeš',
      other: 'Timeline v tom zařízení se smaže; zálohu lze znovu importovat',
      traceata: 'Cesty v aplikaci se smažou; uložený soubor zálohy lze znovu otevřít',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other:
        'Za celé Mapy Google: poloha, kontaktní údaje, kontakty, historie hledání a procházení, fotky, nákupy, identifikátory, používání a další',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Export',
      other: 'Jeden soubor JSON s tvou Timeline',
      traceata: 'GPX, KML nebo FIT pro každou cestu',
    },
    {
      label: 'Cena',
      other: 'Zdarma',
      traceata: '5 cest zdarma, nebo jednorázová platba',
    },
  ],
  moveHeading: 'Vezmi si s sebou nejlepší cesty z Timeline',
  moveSteps: [
    '<b>Exportuj svou Timeline.</b> V Mapách Google v iPhonu klepni na svou profilovou fotku, pak na Nastavení, otevři nastavení polohy a soukromí a klepni na export dat časové osy (Timeline). Export ulož do aplikace Soubory.',
    '<b>Otevři ho v bezplatném <a href="/location-history-viewer/">Prohlížeči historie polohy</a>.</b> Soubor čte v tvém prohlížeči a nikdy ho nenahrává. Vyber rok a najdi své cesty.',
    '<b>Ulož cestu jako GPX a importuj ji.</b> Klepni na „Uložit jako GPX“ a pak v Traceata na kartě Cesty na „Importovat“. Fotky pořízené během cesty se k ní přidají na mapě. Trasa je jen tak podrobná, jak ji Timeline zaznamenala.',
  ],
  faqs,
  sources: [
    {
      label: 'Nápověda Map Google: správa Google Maps Timeline (iPhone a iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Mapy Google v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Stránka cesty v Traceata: poznámka jako psaná rukou, That was an epic 3-day adventure!, nad fotkami železničních kolejí pořízenými v 11:57 AM',
      heading: 'Tvé cesty, ne každý tvůj krok',
      paragraphs: [
        'Většina dní záznam nepotřebuje. Ty, které ho potřebují, si zaslouží víc než čáru na mapě. Při odjezdu klepni na „Záznam“ a Traceata uchová trasu, umístí fotky tam, kde vznikly, a uloží vedle nich tvé poznámky.',
      ],
      more: '<a href="/private-trip-journal/">Co v Traceata znamená soukromí →</a>',
    },
    holiday: {
      alt: 'Stránka cesty po Černé Hoře posunutá k fotkám: pobřeží z horské silnice a auto zaparkované v zatáčce pod skalní stěnou',
      heading: 'Jedno klepnutí na „Záznam“ na celou dovolenou',
      paragraphs: [
        'Vyber „Vícedenní dobrodružství“ a cesta se zaznamená jako jedna, na dny nebo týdny. Když zůstáváš na místě, přestane používat polohu, aby šetřila baterii. Poslední večer klepni na „Ukončit“ a celá dovolená je jedna stránka. <a href="/blog/multi-day-adventure/">Jak fungují vícedenní cesty →</a>',
      ],
    },
  },
};

export default copy;
