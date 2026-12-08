/**
 * Lettermark badges: one letter, drawn large and calm.
 *
 * A letter in a ring is the oldest logo in the book, and it still sells because
 * it scales to a favicon. Two optical styles are offered so a set feels like a
 * family: a ring on deep ink, and a soft tile on ivory.
 */

import { PALETTES, SERIF, esc, stroke, type Palette, type VectorRecipe } from './kit';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const ring = (p: Palette, letter: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  <circle cx="600" cy="600" r="434" ${stroke(p.ink, 3.4)}/>
  <circle cx="600" cy="600" r="406" ${stroke(p.accent, 1.8)}/>
  <text x="600" y="792" font-family="${SERIF}" font-size="560" fill="${p.ink}" text-anchor="middle">${esc(letter)}</text>
  <circle cx="600" cy="180" r="8" fill="${p.accent}"/>
  <circle cx="600" cy="1020" r="8" fill="${p.accent}"/>
  <circle cx="180" cy="600" r="8" fill="${p.accent}"/>
  <circle cx="1020" cy="600" r="8" fill="${p.accent}"/>
</svg>`;

const tile = (p: Palette, letter: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  <rect x="152" y="152" width="896" height="896" rx="26" fill="none" stroke="${p.ink}" stroke-width="3.4"/>
  <rect x="188" y="188" width="824" height="824" rx="18" fill="none" stroke="${p.accent}" stroke-width="1.8"/>
  <text x="600" y="792" font-family="${SERIF}" font-size="560" fill="${p.ink}" text-anchor="middle">${esc(letter)}</text>
  <circle cx="188" cy="188" r="9" fill="${p.accent}"/>
  <circle cx="1012" cy="188" r="9" fill="${p.accent}"/>
  <circle cx="188" cy="1012" r="9" fill="${p.accent}"/>
  <circle cx="1012" cy="1012" r="9" fill="${p.accent}"/>
</svg>`;

const STYLES = {
  ring: { label: 'Ring Lettermark', palette: PALETTES[0], draw: ring },
  tile: { label: 'Tile Lettermark', palette: PALETTES[1], draw: tile },
} as const;

type Style = keyof typeof STYLES;

export const LETTER_RECIPES: VectorRecipe[] = (Object.keys(STYLES) as Style[]).flatMap((style) =>
  LETTERS.map((letter) => ({
    id: `v-letter-${style}-${letter.toLowerCase()}`,
    title: `${letter} ${STYLES[style].label}`,
    family: 'Alphabet' as const,
    w: 1200,
    h: 1200,
    render: () => STYLES[style].draw(STYLES[style].palette, letter),
  })),
);
