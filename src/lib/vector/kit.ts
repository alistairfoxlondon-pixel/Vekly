/**
 * Shared drawing kit for the vector asset library.
 *
 * Every generator works in explicit geometry on a 1200 unit canvas: rings,
 * arcs, typographic bands and eight ink palettes. Nothing here is randomised,
 * so the same asset renders identically in a card, a dialog and the editor.
 */

export type VectorFamily =
  | 'Emblems'
  | 'Monograms'
  | 'Seals'
  | 'Patterns'
  | 'Frames'
  | 'Corners'
  | 'Dividers'
  | 'Labels'
  | 'Ribbons'
  | 'Awards'
  | 'Badges'
  | 'Arrows'
  | 'Ornaments'
  | 'Alphabet'
  | 'Numerals'
  | 'Wreaths';

export interface VectorTemplate {
  id: string;
  title: string;
  family: VectorFamily;
  w: number;
  h: number;
  /** Extra words the search can match, beyond the title and family name. */
  keywords: string;
}

/** A generated asset plus its renderer. */
export interface VectorRecipe {
  id: string;
  title: string;
  family: VectorFamily;
  w: number;
  h: number;
  render: () => string;
}

/**
 * Plain language synonyms per family. Stock buyers search for what a shape is
 * used for, not what it is called, so the badge family answers to "logo" too.
 */
export const FAMILY_KEYWORDS: Record<VectorFamily, string> = {
  Corners: 'corner ornament page border flourish laurel bracket deco frame edge',
  Dividers: 'divider separator section break rule fleuron sprig menu line',
  Emblems: 'badge logo crest stamp insignia vintage circular seal mark brand',
  Monograms: 'monogram initials letter mark logo emblem lettermark',
  Seals: 'seal stamp certificate certified approval award',
  Ornaments: 'ornament divider rule flourish border decoration stationery',
  Patterns: 'pattern seamless tile texture background repeat print',
  Frames: 'frame border page certificate stationery margin',
  Labels: 'label tag sticker packaging jar bottle product',
  Ribbons: 'ribbon banner flag bunting badge sash',
  Awards: 'award medal trophy rosette prize winner',
  Badges: 'badge shield crest patch logo emblem stamp',
  Arrows: 'arrow direction pointer navigation sign chevron callout',
  Alphabet: 'letter alphabet monogram initial logo lettermark type',
  Numerals: 'number digit year date count badge mark logo',
  Wreaths: 'wreath laurel olive oak fern ring crown award certificate crest honor',
};

/* ------------------------------------------------------------------ palette */

export interface Palette {
  name: string;
  bg: string;
  ink: string;
  accent: string;
  soft: string;
}

export const PALETTES: Palette[] = [
  { name: 'Noir', bg: '#12141a', ink: '#f4f1ea', accent: '#c9a227', soft: '#1d2029' },
  { name: 'Ivory', bg: '#f6f1e7', ink: '#241f1a', accent: '#b08968', soft: '#e9e0d1' },
  { name: 'Forest', bg: '#17332c', ink: '#f0ead9', accent: '#c8b78c', soft: '#204038' },
  { name: 'Clay', bg: '#f5e6d8', ink: '#3f261c', accent: '#b4562f', soft: '#eed6c2' },
  { name: 'Midnight', bg: '#111c33', ink: '#eef2f8', accent: '#8fb2e0', soft: '#1a2842' },
  { name: 'Rose', bg: '#fbeff1', ink: '#3a1f2a', accent: '#bd6f88', soft: '#f2dde2' },
  { name: 'Slate', bg: '#eef1f5', ink: '#1b2430', accent: '#4b6a88', soft: '#dde3ea' },
  { name: 'Bone', bg: '#fbfaf7', ink: '#191919', accent: '#191919', soft: '#efeee9' },
];

/* ------------------------------------------------------------------ helpers */

export const n = (value: number) => Math.round(value * 100) / 100;

export const esc = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const SANS = "'Inter','Helvetica Neue',Helvetica,Arial,sans-serif";
export const SERIF = "Georgia,'Times New Roman',serif";

/** Advance width of a glyph in em units, used to space arc text evenly. */
export function advance(ch: string): number {
  if (ch === ' ') return 0.28;
  if ("ijlt.,:;'|!".includes(ch)) return 0.27;
  if ('frI'.includes(ch)) return 0.38;
  if ('mwMW'.includes(ch)) return 0.85;
  if ('ABCDEFGHKLMNOPQRSTUVXYZ'.includes(ch)) return 0.68;
  if ('abcdghkpqnouvxyz'.includes(ch)) return 0.55;
  if ('0123456789'.includes(ch)) return 0.56;
  return 0.42;
}

export interface ArcOptions {
  cx: number;
  cy: number;
  r: number;
  size: number;
  color: string;
  tracking?: number;
  weight?: number;
  font?: string;
  at?: 'top' | 'bottom';
  spread?: number;
  maxDeg?: number;
}

/**
 * Lay a label along a circle. Glyph rotation follows the tangent, and bottom
 * labels keep their tops pointing at the centre, which is the convention on
 * seals and badges.
 */
export function arcText(text: string, o: ArcOptions): string {
  const font = o.font ?? SANS;
  const weight = o.weight ?? 700;
  const chars = [...text.toUpperCase()];
  const rawTotal = chars.reduce((a, c) => a + advance(c), 0) * o.size;
  const maxDeg = o.maxDeg ?? 132;
  const fit = rawTotal / o.r * (180 / Math.PI) > maxDeg ? (maxDeg * Math.PI / 180) * o.r / rawTotal : 1;
  const size = o.size * fit;
  const tracking = ((o.tracking ?? 0) / 1000) * size;
  const widths = chars.map((c) => advance(c) * size + tracking);
  const total = widths.reduce((a, b) => a + b, 0) - tracking;
  let cursor = -total / 2;
  const out: string[] = [];
  for (let i = 0; i < chars.length; i += 1) {
    const mid = cursor + widths[i] / 2 - tracking / 2;
    cursor += widths[i];
    const deg = ((mid / o.r) * 180) / Math.PI + (o.spread ?? 0);
    const ch = chars[i];
    if (ch === ' ') continue;
    const a = (deg * Math.PI) / 180;
    if (o.at === 'bottom') {
      const x = o.cx + o.r * Math.sin(a);
      const y = o.cy + o.r * Math.cos(a);
      out.push(`<text x="0" y="0" transform="translate(${n(x)} ${n(y)}) rotate(${n(-deg)})" font-family="${font}" font-size="${n(size)}" font-weight="${weight}" fill="${o.color}" text-anchor="middle" dominant-baseline="central">${esc(ch)}</text>`);
    } else {
      const x = o.cx + o.r * Math.sin(a);
      const y = o.cy - o.r * Math.cos(a);
      out.push(`<text x="0" y="0" transform="translate(${n(x)} ${n(y)}) rotate(${n(deg)})" font-family="${font}" font-size="${n(size)}" font-weight="${weight}" fill="${o.color}" text-anchor="middle" dominant-baseline="central">${esc(ch)}</text>`);
    }
  }
  return out.join('');
}

/** Thin centred divider used inside labels, ribbons and awards. */
export const rule = (p: Palette, y: number, width = 220, size = 1200) =>
  `<path d="M${n(size / 2 - width / 2)} ${y}h${width}" fill="none" stroke="${p.accent}" stroke-width="3"/>`;

export const line = (x: number, y: number, w: number, color: string, weight = 1, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(weight)}" fill="${color}" ${extra}/>`;

export function star(cx: number, cy: number, points: number, outer: number, inner: number, fill: string, rotate = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((i * 180) / points + rotate) * (Math.PI / 180);
    pts.push(`${n(cx + r * Math.cos(a))},${n(cy + r * Math.sin(a))}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
}

/** Standard stroke treatment for motifs and ornaments. */
export const stroke = (color: string, width = 4.4) =>
  `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;
