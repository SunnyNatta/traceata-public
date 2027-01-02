// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existuje alternativa k Polarsteps bez účtu?',
    a: 'Traceata vede cestovní deník úplně bez účtu. Nemá servery, sledující ani veřejný profil: tvé cesty, fotky a poznámky zůstávají v tvém iPhonu, dokud je někomu nepošleš.',
  },
  {
    q: 'Můžu cestu z Polarsteps exportovat jako GPX?',
    a: 'Centrum nápovědy Polarsteps GPX neuvádí. Stažená data obsahují tvé fotky a soubory JSON, včetně tvých poloh a textů tvých kroků.',
  },
  {
    q: 'Můžu své cesty z Polarsteps přenést do Traceata?',
    a: 'Ne přímo. Traceata otevírá soubory GPX, KML a FIT a Polarsteps ti dá JSON. Pokud máš cestu zaznamenanou i z hodinek nebo jiné aplikace, importuj místo toho tu stopu a fotky z knihovny se k ní přidají podle času pořízení.',
  },
  {
    q: 'Může rodina sledovat mou cestu živě v Traceata?',
    a: 'Ne. Traceata nemá živé sdílení. Cestou můžeš jakoukoli aplikací posílat video, pohlednice nebo sadu fotek. Pokud lidé doma chtějí sledovat tvou mapu průběžně, Polarsteps to umí dobře.',
  },
  {
    q: 'Zaznamená Traceata cestu na několik týdnů?',
    a: 'Ano. Vyber „Vícedenní dobrodružství“ a první den klepni na „Záznam“. Zaznamená celou cestu jako jednu a je navržené tak, aby spotřebovalo asi 5 % baterie denně, když většinou zůstáváš na místě. Počítá se jako jedna cesta.',
  },
  {
    q: 'Můžu z cesty udělat knihu?',
    a: 'Jako PDF ano. Spoj cesty z jedné dovolené do výpravy, čti ji v aplikaci jako knihu a sdílej ji jako PDF v jednom z pěti vzhledů, zdarma. Traceata knihy netiskne ani neposílá. Polarsteps prodává tištěné Travel Books.',
  },
  {
    q: 'Stojí Traceata peníze?',
    a: 'Traceata si stáhneš zdarma a až 5 cest si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené cesty a plná videa. Žádné předplatné a je jen pro iPhone.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Alternativa k Polarsteps: soukromý cestovní deník | Traceata',
  description:
    'Hledáš soukromou alternativu k Polarsteps? Traceata uchová cestovní deník v iPhonu: trasa, fotky, poznámky a knihy v PDF. Bez účtu, bez sledujících.',
  og: {
    title: 'Soukromá alternativa k Polarsteps: tvé cesty uložené v iPhonu',
    description: 'Cestovní deník bez účtu a bez sledujících. Tvá trasa, fotky a poznámky v tvém telefonu.',
  },
  kicker: 'Alternativa k Polarsteps',
  h1: 'Soukromá alternativa k Polarsteps pro cesty, které si necháš pro sebe.',
  dek: 'Traceata zaznamená tvou cestu a udělá z ní deník: trasu, fotky tam, kde vznikly, a tvé poznámky. Žádný účet, žádní sledující, žádný profil a všechno zůstává v tvém iPhonu.',
  checked: 'prosinec 2026',
  strengths: [
    'Přátelé a rodina můžou sledovat tvou cestu průběžně, i bez účtu.',
    'Tištěné Travel Books v pevné vazbě, doručené domů.',
    'Společné cestování: do jedné cesty přispívá víc lidí.',
    'Plánování: plánovač itineráře a nápady od ostatních cestovatelů.',
    'Aplikaci pro Android a web, s tvými cestami v obou.',
  ],
  rows: [
    {
      label: 'Účet',
      other: 'Účet Polarsteps; tvé cesty uchovává Polarsteps',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Kdo vidí tvé cesty',
      other:
        'Jen já, sledující nebo všichni, u každé cesty zvlášť. Nové cesty začínají pro sledující a ty schvaluješ, kdo tě sleduje',
      traceata: 'Jen ty. Nic se nesdílí, dokud to nepošleš',
    },
    {
      label: 'Veřejný profil',
      other: 'Tvé jméno, fotku, domovské město a zemi můžou najít ostatní; přezdívka je povolená',
      traceata: 'Žádný',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other:
        'Nákupy, finanční údaje, poloha, kontaktní údaje, kontakty, fotky a videa, historie hledání, identifikátory, používání a diagnostika',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Data používaná ke sledování (údaje o soukromí v App Storu)',
      other: 'Nákupy, identifikátory a údaje o používání',
      traceata: 'Žádná',
    },
    {
      label: 'Jak se zaznamenává trasa',
      other: 'V iPhonu hlavně podle Wi-Fi a mobilních sítí, s asi 4 % baterie denně',
      traceata:
        'Plná GPS na túru, jízdu nebo cestu autem; lehčí, hrubší trasa u „Vícedenního dobrodružství“, asi 5 % denně, když většinou zůstáváš na místě',
    },
    {
      label: 'Export',
      other: 'Tvé fotky a soubory JSON, přes odkaz v e-mailu',
      traceata: 'GPX, KML nebo FIT z aplikace a úplná záloha do souboru, který si necháš',
    },
    {
      label: 'Knihy',
      other: 'Tištěné Travel Books, placené za každou knihu',
      traceata: 'Knihy v PDF v pěti vzhledech, zdarma',
    },
    {
      label: 'Cena',
      other: 'Zdarma, s volitelným předplatným Plus pro 3D mapy, další statistiky a další',
      traceata: '5 cest zdarma, nebo jednorázová platba',
    },
  ],
  moveHeading: 'Co si můžeš vzít z Polarsteps',
  moveSteps: [
    '<b>Nejdřív si ulož kopii dat.</b> V Polarsteps otevři nastavení, pak účet, a požádej o stažení svých dat. Přijde ti e-mail s odkazem na tvé fotky, polohy a texty tvých kroků. Vyplatí se ji mít, ať se rozhodneš jakkoli.',
    '<b>Znej omezení.</b> Polohy jsou v souboru JSON a Traceata JSON neotevírá. Importuje GPX, KML a FIT, takže cesta z Polarsteps se nedá přenést přímo.',
    '<b>Použij jinou stopu, pokud ji máš.</b> Stejné dny mohly zaznamenat hodinky, cyklopočítač nebo jiná aplikace. Importuj ten soubor, nebo trénink z Apple Health, a fotky pořízené v tu dobu se k němu přidají na mapě. <a href="/blog/import-gpx-fit-apple-health/">Víc o importu</a>.',
    '<b>Nebo začni další cestou.</b> Staré nech, kde jsou, a další cestu zaznamenej v Traceata. <a href="/blog/multi-day-adventure/">Jak zaznamenat cestu na několik dní</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Nápověda Polarsteps: export kopie mých dat',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Nápověda Polarsteps: kdo vidí mou polohu',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Nápověda Polarsteps: které části profilu jsou veřejné',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Nápověda Polarsteps: jak funguje Travel Tracker',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Nápověda Polarsteps: kolik baterie aplikace spotřebuje',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Nápověda Polarsteps: je Polarsteps zdarma',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: 'Stránka cesty čtená jako deník: kapitola se dvěma lidmi se zdviženýma rukama na solné pláni a dalších 14 fotek',
      heading: 'Psáno pro tebe, ne pro sledující',
      paragraphs: [
        'Každá cesta je stránka, ke které se můžeš vrátit i po letech: trasa na mapě, fotky umístěné tam, kde vznikly, a tvé poznámky. Fotky zůstávají v tvé knihovně Fotky; Traceata je čte tam a nikdy je nenahrává.',
      ],
      more: '<a href="/private-trip-journal/">Co v Traceata znamená soukromí →</a>',
    },
    book: {
      alt: 'Stránka PDF výpravy ve vzhledu Fotokniha: velká fotka až k okrajům stránky nad kapitolou a malou mapou',
      heading: 'Kniha celé výpravy',
      paragraphs: [
        'Spoj cesty, které k sobě patří, do výpravy a čti ji jako jednu knihu s obálkou, mapou a částí pro každou cestu. Sdílej ji jako PDF v pěti vzhledech: Fotokniha, Vyprávění, Magazín, Atlas nebo Scrapbook. Všech pět je zdarma. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Prohlédni si pět vzhledů →</a>',
      ],
    },
  },
};

export default copy;
