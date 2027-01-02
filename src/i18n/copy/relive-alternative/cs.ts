// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existuje alternativa k Relive, která funguje bez účtu?',
    a: 'Traceata dělá videa z cest s tvými fotkami a nepotřebuje vůbec žádný účet. Nemá servery: tvé cesty a fotky zůstávají v tvém iPhonu a video se vytváří tam.',
  },
  {
    q: 'Existuje alternativa k Relive bez předplatného?',
    a: 'Traceata nemá předplatné. Až 5 cest si můžeš nechat zdarma; jednorázová platba odemkne neomezené cesty a plná videa: všechny formáty, až 60 sekund, 4K nebo 60 fps, satelitní mapy a až 20 fotek.',
  },
  {
    q: 'Čím se video z Traceata liší od videa z Relive?',
    a: 'Obě ukazují tvou trasu s fotkami podél ní. Videa z Relive jsou ve 3D a s Relive Plus můžou mít hudbu a videoklipy. Videa z Traceata hudbu nemají; připínají tvé fotky a poznámky k místům, kde vznikly, a vznikají v tvém iPhonu, bez nahrávání.',
  },
  {
    q: 'Kolik fotek může mít bezplatné video?',
    a: 'V Traceata ukáže bezplatné video až 3 fotky a 3 poznámky a odemknutí to zvýší na 20 fotek. Podle centra nápovědy Relive umožňuje jeho bezplatná verze až 10 fotek a klipů a Relive Plus až 100.',
  },
  {
    q: 'Můžu své aktivity přenést z Relive do Traceata?',
    a: 'Ano, jako soubory GPX. Podle centra nápovědy Relive jdi na relive.com/settings/my-data a klikni na Download GPX. Pak soubory importuj do Traceata. Pokud tvé aktivity pocházejí z Apple Health nebo z Garminu, můžeš je přenést i přímo odtamtud.',
  },
  {
    q: 'Importuje Traceata automaticky z Garminu, Suunta nebo Polaru jako Relive?',
    a: 'Ne. Traceata importuje tréninky z Apple Health, automaticky, pokud to zapneš, a otevírá soubory GPX, KML a FIT, třeba soubory FIT z hodinek a cyklopočítačů Garmin. K účtům Garmin Connect, Suunto ani Polar se nepřipojuje.',
  },
  {
    q: 'Je Traceata pro Android?',
    a: 'Ne. Traceata je jen pro iPhone.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Alternativa k Relive: soukromá videa z cest bez účtu | Traceata',
  description:
    'Hledáš alternativu k Relive? Traceata udělá z túr, jízd a cest videa s tvými fotkami, přímo v iPhonu. Bez účtu, bez předplatného.',
  og: {
    title: 'Soukromá alternativa k Relive: videa z cest vytvořená v iPhonu',
    description:
      'Tvá trasa se sama kreslí a fotky vyskakují tam, kde vznikly. Bez účtu, bez předplatného, bez nahrávání.',
  },
  kicker: 'Alternativa k Relive',
  h1: 'Soukromá alternativa k Relive: tvé cesty jako videa, vytvořená v iPhonu.',
  dek: 'Traceata udělá z túry, jízdy nebo road tripu krátké video: trasa se sama kreslí přes mapu a fotky vyskakují tam, kde vznikly. Žádný účet ani předplatné a video vzniká v tvém telefonu, bez nahrávání.',
  checked: 'prosinec 2026',
  strengths: [
    '3D videa s hudbou a videoklipy (Relive Plus).',
    'Víc fotek v bezplatném videu: až 10 fotek a klipů proti 3 v Traceata.',
    'Automatický import z Garmin Connect, Suunto, Polar a dalších služeb.',
    'Aplikaci pro Android.',
  ],
  rows: [
    {
      label: 'Účet',
      other: 'Účet Relive; export GPX je na relive.com',
      traceata: 'Žádný, nikdy',
    },
    {
      label: 'Data propojená s tebou (údaje o soukromí v App Storu)',
      other:
        'Zdraví a fitness, přesná poloha, jméno a e-mail, kontakty, fotky a videa, historie hledání, identifikátory, používání a diagnostika',
      traceata: 'Žádná: Traceata nemá servery a nic neshromažďuje',
    },
    {
      label: 'Bezplatné video',
      other: 'Až 10 fotek a klipů',
      traceata: 'Na výšku, 15 sekund, 1080p, až 3 fotky a 3 poznámky',
    },
    {
      label: 'Placené video',
      other: 'Relive Plus: až 100 fotek a klipů, hudba, HD, úpravy, kolikrát chceš',
      traceata: 'Všechny formáty, až 60 sekund, 4K nebo 60 fps, satelitní mapy, až 20 fotek',
    },
    {
      label: 'Odkud se berou aktivity',
      other: 'Zaznamenané v aplikaci, nebo importované z Apple Health, Garmin Connect, Suunto, Polar a dalších',
      traceata: 'Zaznamenané v aplikaci, nebo importované z Apple Health a ze souborů GPX, KML či FIT',
    },
    {
      label: 'Cena',
      other: 'Relive Plus, měsíční nebo roční předplatné',
      traceata: '5 cest zdarma, nebo jednorázová platba',
    },
  ],
  moveSteps: [
    '<b>Stáhni si GPX z Relive.</b> Podle centra nápovědy Relive jdi na relive.com/settings/my-data a klikni na Download GPX.',
    '<b>Nebo jdi ke zdroji.</b> Pokud aktivita pochází z Apple Health, importuj ji do Traceata raději ze Zdraví. Hodinky a cyklopočítače Garmin vytvářejí soubory FIT, které Traceata také otevře.',
    '<b>Importuj do Traceata.</b> Na kartě Cesty klepni na „Importovat“ a vyber soubory, nebo je otevři z aplikace Soubory, Mail či přes AirDrop. Pokud má soubor časy, fotky z knihovny pořízené během aktivity se k ní na mapě přidají. <a href="/blog/import-gpx-fit-apple-health/">Víc o importu</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Relive v App Storu, včetně soukromí aplikace',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Nápověda Relive: počet fotek a videí ve videu Relive',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Nápověda Relive: jak exportovat aktivitu',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: 'Vybrané fotky pro video z cesty, zvolené za tebe: železniční koleje, rezavý vlak, sůl v dlani, kaktus a vlajky',
      heading: 'Video bez nahrávání',
      paragraphs: [
        'Otevři cestu a vytvoř video. Traceata za tebe vybere fotky z těch, které vznikly během cesty, podle času a místa pořízení, a ty je můžeš vyměnit. Prohlédni si náhled a pak video vytvoř v iPhonu. Tvá cesta se nikam nenahrává, pokud ji nesdílíš. <a href="/trip-video/">Jak fungují videa z cest →</a>',
      ],
    },
    journal: {
      alt: 'Stránka cesty čtená jako deník: kapitola se dvěma lidmi se zdviženýma rukama na solné pláni a dalších 14 fotek',
      heading: 'A deník, který ti zůstane',
      paragraphs: [
        'Video je jen jedna část. Každá cesta je zároveň stránka, ke které se můžeš vracet: trasa na mapě, fotky a poznámky tam, kde vznikly, den zastávku po zastávce a grafy rychlosti a výšky. Všechno zůstává v tvém telefonu.',
      ],
      more: '<a href="/private-trip-journal/">Co v Traceata znamená soukromí →</a>',
    },
  },
};

export default copy;
