/**
 * Numerals: year marks and count badges.
 *
 * Invitations, posters and menus constantly need a year, a date or a number
 * set in the same language as the lettermark family, so digits are drawn on the
 * same two grids: a ring on deep ink and a soft tile on paper. Two type
 * treatments (serif figures and a lighter display figure) keep a year from
 * looking like a stock badge.
 */

import { PALETTES, SERIF, SANS, esc, stroke, type Palette, type VectorRecipe } from './kit';

const DIGITS = '0123456789'.split('');
const INK_INDEXES = [0, 1, 2, 3, 4, 7];

const ring = (p: Palette, digit: string, display = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  <circle cx="600" cy="600" r="434" ${stroke(p.ink, 3.4)}/>
  <circle cx="600" cy="600" r="404" ${stroke(p.accent, 1.6)}/>
  <text x="600" y="770" font-family="${display ? SANS : SERIF}" font-size="${display ? 470 : 560}" font-weight="${display ? 700 : 400}" fill="${p.ink}" text-anchor="middle">${esc(digit)}</text>
  <path d="M420 900h360" ${stroke(p.accent, 2.4)}/>
  <circle cx="600" cy="180" r="7" fill="${p.accent}"/>
  <circle cx="600" cy="1020" r="7" fill="${p.accent}"/>
</svg>`;

const tile = (p: Palette, digit: string, display = false) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  <rect x="152" y="152" width="896" height="896" fill="${p.ink}"/>
  <rect x="188" y="188" width="824" height="824" fill="none" stroke="${p.accent}" stroke-width="2"/>
  <text x="600" y="790" font-family="${display ? SANS : SERIF}" font-size="${display ? 470 : 560}" font-weight="${display ? 700 : 400}" fill="${p.bg}" text-anchor="middle">${esc(digit)}</text>
  <circle cx="188" cy="188" r="8" fill="${p.accent}"/>
  <circle cx="1012" cy="1012" r="8" fill="${p.accent}"/>
</svg>`;

const STYLES = {
  ring: { label: 'Ring Numeral', draw: ring },
  tile: { label: 'Tile Numeral', draw: tile },
  display: { label: 'Display Numeral', draw: (p: Palette, digit: string) => ring(p, digit, true) },
} as const;

type Style = keyof typeof STYLES;

export const NUMERAL_RECIPES: VectorRecipe[] = (Object.keys(STYLES) as Style[]).flatMap((style) =>
  DIGITS.flatMap((digit) => INK_INDEXES.map((paletteIndex) => {
    const p = PALETTES[paletteIndex];
    return {
      id: `v-numeral-${style}-${digit}-${p.name.toLowerCase()}`,
      title: `${digit} ${STYLES[style].label} ${p.name}`,
      family: 'Numerals' as const,
      w: 1200,
      h: 1200,
      render: () => STYLES[style].draw(p, digit),
    };
  })),
);
