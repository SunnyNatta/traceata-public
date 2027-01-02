// The markup words of the GPX workspace (src/components/gpx/) and of the drop card every file tool starts from
// (src/components/tools/FileDropZone.astro). Words the scripts also write (tab names, Undo, join modes) are in
// src/i18n/ui/workspace/ and src/i18n/ui/gpx/, so each sentence has one home.
const copy = {
  dropZone: {
    /** Between the drop card's title and its button: "Drop a GPX file here / or / Choose a GPX file". */
    or: 'or',
  },
  workspace: {
    /** The drop card's words when a page gives none (the GPX viewer). */
    dropTitle: 'Drop a GPX file here',
    dropButton: 'Choose a GPX file',
    dropFine: 'Your file is read in this browser. It is never uploaded and nothing is kept.',
    stageLabel: 'GPX workspace',
    zoomIn: 'Zoom in',
    zoomOut: 'Zoom out',
    fullScreen: 'Full screen',
    mapLabel: 'Map of the GPX file',
    mapLoading: 'Loading map…',
    dismiss: 'Dismiss',
    undo: 'Undo',
    closeMessage: 'Close message',
    dropToOpen: 'Drop to open',
  },
  panel: {
    label: 'File details',
    more: 'More',
    openAnother: 'Open another file',
    downloadGpx: 'Download GPX',
    closeFile: 'Close file',
    close: 'Close',
    tabsLabel: 'Workspace tools',
    units: 'Units',
    /** The privacy line under the file's details. */
    note: 'Your file was read in this browser. It isn\'t uploaded or kept. Map squares come from <a href="/privacy/#map-tiles">OpenFreeMap</a>.',
  },
  actionBar: {
    cancel: 'Cancel',
  },
  dialog: {
    cancel: 'Cancel',
  },
  charts: {
    speed: 'Speed',
    elevation: 'Elevation',
    /** The charts' accessible names. */
    speedLabel: 'Speed along the track. Use the arrow keys to move along it.',
    elevationLabel: 'Elevation along the track. Use the arrow keys to move along it.',
  },
  coloring: {
    legend: 'Map overlay',
    solid: 'Solid',
    speed: 'Speed',
    elevation: 'Elevation',
    needsTimes: 'Needs times in the file',
    needsElevation: 'Needs elevation in the file',
    bands: { fast: 'Fast', cruise: 'Cruise', slow: 'Slow', crawl: 'Crawl', stopped: 'Stopped' },
    low: 'Low',
    high: 'High',
    scale: 'Speed scale',
    scales: {
      foot: 'On foot',
      cycling: 'Cycling',
      driving: 'Driving',
      'water-snow-air': 'Water, snow and air',
    },
  },
  trim: {
    keepFrom: 'Keep from',
    /** The second slider's label, read after "Keep from …". */
    to: 'to',
    zones: 'Privacy zones',
    startZone: 'Hide around the start',
    endZone: 'Hide around the end',
    routesKept: 'Planned routes in the file are kept as they are.',
    alsoRemove: 'Also remove',
    times: 'Times',
    timesHint: "Hides when you were there. Speed and duration can't be worked out without times.",
    sensor: 'Sensor and device data',
    sensorHint: 'Heart rate, cadence and similar data.',
  },
  clean: {
    rules: 'Rules',
    spikes: 'Remove GPS spikes',
    activity: 'Activity',
    activities: {
      foot: 'On foot',
      cycling: 'Cycling',
      driving: 'Driving',
      'water-snow-air': 'Boat, snow or air',
    },
    stops: 'Merge stop clusters',
    radius: 'Radius',
    duplicates: 'Remove duplicate points',
    reduce: 'Reduce to at most',
    budget: 'Points',
    showRemoved: 'Show removed points',
    showRemovedHint: 'Spikes are red dots, merged stops are gold rings.',
    compare: 'Before and after',
    before: 'Before',
    after: 'After',
    rows: { points: 'Points', distance: 'Distance', maxSpeed: 'Max speed', climb: 'Climb' },
  },
  split: {
    by: 'Split by',
    day: 'Day',
    stops: 'Stops',
    equal: 'Equal parts',
    points: 'Points I choose',
    zone: 'Time zone',
    gap: 'Gap at least',
    parts: 'Parts',
    cutAt: 'Cut at',
    addCut: 'Add cut here',
    cuts: 'Cuts',
    /** `{max}` is the most cuts allowed. */
    cutsHint: 'Press the track on the map to move the slider there. Up to {max} cuts.',
    copyWaypoints: 'Copy waypoints to every part',
    copyWaypointsHint: 'Off: each waypoint goes to the part it is nearest to.',
    routesKept: 'Planned routes in the file are kept in part 1.',
    partsLabel: 'The parts',
  },
  merge: {
    files: 'Files',
    sort: 'Sort by time',
    add: 'Add files',
    join: 'How to join',
    name: 'Name',
  },
  export: {
    format: 'Format',
    tcxNeedsTimes: 'TCX needs a time on every point.',
    carriesOver: 'What carries over',
  },
};

export type WorkspaceCopy = typeof copy;
export default copy;
