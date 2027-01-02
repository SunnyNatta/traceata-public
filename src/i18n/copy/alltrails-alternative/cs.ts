// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existuje alternativa k AllTrails bez účtu?',
    a: 'Traceata zaznamenává tvé túry úplně bez účtu. Nemá servery ani komunitní feed: tvé túry, fotky a poznámky zůstávají v tvém iPhonu. Nemá databázi stezek, takže si stezku přineseš nebo si trasu naplánuješ.',
  },
  {
    q: 'Můžu své túry z AllTrails exportovat zdarma?',
    a: 'Ano, z webu AllTrails. Podle centra nápovědy AllTrails tam členové můžou exportovat své vlastní aktivity v několika formátech souborů. Export v mobilní aplikaci a export ověřených stezek nebo vlastních tras vyžaduje AllTrails Plus nebo Peak.',
  },
  {
    q: 'Jak přenést túry z AllTrails do Traceata?',
    a: 'Na webu AllTrails otevři svůj profil, jdi do Activities, otevři túru a v jejím menu vyber Download route. Zvol GPX Track a soubor pak importuj do Traceata z karty Cesty.',
  },
  {
    q: 'Najde Traceata stezky v mém okolí?',
    a: 'Ne. Traceata nemá databázi stezek, recenze ani informace o stavu stezek. Stezku si vyber v AllTrails, na webu parku nebo v průvodci a Traceata použij k zaznamenání dne, aby ti zůstal v paměti.',
  },
  {
    q: 'Můžu v Traceata jít podle stezky?',
    a: 'Ano, pokud ji máš jako soubor GPX, KML nebo FIT, nebo můžeš zadat body, kterými chceš projít, a Traceata sestaví pěší trasu pomocí Apple Maps. Během záznamu jdi podle ní; jakmile je trasa sestavená, navigace funguje i offline.',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternativa k AllTrails: soukromý deník túr bez účtu | Traceata',
  description:
    'Chceš alternativu k AllTrails pro své vlastní túry? Traceata je zaznamená v iPhonu, s fotkami na trase a exportem GPX zdarma. Bez účtu.',
  og: {
    title: 'Soukromá alternativa k AllTrails pro túry, které si necháš',
    description: 'Zaznamenávej túry bez účtu. Fotky na trase, import a export GPX zdarma, všechno v tvém iPhonu.',
  },
  kicker: 'Alternativa k AllTrails',
  h1: 'Soukromá alternativa k AllTrails pro túry, které si chceš pamatovat.',
  dek: 'AllTrails ti pomůže najít stezku. Traceata uchová tvůj den na ní: trasu, fotky tam, kde vznikly, poznámky a stoupání. Žádný účet ani předplatné a všechno zůstává v tvém iPhonu.',
  checked: 'prosinec 2026',
  strengths: [
    'Hledání stezek: víc než 500 000 stezek s recenzemi, fotkami a informacemi o stavu od ostatních turistů.',
    'Offline mapy stezek a oblastí, upozornění na špatnou odbočku a živé sdílení s přáteli a rodinou (Plus nebo Peak).',
    'Pokročilý plánovač tras (Peak) a komunitní teplotní mapy (Plus nebo Peak).',
    'Posílání tras do hodinek Garmin a COROS (Plus nebo Peak).',
    'Aplikaci pro Android a podporu Wear OS.',
  ],
  rows: [
    {
      label: 'K čemu slouží',
      other: 'Hledání stezek a navigace po nich',
      traceata: 'Záznam tvých vlastních túr a návrat k nim',
    },
    {
      label: 'Účet',
      other: 'Účet AllTrails k uchování a exportu aktivit',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Kdo vidí tvé túry',
      other: 'U každé aktivity volíš nastavení soukromí, třeba sledující nebo jen já',
      traceata: 'Jen ty. Nic se nesdílí, dokud to nepošleš',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other: 'Poloha, kontaktní údaje, kontakty, identifikátory, údaje o používání a diagnostika',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Export vlastních túr',
      other: 'Na webu zdarma; v mobilní aplikaci s Plus nebo Peak',
      traceata: 'V aplikaci zdarma: GPX, KML nebo FIT',
    },
    {
      label: 'Export stezky nebo naplánované trasy',
      other: 'Plus nebo Peak, až 10 souborů za 24 hodin a 50 za 7 dní',
      traceata: 'Žádná databáze stezek. Importuj soubor stezky, který už máš, a jdi podle něj',
    },
    {
      label: 'Cena',
      other: 'Zdarma s občasnými reklamami, nebo roční předplatné Plus či Peak',
      traceata: '5 cest zdarma, nebo jednorázová platba',
    },
  ],
  moveSteps: [
    '<b>Stáhni si túry z webu AllTrails.</b> Na počítači se přihlas, otevři svůj profil a jdi do Activities. Otevři túru, v menu se třemi tečkami vyber Download route a zvol GPX Track. U vlastních aktivit je to zdarma. Chceš se na soubor nejdřív podívat? Otevři ho v bezplatném <a href="/gpx-viewer/">prohlížeči GPX</a>.',
    '<b>Importuj do Traceata.</b> Na kartě Cesty klepni na „Importovat“ a vyber soubory, nebo je otevři z aplikace Soubory, Mail či přes AirDrop. Pokud má soubor časy, fotky pořízené během túry se k ní přidají na mapě. Bez odemknutí si Traceata nechá 5 cest, tak začni s oblíbenými. <a href="/blog/import-gpx-fit-apple-health/">Víc o importu</a>.',
    '<b>Zaznamenáno na Apple Watch?</b> Pokud je túra tréninkem v Apple Health, přenes ji odtamtud, úplně bez souborů.',
  ],
  faqs,
  sources: [
    {
      label: 'Nápověda AllTrails: stahování a export souborů',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Nápověda AllTrails: výhody prémiového členství',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Nápověda AllTrails: kdo vidí mé nahrané fotky',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'Túra na Machu Picchu čtená jako deník: kapitola ve 12:54 PM s inckými terasami spadajícími do údolí a fotka pořízená v ruinách',
      heading: 'Na dobu po túře',
      paragraphs: [
        'Z dokončené túry se stane stránka, ke které se můžeš vracet: trasa na mapě, fotky z cesty umístěné tam, kde vznikly, tvé poznámky a den zastávku po zastávce. Nic se tu nehodnotí a nikoho nesleduješ.',
        'Plánuješ túru? <a href="/hiking-time-calculator/">Odhadni čas túry</a> v prohlížeči, zdarma a bez účtu.',
      ],
      more: '<a href="/hiking-journal/">Jak Traceata funguje na túrách →</a>',
    },
    both: {
      alt: 'Výškový profil túry, z 2 384 m dolů zhruba na 2 000 m na 6 km, nad fotkou lamy před ruinami',
      heading: 'Můžeš používat obojí',
      paragraphs: [
        'Vyber stezku v AllTrails, pak v Traceata klepni na „Záznam“ a dej telefon pryč. Zaznamenává dál na pozadí, i když je na obrazovce jiná aplikace. Potom máš stoupání, vzdálenost i fotky v telefonu a stopu můžeš exportovat, kdykoli chceš.',
      ],
    },
  },
};

export default copy;
