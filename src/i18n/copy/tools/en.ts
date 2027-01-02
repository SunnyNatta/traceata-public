// The free tools hub. Tool names, summaries and group headings come from the site copy (src/i18n/copy/site).
const copy = {
  title: 'Free GPX and Trip Tools, No Upload | Traceata',
  description:
    'Free browser tools for GPX files, photo locations and trip planning. Your files never leave your device: no upload, no account, nothing kept.',
  ogTitle: 'Free trip tools that never upload your files',
  kicker: 'Free tools',
  heading: 'Free tools for your trips, and nothing leaves your device.',
  dek: "Small tools for GPS tracks, photos and trip planning. They run in your browser: your files are never uploaded, there's no account, and nothing is kept when you close the page.",
  privateHeading: 'Private by design',
  /** HTML: keep the link around "privacy policy". */
  private:
    'Every tool here reads your files in your browser. Nothing is uploaded, stored or sent to us or anyone else. Tools with a map load map tiles from OpenFreeMap; the tile server sees which area you are looking at, never your file. See the <a href="/privacy/">privacy policy</a>.',
};

export type ToolsCopy = typeof copy;
export default copy;
