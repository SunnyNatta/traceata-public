import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'O Traceata', footer: 'O Traceata', menu: 'O aplikacji Traceata' },
    privacy: { nav: 'Prywatność', footer: 'Polityka prywatności', menu: 'Polityka prywatności' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog: podróże, poradniki i nowości' },
    'trip-video': { nav: 'Film z podróży', footer: 'Film z podróży', menu: 'Filmy z podróży z Twoimi zdjęciami' },
    'private-trip-journal': {
      nav: 'Prywatny dziennik',
      footer: 'Prywatny dziennik podróży',
      menu: 'Prywatny dziennik podróży',
    },
    tools: { nav: 'Darmowe narzędzia', footer: 'Darmowe narzędzia', menu: 'Wszystkie darmowe narzędzia' },
    'gpx-viewer': { nav: 'Przeglądarka GPX', footer: 'Przeglądarka GPX', menu: 'Przeglądarka i edytor GPX' },
    'gpx-trimmer': { nav: 'Przycinanie GPX', footer: 'Przycinanie GPX' },
    'merge-gpx-files': { nav: 'Łączenie GPX', footer: 'Łączenie GPX' },
    'split-gpx-file': { nav: 'Dzielenie GPX', footer: 'Dzielenie GPX' },
    'gpx-cleaner': { nav: 'Czyszczenie GPX', footer: 'Czyszczenie GPX' },
    'gpx-converter': { nav: 'Konwerter GPX', footer: 'Konwerter GPX' },
    'photo-location-remover': {
      nav: 'Lokalizacja zdjęć',
      footer: 'Lokalizacja zdjęć',
      menu: 'Usuń lokalizację ze zdjęć',
    },
    'geotag-photos': { nav: 'Geotagowanie zdjęć', footer: 'Geotagowanie zdjęć' },
    'gpx-to-video': { nav: 'GPX na film', footer: 'GPX na film' },
    'travel-year-poster': { nav: 'Plakat podróży', footer: 'Plakat podróży', menu: 'Twój rok na plakacie' },
    'location-history-viewer': {
      nav: 'Historia lokalizacji',
      footer: 'Historia lokalizacji',
      menu: 'Przeglądarka historii lokalizacji',
    },
    'hiking-time-calculator': { nav: 'Czas wędrówki', footer: 'Czas wędrówki' },
    'motorcycle-fuel-range-calculator': { nav: 'Zasięg na baku', footer: 'Zasięg na baku' },
    'pace-speed-converter': { nav: 'Przelicznik tempa', footer: 'Przelicznik tempa' },
    'daylight-calculator': { nav: 'Światło dzienne', footer: 'Światło dzienne' },
    'rever-alternative': { nav: 'Alternatywa dla REVER', footer: 'Alternatywa dla REVER', menu: 'Przejście z REVER' },
    'relive-alternative': {
      nav: 'Alternatywa dla Relive',
      footer: 'Alternatywa dla Relive',
      menu: 'Przejście z Relive',
    },
    'strava-alternative': {
      nav: 'Alternatywa dla Strava',
      footer: 'Alternatywa dla Strava',
      menu: 'Przejście ze Strava',
    },
    'scenic-alternative': {
      nav: 'Alternatywa dla Scenic',
      footer: 'Alternatywa dla Scenic',
      menu: 'Przejście ze Scenic',
    },
    'alltrails-alternative': {
      nav: 'Alternatywa dla AllTrails',
      footer: 'Alternatywa dla AllTrails',
      menu: 'Przejście z AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Alternatywa dla Polarsteps',
      footer: 'Alternatywa dla Polarsteps',
      menu: 'Przejście z Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Alternatywa dla Timeline',
      footer: 'Alternatywa dla Timeline',
      menu: 'Przejście z Google Maps Timeline',
    },
    'motorcycle-ride-tracker': {
      nav: 'Jazda motocyklem',
      footer: 'Jazda motocyklem',
      menu: 'Jazda motocyklem',
    },
    'hiking-journal': { nav: 'Piesze wędrówki', footer: 'Piesze wędrówki', menu: 'Piesze wędrówki' },
    'road-trip-tracker': {
      nav: 'Podróże samochodem',
      footer: 'Podróże samochodem',
      menu: 'Podróże samochodem',
    },
    'paddling-boating-tracker': { nav: 'Na wodzie', footer: 'Na wodzie', menu: 'Na wodzie' },
    'flight-passenger-trip-tracker': {
      nav: 'Loty i przejazdy',
      footer: 'Loty i przejazdy',
      menu: 'Loty i przejazdy jako pasażer',
    },
  },
  menuHeadings: ['Co potrafi', 'Darmowe narzędzia', 'Na Twoje podróże', 'Zmiana aplikacji', 'Twoje dane'],
  toolGroups: {
    gpx: {
      heading: 'Pliki GPX',
      intro: 'Przeglądaj, przycinaj, łącz, dziel, czyść i konwertuj ślady GPS.',
    },
    photos: {
      heading: 'Zdjęcia',
      intro: 'Zobacz, gdzie zrobiono zdjęcie, ukryj to miejsce albo dodaj je ze swojego śladu.',
    },
    history: {
      heading: 'Twoja historia podróży',
      intro: 'Zamień lata śladów i historii lokalizacji w mapy i liczby.',
    },
    plan: {
      heading: 'Zaplanuj podróż',
      intro: 'Szybkie obliczenia dla wędrowców, motocyklistów i wszystkich, którzy ścigają się z zachodem słońca.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'Przeglądarka i edytor GPX',
      summary: 'Zobacz plik GPX na mapie, przytnij go i pobierz czystą kopię.',
    },
    'gpx-trimmer': {
      name: 'Przycinanie GPX',
      summary: 'Utnij początek i koniec śladu i ukryj, gdzie mieszkasz.',
    },
    'merge-gpx-files': {
      name: 'Łączenie plików GPX',
      summary: 'Połącz ślady z kolejnych dni lub jazdę nagraną w częściach w jeden plik GPX.',
    },
    'split-gpx-file': {
      name: 'Dzielenie pliku GPX',
      summary: 'Podziel jeden długi ślad na dni, etapy lub równe części.',
    },
    'gpx-cleaner': {
      name: 'Czyszczenie GPX',
      summary: 'Usuń skoki GPS i skupiska punktów na postojach oraz zmniejsz liczbę punktów.',
    },
    'gpx-converter': {
      name: 'Konwerter plików GPS',
      summary: 'Konwertuj między GPX, KML, KMZ, GeoJSON, TCX i CSV.',
    },
    'gpx-to-video': {
      name: 'GPX na film',
      summary: 'Zamień ślad w film: trasa sama rysuje się na mapie.',
    },
    'photo-location-remover': {
      name: 'Usuwanie lokalizacji ze zdjęć',
      summary: 'Zobacz, gdzie zrobiono Twoje zdjęcia, i usuń z nich lokalizację.',
    },
    'geotag-photos': {
      name: 'Geotagowanie zdjęć',
      summary: 'Dodaj miejsce do zdjęć z aparatu na podstawie śladu GPX.',
    },
    'travel-year-poster': {
      name: 'Plakat roku podróży',
      summary: 'Każda trasa z Twojego roku na jednym plakacie, razem z podsumowaniem.',
    },
    'location-history-viewer': {
      name: 'Przeglądarka historii lokalizacji',
      summary: 'Otwórz eksport z Google Maps Timeline: podróże, miejsca, kraje.',
    },
    'hiking-time-calculator': {
      name: 'Kalkulator czasu wędrówki',
      summary: 'Ile potrwa wędrówka: z dystansu i przewyższenia albo z pliku GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Kalkulator zasięgu na baku',
      summary: 'Zasięg Twojego motocykla i miejsca, gdzie zatankować na trasie.',
    },
    'pace-speed-converter': {
      name: 'Przelicznik tempa i prędkości',
      summary: 'Przeliczaj min/km, min/mi, km/h, mph i węzły oraz oblicz czas.',
    },
    'daylight-calculator': {
      name: 'Kalkulator światła dziennego',
      summary: 'Wschód i zachód słońca, zmierzch i powrót przed zmrokiem.',
    },
  },
  nav: {
    mainNav: 'Główne',
    getApp: 'Pobierz aplikację',
    menu: 'Menu',
    closeMenu: 'Zamknij menu',
    help: 'Pomoc',
    emailSupport: 'Napisz do wsparcia',
    downloadCta: 'Pobierz w App Store',
    language: 'Język',
    changeLanguage: 'Język: {language}. Zmień język',
  },
  footer: {
    siteNav: 'Strona',
    home: 'Strona główna',
    support: 'Wsparcie',
    tagline: 'Aplikacja na iPhone’a. Bez konta, bez chmury.',
  },
};

export default copy;
