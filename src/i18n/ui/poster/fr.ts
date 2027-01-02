import type { Plural, PosterUi } from './en';

// The travel year poster's words, in French, including the text drawn on the poster itself.

/** Types a set of forms as `Plural`. */
const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Dépasse 100 MB, c’est plus que ce que l’affiche peut lire.',
      'not-gpx': 'Ne ressemble pas à un fichier GPX.',
      unreadable: 'Endommagé ou incomplet.',
      empty: 'Ne contient ni tracé, ni itinéraire, ni point de passage.',
      'no-track': 'Ne contient que des points de passage, aucun tracé ni itinéraire à dessiner.',
    },
    failedLine: '{name}\u00a0: {reason}',
    tooMany: forms({
      one: 'Une affiche peut contenir au plus {max} fichiers. {n} fichier n’a pas été ajouté.',
      many: 'Une affiche peut contenir au plus {max} fichiers. {n} de fichiers n’ont pas été ajoutés.',
      other: 'Une affiche peut contenir au plus {max} fichiers. {n} fichiers n’ont pas été ajoutés.',
    }),
    tooLarge: forms({
      one: 'Ces fichiers dépassent 500 MB au total, c’est plus que ce que l’affiche peut lire. {n} fichier n’a pas été ajouté.',
      many: 'Ces fichiers dépassent 500 MB au total, c’est plus que ce que l’affiche peut lire. {n} de fichiers n’ont pas été ajoutés.',
      other:
        'Ces fichiers dépassent 500 MB au total, c’est plus que ce que l’affiche peut lire. {n} fichiers n’ont pas été ajoutés.',
    }),
    reading: forms({
      one: 'Lecture de {done} fichier sur {total}…',
      many: 'Lecture de {done} fichiers sur {total}…',
      other: 'Lecture de {done} fichiers sur {total}…',
    }),
    failedSummary: forms({
      one: '{n} fichier n’a pas pu être lu et a été écarté.',
      many: '{n} de fichiers n’ont pas pu être lus et ont été écartés.',
      other: '{n} fichiers n’ont pas pu être lus et ont été écartés.',
    }),
    nothingReadable: 'Aucun de ces fichiers n’a pu être lu\u00a0: il n’y a rien à mettre sur une affiche.',
    untimed: forms({
      one: '{n} fichier sans horaires n’apparaît que dans Toutes les années.',
      many: '{n} de fichiers sans horaires n’apparaissent que dans Toutes les années.',
      other: '{n} fichiers sans horaires n’apparaissent que dans Toutes les années.',
    }),
    added: forms({ one: '{n} fichier ajouté', many: '{n} de fichiers ajoutés', other: '{n} fichiers ajoutés' }),
    duplicates: forms({
      one: '{n} fichier avait déjà été ajouté.',
      many: '{n} de fichiers avaient déjà été ajoutés.',
      other: '{n} fichiers avaient déjà été ajoutés.',
    }),
  },
  allYears: 'Toutes les années',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px\u00a0: A3 portrait à 200 dpi.',
  },
  making: 'Création de l’affiche…',
  saved: '{name} enregistré.',
  shareFailed: 'L’affiche n’a pas pu être partagée. Téléchargez-la plutôt.',
  drawFailed: 'L’affiche n’a pas pu être dessinée dans ce navigateur.',
  fileName: 'affiche',
  title: { year: 'Mon année {year} en mouvement', all: 'Mes sorties' },
  totals: {
    distance: 'Distance',
    climb: 'Dénivelé',
    moving: 'Temps en mouvement',
    days: 'Jours en route',
    trips: 'Sorties',
    countries: 'Pays',
    regions: 'Régions',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ one: '+ {n} autre', many: '+ {n} autres', other: '+ {n} autres' }),
  description: {
    head: 'Affiche\u00a0: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'sans titre',
    separator: ', ',
    names: '{total}\u00a0: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} de dénivelé',
    moving: '{value} {unit} en mouvement',
    days: forms({
      one: '{value} jour en route',
      many: '{value} de jours en route',
      other: '{value} jours en route',
    }),
    trips: forms({ one: '{value} sortie', many: '{value} de sorties', other: '{value} sorties' }),
    countries: forms({ one: '{value} pays', many: '{value} de pays', other: '{value} pays' }),
    regions: forms({ one: '{value} région', many: '{value} de régions', other: '{value} régions' }),
  },
};

export default ui;
