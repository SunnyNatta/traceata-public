// The two looks of the poster. The poster always uses its look's colours, whatever theme the site is in, so these are
// plain values; tests/poster/palette.test.ts reads tokens.css and fails if they drift from the design tokens.

export type LookId = 'night' | 'paper';
export type Look = {
  /** Poster background. */
  background: string;
  /** Routes. */
  route: string;
  /** Country borders. */
  border: string;
  /** Title and totals. */
  ink: string;
  /** Overlines and the subtitle. */
  inkMuted: string;
  /** The footer mark. */
  inkFaint: string;
};

export const LOOKS = {
  // --navy, --gold, --contour, and Night's --ink, --ink-muted, --ink-faint
  night: {
    background: '#1b263d',
    route: '#f0c26b',
    border: '#24324f',
    ink: '#faf7f0',
    inkMuted: '#aab4c8',
    inkFaint: '#8f9ab0',
  },
  // --cream, Paper's --route and --line-strong, and Paper's --ink, --ink-muted, --ink-faint
  paper: {
    background: '#faf7f0',
    route: '#f0c26b',
    border: '#8a7f6b',
    ink: '#16203a',
    inkMuted: '#4f5970',
    inkFaint: '#5f677b',
  },
} as const satisfies Record<LookId, Look>;

export const LOOK_IDS = ['night', 'paper'] as const satisfies readonly LookId[];

export const lookOf = (id: LookId): Look => LOOKS[id];
