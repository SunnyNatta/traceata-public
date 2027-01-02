// The photo tools' words: the photo location remover (scripts/tools/photos/page.ts, PhotoLocations.astro), the GPX
// workspace's Photos mode (scripts/workspace/modes/photos.ts, GpxPhotosMode.astro) and the messages they share
// (scripts/photos/*Messages.ts). `{n}`, `{done}`, `{total}` are numbers; `{name}` is a photo's file name.
import type { PluralForms } from '../../../lib/calc/words';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui = {
  /** Shared by both photo tools. */
  messages: {
    unsupported: {
      heic: "HEIC photos can't be read yet. Share or export them as JPEG (on iPhone: Settings › Camera › Formats › Most Compatible, or share from Photos).",
      unsupported: 'Only JPEG photos are supported for now.',
      damaged: "This photo couldn't be read. It may be damaged.",
    },
    tooBig: '{name} is larger than 50 MB and was not added.',
    /** `{n}` photos past the 500 that can be checked at once. */
    tooMany: forms({
      one: 'Only 500 photos can be checked at once. {n} photo was not added.',
      other: 'Only 500 photos can be checked at once. {n} photos were not added.',
    }),
    summary: {
      /** Nothing shows a place and there is one photo. */
      noneOne: 'This photo does not show where it was taken.',
      /** Nothing shows a place; `{n}` photos (2 or more). */
      noneMany: forms({ other: 'None of these {n} photos show where they were taken.' }),
      /** The bold start of the summary; the form follows `{total}`. */
      lead: forms({ one: '{located} of {total} photo', other: '{located} of {total} photos' }),
      /** The rest of the summary after the bold start (starts with a space); the form follows the total. */
      rest: forms({ one: ' shows where it was taken.', other: ' show where they were taken.' }),
    },
    cleaned: forms({
      one: "{n} cleaned copy made. Your original photos aren't changed.",
      other: "{n} cleaned copies made. Your original photos aren't changed.",
    }),
    download: {
      empty: 'Download cleaned photos',
      count: forms({ one: 'Download {n} cleaned photo', other: 'Download {n} cleaned photos' }),
    },
    tooBigBatch: 'These photos add up to more than 1 GB. Uncheck some to download them in smaller batches.',
    shareLimit: 'Share up to 50 photos at once.',
    shareFailed: "The share sheet didn't open. Press Save or share again, or use Download.",
    cleanFailed: "Some photos couldn't be cleaned. They are marked in the list.",
    /** The form follows `{total}`. */
    cleaning: forms({ one: 'Cleaning {done} of {total} photo…', other: 'Cleaning {done} of {total} photos…' }),
    /** The form follows `{total}`. */
    reading: forms({ one: 'Reading {done} of {total} photo…', other: 'Reading {done} of {total} photos…' }),
    /** A position: `{lat}` and `{lon}` are degrees without a sign, then the hemisphere letters below. */
    coordinate: '{lat}° {ns}, {lon}° {ew}',
    hemisphere: { north: 'N', south: 'S', east: 'E', west: 'W' },
    /** File names of the ZIP of cleaned copies. */
    archive: { location: 'photos-without-location.zip', all: 'photos-without-metadata.zip' },
  },

  /** Where a photo falls on the track in time (scripts/photos/placeMessages.ts). `{duration}` is like `1 hr 5 min`. */
  place: {
    before: 'Taken {duration} before the track starts',
    after: 'Taken {duration} after the track ends',
    gap: 'Taken during a {duration} gap in the track',
    gapUnknown: 'Taken during a gap in the track',
    summary: {
      onTrack: forms({ one: '{n} photo on the track', other: '{n} photos on the track' }),
      own: forms({ other: '{n} with their own location' }),
      withoutTime: forms({ other: '{n} without a time' }),
      separator: ' · ',
    },
    waypoints: forms({ one: 'Added {n} photo waypoint', other: 'Added {n} photo waypoints' }),
  },

  /** Geotagged copies in the Photos mode (scripts/photos/geotagMessages.ts). */
  geotag: {
    /** Part of the ZIP's file name, after the track's name: lower case, words joined by dashes. */
    archiveSuffix: 'geotagged-photos',
    failed: "Some photos couldn't be written. They are marked in the list.",
    download: {
      empty: 'Download geotagged photos',
      count: forms({ one: 'Download {n} geotagged photo', other: 'Download {n} geotagged photos' }),
    },
    tooMuchData: '{name} has too much data to add a location to.',
    done: forms({
      one: "{n} geotagged copy made. Your original photos aren't changed.",
      other: "{n} geotagged copies made. Your original photos aren't changed.",
    }),
    /** The form follows `{total}`. */
    progress: forms({
      one: 'Adding locations to {done} of {total} photo…',
      other: 'Adding locations to {done} of {total} photos…',
    }),
    failedNote: "{name} couldn't be read to add a location. It may be damaged.",
  },

  /** The photo location remover page (PhotoLocations.astro and scripts/tools/photos/page.ts). */
  remover: {
    dropTitle: 'Drop photos here',
    dropButton: 'Choose photos',
    dropFine:
      'Your photos are read in this browser. They are never uploaded, and the pictures themselves are never changed.',
    addMore: 'Add more photos',
    clear: 'Clear list',
    unitsLegend: 'Altitude units',
    metres: 'Metres',
    feet: 'Feet',
    showMap: 'Show photos on a map',
    hideMap: 'Hide map',
    mapHint: 'Loads map tiles from OpenFreeMap for the places your photos were taken.',
    mapLabel: 'Map of where the photos were taken',
    mapUnavailable: "This browser can't draw the map. The list shows every place.",
    cleanTitle: 'Make copies without it',
    removeLegend: 'What to remove',
    locationOnly: 'Location only',
    allData: 'All hidden data',
    hintLocation: 'The safest choice for sharing that keeps your photo details.',
    hintAll: 'Also removes the date, camera and everything else.',
    share: 'Save or share…',
    /** A row's checkbox, for screen readers. */
    include: 'Include {name}',
    badge: 'Location',
    noLocation: 'No location',
    cleanedRow: 'Cleaned',
    showOnMap: 'Show on map',
    showOnMapLabel: 'Show on map: {name}',
    /** A map pin's name; `{taken}` is the date and time. */
    pinLabel: '{name}, taken {taken}',
  },

  /** The GPX workspace's Photos mode (GpxPhotosMode.astro and scripts/workspace/modes/photos.ts). */
  mode: {
    heading: 'Photos',
    add: 'Add photos',
    hint: 'JPEG photos, up to 500 of them. Each is placed where you were when you took it, matched by time.',
    clockLegend: "The camera's clock",
    zoneLabel: "The camera's clock was set to",
    /** Before the correction fields: "The camera's clock was [2] minutes [0] seconds [ahead]". */
    correctionTitle: "The camera's clock was",
    minutes: 'minutes',
    seconds: 'seconds',
    directionLabel: 'Ahead or behind',
    ahead: 'ahead',
    behind: 'behind',
    correctionHint: "If the camera's clock was 2 minutes fast, choose 2 minutes ahead.",
    pickTitle: 'Where was this photo taken?',
    placeLabel: 'Place on the track',
    set: 'Set',
    cancel: 'Cancel',
    listLabel: 'Photos',
    geotagHeading: 'Geotagged copies',
    geotagHint:
      'Download copies of your photos with the place written into them, so other apps can show them on a map. Only photos without a location of their own are included.',
    replace: 'Replace existing locations',
    share: 'Save or share…',
    copiesNote: "Your photo files aren't changed; a download is always a copy.",
    /** `{href}` is the App Store address. */
    appLine:
      'Traceata, our iPhone app, does this for every trip, automatically. <a href="{href}">Get it on the App Store</a>.',
    unsorted: "The track's times aren't in order; photos were placed by sorted time.",
    noTime: 'No time taken in this photo',
    ownLocation: 'Has its own location',
    /** After the time a photo was taken, when the time zone came from the photo itself. */
    fromPhoto: '{taken} (from the photo)',
    tooFar: 'That is more than a week from the track. Check the time zone of the camera first.',
    nothingToAdd: 'Add photos that have a time to add them as waypoints.',
    showOnMap: 'Show on map',
    showOnMapLabel: 'Show on map: {name}',
    takenHere: 'This photo was taken here',
    takenHereLabel: 'This photo was taken here: {name}',
    include: 'Include',
    includeLabel: 'Include {name} in the geotagged copies',
    /** `{place}` is the track point's time or distance. */
    placedAt: 'Placed at {place}',
    pinLabel: '{name}, taken {taken}',
    noPhotos: 'No photos added yet.',
    addAsWaypoints: 'Add as waypoints',
    pickTitleNamed: 'Where was {name} taken?',
    pickGuide: 'Press the place on the track where {name} was taken.',
    /** After the visitor picked a photo's place. */
    clockSet: {
      ahead: 'Camera clock set to {minutes} minutes {seconds} seconds ahead.',
      behind: 'Camera clock set to {minutes} minutes {seconds} seconds behind.',
    },
    photoAlt: 'Photo {name}',
  },
};

export type PhotosUi = typeof ui;
export default ui;
