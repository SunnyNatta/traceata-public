import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'Wir erheben nichts' },
  {
    kind: 'p',
    html: 'Die Traceata-App hat keine Konten, keine Server, keine Analysedienste und keine Werbung. Wir erhalten, speichern und verarbeiten keine deiner App-Daten. Es gibt nichts, was gehackt, verkauft oder per Gerichtsbeschluss angefordert werden könnte. Wir haben es schlicht nicht.',
  },
  { kind: 'h2', text: 'Was auf deinem iPhone bleibt' },
  {
    kind: 'p',
    html: 'Deine aufgezeichneten Spuren, Notizen und Titel von Touren, gespeicherte Orte, aus Apple Health importierte Touren und deine App-Einstellungen werden nur auf deinem Gerät gespeichert, im privaten Speicher der App.',
  },
  {
    kind: 'p',
    html: 'Traceata kopiert, importiert oder speichert deine Fotos und Videos nicht. Mit deiner Erlaubnis nutzt die App das Fotos-Framework von Apple, um die Fotos und Videos zu zeigen, die im Zeitraum einer Tour entstanden sind, und um deine Mediathek nach vergangenen Touren zu durchsuchen. Bildunterschriften, die du in Traceata eingibst, werden in diese Fotos geschrieben. Sie bleiben in deiner Fotomediathek: Traceata liest sie auf deinem Gerät und lädt sie nie hoch. Um ein Objekt aus deiner eigenen iCloud-Fotomediathek zu zeigen, kann die App es von dort laden.',
  },
  {
    kind: 'p',
    html: 'Wenn du dein iPhone sicherst, in iCloud oder auf deinem Computer, sind die Daten der App in dieser Sicherung enthalten, wie die Daten jeder anderen App. Diese Sicherung gehört dir, ist verschlüsselt und bleibt zwischen dir und Apple. Wir sehen sie nie.',
  },
  { kind: 'h2', text: 'Standort, Bewegung und Mitteilungen' },
  {
    kind: 'p',
    html: '<b>Standort.</b> Traceata nutzt deinen Standort, um deine Touren aufzuzeichnen und zu zeigen, wo du auf der Karte bist. Während eine Tour aufgezeichnet wird, läuft die Aufzeichnung im Hintergrund weiter. Wenn du den Standortzugriff auf „Immer“ stellst, läuft die Aufzeichnung bei geschlossener App zuverlässiger weiter, und ein mehrtägiges Abenteuer braucht diese Einstellung, weil es tagelang aufzeichnet. Deine Touren werden nur auf deinem iPhone gespeichert und nie an uns gesendet. Einige Funktionen senden Standorte an Apple oder an OpenStreetMap: siehe <a href="#what-leaves">Was dein iPhone verlässt</a>.',
  },
  {
    kind: 'p',
    html: '<b>Bewegung &amp; Fitness.</b> Traceata nutzt Bewegungsdaten, um zu erkennen, wann du stillstehst, damit ein mehrtägiges Abenteuer den Standort nicht mehr nutzen muss und Akku spart, und liest das Barometer, um die Höhe aufzuzeichnen. Bewegungsdaten bleiben auf deinem iPhone und werden nie irgendwohin gesendet.',
  },
  {
    kind: 'p',
    html: '<b>Mitteilungen.</b> Erinnerungen, etwa die abendliche Rückfrage während eines mehrtägigen Abenteuers, werden von der App auf deinem iPhone geplant. Es gibt keinen Push-Server, und nichts über deine Tour verlässt dein Gerät, um sie zu senden.',
  },
  { kind: 'h2', text: 'Was dein iPhone verlässt', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata hat keine Server, daher kommt nichts davon bei uns an. Diese Anfragen gehen direkt von deinem iPhone an den genannten Dienst, der dabei auch deine IP-Adresse sieht, wie jeder Server.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Ortsnamen.</b> Um deine Touren und die Orte darauf zu benennen, auch Touren, die du aus Dateien oder aus Apple Health importierst, sendet Traceata eine Koordinate an <a href="https://www.apple.com/legal/privacy/">Apple</a>. Das geschieht für Tourtitel, die Geschichte und das Journal einer Tour, PDFs, Reisen, Postkarten und Pläne.',
      '<b>Touren aus deinen Fotos.</b> Ab Version 1.5.0 kann Traceata vergangene Touren anhand von Zeit und Ort deiner Fotos finden. Die Suche läuft auf deinem iPhone. Um eine gefundene Tour und ihre Orte zu benennen, sendet die App deren Koordinaten an <a href="https://www.apple.com/legal/privacy/">Apple</a>. Deine Fotos werden nicht gesendet.',
      '<b>Planung, Suche und Neuberechnung.</b> Beim Erstellen einer Route werden ihre Punkte an <a href="https://www.apple.com/legal/privacy/">Apple Maps</a> gesendet. Bei der Suche nach einem Ort werden deine Suchbegriffe und der Kartenbereich gesendet. Wenn du eine Route verlässt, der du folgst, und ein neuer Weg zurück berechnet wird, werden auch deine Position und ein Punkt auf der Route gesendet.',
      '<b>Stoppschilder.</b> Wenn du einer Straßen- oder Radroute folgst, fragt Traceata über overpass-api.de bei <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a> die Stoppschilder in den Kartenquadraten (etwa 2 km) ab, die die Route durchquert. Die App sendet weder deine Position noch deine Route noch deine Touren, aber die Quadrate zeigen ungefähr, wo die Route verläuft. Der Dienst sieht außerdem die Version der App. Die Quadrate werden 30 Tage auf deinem iPhone gespeichert. Stoppschilddaten © OpenStreetMap-Mitwirkende.',
      '<b>Karten.</b> Das Anzeigen einer Karte oder das Zeichnen einer Karte in ein Video, ein Bild oder ein PDF lädt Kartenbilder von <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, daher sieht Apple den Bereich.',
    ],
  },
  { kind: 'h2', text: 'Fotos' },
  {
    kind: 'p',
    html: 'Mit deiner Erlaubnis liest Traceata Fotos in deiner Fotomediathek auf deinem iPhone: um sie dem Zeitfenster einer Tour zuzuordnen und um die Mediathek anhand von Aufnahmezeit und -ort nach vergangenen Touren zu durchsuchen. Wenn du eine Bildunterschrift eingibst, schreibt Traceata sie in dieses Foto. Um ein in iCloud-Fotos gespeichertes Objekt zu zeigen, kann die App es aus deiner eigenen iCloud laden. Fotos werden nicht in die App kopiert und von Traceata nie hochgeladen.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Wenn du dich für den Import aus Apple Health entscheidest, bittet Traceata um reinen Lesezugriff auf deine Workouts und deren GPS-Routen. Die App liest Art, Datum, Dauer, Strecke und Route jedes Workouts, damit du deine Workouts auflisten und die mit Route als Touren sichern kannst. Workouts ohne GPS-Route werden nicht gesichert. Traceata schreibt nie etwas in Apple Health.',
  },
  {
    kind: 'p',
    html: 'Eine aus einem Workout gesicherte Tour wird wie jede andere Tour nur auf deinem iPhone gespeichert. Deine Health-Daten werden nie an uns gesendet, verkauft oder für Werbung genutzt. Wie bei jeder Tour kann für eine aus einem Workout gesicherte Tour eine Koordinate an Apple gesendet werden, um sie zu benennen. Traceata hat keine Server.',
  },
  {
    kind: 'p',
    html: 'Der automatische Import ist optional und aus, bis du ihn einschaltest, jeweils für eine Workout-Art. Vergangene Workouts werden nur importiert, wenn du das beim Einschalten einer Art auswählst. Ist er eingeschaltet, kann iOS Traceata im Hintergrund wecken, wenn ein neues Workout aufgezeichnet wird, damit die App danach sehen und es als Tour sichern kann. Sie prüft nur, solange der automatische Import eingeschaltet ist, und nur für die Workout-Arten, die du ausgewählt hast. Schaltest du eine Art aus, endet das für diese Art, und die Touren, die du schon hast, bleiben erhalten.',
  },
  {
    kind: 'p',
    html: 'Du kannst den Zugriff jederzeit in der Health-App (dein Profil, dann Apps) oder in den iOS-Einstellungen unter Health, dann Datenzugriff &amp; Geräte, ändern oder widerrufen. Wenn du in Traceata eine Tour löschst, wird in Apple Health nie etwas geändert oder gelöscht.',
  },
  { kind: 'h2', text: 'Karten' },
  {
    kind: 'p',
    html: 'Kartenbilder werden von Apple Maps geladen und unterliegen der <a href="https://www.apple.com/legal/privacy/">Datenschutzrichtlinie von Apple</a>. Traceata lädt deine aufgezeichneten Spuren nicht hoch.',
  },
  { kind: 'h2', text: 'Diktat, Diagnose und Käufe' },
  {
    kind: 'p',
    html: 'Beim Diktieren einer Notiz wird die Spracherkennung auf deinem iPhone genutzt. Eine Diagnosedatei, ohne Standorte und ohne Inhalte deiner Touren, verlässt dein iPhone nur, wenn du sie sendest. Käufe werden von Apple abgewickelt; wir erhalten keine Zahlungsdaten.',
  },
  { kind: 'h2', text: 'Teilen' },
  {
    kind: 'p',
    html: 'Exporte und das iOS-Teilen-Menü gibt es nur, wenn du darauf tippst. Sobald du etwas teilst, gelten für diese Kopie die Regeln des Ortes, an den du sie gesendet hast.',
  },
  { kind: 'h2', text: 'Diese Website' },
  {
    kind: 'p',
    html: 'Diese Website (nicht die App) nutzt Cloudflare Web Analytics, um Besuche zusammengefasst zu zählen: welche Seiten aufgerufen werden, die verweisende Website sowie Land, Browser und Geräteart. Die Analyse verwendet keine Cookies, speichert nichts auf deinem Gerät und verfolgt weder einzelne Besucher noch dich über Websites hinweg. Die Traceata-App enthält keinerlei Analysedienste.',
  },
  {
    kind: 'p',
    html: 'Wenn du auf dieser Website eine Sprache auswählst, speichern wir diese Wahl im lokalen Speicher deines Browsers, damit sich die Seiten beim nächsten Mal in dieser Sprache öffnen. Sie bleibt auf deinem Gerät und wird nie an uns gesendet. Du kannst sie entfernen, indem du die Daten dieser Website in deinem Browser löschst.',
  },
  {
    kind: 'p',
    html: 'Links von dieser Website zum App Store geben an, auf welcher Art von Seite sie stehen, etwa bei einem Tool oder im Blog, oder auf übersetzten Seiten, in welcher Sprache die Seite ist. Über dich sagen sie nichts. Apple zeigt uns nur Summen: wie viele Downloads von jeder Art von Seite oder Sprache aus gestartet wurden.',
  },
  {
    kind: 'p',
    html: 'Die <a href="/tools/">kostenlosen Tools</a> auf dieser Website lesen deine Dateien in deinem Browser. Dateien werden nie hochgeladen, gespeichert oder an uns oder sonst jemanden gesendet, und nichts bleibt erhalten, wenn du die Seite schließt. Um eine Karte zu zeichnen, lädt dein Browser Kartenkacheln von OpenFreeMap, die über Cloudflare ausgeliefert werden. Diese Anfragen zeigen deine IP-Adresse und den Kartenbereich, den du dir ansiehst, aber nicht deine Dateien. Das Foto-Standort-Tool lädt Kartenkacheln nur, wenn du seine Karte öffnest. Das Tool „GPX zu Video“ zeichnet die Karte aus denselben Kacheln in das Video; das Video entsteht auf deinem Gerät und wird nie hochgeladen. Das Reiseposter zeichnet seine Karte selbst aus Grenzen, die in die Seite eingebaut sind, und lädt daher keine Kartenkacheln. Der Standortverlauf-Viewer ermittelt auf deinem Gerät, wo du wohnst, um Touren zu finden; er zeigt diesen Ort nie an und schreibt ihn nie in Dateien. Seine Karte lädt Kacheln nur, wenn du auf „Auf einer Karte zeigen“ tippst. Der Tageslicht-Rechner kann den Standort deines Geräts verwenden, wenn du ihn darum bittest; der Standort bleibt auf deinem Gerät. Seine Karte lädt Kacheln nur, wenn du auf „Auf einer Karte wählen“ tippst.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Kinder' },
  {
    kind: 'p',
    html: 'Die Traceata-App erhebt nicht wissentlich Daten von irgendjemandem, auch nicht von Kindern unter 13 Jahren, denn sie erhebt überhaupt keine Daten von irgendjemandem.',
  },
  { kind: 'h2', text: 'Änderungen' },
  {
    kind: 'p',
    html: 'Sollte sich diese Erklärung jemals ändern, wird die aktualisierte Fassung hier mit einem neuen Gültigkeitsdatum veröffentlicht. Bei der Bauweise der App würde jede Änderung etwas beschreiben, womit wir neu begonnen haben, und das würde auch in der App selbst beschrieben.',
  },
  { kind: 'h2', text: 'Kontakt' },
  {
    kind: 'p',
    html: 'Fragen zu dieser Erklärung: <a href="mailto:support@traceata.com">support@traceata.com</a>',
  },
];

const copy: PrivacyCopy = {
  title: 'Datenschutzerklärung – Traceata',
  description: 'Traceata erhebt nichts. Die vollständige Datenschutzerklärung für die iOS-App Traceata.',
  heading: 'Datenschutzerklärung von Traceata',
  effective: '<b>Gültig ab:</b> {date}',
  summary:
    'Traceata ist ein privates Reisetagebuch, das deine Touren auf deinem Gerät behält. Wir haben keine Server und erhalten nichts. Einige Funktionen brauchen Apple Maps oder OpenStreetMap, und diese Seite sagt genau, was an sie gesendet wird.',
  blocks,
};

export default copy;
