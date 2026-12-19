// The two looks of the poster. The poster always uses its look's colours, whatever theme the site is in, so these are
// plain values; tests/poster/palette.test.ts reads tokens.css and fails if they drift from the design tokens.

export type LookId = 'night' | 'paper';
export type Look = {
  /** Poster background. */
  background: string;
  /** Land: the fill of every country in view. */
  land: string;
  /** Routes. */
  route: string;
  /** The outline under every route, so a route reads on land of any colour. */
  routeCasing: string;
  /** Country borders. */
  border: string;
  /** Region borders (thinner, softer than the country borders). */
  regionBorder: string;
  /** Land of the countries that were visited. */
  visitedLand: string;
  /** The tint laid over the visited regions (drawn translucent, on top of `visitedLand`). */
  regionTint: string;
  /** Title and totals. */
  ink: string;
  /** Overlines and the subtitle. */
  inkMuted: string;
  /** The footer mark. */
  inkFaint: string;
};

export const LOOKS = {
  // --navy, --surface-raised, --gold, --route-casing, --line-strong, --gold-soft, --gold, and Night's --ink, --ink-muted, --ink-faint
  night: {
    background: '#1b263d',
    land: '#24324e',
    route: '#f0c26b',
    routeCasing: '#0c1220',
    border: '#6b7ca2',
    regionBorder: '#6b7ca2',
    visitedLand: '#3a3426',
    regionTint: '#f0c26b',
    ink: '#faf7f0',
    inkMuted: '#aab4c8',
    inkFaint: '#8f9ab0',
  },
  // --cream, Paper's --surface-sunken, --route, --route-casing, --line-strong, --gold-soft, --gold, and its --ink, --ink-muted, --ink-faint
  paper: {
    background: '#faf7f0',
    land: '#ebe4d4',
    route: '#f0c26b',
    routeCasing: '#16203a',
    border: '#8a7f6b',
    regionBorder: '#8a7f6b',
    visitedLand: '#fbecc8',
    regionTint: '#f0c26b',
    ink: '#16203a',
    inkMuted: '#4f5970',
    inkFaint: '#5f677b',
  },
} as const satisfies Record<LookId, Look>;

export const LOOK_IDS = ['night', 'paper'] as const satisfies readonly LookId[];

export const lookOf = (id: LookId): Look => LOOKS[id];
