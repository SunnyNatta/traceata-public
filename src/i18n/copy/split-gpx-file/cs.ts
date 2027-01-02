import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'Rozdělení souboru GPX podle dnů či vzdálenosti | Traceata',
  description:
    'Rozděl jednu stopu GPX na dny, etapy nebo stejné díly, nebo ji rozřízni, kde chceš. Zdarma a v prohlížeči: soubor se nikdy nenahrává.',

  faqs: [
    {
      q: 'Nahrává se můj soubor GPX?',
      a: 'Ne. Rozdělovač čte tvůj soubor v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a po zavření stránky z něj nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Jaké časové pásmo používá rozdělení podle dnů?',
      a: 'Ve výchozím stavu časové pásmo zapsané v časech samotného souboru, takže den končí o půlnoci tam, kde se jelo. Místo toho můžeš přepnout na časové pásmo tohoto zařízení. Dny bez bodů žádný díl netvoří.',
    },
    {
      q: 'Proč je bod řezu v obou dílech?',
      a: 'Při rozdělení na stejné díly nebo v bodech, které zvolíš, bod řezu jeden díl ukončí a další začne, takže díly na mapě navazují bez mezery. Při rozdělení podle dnů nebo v zastávkách je každý bod právě v jednom dílu.',
    },
    {
      q: 'Co se stane s body trasy a trasami?',
      a: 'Každý bod trasy připadne dílu s nejbližším bodem, nebo všem dílům, pokud zaškrtneš „Kopírovat body trasy do každého dílu“. Plánované trasy v souboru zůstanou v dílu 1. Tepová frekvence, kadence a další rozšíření zůstanou u každého bodu.',
    },
    {
      q: 'Jak v iPhonu otevřít ZIP?',
      a: 'Klepni na ZIP v aplikaci Soubory a iPhone ho rozbalí do složky. Chceš-li použít jeden díl, otevři ho odtamtud, nebo místo toho stáhni jen jeden díl.',
    },
    {
      q: 'Je nějaký limit velikosti?',
      a: 'Až 100 MB pro otevřený soubor, stejný limit jako v aplikaci Traceata. Rozdělit jde až na 100 dílů.',
    },
  ],

  og: {
    title: 'Rozdělení GPX: soubor na každý den či etapu, bez nahrávání',
    description:
      'Přetáhni soubor GPX, zvol, jak ho rozdělit, a stáhni díly jeden po druhém nebo jako ZIP. Všechno se děje ve tvém prohlížeči.',
  },
  tool: {
    name: 'Rozdělovač GPX od Traceata',
    requirements: 'Pro mapu je potřeba prohlížeč s WebGL',
  },
  steps: [
    { title: 'Vyber soubor.', body: 'Přetáhni soubor .gpx do pole výše, nebo ho vyber.' },
    {
      title: 'Zvol, jak rozdělit.',
      body: 'Podle dnů, v zastávkách, na stejné díly nebo v bodech, které vybereš na mapě.',
    },
    {
      title: 'Zkontroluj díly.',
      body: 'Každý díl je v seznamu se svou vzdáleností a časem a na mapě má vlastní barvu.',
    },
    { title: 'Stáhni.', body: 'Po jednom dílu, nebo všechny najednou v ZIPu.' },
  ],
  privacy: [
    'Rozdělovač čte tvůj soubor v prohlížeči. Nikdy se nenahrává, neukládá ani nikam neposílá.',
    'Tvůj původní soubor se nezmění. Každé stažení je nový soubor.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvůj soubor.',
  ],
  app: {
    heading: 'Jedna cesta, každý její den',
    body: 'Traceata, naše aplikace pro iPhone, importuje soubory GPX, KML a FIT a uchovává každou cestu i s fotkami a poznámkami v telefonu. Bez účtu.',
  },
  kicker: 'Bezplatný rozdělovač GPX',
  heading: 'Rozděl soubor GPX na dny nebo etapy.',
  dek: 'Rozděl jeden dlouhý záznam na soubor pro každý den, v dlouhých zastávkách, na stejné díly nebo kdekoli chceš. Soubor se čte tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Rozdělovač GPX',
  howToHeading: 'Jak rozdělit soubor GPX',
  dropTitle: 'Přetáhni sem soubor GPX k rozdělení',
  dropButton: 'Vybrat soubor GPX',
};

export default copy;
