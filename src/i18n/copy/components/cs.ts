import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Otázky' },
  appStoreBadge: { alt: 'Stáhnout v App Storu' },
  privacyBadges: {
    label: 'Soukromé v základu',
    items: [
      { bold: 'Žádný', rest: 'účet, nikdy' },
      { bold: 'Žádný', rest: 'cloud, žádný feed' },
      { bold: '100 %', rest: 'v tvém iPhonu' },
      { bold: 'Žádné', rest: 'předplatné' },
    ],
  },
  relatedTools: { heading: 'Další nástroje zdarma', seeAll: 'Všechny nástroje zdarma' },
  toolPage: {
    privateHeading: 'Soukromí už v základu',
    privacyPolicy: 'Viz <a href="/privacy/">zásady ochrany soukromí</a>.',
    getApp: 'Stáhni si Traceata v App Storu',
  },
  tripVideoHook: {
    videoLabel: 'Video z cesty v Traceata: trasa se sama kreslí po mapě a fotky se objevují tam, kde byly pořízeny',
    stillLabel: 'Stránka cesty v Traceata: trasa přes solnou pláň s fotkami připnutými tam, kde byly pořízeny',
    videoCaption: 'Trasa se kreslí sama a tvé fotky se objevují tam, kde vznikly.',
    stillCaption: 'Tvá trasa a každá fotka připnutá tam, kde vznikla. Ve videu se objevují, zatímco se trasa kreslí.',
  },
  routeMap: {
    label: 'Trasa a fotky',
    hint: 'Klepni na špendlík a uvidíš fotku, která tam vznikla. Start je bílá tečka, cíl oranžová.',
  },
  landing: {
    freeTrips: 'Až 5 cest si necháš zdarma.',
    ctaNote: 'Zdarma v App Storu. Až 5 cest si necháš zdarma, navždy.',
    more: 'Další od Traceata',
    videoName: 'Video z cesty v Traceata',
    videoDescription: 'Cesta přehraná jako video: trasa se kreslí sama a fotky se objevují tam, kde byly pořízeny.',
  },
  activityPage: {
    activitiesHeading: 'Vyber si aktivitu',
    activitiesMore:
      'Traceata má 68 aktivit: pěšky, na kolech, na vodě, na sněhu i ve vzduchu. Nevidíš tu svou? Vytvoř si vlastní, s názvem, ikonou a barvou, a vyber její typ, aby se zaznamenávala správně. Vytvoř jich, kolik chceš.',
  },
  alternativePage: {
    moveHeading: 'Vezmi si s sebou historii z aplikace {other}',
    compareHeading: '{other} a Traceata vedle sebe',
    compareNote:
      'Ověřeno podle vlastních stránek aplikace {other} (stav: {checked}). Aplikace se mění, tak si ověř podrobnosti, na kterých ti záleží.',
    strongerHeading: 'V čem {other} umí víc',
    strongerIntro:
      'Traceata je soukromý deník, ne komunita ani plnohodnotná navigace. Zůstaň u aplikace {other}, pokud spoléháš na:',
    related: [
      { href: '/trip-video/', title: 'Videa z cest', text: 'Tvá trasa a fotky jako krátký film.' },
      {
        href: '/private-trip-journal/',
        title: 'Soukromý cestovní deník',
        text: 'Každá cesta uložená jako stránka, jen v tvém telefonu.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Přines staré cesty',
        text: 'GPX, KML, FIT a Apple Health.',
      },
    ],
    sourcesHeading: 'Zdroje',
    sourcesNote:
      'Co tato stránka říká o aplikaci {other}, pochází z těchto stránek (stav: {checked}). {other} je ochranná známka svého vlastníka; Traceata s touto aplikací není nijak spojena.',
  },
};

export default copy;
