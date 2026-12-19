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
  it('Night: navy background, raised land, gold routes over a casing, Night inks', () => {
    expect(LOOKS.night).toEqual({
      background: token(night, '--navy'),
      land: token(night, '--surface-raised'),
      route: token(night, '--gold'),
      routeCasing: token(night, '--route-casing'),
      border: token(night, '--line-strong'),
      regionBorder: token(night, '--line-strong'),
      visitedLand: token(night, '--gold-soft'),
      regionTint: token(night, '--gold'),
      ink: token(night, '--ink'),
      inkMuted: token(night, '--ink-muted'),
      inkFaint: token(night, '--ink-faint'),
    });
  });

  it('Paper: cream background, sunken land, the Paper route over a casing, Paper inks', () => {
    expect(LOOKS.paper).toEqual({
      background: token(paper, '--cream'),
      land: token(paper, '--surface-sunken'),
      route: token(paper, '--route'),
      routeCasing: token(paper, '--route-casing'),
      border: token(paper, '--line-strong'),
      regionBorder: token(paper, '--line-strong'),
      visitedLand: token(paper, '--gold-soft'),
      regionTint: token(paper, '--gold'),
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
