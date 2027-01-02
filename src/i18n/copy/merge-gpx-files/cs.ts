import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Spojení souborů GPX online, zdarma a soukromě | Traceata',
  description:
    'Spoj několik souborů GPX do jedné stopy v časovém pořadí i s body trasy. Zdarma a v prohlížeči: tvé soubory se nikdy nenahrávají.',

  faqs: [
    {
      q: 'Nahrávají se moje soubory GPX?',
      a: 'Ne. Spojovač čte tvé soubory v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrávají, neukládají ani nikam neposílají a po zavření stránky z nich nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      id: 'why-do-two-of-my-files-overlap',
      q: 'Proč se dva moje soubory překrývají?',
      a: 'Obvykle stejnou jízdu zaznamenala dvě zařízení, třeba hodinky a telefon, nebo se jeden záznam spustil dřív, než se předchozí zastavil. Spojení i tak funguje, ale překrývající se úsek se nakreslí dvakrát. Chceš-li jízdu jen jednou, odeber jeden z obou souborů ze seznamu.',
    },
    {
      q: 'Zachová spojení tepovou frekvenci a další data?',
      a: 'Ano. Každý bod si ponechá tepovou frekvenci, kadenci, teplotu a další rozšíření přesně tak, jak byly zapsány. Pokud dva soubory používají stejnou předponu pro různá rozšíření, předpona pozdějšího souboru se přejmenuje, aby oba zůstaly platné.',
    },
    {
      q: 'Co se stane s body trasy?',
      a: 'Body trasy ze všech souborů se zachovají v pořadí seznamu. Bod trasy se stejným názvem jako některý dřívější a do 10 metrů od něj se počítá jako duplikát a vynechá se. Plánované trasy se zachovají všechny.',
    },
    {
      q: 'Kolik souborů můžu spojit?',
      a: 'Až 50 souborů najednou a celkem 200 MB, přičemž jeden soubor může mít nejvýše 100 MB. To je pár měsíců každodenních jízd.',
    },
    {
      q: 'Můžu spojit soubory GPX v iPhonu?',
      a: 'Ano. Klepni na „Vybrat soubory GPX“ a v aplikaci Soubory vyber několik souborů najednou, nebo vyber jeden a ostatní přidej tlačítkem „Přidat soubory“.',
    },
  ],

  og: {
    title: 'Spojení souborů GPX: celá cesta v jedné stopě, bez nahrávání',
    description:
      'Přetáhni sem několik souborů GPX, zkontroluj jejich pořadí a stáhni jeden soubor. Všechno se děje ve tvém prohlížeči.',
  },
  tool: {
    name: 'Spojovač GPX od Traceata',
    requirements: 'Pro mapu je potřeba prohlížeč s WebGL',
  },
  steps: [
    { title: 'Přidej soubory.', body: 'Přetáhni je všechny do pole výše, nebo je vyber; další můžeš přidat kdykoli.' },
    {
      title: 'Zkontroluj pořadí.',
      body: 'Soubory jsou seřazené podle času. Podle potřeby soubor posuň nahoru nebo dolů.',
    },
    {
      title: 'Zvol, jak je napojit.',
      body: 'Jedna stopa zachová mezery mezi soubory; jedna čára je propojí; samostatné stopy nechají každý soubor zvlášť.',
    },
    {
      title: 'Použij a stáhni.',
      body: 'Zkontroluj celou cestu a pak klepni na „Stáhnout GPX“. Tvé původní soubory se nezmění.',
    },
  ],
  privacy: [
    'Spojovač čte tvé soubory v prohlížeči. Nikdy se nenahrávají, neukládají ani nikam neposílají.',
    'Tvé původní soubory se nezmění. „Stáhnout GPX“ uloží nový soubor.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvé soubory.',
  ],
  app: {
    heading: 'Měj celou cestu na jednom místě',
    body: 'Traceata, naše aplikace pro iPhone, importuje soubory GPX, KML a FIT do cest, které si uchováš v telefonu, i s fotkami na trase. Bez účtu.',
  },
  kicker: 'Bezplatné spojení GPX',
  heading: 'Spoj soubory GPX do jedné cesty.',
  dek: 'Spoj týden denních stop nebo jízdu zaznamenanou po částech do jednoho souboru GPX. Soubory se čtou tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Spojovač GPX',
  howToHeading: 'Jak spojit soubory GPX',
  dropTitle: 'Přetáhni sem soubory GPX ke spojení',
  dropButton: 'Vybrat soubory GPX',
};

export default copy;
