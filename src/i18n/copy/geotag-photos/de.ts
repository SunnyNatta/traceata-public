import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Fotos mit einer GPX-Spur geotaggen, kostenlos | Traceata',
  description:
    'Füge Kamerafotos GPS-Standorte hinzu, indem ihre Zeit mit deiner GPX-Spur abgeglichen wird. Kostenlos und privat: alles bleibt in deinem Browser.',
  faqs: [
    {
      q: 'Werden meine Fotos hochgeladen?',
      a: 'Nein. Die Fotos und die Spur werden in deinem Browser gelesen, auf deinem eigenen Gerät. Sie werden nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      q: 'Die Uhr meiner Kamera ging falsch. Was tun?',
      a: 'Wähle die Zeitzone, auf die die Kamerauhr eingestellt war. Ging sie vor oder nach, gib ein, um wie viele Minuten und Sekunden, oder tippe bei einem Foto auf „Dieses Foto wurde hier aufgenommen“ und wähle seinen Ort auf der Spur: Daraus ergibt sich die Korrektur, und alle Fotos verschieben sich mit.',
    },
    {
      q: 'Warum liegen manche Fotos weit von der Spur entfernt?',
      a: 'Jedes Foto kommt zu dem Spurpunkt, der seiner Zeit am nächsten liegt. Ein Foto, das vor dem Beginn der Spur, nach ihrem Ende oder während einer Aufzeichnungslücke entstanden ist, landet am nächstgelegenen Punkt, und seine Zeile sagt, wie weit es danebenliegt. Prüfe zuerst Zeitzone und Uhr der Kamera.',
    },
    {
      q: 'Funktioniert es mit RAW- oder HEIC-Fotos?',
      a: 'Noch nicht. Bisher werden nur JPEG-Fotos unterstützt. Auf dem iPhone macht Einstellungen › Kamera › Formate › Maximale Kompatibilität neue Fotos zu JPEG, und beim Teilen aus „Fotos“ lässt sich ein JPEG exportieren.',
    },
    {
      q: 'Sehen Lightroom und Google Fotos den Standort?',
      a: 'Der Standort wird als normale EXIF-GPS-Angabe geschrieben, an derselben Stelle, an der andere Kameras und Handys ihn ablegen. Apps, die den Standort eines Fotos lesen, lesen also auch ihn. Nur der Standort kommt hinzu: Das Bild wird exakt kopiert, und deine eigenen Datums- und Zeitfelder bleiben, wie sie waren.',
    },
    {
      q: 'Brauche ich das, wenn ich Traceata nutze?',
      a: 'Nein. Traceata, unsere iPhone-App, legt die Fotos, die du gemacht hast, über die Zeit auf die Route jeder Tour, auch Fotos ohne Standort, und behält sie auf deinem Handy.',
    },
  ],
  og: {
    title: 'Fotos mit einer GPX-Spur geotaggen, in deinem Browser',
    description:
      'Gleiche Kamerafotos über die Zeit mit deiner GPX-Spur ab und lade Kopien mit eingetragenem Ort herunter. Nichts wird hochgeladen.',
  },
  tool: {
    name: 'Traceata Foto-Geotagger',
    requirements: 'Braucht einen Browser mit WebGL für die Karte',
  },
  steps: [
    { title: 'Öffne die Spur.', body: 'Zieh eine .gpx-Datei nach oben oder wähle eine aus.' },
    { title: 'Füge die Fotos hinzu.', body: 'Wähle JPEG-Fotos von deiner Kamera.' },
    {
      title: 'Gleiche die Uhren ab.',
      body: 'Wähle die Zeitzone der Kamera, oder tippe den Ort eines Fotos auf der Spur an, um die Korrektur festzulegen.',
    },
    { title: 'Herunterladen.', body: 'Kopien mit eingetragenem Standort; deine Originale werden nicht verändert.' },
  ],
  privacy: [
    'Deine Fotos und deine Spur werden in deinem Browser gelesen und nie hochgeladen.',
    'Die Bilder werden exakt kopiert: Nichts wird neu komprimiert.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Dateien.',
  ],
  app: {
    heading: 'Fotos auf der Route, ganz automatisch',
    body: 'Traceata, unsere iPhone-App, legt deine Fotos über die Zeit auf die Route jeder Tour, auch Fotos ohne Standort, und behält sie auf deinem Handy. Kein Konto.',
  },
  kicker: 'Kostenloser Foto-Geotagger',
  heading: 'Bring deine Kamerafotos auf die Karte.',
  dek: 'Deine Kamera weiß, wann jedes Foto entstanden ist; deine GPX-Spur weiß, wo du warst. Gleiche beides ab und schreib den Ort in Kopien deiner Fotos. Alles passiert hier in deinem Browser.',
  toolLabel: 'Foto-Geotagger',
  howToHeading: 'So geotaggst du Fotos mit einer GPX-Datei',
  dropTitle: 'Zieh zuerst deine GPX-Spur hierher',
  dropButton: 'GPX-Datei wählen',
};

export default copy;
