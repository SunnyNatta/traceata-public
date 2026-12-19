import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { LOOKS, lookOf } from '../../src/scripts/poster/palette';

const css = readFileSync('src/styles/tokens.css', 'utf8');
const lightAt = css.indexOf('prefers-color-scheme: light');
const night = css.slice(0, lightAt);
const paper = css.slice(lightAt);

/** The value of `--name` in one theme's block. */
function token(block: string, name: string): string {
  const match = new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6});`).exec(block);
  if (!match) throw new Error(`${name} not found`);
  return match[1].toLowerCase();
}

describe('poster looks match tokens.css', () => {
  it('Night: navy background, gold routes, contour borders, Night inks', () => {
    expect(LOOKS.night).toEqual({
      background: token(night, '--navy'),
      route: token(night, '--gold'),
      border: token(night, '--contour'),
      ink: token(night, '--ink'),
      inkMuted: token(night, '--ink-muted'),
      inkFaint: token(night, '--ink-faint'),
    });
  });

  it('Paper: cream background, the Paper route and line-strong, Paper inks', () => {
    expect(LOOKS.paper).toEqual({
      background: token(paper, '--cream'),
      route: token(paper, '--route'),
      border: token(paper, '--line-strong'),
      ink: token(paper, '--ink'),
      inkMuted: token(paper, '--ink-muted'),
      inkFaint: token(paper, '--ink-faint'),
    });
  });

  it('the two blocks are really different themes', () => {
    expect(token(night, '--ink')).not.toBe(token(paper, '--ink'));
  });

  it('lookOf returns the look by id', () => {
    expect(lookOf('paper')).toBe(LOOKS.paper);
  });
});
