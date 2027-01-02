import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Standort aus Fotos entfernen, kostenlos und privat | Traceata',
  description:
    'Sieh, welche Fotos verraten, wo sie entstanden sind, und entferne den GPS-Standort vor dem Teilen. Im Browser: Fotos werden nie hochgeladen.',
  faqs: [
    {
      q: 'Werden meine Fotos hochgeladen?',
      a: 'Nein. Das Tool liest deine Fotos in deinem Browser, auf deinem eigenen Gerät. Sie werden nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterladen kann, ist der Kartenhintergrund, und nur, wenn du die Karte öffnest.',
    },
    {
      q: 'Leidet die Qualität, wenn der Standort entfernt wird?',
      a: 'Nein. Das Bild wird genau so kopiert, wie es ist, Byte für Byte. Nichts wird neu dekodiert oder komprimiert, daher sieht die bereinigte Kopie genauso aus wie das Original. Entfernt werden nur die versteckten Daten rund um das Bild.',
    },
    {
      q: 'Entfernen Instagram, WhatsApp und andere den Standort nicht sowieso?',
      a: 'Manche ja, manche nicht, und das kann sich ändern. Fotos, die als Datei oder Dokument, per E-Mail oder als Link auf einen Cloud-Ordner verschickt werden, behalten ihren Standort meist. Wenn du dir nicht sicher bist, mach hier zuerst eine Kopie.',
    },
    {
      q: 'Haben Fotos, die ich auf dem iPhone auswähle, noch ihren Standort?',
      a: 'Das hängt von deinem iPhone und deiner iOS-Version ab und davon, ob du aus der Fotomediathek oder aus „Dateien“ auswählst. Füge ein Foto hinzu und sieh dir die Liste an: Zeigt sie das Standort-Abzeichen, trägt das Foto seinen Ort noch. Sagt das Tool, dass HEIC-Fotos nicht gelesen werden können, exportiere das Foto zuerst als JPEG (Einstellungen › Kamera › Formate › Maximale Kompatibilität).',
    },
    {
      q: 'Kann es HEIC-Fotos lesen?',
      a: 'Noch nicht. Bisher werden nur JPEG-Fotos unterstützt. Auf dem iPhone macht Einstellungen › Kamera › Formate › Maximale Kompatibilität neue Fotos zu JPEG, und beim Teilen aus „Fotos“ lässt sich ein JPEG exportieren.',
    },
    {
      q: 'Was steckt sonst noch in den versteckten Daten eines Fotos?',
      a: 'Datum und Uhrzeit, Kamera und Objektiv, die Belichtungseinstellungen und oft ein kleines Vorschaubild. Manche Apps fügen eine Beschreibung, den Namen einer Stadt oder eines Orts und einen Hinweis auf die Software hinzu. Wähle „Alle versteckten Daten“, um alles zu entfernen; das Bild, sein Farbprofil und seine Ausrichtung bleiben erhalten.',
    },
  ],
  og: {
    title: 'Sieh, wo deine Fotos entstanden sind, und entferne es',
    description:
      'Prüfe deine Fotos auf einen versteckten Standort und mach Kopien ohne ihn. Alles passiert in deinem Browser: Die Fotos verlassen nie dein Gerät.',
  },
  tool: {
    name: 'Traceata Foto-Standortentferner',
  },
  steps: [
    { title: 'Füge die Fotos hinzu.', body: 'Zieh JPEG-Fotos nach oben oder wähle sie aus.' },
    {
      title: 'Sieh, welche dich verraten.',
      body: 'Fotos mit Standort stehen oben in der Liste. Öffne die Karte, um die Orte zu sehen.',
    },
    {
      title: 'Wähle, was entfernt wird.',
      body: '„Nur den Ort“ behält Datum und Kamera; „Alle versteckten Daten“ entfernt alles.',
    },
    {
      title: 'Lade die Kopien herunter.',
      body: 'Deine Originale werden nicht verändert. Auf dem iPhone legt „Sichern oder teilen“ die Kopien zurück in „Fotos“.',
    },
  ],
  privacy: [
    'Deine Fotos werden in deinem Browser gelesen. Sie werden nie hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Die Bilder werden exakt kopiert: Nichts wird neu komprimiert, es gibt also keinen Qualitätsverlust.',
    'Die Karte ist aus, bis du sie öffnest. Dann lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a> für die Orte, an denen deine Fotos entstanden sind. Der Kachelserver sieht diese Bereiche, aber nie deine Fotos.',
  ],
  app: {
    heading: 'Fotos auf der Route, privat aufbewahrt',
    body: 'Traceata, unsere iPhone-App, legt die Fotos, die du gemacht hast, auf die Route jeder Tour und behält sie auf deinem Handy. Nichts wird hochgeladen, und du entscheidest, was du teilst.',
  },
  kicker: 'Kostenloser Foto-Standortentferner',
  heading: 'Sieh, wo ein Foto entstanden ist, und entferne es.',
  dek: 'Handys schreiben den Ort in jedes Foto. Prüfe deine Fotos, bevor du sie postest oder verschickst, und mach Kopien ohne Standort. Deine Fotos werden hier in deinem Browser gelesen und verlassen nie dein Gerät.',
  toolLabel: 'Foto-Standortentferner',
  howToHeading: 'So entfernst du den Standort aus Fotos',
  reference:
    'Willst du stattdessen einen Standort hinzufügen? <a href="/geotag-photos/">Fotos mit einer GPX-Spur geotaggen</a>.',
};

export default copy;
