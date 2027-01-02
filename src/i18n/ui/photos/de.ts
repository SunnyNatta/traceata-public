import type { PluralForms } from '../../../lib/calc/words';
import type { PhotosUi } from './en';

const forms = (set: PluralForms): PluralForms => set;

const ui: PhotosUi = {
  messages: {
    unsupported: {
      heic: 'HEIC-Fotos können noch nicht gelesen werden. Teile oder exportiere sie als JPEG (auf dem iPhone: Einstellungen › Kamera › Formate › Maximale Kompatibilität, oder teile sie aus der Fotos-App).',
      unsupported: 'Vorerst werden nur JPEG-Fotos unterstützt.',
      damaged: 'Dieses Foto konnte nicht gelesen werden. Es ist vielleicht beschädigt.',
    },
    tooBig: '{name} ist größer als 50 MB und wurde nicht hinzugefügt.',
    tooMany: forms({
      one: 'Es können höchstens 500 Fotos auf einmal geprüft werden. {n} Foto wurde nicht hinzugefügt.',
      other: 'Es können höchstens 500 Fotos auf einmal geprüft werden. {n} Fotos wurden nicht hinzugefügt.',
    }),
    summary: {
      noneOne: 'Dieses Foto zeigt nicht, wo es aufgenommen wurde.',
      noneMany: forms({ other: 'Keines dieser {n} Fotos zeigt, wo es aufgenommen wurde.' }),
      lead: forms({ one: '{located} von {total} Foto', other: '{located} von {total} Fotos' }),
      rest: forms({ one: ' zeigt, wo es aufgenommen wurde.', other: ' zeigen, wo sie aufgenommen wurden.' }),
    },
    cleaned: forms({
      one: '{n} bereinigte Kopie erstellt. Deine Originalfotos bleiben unverändert.',
      other: '{n} bereinigte Kopien erstellt. Deine Originalfotos bleiben unverändert.',
    }),
    download: {
      empty: 'Bereinigte Fotos herunterladen',
      count: forms({ one: '{n} bereinigtes Foto herunterladen', other: '{n} bereinigte Fotos herunterladen' }),
    },
    tooBigBatch:
      'Diese Fotos sind zusammen größer als 1 GB. Wähle einige ab, um sie in kleineren Portionen herunterzuladen.',
    shareLimit: 'Teile bis zu 50 Fotos auf einmal.',
    shareFailed:
      'Das Teilen-Menü hat sich nicht geöffnet. Wähle noch einmal „Sichern oder teilen“ oder lade sie herunter.',
    cleanFailed: 'Einige Fotos konnten nicht bereinigt werden. Sie sind in der Liste markiert.',
    cleaning: forms({
      one: '{done} von {total} Foto wird bereinigt…',
      other: '{done} von {total} Fotos werden bereinigt…',
    }),
    reading: forms({ one: '{done} von {total} Foto wird gelesen…', other: '{done} von {total} Fotos werden gelesen…' }),
    coordinate: '{lat}° {ns}, {lon}° {ew}',
    hemisphere: { north: 'N', south: 'S', east: 'O', west: 'W' },
    archive: { location: 'fotos-ohne-ort.zip', all: 'fotos-ohne-metadaten.zip' },
  },

  place: {
    before: 'Aufgenommen {duration} vor Beginn der Spur',
    after: 'Aufgenommen {duration} nach Ende der Spur',
    gap: 'Aufgenommen während einer Lücke von {duration} in der Spur',
    gapUnknown: 'Aufgenommen während einer Lücke in der Spur',
    summary: {
      onTrack: forms({ one: '{n} Foto auf der Spur', other: '{n} Fotos auf der Spur' }),
      own: forms({ other: '{n} mit eigenem Ort' }),
      withoutTime: forms({ other: '{n} ohne Uhrzeit' }),
      separator: ' · ',
    },
    waypoints: forms({ one: '{n} Foto-Wegpunkt hinzugefügt', other: '{n} Foto-Wegpunkte hinzugefügt' }),
  },

  geotag: {
    archiveSuffix: 'fotos-mit-ort',
    failed: 'Einige Fotos konnten nicht geschrieben werden. Sie sind in der Liste markiert.',
    download: {
      empty: 'Fotos mit Ort herunterladen',
      count: forms({ one: '{n} Foto mit Ort herunterladen', other: '{n} Fotos mit Ort herunterladen' }),
    },
    tooMuchData: '{name} enthält zu viele Daten, um einen Ort hinzuzufügen.',
    done: forms({
      one: '{n} Kopie mit Ort erstellt. Deine Originalfotos bleiben unverändert.',
      other: '{n} Kopien mit Ort erstellt. Deine Originalfotos bleiben unverändert.',
    }),
    progress: forms({
      one: 'Ort wird zu {done} von {total} Foto hinzugefügt…',
      other: 'Orte werden zu {done} von {total} Fotos hinzugefügt…',
    }),
    failedNote: '{name} konnte nicht gelesen werden, um einen Ort hinzuzufügen. Es ist vielleicht beschädigt.',
  },

  remover: {
    dropTitle: 'Fotos hier ablegen',
    dropButton: 'Fotos wählen',
    dropFine:
      'Deine Fotos werden in diesem Browser gelesen. Sie werden nie hochgeladen, und die Bilder selbst werden nie verändert.',
    addMore: 'Weitere Fotos hinzufügen',
    clear: 'Liste leeren',
    unitsLegend: 'Einheit der Höhe',
    metres: 'Meter',
    feet: 'Fuß',
    showMap: 'Fotos auf einer Karte zeigen',
    hideMap: 'Karte ausblenden',
    mapHint: 'Lädt Kartenkacheln von OpenFreeMap für die Orte, an denen deine Fotos entstanden sind.',
    mapLabel: 'Karte der Aufnahmeorte',
    mapUnavailable: 'Dieser Browser kann die Karte nicht zeichnen. Die Liste zeigt jeden Ort.',
    cleanTitle: 'Kopien ohne Ort erstellen',
    removeLegend: 'Was entfernt wird',
    locationOnly: 'Nur den Ort',
    allData: 'Alle versteckten Daten',
    hintLocation: 'Die sicherste Wahl zum Teilen, bei der deine Fotodetails erhalten bleiben.',
    hintAll: 'Entfernt auch Datum, Kamera und alles andere.',
    share: 'Sichern oder teilen…',
    include: '{name} einbeziehen',
    badge: 'Ort',
    noLocation: 'Kein Ort',
    cleanedRow: 'Bereinigt',
    showOnMap: 'Auf der Karte zeigen',
    showOnMapLabel: 'Auf der Karte zeigen: {name}',
    pinLabel: '{name}, aufgenommen {taken}',
  },

  mode: {
    heading: 'Fotos',
    add: 'Fotos hinzufügen',
    hint: 'JPEG-Fotos, bis zu 500 Stück. Jedes wird dort platziert, wo du bei der Aufnahme warst, abgeglichen über die Uhrzeit.',
    clockLegend: 'Die Uhr der Kamera',
    zoneLabel: 'Die Kamerauhr war eingestellt auf',
    correctionTitle: 'Die Kamerauhr ging',
    minutes: 'Minuten',
    seconds: 'Sekunden',
    directionLabel: 'Geht vor oder nach',
    ahead: 'vor',
    behind: 'nach',
    correctionHint: 'Ging die Kamerauhr 2 Minuten vor, wähle 2 Minuten vor.',
    pickTitle: 'Wo wurde dieses Foto aufgenommen?',
    placeLabel: 'Stelle auf der Spur',
    set: 'Festlegen',
    cancel: 'Abbrechen',
    listLabel: 'Fotos',
    geotagHeading: 'Kopien mit Ort',
    geotagHint:
      'Lade Kopien deiner Fotos mit eingetragenem Ort herunter, damit andere Apps sie auf einer Karte zeigen können. Nur Fotos ohne eigenen Ort sind enthalten.',
    replace: 'Vorhandene Orte ersetzen',
    share: 'Sichern oder teilen…',
    copiesNote: 'Deine Fotodateien bleiben unverändert; ein Download ist immer eine Kopie.',
    appLine:
      'Traceata, unsere iPhone-App, macht das bei jeder Tour automatisch. <a href="{href}">Im App Store laden</a>.',
    unsorted:
      'Die Zeiten der Spur sind nicht in der richtigen Reihenfolge; Fotos wurden nach sortierter Zeit platziert.',
    noTime: 'Keine Aufnahmezeit in diesem Foto',
    ownLocation: 'Hat einen eigenen Ort',
    fromPhoto: '{taken} (aus dem Foto)',
    tooFar: 'Das liegt mehr als eine Woche von der Spur entfernt. Prüfe zuerst die Zeitzone der Kamera.',
    nothingToAdd: 'Füge Fotos mit Uhrzeit hinzu, um sie als Wegpunkte hinzuzufügen.',
    showOnMap: 'Auf der Karte zeigen',
    showOnMapLabel: 'Auf der Karte zeigen: {name}',
    takenHere: 'Dieses Foto wurde hier aufgenommen',
    takenHereLabel: 'Dieses Foto wurde hier aufgenommen: {name}',
    include: 'Einbeziehen',
    includeLabel: '{name} in die Kopien mit Ort aufnehmen',
    placedAt: 'Platziert bei {place}',
    pinLabel: '{name}, aufgenommen {taken}',
    noPhotos: 'Noch keine Fotos hinzugefügt.',
    addAsWaypoints: 'Als Wegpunkte hinzufügen',
    pickTitleNamed: 'Wo wurde {name} aufgenommen?',
    pickGuide: 'Wähle die Stelle auf der Spur, an der {name} aufgenommen wurde.',
    clockSet: {
      ahead: 'Kamerauhr geht {minutes} Minuten {seconds} Sekunden vor.',
      behind: 'Kamerauhr geht {minutes} Minuten {seconds} Sekunden nach.',
    },
    photoAlt: 'Foto {name}',
  },
};

export default ui;
