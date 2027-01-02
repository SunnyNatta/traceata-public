import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Převodník GPX: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Převeď GPX na KML, KMZ, GeoJSON, TCX nebo CSV a zpět. Zdarma a soubor se převádí ve tvém prohlížeči: nikdy se nenahrává.',

  faqs: [
    {
      q: 'Nahrává se můj soubor?',
      a: 'Ne. Převodník čte tvůj soubor v prohlížeči, přímo ve tvém zařízení, a tam také zapíše nový soubor. Nikdy se nenahrává, neukládá ani nikam neposílá a po zavření stránky z něj nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Umí převádět soubory FIT?',
      a: 'Zatím ne. FIT je binární formát od Garminu a dalších a jeho čtení vyžaduje mnohem víc kódu než ostatní formáty. Aplikace Traceata v iPhonu soubory FIT importuje, stejně jako GPX a KML.',
    },
    {
      q: 'Proč zmizely barvy z mého KML?',
      a: 'Soubor KML může nést barvy, ikony a složky, ale stopa v GPX, GeoJSON, TCX nebo CSV pro ně nemá místo, takže je převodník nečte. KML, které tu vytvoříš, má jeden styl čáry, zlatý, stejný pro každou stopu.',
    },
    {
      q: 'Jak otevřít CSV v Excelu se správnou diakritikou?',
      a: 'CSV se ukládá jako UTF-8 se značkou pořadí bajtů (BOM), podle které Excel a Numbers správně zobrazí diakritiku. Otevři ho přes Soubor, Otevřít, nebo ho přetáhni do aplikace. Pokud Excel pořád ukazuje divné znaky, použij Data, Z textu/CSV a zvol UTF-8.',
    },
    {
      q: 'Co je soubor KMZ?',
      a: 'KMZ je zazipovaný soubor KML, často i s ikonami nebo fotkami. Ukládá je Google Earth. Převodník otevře KML uvnitř a KMZ ukládá jako ZIP, ve kterém je jen doc.kml.',
    },
    {
      q: 'Proč je TCX zašedlé?',
      a: 'TCX je formát pro aktivity a potřebuje čas u každého bodu. Trasa z plánovacího nástroje nebo soubor, který časy ztratil, je nemá, takže TCX je pro ně vypnuté. GPX, KML, GeoJSON a CSV fungují dál.',
    },
  ],

  og: {
    title: 'Převodník GPX: KML, KMZ, GeoJSON, TCX, CSV, bez nahrávání',
    description:
      'Přetáhni soubor GPS, zkontroluj ho na mapě a ulož ho jako GPX, KML, KMZ, GeoJSON, TCX nebo CSV. Všechno se děje ve tvém prohlížeči.',
  },
  tool: {
    name: 'Převodník souborů GPS od Traceata',
    requirements: 'Pro mapu je potřeba prohlížeč s WebGL',
  },
  steps: [
    { title: 'Vyber soubor.', body: 'GPX, KML, KMZ, GeoJSON, TCX nebo CSV; formát se rozpozná sám.' },
    { title: 'Zkontroluj mapu.', body: 'Ukazuje, co se načetlo.' },
    { title: 'Zvol nový formát.', body: 'Poznámky ti řeknou, co se nepřenese.' },
    { title: 'Stáhni.', body: 'Nový soubor se uloží do tvého zařízení.' },
  ],
  privacy: [
    'Převodník čte tvůj soubor v prohlížeči. Nikdy se nenahrává, neukládá ani nikam neposílá.',
    'Tvůj původní soubor se nezmění. Stažení uloží nový soubor.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvůj soubor.',
  ],
  app: {
    heading: 'Přenes své stopy do cestovního deníku',
    body: 'Traceata, naše aplikace pro iPhone, importuje soubory GPX, KML a FIT a uchovává každou cestu v telefonu i s fotkami a poznámkami. Bez účtu.',
  },
  kicker: 'Bezplatný převodník souborů GPS',
  heading: 'Převeď GPX, KML, GeoJSON, TCX a CSV.',
  dek: 'Přenes stopu mezi aplikacemi, mapami a tabulkami. Soubor se převádí tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Převodník souborů GPS',
  howToHeading: 'Jak převést soubor GPS',
  dropTitle: 'Přetáhni sem soubor GPS k převodu',
  dropButton: 'Vybrat soubor',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX nebo CSV. Soubor se čte v tomto prohlížeči a nikdy se nenahrává.',
  reference: {
    heading: 'Co který formát zachová',
    intro:
      'Každý formát zachová čáru stopy. Liší se v tom, co dalšího pojme, proto karta Export ještě před stažením vypíše, co se nepřenese.',
    regionLabel: 'Co který formát zachová',
    formatColumn: 'Formát',
    columns: ['Stopy', 'Časy', 'Výška', 'Body trasy', 'Data senzorů'],
    yes: 'Ano',
    no: 'Ne',
  },
};

export default copy;
