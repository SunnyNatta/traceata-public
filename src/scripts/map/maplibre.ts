// MapLibre and its OpenFreeMap styles, loaded on demand for every tool that draws a map. The map code and its
// stylesheet are fetched once, after a visitor has chosen a file (or hovers the drop card).

export const STYLE_DARK = 'https://tiles.openfreemap.org/styles/dark';
export const STYLE_LIGHT = 'https://tiles.openfreemap.org/styles/positron';
export function webglWorks(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/**
 * The map code and its stylesheet, fetched once. Called early when the drop card is hovered, so it is ready by the
 * first file. The stylesheet is imported as a URL and linked here, so the page never ships it to visitors who
 * don't open a file.
 */
export function loadMapLibre() {
  return Promise.all([
    import('maplibre-gl'),
    // MapLibre looks for its worker next to its own file, which bundling moves, so say where it is.
    import('maplibre-gl/dist/maplibre-gl-worker.mjs?url'),
    mapStylesheet(),
  ]);
}

let stylesheet: Promise<void> | null = null;
function mapStylesheet(): Promise<void> {
  stylesheet ??= import('maplibre-gl/dist/maplibre-gl.css?url').then(
    ({ default: href }) =>
      new Promise<void>((resolve) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        link.onload = () => resolve();
        link.onerror = () => resolve();
        document.head.append(link);
      }),
  );
  return stylesheet;
}
