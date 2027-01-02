import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'O aplikaci', footer: 'O aplikaci', menu: 'O aplikaci Traceata' },
    privacy: { nav: 'Soukromí', footer: 'Zásady ochrany soukromí', menu: 'Zásady ochrany soukromí' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog: cesty, návody a novinky' },
    'trip-video': { nav: 'Video z cesty', footer: 'Video z cesty', menu: 'Videa z cest s tvými fotkami' },
    'private-trip-journal': {
      nav: 'Soukromý deník',
      footer: 'Soukromý cestovní deník',
      menu: 'Soukromý cestovní deník',
    },
    tools: { nav: 'Nástroje zdarma', footer: 'Nástroje zdarma', menu: 'Všechny nástroje zdarma' },
    'gpx-viewer': { nav: 'Prohlížeč GPX', footer: 'Prohlížeč GPX', menu: 'Prohlížeč a editor GPX' },
    'gpx-trimmer': { nav: 'Oříznutí GPX', footer: 'Oříznutí GPX' },
    'merge-gpx-files': { nav: 'Spojení GPX', footer: 'Spojení GPX' },
    'split-gpx-file': { nav: 'Rozdělení GPX', footer: 'Rozdělení GPX' },
    'gpx-cleaner': { nav: 'Čištění GPX', footer: 'Čištění GPX' },
    'gpx-converter': { nav: 'Převodník GPX', footer: 'Převodník GPX' },
    'photo-location-remover': {
      nav: 'Poloha fotek',
      footer: 'Poloha fotek',
      menu: 'Odebrání polohy z fotek',
    },
    'geotag-photos': { nav: 'Poloha do fotek', footer: 'Poloha do fotek' },
    'gpx-to-video': { nav: 'GPX na video', footer: 'GPX na video' },
    'travel-year-poster': { nav: 'Cestovní plakát', footer: 'Cestovní plakát', menu: 'Tvůj rok jako plakát' },
    'location-history-viewer': {
      nav: 'Historie polohy',
      footer: 'Historie polohy',
      menu: 'Prohlížeč historie polohy',
    },
    'hiking-time-calculator': { nav: 'Čas túry', footer: 'Čas túry' },
    'motorcycle-fuel-range-calculator': { nav: 'Dojezd na nádrž', footer: 'Dojezd na nádrž' },
    'pace-speed-converter': { nav: 'Převod tempa', footer: 'Převod tempa' },
    'daylight-calculator': { nav: 'Denní světlo', footer: 'Denní světlo' },
    'rever-alternative': { nav: 'Alternativa k REVER', footer: 'Alternativa k REVER', menu: 'Přechod z REVER' },
    'relive-alternative': { nav: 'Alternativa k Relive', footer: 'Alternativa k Relive', menu: 'Přechod z Relive' },
    'strava-alternative': { nav: 'Alternativa ke Stravě', footer: 'Alternativa ke Stravě', menu: 'Přechod ze Stravy' },
    'scenic-alternative': { nav: 'Alternativa ke Scenic', footer: 'Alternativa ke Scenic', menu: 'Přechod ze Scenic' },
    'alltrails-alternative': {
      nav: 'Alternativa k AllTrails',
      footer: 'Alternativa k AllTrails',
      menu: 'Přechod z AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Alternativa k Polarsteps',
      footer: 'Alternativa k Polarsteps',
      menu: 'Přechod z Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Alternativa k Timeline',
      footer: 'Alternativa k Timeline',
      menu: 'Přechod z Google Maps Timeline',
    },
    'motorcycle-ride-tracker': { nav: 'Jízdy na motorce', footer: 'Jízdy na motorce', menu: 'Jízdy na motorce' },
    'hiking-journal': { nav: 'Turistika', footer: 'Turistika', menu: 'Turistika' },
    'road-trip-tracker': { nav: 'Cesty autem', footer: 'Cesty autem', menu: 'Cesty autem' },
    'paddling-boating-tracker': { nav: 'Na vodě', footer: 'Na vodě', menu: 'Na vodě' },
    'flight-passenger-trip-tracker': {
      nav: 'Lety a spolujízdy',
      footer: 'Lety a spolujízdy',
      menu: 'Lety a spolujízdy',
    },
  },
  menuHeadings: ['Co umí', 'Nástroje zdarma', 'Pro tvé cesty', 'Přechod z jiných aplikací', 'Tvá data'],
  toolGroups: {
    gpx: {
      heading: 'Soubory GPX',
      intro: 'Prohlížej, ořezávej, spojuj, rozděluj, čisti a převáděj stopy GPS.',
    },
    photos: {
      heading: 'Fotky',
      intro: 'Zjisti, kde byla fotka pořízena, skryj to, nebo polohu doplň ze své stopy.',
    },
    history: {
      heading: 'Tvá cestovní historie',
      intro: 'Udělej z let stop a historie polohy mapy a čísla.',
    },
    plan: {
      heading: 'Plánování cesty',
      intro: 'Rychlé výpočty pro turisty, jezdce a každého, kdo závodí se západem slunce.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'Prohlížeč a editor GPX',
      summary: 'Zobraz soubor GPX na mapě, ořízni ho a stáhni si čistou kopii.',
    },
    'gpx-trimmer': {
      name: 'Oříznutí GPX',
      summary: 'Odstřihni začátek a konec stopy a skryj, kde bydlíš.',
    },
    'merge-gpx-files': {
      name: 'Spojení souborů GPX',
      summary: 'Spoj denní stopy nebo jízdu zaznamenanou po částech do jednoho GPX.',
    },
    'split-gpx-file': {
      name: 'Rozdělení souboru GPX',
      summary: 'Rozděl jednu dlouhou stopu na dny, etapy nebo stejné části.',
    },
    'gpx-cleaner': {
      name: 'Čištění GPX',
      summary: 'Odstraň výkyvy GPS a shluky bodů na zastávkách a sniž počet bodů.',
    },
    'gpx-converter': {
      name: 'Převodník souborů GPS',
      summary: 'Převáděj mezi GPX, KML, KMZ, GeoJSON, TCX a CSV.',
    },
    'gpx-to-video': {
      name: 'GPX na video',
      summary: 'Udělej ze stopy video: trasa se sama kreslí po mapě.',
    },
    'photo-location-remover': {
      name: 'Odebrání polohy z fotek',
      summary: 'Zjisti, kde byly tvé fotky pořízeny, a polohu z nich odeber.',
    },
    'geotag-photos': {
      name: 'Poloha do fotek',
      summary: 'Doplň fotkám z fotoaparátu místo podle své stopy GPX.',
    },
    'travel-year-poster': {
      name: 'Plakát cestovního roku',
      summary: 'Všechny trasy tvého roku na jednom plakátu, i se součty.',
    },
    'location-history-viewer': {
      name: 'Prohlížeč historie polohy',
      summary: 'Otevři svůj export z Google Maps Timeline: cesty, místa, země.',
    },
    'hiking-time-calculator': {
      name: 'Kalkulačka času túry',
      summary: 'Jak dlouho túra potrvá, podle vzdálenosti a stoupání nebo podle GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Kalkulačka dojezdu na nádrž',
      summary: 'Dojezd tvé motorky a kde na trase natankovat.',
    },
    'pace-speed-converter': {
      name: 'Převodník tempa a rychlosti',
      summary: 'Převáděj min/km, min/mi, km/h, mph a uzly a dopočítej čas.',
    },
    'daylight-calculator': {
      name: 'Kalkulačka denního světla',
      summary: 'Východ a západ slunce, soumrak a návrat před setměním.',
    },
  },
  nav: {
    mainNav: 'Hlavní',
    getApp: 'Stáhnout aplikaci',
    menu: 'Menu',
    closeMenu: 'Zavřít menu',
    help: 'Nápověda',
    emailSupport: 'Napsat podpoře',
    downloadCta: 'Stáhnout v App Storu',
    language: 'Jazyk',
    changeLanguage: 'Jazyk: {language}. Změnit jazyk',
  },
  footer: {
    siteNav: 'Web',
    home: 'Úvod',
    support: 'Podpora',
    tagline: 'Aplikace pro iPhone. Žádný účet, žádný cloud.',
  },
};

export default copy;
