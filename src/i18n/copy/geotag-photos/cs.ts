import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Přidání polohy k fotkám ze stopy GPX, zdarma | Traceata',
  description:
    'Přidej k fotkám z fotoaparátu polohu GPS podle času ve tvé stopě GPX. Zdarma a soukromě: fotky i stopa zůstávají v prohlížeči.',
  faqs: [
    {
      q: 'Nahrávají se moje fotky?',
      a: 'Ne. Fotky i stopa se čtou v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrávají, neukládají ani nikam neposílají a po zavření stránky z nich nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Hodiny ve fotoaparátu šly špatně. Co teď?',
      a: 'Vyber časové pásmo, na které byly hodiny fotoaparátu nastavené. Pokud se předbíhaly nebo zpožďovaly, zadej o kolik minut a sekund, nebo u některé fotky klepni na „Tady byla tato fotka pořízena“ a vyber její místo na stopě: oprava se z toho odvodí a posunou se s ní všechny fotky.',
    },
    {
      q: 'Proč jsou některé fotky daleko od stopy?',
      a: 'Každá fotka připadne bodu stopy, který je časově nejblíž. Fotka pořízená před začátkem stopy, po jejím konci nebo během mezery v záznamu skončí v nejbližším bodě a její řádek ukazuje, jak moc je mimo. Nejdřív zkontroluj časové pásmo a hodiny fotoaparátu.',
    },
    {
      q: 'Funguje to s fotkami RAW nebo HEIC?',
      a: 'Zatím ne. Zatím jsou podporované jen fotky JPEG. V iPhonu nastavíš ukládání nových fotek jako JPEG v Nastavení › Fotoaparát › Formáty › Nejkompatibilnější a sdílení z aplikace Fotky umí JPEG exportovat.',
    },
    {
      q: 'Uvidí polohu Lightroom a Fotky Google?',
      a: 'Poloha se zapisuje jako standardní údaje EXIF GPS, na stejné místo, kam ji ukládají jiné fotoaparáty a telefony, takže ji přečtou aplikace, které polohu fotek čtou. Přidá se jen poloha: obrázek se zkopíruje přesně a tvá vlastní pole s datem a časem zůstanou beze změny.',
    },
    {
      q: 'Potřebuji to, když používám Traceata?',
      a: 'Ne. Traceata, naše aplikace pro iPhone, umístí fotky z cesty na trasu každé cesty podle času, i fotky bez polohy, a uchová je v telefonu.',
    },
  ],
  og: {
    title: 'Přidání polohy k fotkám ze stopy GPX, v prohlížeči',
    description:
      'Spáruj fotky z fotoaparátu se stopou GPX podle času a stáhni kopie se zapsaným místem. Nic se nenahrává.',
  },
  tool: {
    name: 'Přidání polohy k fotkám od Traceata',
    requirements: 'Pro mapu je potřeba prohlížeč s WebGL',
  },
  steps: [
    { title: 'Otevři stopu.', body: 'Přetáhni soubor .gpx do pole výše, nebo ho vyber.' },
    { title: 'Přidej fotky.', body: 'Vyber fotky JPEG ze svého fotoaparátu.' },
    {
      title: 'Srovnej hodiny.',
      body: 'Vyber časové pásmo fotoaparátu, nebo klepni na místo fotky na stopě a nastav tím opravu.',
    },
    { title: 'Stáhni.', body: 'Kopie se zapsanou polohou; tvé originály se nezmění.' },
  ],
  privacy: [
    'Tvé fotky a stopa se čtou v prohlížeči a nikdy se nenahrávají.',
    'Obrázky se kopírují přesně: nic se znovu nekomprimuje.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvé soubory.',
  ],
  app: {
    heading: 'Fotky na trase, automaticky',
    body: 'Traceata, naše aplikace pro iPhone, umístí tvé fotky na trasu každé cesty podle času, i fotky bez polohy, a uchová je v telefonu. Bez účtu.',
  },
  kicker: 'Bezplatné přidání polohy k fotkám',
  heading: 'Dej fotky z fotoaparátu na mapu.',
  dek: 'Fotoaparát ví, kdy která fotka vznikla; tvá stopa GPX ví, kde to bylo. Spáruj je a zapiš místo do kopií svých fotek. Všechno se děje tady v prohlížeči.',
  toolLabel: 'Přidání polohy k fotkám',
  howToHeading: 'Jak přidat k fotkám polohu ze souboru GPX',
  dropTitle: 'Nejdřív sem přetáhni svou stopu GPX',
  dropButton: 'Vybrat soubor GPX',
};

export default copy;
