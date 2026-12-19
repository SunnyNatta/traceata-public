// The poster's fonts: wait for them, but never for long. If they don't arrive in time the poster is made with the
// system serif and sans, so a slow or blocked font host can't stop a download.

export type Fonts = { serif: string; sans: string };

/** The families the poster asks for: Newsreader first (the site's serif), then what the device has. */
export const POSTER_FONTS: Fonts = {
  serif: "Newsreader, 'New York', ui-serif, Georgia, serif",
  sans: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', system-ui, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
};

export const FONT_WAIT_MS = 3000;

/** The families used when the web font isn't there: the device's own serif and sans. */
export const SYSTEM_FONTS: Fonts = {
  serif: "ui-serif, 'New York', Georgia, serif",
  sans: POSTER_FONTS.sans,
};

/** True when `task` finishes without error within `ms`; false when it fails or takes longer. */
export function settledWithin(task: Promise<unknown>, ms: number): Promise<boolean> {
  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(false), ms);
    task.then(
      () => {
        clearTimeout(timer);
        resolve(true);
      },
      () => {
        clearTimeout(timer);
        resolve(false);
      },
    );
  });
}

/** The fonts to draw with: the poster's own when `load` finishes in time, else the system ones. */
export async function chooseFonts(load: () => Promise<unknown>, ms = FONT_WAIT_MS): Promise<Fonts> {
  return (await settledWithin(load(), ms)) ? POSTER_FONTS : SYSTEM_FONTS;
}
