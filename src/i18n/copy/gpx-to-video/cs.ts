import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX na video: animuj svou trasu, zdarma, bez nahrávání | Traceata',
  description:
    'Proměň soubor GPX ve video z cesty: trasa se sama kreslí na mapě a vzdálenost, čas i stoupání přibývají. Zdarma, vzniká v prohlížeči.',
  faqs: [
    {
      q: 'Nahrává se můj soubor GPX, aby vzniklo video?',
      a: 'Ne. Tvůj prohlížeč soubor přečte a každý snímek vykreslí ve tvém zařízení. Stahuje se jen mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Co dostanu?',
      a: 'Soubor MP4 v 720p nebo 1080p, na výšku, čtvercový nebo na šířku, dlouhý 15, 30 nebo 60 sekund, připravený pro Instagram, TikTok, YouTube nebo do zprávy.',
    },
    {
      q: 'Funguje to na iPhonu a Androidu?',
      a: 'Ano, v aktuálním Safari, Chromu, Edgi nebo Firefoxu. Telefonu trvá vytvoření videa o něco déle než počítači.',
    },
    {
      q: 'Můj soubor nemá časy. Může z něj i tak být video?',
      a: 'Ano. Trasa se pak kreslí rovnoměrným tempem po celé délce a čas se ve statistikách vynechá.',
    },
    {
      q: 'Proč je v rohu uvedený autor mapy?',
      a: 'Mapa vychází z dat OpenStreetMap, jejichž licence žádá uvedení autorů všude, kde se mapa zobrazuje, a to i ve videu.',
    },
  ],
  og: {
    title: 'GPX na video: animuj svou trasu v prohlížeči',
    description:
      'Přetáhni soubor GPX a získej MP4, ve kterém se trasa sama kreslí na mapě a vzdálenost, čas i stoupání přibývají. Nic se nenahrává.',
  },
  tool: {
    name: 'GPX na video od Traceata',
    requirements: 'Vyžaduje prohlížeč s WebGL a kódováním videa WebCodecs',
  },
  steps: [
    {
      title: 'Otevři stopu.',
      body: 'Přetáhni sem soubor GPX, případně KML, TCX nebo GeoJSON. Pokud chceš ve videu fotky, přidej je na kartě Fotky.',
    },
    {
      title: 'Zvol tvar a délku.',
      body: 'Na výšku pro stories, čtverec pro feed, na šířku pro obrazovku. 15, 30 nebo 60 sekund, v 720p nebo 1080p.',
    },
    {
      title: 'Vytvoř ho a ulož MP4.',
      body: 'Tvůj prohlížeč vykreslí každý snímek a uloží MP4, které můžeš zveřejnit kdekoli. Nic se nenahrává.',
    },
  ],
  privacy: [
    'Tvá stopa a fotky se čtou v prohlížeči. Video vzniká ve tvém zařízení a nic z toho se nenahrává, neukládá ani nikam neposílá.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvé soubory.',
  ],
  app: {
    heading: 'Chceš satelitní mapy a fotky vybrané za tebe?',
    body: 'Aplikace Traceata v iPhonu zaznamená cestu, najde tvé fotky podle času a místa a vytvoří video se satelitními mapami, poznámkami a až ve 4K. Až 5 cest zdarma. <a href="/trip-video/">Podívej se na videa z cesty v aplikaci</a>.',
  },
  kicker: 'Bezplatný nástroj',
  heading: 'Proměň soubor GPX ve video z cesty',
  dek: 'Trasa se sama kreslí přes mapu a vzdálenost, čas i stoupání přibývají. Tvé fotky můžou vyskočit tam, kde vznikly. Všechno se tvoří v prohlížeči a nic se nenahrává.',
  toolLabel: 'GPX na video',
  howToHeading: 'Jak proměnit soubor GPX ve video',
  dropTitle: 'Přetáhni sem soubor GPX a vytvoř video',
  dropButton: 'Vybrat soubor GPX',
};

export default copy;
