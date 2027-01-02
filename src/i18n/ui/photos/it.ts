import type { PluralForms } from '../../../lib/calc/words';
import type { PhotosUi } from './en';

const forms = (set: PluralForms): PluralForms => set;

const ui: PhotosUi = {
  messages: {
    unsupported: {
      heic: 'Le foto HEIC non si possono ancora leggere. Condividile o esportale come JPEG (su iPhone: Impostazioni › Fotocamera › Formati › Più compatibile, oppure condividile da Foto).',
      unsupported: 'Per ora sono supportate solo le foto JPEG.',
      damaged: 'Impossibile leggere questa foto. Potrebbe essere danneggiata.',
    },
    tooBig: '{name} supera i 50 MB e non è stata aggiunta.',
    tooMany: forms({
      one: 'Si possono controllare al massimo 500 foto alla volta. {n} foto non è stata aggiunta.',
      many: 'Si possono controllare al massimo 500 foto alla volta. {n} di foto non sono state aggiunte.',
      other: 'Si possono controllare al massimo 500 foto alla volta. {n} foto non sono state aggiunte.',
    }),
    summary: {
      noneOne: 'Questa foto non mostra dove è stata scattata.',
      noneMany: forms({
        one: 'Nessuna di queste {n} foto mostra dove è stata scattata.',
        many: 'Nessuna di queste {n} foto mostra dove è stata scattata.',
        other: 'Nessuna di queste {n} foto mostra dove è stata scattata.',
      }),
      lead: forms({
        one: '{located} foto su {total}',
        many: '{located} foto su {total}',
        other: '{located} foto su {total}',
      }),
      rest: forms({
        one: ' mostra dove è stata scattata.',
        many: ' mostrano dove sono state scattate.',
        other: ' mostrano dove sono state scattate.',
      }),
    },
    cleaned: forms({
      one: '{n} copia pulita creata. Le tue foto originali non vengono modificate.',
      many: '{n} di copie pulite create. Le tue foto originali non vengono modificate.',
      other: '{n} copie pulite create. Le tue foto originali non vengono modificate.',
    }),
    download: {
      empty: 'Scarica le foto pulite',
      count: forms({
        one: 'Scarica {n} foto pulita',
        many: 'Scarica {n} foto pulite',
        other: 'Scarica {n} foto pulite',
      }),
    },
    tooBigBatch: 'Queste foto superano in tutto 1 GB. Deselezionane alcune per scaricarle in gruppi più piccoli.',
    shareLimit: 'Condividi fino a 50 foto alla volta.',
    shareFailed: 'Il foglio di condivisione non si è aperto. Premi di nuovo Salva o condividi, oppure usa Scarica.',
    cleanFailed: 'Impossibile pulire alcune foto. Sono segnate nell’elenco.',
    cleaning: forms({
      one: 'Pulizia di {done} foto su {total}…',
      many: 'Pulizia di {done} foto su {total}…',
      other: 'Pulizia di {done} foto su {total}…',
    }),
    reading: forms({
      one: 'Lettura di {done} foto su {total}…',
      many: 'Lettura di {done} foto su {total}…',
      other: 'Lettura di {done} foto su {total}…',
    }),
    coordinate: '{lat}° {ns}, {lon}° {ew}',
    hemisphere: { north: 'N', south: 'S', east: 'E', west: 'O' },
    archive: { location: 'foto-senza-posizione.zip', all: 'foto-senza-metadati.zip' },
  },

  place: {
    before: 'Scattata {duration} prima dell’inizio della traccia',
    after: 'Scattata {duration} dopo la fine della traccia',
    gap: 'Scattata durante un’interruzione di {duration} nella traccia',
    gapUnknown: 'Scattata durante un’interruzione nella traccia',
    summary: {
      onTrack: forms({
        one: '{n} foto sulla traccia',
        many: '{n} di foto sulla traccia',
        other: '{n} foto sulla traccia',
      }),
      own: forms({
        one: '{n} con una posizione propria',
        many: '{n} con una posizione propria',
        other: '{n} con una posizione propria',
      }),
      withoutTime: forms({
        one: '{n} senza orario',
        many: '{n} senza orario',
        other: '{n} senza orario',
      }),
      separator: ' · ',
    },
    waypoints: forms({
      one: 'Aggiunto {n} punto di passaggio foto',
      many: 'Aggiunti {n} di punti di passaggio foto',
      other: 'Aggiunti {n} punti di passaggio foto',
    }),
  },

  geotag: {
    archiveSuffix: 'foto-geotaggate',
    failed: 'Impossibile scrivere alcune foto. Sono segnate nell’elenco.',
    download: {
      empty: 'Scarica le foto geotaggate',
      count: forms({
        one: 'Scarica {n} foto geotaggata',
        many: 'Scarica {n} foto geotaggate',
        other: 'Scarica {n} foto geotaggate',
      }),
    },
    tooMuchData: '{name} contiene troppi dati per aggiungere una posizione.',
    done: forms({
      one: '{n} copia geotaggata creata. Le tue foto originali non vengono modificate.',
      many: '{n} di copie geotaggate create. Le tue foto originali non vengono modificate.',
      other: '{n} copie geotaggate create. Le tue foto originali non vengono modificate.',
    }),
    progress: forms({
      one: 'Aggiunta della posizione a {done} foto su {total}…',
      many: 'Aggiunta della posizione a {done} foto su {total}…',
      other: 'Aggiunta della posizione a {done} foto su {total}…',
    }),
    failedNote: 'Impossibile leggere {name} per aggiungere una posizione. Potrebbe essere danneggiata.',
  },

  remover: {
    dropTitle: 'Trascina qui le foto',
    dropButton: 'Scegli le foto',
    dropFine:
      'Le tue foto vengono lette in questo browser. Non vengono mai caricate e le immagini stesse non vengono mai modificate.',
    addMore: 'Aggiungi altre foto',
    clear: 'Svuota elenco',
    unitsLegend: 'Unità di altitudine',
    metres: 'Metri',
    feet: 'Piedi',
    showMap: 'Mostra le foto su una mappa',
    hideMap: 'Nascondi mappa',
    mapHint: 'Carica i riquadri della mappa da OpenFreeMap per i luoghi in cui hai scattato le foto.',
    mapLabel: 'Mappa dei luoghi in cui sono state scattate le foto',
    mapUnavailable: 'Questo browser non può disegnare la mappa. L’elenco mostra ogni luogo.',
    cleanTitle: 'Crea copie senza posizione',
    removeLegend: 'Cosa rimuovere',
    locationOnly: 'Solo la posizione',
    allData: 'Tutti i dati nascosti',
    hintLocation: 'La scelta più sicura per condividere, che mantiene i dettagli della foto.',
    hintAll: 'Rimuove anche la data, la fotocamera e tutto il resto.',
    share: 'Salva o condividi…',
    include: 'Includi {name}',
    badge: 'Posizione',
    noLocation: 'Nessuna posizione',
    cleanedRow: 'Pulita',
    showOnMap: 'Mostra sulla mappa',
    showOnMapLabel: 'Mostra sulla mappa: {name}',
    pinLabel: '{name}, scattata il {taken}',
  },

  mode: {
    heading: 'Foto',
    add: 'Aggiungi foto',
    hint: 'Foto JPEG, fino a 500. Ognuna viene posizionata dove ti trovavi quando l’hai scattata, in base all’orario.',
    clockLegend: 'L’orologio della fotocamera',
    zoneLabel: 'L’orologio della fotocamera era impostato su',
    correctionTitle: 'L’orologio della fotocamera era',
    minutes: 'minuti',
    seconds: 'secondi',
    directionLabel: 'Avanti o indietro',
    ahead: 'avanti',
    behind: 'indietro',
    correctionHint: 'Se l’orologio della fotocamera era avanti di 2 minuti, scegli 2 minuti avanti.',
    pickTitle: 'Dove è stata scattata questa foto?',
    placeLabel: 'Punto sulla traccia',
    set: 'Imposta',
    cancel: 'Annulla',
    listLabel: 'Foto',
    geotagHeading: 'Copie geotaggate',
    geotagHint:
      'Scarica copie delle tue foto con il luogo scritto al loro interno, così altre app possono mostrarle su una mappa. Sono incluse solo le foto senza una posizione propria.',
    replace: 'Sostituisci le posizioni esistenti',
    share: 'Salva o condividi…',
    copiesNote: 'I file delle tue foto non vengono modificati: ciò che scarichi è sempre una copia.',
    appLine:
      'Traceata, la nostra app per iPhone, lo fa per ogni viaggio, in automatico. <a href="{href}">Scaricala dall’App Store</a>.',
    unsorted: 'Gli orari della traccia non sono in ordine: le foto sono state posizionate in base all’orario ordinato.',
    noTime: 'Nessun orario di scatto in questa foto',
    ownLocation: 'Ha una posizione propria',
    fromPhoto: '{taken} (dalla foto)',
    tooFar: 'È a più di una settimana dalla traccia. Controlla prima il fuso orario della fotocamera.',
    nothingToAdd: 'Aggiungi foto con un orario per aggiungerle come punti di passaggio.',
    showOnMap: 'Mostra sulla mappa',
    showOnMapLabel: 'Mostra sulla mappa: {name}',
    takenHere: 'Questa foto è stata scattata qui',
    takenHereLabel: 'Questa foto è stata scattata qui: {name}',
    include: 'Includi',
    includeLabel: 'Includi {name} nelle copie geotaggate',
    placedAt: 'Posizionata: {place}',
    pinLabel: '{name}, scattata il {taken}',
    noPhotos: 'Nessuna foto aggiunta.',
    addAsWaypoints: 'Aggiungi come punti di passaggio',
    pickTitleNamed: 'Dove è stata scattata {name}?',
    pickGuide: 'Premi il punto sulla traccia in cui è stata scattata {name}.',
    clockSet: {
      ahead: 'Orologio della fotocamera impostato {minutes} minuti e {seconds} secondi avanti.',
      behind: 'Orologio della fotocamera impostato {minutes} minuti e {seconds} secondi indietro.',
    },
    photoAlt: 'Foto {name}',
  },
};

export default ui;
