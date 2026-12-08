import { FAMILY_KEYWORDS, PALETTES, SANS, SERIF, arcText, advance, esc, n, rule, star, stroke, type Palette, type VectorFamily, type VectorTemplate } from './vector/kit';

export type { VectorFamily, VectorTemplate } from './vector/kit';
import { ORNAMENT_RECIPES } from './vector/ornaments';
import { PATTERN_RECIPES } from './vector/patterns';
import { LETTER_RECIPES } from './vector/letters';
import { EXTRA_MOTIFS } from './vector/motifs';
import { BADGE_RECIPES } from './vector/badges';
import { BORDER_RECIPES } from './vector/borders';
import { CORNER_RECIPES } from './vector/corners';
import { DIVIDER_RECIPES } from './vector/dividers';
import { NUMERAL_RECIPES } from './vector/numerals';
import { WREATH_RECIPES } from './vector/wreaths';
import { EXTRA_MARKS } from './vector/marks';
import { ARROW_RECIPES } from './vector/arrows';
/**
 * Vector asset library.
 *
 * Every asset is drawn with explicit geometry: rings, arcs, typographic bands
 * and crafted motifs. Nothing is randomised, so an asset is identical in the
 * card, the preview and the editor, and every shape stays editable after it is
 * placed on the canvas.
 *
 * These are the kind of marks a designer sells on a stock marketplace: emblems,
 * seals, monograms, seamless patterns, frames, labels, ribbons and awards.
 */


/* ------------------------------------------------------------------- motifs */

/**
 * Motifs are drawn inside a 100 × 100 box centred on the origin so any ring
 * size can scale them without rebalancing the artwork.
 */
type Motif = (ink: string, accent: string) => string;


const MOTIFS: Record<string, { label: string; draw: Motif }> = { ...EXTRA_MOTIFS,
  coffee: {
    label: 'Coffee Roasters',
    draw: (ink, accent) => `
      <path d="M-28-10h44v20a22 22 0 0 1-22 22 22 22 0 0 1-22-22z" fill="${ink}"/>
      <path d="M18-6h5a13 13 0 0 1 0 26h-5" ${stroke(ink)}/>
      <path d="M-36 40h60" ${stroke(accent, 5)}/>
      <path d="M-16-40c6 6 6 12 0 18m12-18c6 6 6 12 0 18m12-18c6 6 6 12 0 18" ${stroke(accent, 3.2)}/>`,
  },
  leaf: {
    label: 'Botanical',
    draw: (ink, accent) => `
      <path d="M0 46V-40" ${stroke(accent, 3.2)}/>
      ${[[-20, 0], [2, 1], [24, 2]].map(([y]) => `
        <ellipse cx="-15" cy="${y}" rx="15" ry="6.2" transform="rotate(-34 -15 ${y})" fill="${ink}"/>
        <ellipse cx="15" cy="${y + 11}" rx="15" ry="6.2" transform="rotate(34 15 ${y + 11})" fill="${ink}"/>`).join('')}
      <ellipse cx="0" cy="-40" rx="6.5" ry="13" fill="${accent}"/>`,
  },
  mountain: {
    label: 'Alpine',
    draw: (ink, accent) => `
      <circle cx="26" cy="-30" r="12" fill="${accent}"/>
      <path d="M-44 30 0-34l44 64z" fill="${ink}"/>
      <path d="M0-34 14-12 0-4l-13-8z" fill="${accent}"/>
      <path d="M-46 30h92" ${stroke(ink, 4)}/>
      <path d="M-30 42h58" ${stroke(accent, 3)}/>`,
  },
  anchor: {
    label: 'Harbour',
    draw: (ink, accent) => `
      <circle cx="0" cy="-34" r="9" ${stroke(ink, 5)}/>
      <path d="M0-25v62" ${stroke(ink, 5)}/>
      <path d="M-20-12h40" ${stroke(ink, 5)}/>
      <path d="M-34 22c0 14 15 24 34 24s34-10 34-24" ${stroke(ink, 5)}/>
      <path d="M-34 22l-9 10 13 2zm68 0l9 10-13 2z" fill="${ink}"/>
      <circle cx="0" cy="4" r="5" fill="${accent}"/>`,
  },
  wheat: {
    label: 'Bakery',
    draw: (ink, accent) => `
      <path d="M0 44V-40" ${stroke(accent, 3.6)}/>
      ${[0, 1, 2, 3, 4].map((i) => {
        const y = -34 + i * 15;
        return `<ellipse cx="-11" cy="${y}" rx="11" ry="6.4" transform="rotate(-28 -11 ${y})" fill="${ink}"/>
                <ellipse cx="11" cy="${y}" rx="11" ry="6.4" transform="rotate(28 11 ${y})" fill="${ink}"/>`;
      }).join('')}
      <ellipse cx="0" cy="-44" rx="6" ry="8" fill="${ink}"/>`,
  },
  sun: {
    label: 'Sunrise',
    draw: (ink, accent) => `
      <circle cx="0" cy="0" r="20" fill="${ink}"/>
      <circle cx="0" cy="0" r="29" ${stroke(accent, 2.6)}/>
      ${Array.from({ length: 16 }, (_, i) => {
        const a = (i * 22.5) * (Math.PI / 180);
        const r1 = i % 2 ? 36 : 33;
        const r2 = i % 2 ? 45 : 50;
        return `<path d="M${n(r1 * Math.cos(a))} ${n(r1 * Math.sin(a))}L${n(r2 * Math.cos(a))} ${n(r2 * Math.sin(a))}" ${stroke(accent, 3.2)}/>`;
      }).join('')}`,
  },
  star: {
    label: 'Heritage',
    draw: (ink, accent) => `
      ${star(0, 0, 5, 46, 19, ink)}
      ${star(0, 0, 5, 22, 9, accent, -90)}
      <circle cx="0" cy="0" r="6" fill="${ink}"/>`,
  },
  dumbbell: {
    label: 'Athletic',
    draw: (ink, accent) => `
      <path d="M-24 0h48" ${stroke(ink, 6)}/>
      <rect x="-34" y="-20" width="10" height="40" rx="4" fill="${ink}"/>
      <rect x="24" y="-20" width="10" height="40" rx="4" fill="${ink}"/>
      <rect x="-42" y="-12" width="7" height="24" rx="3" fill="${accent}"/>
      <rect x="35" y="-12" width="7" height="24" rx="3" fill="${accent}"/>`,
  },
  camera: {
    label: 'Studio',
    draw: (ink, accent) => `
      <rect x="-42" y="-20" width="84" height="52" rx="10" fill="${ink}"/>
      <path d="M-18-20l6-12h24l6 12z" fill="${ink}"/>
      <circle cx="0" cy="6" r="16" fill="${accent}"/>
      <circle cx="0" cy="6" r="9" fill="${ink}"/>
      <circle cx="28" cy="-8" r="3.4" fill="${accent}"/>`,
  },
  paw: {
    label: 'Pet Care',
    draw: (ink, accent) => `
      <ellipse cx="0" cy="16" rx="24" ry="20" fill="${ink}"/>
      ${[[-24, -14], [-8, -26], [8, -26], [24, -14]].map(([x, y]) =>
        `<ellipse cx="${x}" cy="${y}" rx="9" ry="11" transform="rotate(${x * 0.6} ${x} ${y})" fill="${ink}"/>`).join('')}
      <path d="M-13 14q13 12 26 0" ${stroke(accent, 3)}/>`,
  },
  gem: {
    label: 'Jewellery',
    draw: (ink, accent) => `
      <path d="M-40-14h80L0 44z" fill="${ink}"/>
      <path d="M-40-14-18-36h36L40-14z" fill="${accent}"/>
      <path d="M-24-14 0 44l24-58" ${stroke(ink, 2.4)}/>
      <path d="M-40-14h80" ${stroke(ink, 2.4)}/>`,
  },
  flower: {
    label: 'Florist',
    draw: (ink, accent) => `
      ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-26" rx="11" ry="20" fill="${ink}" transform="rotate(${i * 45})"/>`).join('')}
      <circle cx="0" cy="0" r="13" fill="${accent}"/>
      <circle cx="0" cy="0" r="6" fill="${ink}"/>`,
  },
  wave: {
    label: 'Surf Club',
    draw: (ink, accent) => `
      ${[0, 1, 2].map((i) => `<path d="M-44 ${-16 + i * 18}q11-12 22 0t22 0 22 0" ${stroke(i === 1 ? accent : ink, 5)}/>`).join('')}
      <circle cx="30" cy="-34" r="10" fill="${accent}"/>`,
  },
  flask: {
    label: 'Laboratory',
    draw: (ink, accent) => `
      <path d="M-12-42h24v18l24 48a10 10 0 0 1-9 14h-54a10 10 0 0 1-9-14l24-48z" fill="${ink}"/>
      <path d="M-21 12h42l10 20a6 6 0 0 1-5 8h-52a6 6 0 0 1-5-8z" fill="${accent}"/>
      <circle cx="-8" cy="-2" r="4" fill="${accent}"/>
      <circle cx="8" cy="-14" r="3" fill="${accent}"/>`,
  },
  crown: {
    label: 'Premium',
    draw: (ink, accent) => `
      <path d="M-42 26-38-22l20 16L0-40l18 34 20-16-4 48z" fill="${ink}"/>
      <rect x="-42" y="28" width="84" height="10" rx="4" fill="${accent}"/>
      <circle cx="0" cy="-40" r="5" fill="${accent}"/>
      <circle cx="-38" cy="-22" r="5" fill="${accent}"/>
      <circle cx="38" cy="-22" r="5" fill="${accent}"/>`,
  },
  feather: {
    label: 'Writer',
    draw: (ink, accent) => `
      <path d="M34-38C4-38-30-8-34 42-8 42 30 12 34-38z" fill="${ink}"/>
      <path d="M34-38C10 6-12 26-34 42" ${stroke(accent, 3)}/>
      ${[[16, -22], [-4, 10], [-22, 26]].map(([x, y]) => `<path d="M${x} ${y}l14-6" ${stroke(accent, 2.6)}/>`).join('')}`,
  },
  compass: {
    label: 'Explorer',
    draw: (ink, accent) => `
      <circle cx="0" cy="0" r="44" ${stroke(ink, 4.4)}/>
      <circle cx="0" cy="0" r="34" ${stroke(accent, 2.2)}/>
      <path d="M0-28 10 0 0 28-10 0z" fill="${ink}"/>
      <path d="M0-28 10 0 0 0z" fill="${accent}"/>
      ${[[0, -44], [0, 44], [-44, 0], [44, 0]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${accent}"/>`).join('')}`,
  },
  scissors: {
    label: 'Barber',
    draw: (ink, accent) => `
      <path d="M-8-38 16 8" ${stroke(ink, 5)}/>
      <path d="M8-38-16 8" ${stroke(ink, 5)}/>
      <circle cx="-22" cy="20" r="11" ${stroke(ink, 5)}/>
      <circle cx="22" cy="20" r="11" ${stroke(ink, 5)}/>
      <circle cx="0" cy="0" r="4" fill="${accent}"/>`,
  },
};

/* ------------------------------------------------------------------ emblems */

interface EmblemOptions {
  motif: keyof typeof MOTIFS | string;
  palette: Palette;
  ring: 'double' | 'beaded';
  top: string;
  bottom: string;
  /** Small line under the motif. */
  note?: string;
  serif?: boolean;
}

function emblem(o: EmblemOptions, id: string): string {
  const p = o.palette;
  const motif = MOTIFS[o.motif as string];
  const size = 1200;
  const cx = size / 2;
  const cy = size / 2;
  const outer = 524;
  const inner = 500;
  const textR = 450;
  const motifR = 358;

  const beaded = Array.from({ length: 108 }, (_, i) => {
    const a = ((i * 360) / 108) * (Math.PI / 180);
    const r = (outer + inner) / 2;
    return `<circle cx="${n(cx + r * Math.cos(a))}" cy="${n(cy + r * Math.sin(a))}" r="3.2" fill="${p.accent}"/>`;
  }).join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${p.bg}"/>
  <circle cx="${cx}" cy="${cy}" r="${outer}" ${stroke(p.ink, 7)}/>
  <circle cx="${cx}" cy="${cy}" r="${inner}" ${stroke(p.accent, 2.2)}/>
  ${o.ring === 'beaded' ? beaded : `<circle cx="${cx}" cy="${cy}" r="${outer - 15}" ${stroke(p.accent, 2.2)}/>`}
  ${arcText(o.top, { cx, cy, r: textR, size: 54, color: p.ink, tracking: 60, weight: 700 })}
  ${arcText(o.bottom, { cx, cy, r: textR, size: 40, color: p.accent, tracking: 90, weight: 600, at: 'bottom' })}
  ${star(cx - 450, cy, 5, 13, 5, p.accent)}${star(cx + 450, cy, 5, 13, 5, p.accent)}
  <circle cx="${cx}" cy="${cy}" r="${motifR}" fill="${p.soft}"/>
  <circle cx="${cx}" cy="${cy}" r="${motifR}" ${stroke(p.ink, 3)}/>
  <circle cx="${cx}" cy="${cy}" r="${motifR - 16}" ${stroke(p.accent, 1.6)}/>
  <g transform="translate(${cx} ${cy - 44}) scale(4.6)">${motif.draw(p.ink, p.accent)}</g>
  ${o.note ? `<text x="${cx}" y="${cy + 286}" font-family="${SANS}" font-size="28" font-weight="700" letter-spacing="8" fill="${p.ink}" text-anchor="middle">${esc(o.note.toUpperCase())}</text>
  <path d="M${cx - 66} ${cy + 312}h132" ${stroke(p.accent, 2)}/>` : ''}
</svg>`;
}

/* --------------------------------------------------------------------- seals */

function seal(p: Palette, monogram: string, top: string, bottom: string): string {
  const size = 1200;
  const cx = size / 2;
  const cy = size / 2;
  const points = 64;
  const outer = 520;
  const inner = 494;
  const teeth: string[] = [];
  for (let i = 0; i < points * 2; i += 1) {
    const a = ((i * 180) / points) * (Math.PI / 180);
    const r = i % 2 === 0 ? outer : inner;
    teeth.push(`${n(cx + r * Math.cos(a))},${n(cy + r * Math.sin(a))}`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${p.bg}"/>
  <polygon points="${teeth.join(' ')}" fill="${p.accent}"/>
  <circle cx="${cx}" cy="${cy}" r="${outer - 26}" fill="${p.bg}"/>
  <circle cx="${cx}" cy="${cy}" r="${outer - 26}" ${stroke(p.ink, 3.4)}/>
  <circle cx="${cx}" cy="${cy}" r="${outer - 44}" ${stroke(p.accent, 2)}/>
  ${arcText(top, { cx, cy, r: 404, size: 44, color: p.ink, tracking: 180, weight: 700 })}
  ${arcText(bottom, { cx, cy, r: 404, size: 34, color: p.accent, tracking: 220, weight: 600, at: 'bottom' })}
  <text x="${cx}" y="${cy + 12}" font-family="${SERIF}" font-size="250" font-weight="700" fill="${p.ink}" text-anchor="middle" letter-spacing="-6">${esc(monogram)}</text>
  <path d="M${cx - 96} ${cy + 92}h192" ${stroke(p.accent, 3)}/>
</svg>`;
}

/* ------------------------------------------------------------------ patterns */

type PatternKind = 'deco' | 'herringbone' | 'dots' | 'waves' | 'chevron' | 'stripe' | 'terrazzo' | 'grid' | 'scallop';

/** Tile definitions in base units; the tiler scales them up so a pattern
 * arrives on the canvas as a few dozen real shapes instead of hundreds. */
const PATTERN_TILES: Record<PatternKind, { w: number; h: number; scale: number; rotate?: number; draw: (p: Palette) => string }> = {
  deco: {
    w: 160, h: 160, scale: 3.4,
    draw: (p) => `<path d="M0 160a80 80 0 0 1 160 0" fill="none" stroke="${p.accent}" stroke-width="4"/>
      <path d="M0 160a56 56 0 0 1 112 0" fill="none" stroke="${p.ink}" stroke-width="2"/>
      <path d="M24 160a32 32 0 0 1 64 0" fill="none" stroke="${p.accent}" stroke-width="4"/>
      <circle cx="80" cy="152" r="5" fill="${p.ink}"/>`,
  },
  herringbone: {
    w: 240, h: 240, scale: 3, rotate: 45,
    draw: (p) => `<rect x="-1" y="-1" width="122" height="62" fill="${p.ink}"/>
      <rect x="119" y="59" width="122" height="62" fill="${p.ink}"/>
      <rect x="-1" y="119" width="122" height="62" fill="${p.accent}"/>
      <rect x="119" y="179" width="122" height="62" fill="${p.accent}"/>`,
  },
  dots: {
    w: 90, h: 90, scale: 3.4,
    draw: (p) => `<circle cx="22" cy="22" r="12" fill="${p.ink}"/><circle cx="67" cy="67" r="7" fill="${p.accent}"/>`,
  },
  waves: {
    w: 220, h: 100, scale: 3.4,
    draw: (p) => `<path d="M0 50q27-30 55 0t55 0 55 0 55 0" fill="none" stroke="${p.ink}" stroke-width="5"/>
      <path d="M0 80q27-30 55 0t55 0 55 0 55 0" fill="none" stroke="${p.accent}" stroke-width="2.4"/>`,
  },
  chevron: {
    w: 140, h: 100, scale: 4,
    draw: (p) => `<path d="M0 80 70 30l70 50" fill="none" stroke="${p.ink}" stroke-width="9"/>
      <path d="M0 100 70 50l70 50" fill="none" stroke="${p.accent}" stroke-width="3.4"/>`,
  },
  stripe: {
    w: 150, h: 150, scale: 3, rotate: 35,
    draw: (p) => `<rect x="-1" y="-1" width="72" height="153" fill="${p.ink}"/><rect x="95" y="-1" width="20" height="153" fill="${p.accent}"/>`,
  },
  terrazzo: {
    w: 220, h: 220, scale: 3.4,
    draw: (p) => [[30, 44, 15], [96, 26, 10], [160, 60, 18], [56, 120, 12], [140, 142, 9]]
      .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 === 0 ? p.accent : p.ink}"/>`).join(''),
  },
  grid: {
    w: 120, h: 120, scale: 4,
    draw: (p) => `<path d="M120 0H0v120" fill="none" stroke="${p.ink}" stroke-width="2.4"/><circle cx="0" cy="0" r="8" fill="${p.accent}"/>`,
  },
  scallop: {
    w: 140, h: 80, scale: 4.4,
    draw: (p) => `<path d="M0 80a70 70 0 0 1 140 0" fill="none" stroke="${p.ink}" stroke-width="3.4"/>
      <path d="M70 80a70 70 0 0 1 140 0" fill="none" stroke="${p.accent}" stroke-width="3.4"/>`,
  },
};

function pattern(kind: PatternKind, p: Palette, id: string): string {
  const tile = PATTERN_TILES[kind];
  const size = 1200;
  const tw = tile.w * tile.scale;
  const th = tile.h * tile.scale;
  const span = 500;
  const cells: string[] = [];
  let count = 0;
  for (let y = -span; y < size + span && count < 2600; y += th) {
    for (let x = -span; x < size + span && count < 2600; x += tw) {
      cells.push(`<g transform="translate(${n(x)} ${n(y)}) scale(${tile.scale})">${tile.draw(p)}</g>`);
      count += 1;
    }
  }
  const body = cells.join('');
  const rotated = tile.rotate ? `<g transform="rotate(${tile.rotate} 600 600)">${body}</g>` : body;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" fill="${p.bg}"/>
  ${rotated}
</svg>`;
}

/* -------------------------------------------------------------------- frames */

type FrameKind = 'deco' | 'rule' | 'arch' | 'oval' | 'scallop';

function frame(kind: FrameKind, p: Palette, id: string): string {
  const w = 1200;
  const h = 1600;
  const decoCorner = (x: number, y: number, sx: number, sy: number) => `
    <g transform="translate(${x} ${y}) scale(${sx} ${sy})">
      <path d="M0 128V0h128" fill="none" stroke="${p.accent}" stroke-width="3"/>
      <path d="M20 92V20h72" fill="none" stroke="${p.ink}" stroke-width="1.4"/>
      <path d="M0 0l52 52" fill="none" stroke="${p.accent}" stroke-width="3"/>
      <circle cx="62" cy="62" r="4.5" fill="${p.accent}"/>
    </g>`;
  const common = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${p.bg}"/>${body}</svg>`;

  if (kind === 'deco') {
    return common(`
      <rect x="86" y="86" width="${w - 172}" height="${h - 172}" fill="none" stroke="${p.ink}" stroke-width="3"/>
      <rect x="112" y="112" width="${w - 224}" height="${h - 224}" fill="none" stroke="${p.accent}" stroke-width="1.6"/>
      ${decoCorner(72, 72, 1, 1)}${decoCorner(w - 72, 72, -1, 1)}${decoCorner(72, h - 72, 1, -1)}${decoCorner(w - 72, h - 72, -1, -1)}
      <path d="M${w / 2} 118v-32m0 32-14-18m14 18 14-18" ${stroke(p.accent, 3)}/>
      <path d="M${w / 2} ${h - 118}v32m0-32-14 18m14-18 14 18" ${stroke(p.accent, 3)}/>`);
  }
  if (kind === 'rule') {
    const diamond = (x: number, y: number) => `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" transform="rotate(45 ${x} ${y})" fill="${p.accent}"/>`;
    return common(`
      <rect x="90" y="90" width="${w - 180}" height="${h - 180}" fill="none" stroke="${p.ink}" stroke-width="6"/>
      <rect x="120" y="120" width="${w - 240}" height="${h - 240}" fill="none" stroke="${p.ink}" stroke-width="1.6"/>
      ${diamond(90, 90)}${diamond(w - 90, 90)}${diamond(90, h - 90)}${diamond(w - 90, h - 90)}
      <path d="M${w / 2 - 90} 120h180M${w / 2 - 90} ${h - 120}h180" ${stroke(p.accent, 3)}/>
      ${star(w / 2, 120, 5, 16, 7, p.accent)}${star(w / 2, h - 120, 5, 16, 7, p.accent)}`);
  }
  if (kind === 'arch') {
    return common(`
      <path d="M240 ${h - 160}V560a360 360 0 0 1 720 0v${h - 720}" fill="none" stroke="${p.ink}" stroke-width="7"/>
      <path d="M268 ${h - 190}V562a332 332 0 0 1 664 0v${h - 752}" fill="none" stroke="${p.accent}" stroke-width="2.2"/>
      <path d="M240 ${h - 160}h720" ${stroke(p.ink, 7)}/>
      <circle cx="${w / 2}" cy="196" r="9" fill="${p.accent}"/>
      <path d="M${w / 2 - 60} 196h-70M${w / 2 + 60} 196h70" ${stroke(p.accent, 2.4)}/>`);
  }
  if (kind === 'oval') {
    return common(`
      <ellipse cx="${w / 2}" cy="${h / 2}" rx="440" ry="690" fill="none" stroke="${p.ink}" stroke-width="4"/>
      <ellipse cx="${w / 2}" cy="${h / 2}" rx="410" ry="660" fill="none" stroke="${p.accent}" stroke-width="1.6"/>
      ${[[w / 2, 110], [w / 2, h - 110], [148, h / 2], [w - 148, h / 2]].map(([x, y]) =>
        `<rect x="${x - 9}" y="${y - 9}" width="18" height="18" transform="rotate(45 ${x} ${y})" fill="${p.accent}"/>`).join('')}
      <path d="M${w / 2 - 70} 110h-60M${w / 2 + 70} 110h60M${w / 2 - 70} ${h - 110}h-60M${w / 2 + 70} ${h - 110}h60" ${stroke(p.ink, 1.6)}/>`);
  }
  const scallops: string[] = [];
  const r = 46;
  const left = 150; const top = 150; const right = w - 150; const bottom = h - 150;
  for (let x = left + r; x <= right - r + 0.1; x += r * 2) {
    scallops.push(`<path d="M${n(x - r)} ${n(top)}a${r} ${r} 0 0 0 ${n(r * 2)} 0" fill="none" stroke="${p.accent}" stroke-width="2"/>`);
    scallops.push(`<path d="M${n(x - r)} ${n(bottom)}a${r} ${r} 0 0 1 ${n(r * 2)} 0" fill="none" stroke="${p.accent}" stroke-width="2"/>`);
  }
  for (let y = top + r; y <= bottom - r + 0.1; y += r * 2) {
    scallops.push(`<path d="M${n(left)} ${n(y - r)}a${r} ${r} 0 0 1 0 ${n(r * 2)}" fill="none" stroke="${p.accent}" stroke-width="2"/>`);
    scallops.push(`<path d="M${n(right)} ${n(y - r)}a${r} ${r} 0 0 0 0 ${n(r * 2)}" fill="none" stroke="${p.accent}" stroke-width="2"/>`);
  }
  return common(`
    <rect x="104" y="104" width="${w - 208}" height="${h - 208}" fill="none" stroke="${p.ink}" stroke-width="4"/>
    <rect x="132" y="132" width="${w - 264}" height="${h - 264}" fill="none" stroke="${p.accent}" stroke-width="2"/>
    ${scallops.join('')}`);
}

/* -------------------------------------------------------------------- labels */

type LabelKind = 'tag' | 'apothecary' | 'jar' | 'price' | 'swing';

function label(kind: LabelKind, p: Palette, id: string): string {
  const w = 1200;
  const h = 1200;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${p.bg}"/>`;
  const brand = (y: number, text: string, size = 62) =>
    `<text x="${w / 2}" y="${y}" font-family="${SERIF}" font-size="${size}" font-weight="700" letter-spacing="6" fill="${p.ink}" text-anchor="middle">${esc(text.toUpperCase())}</text>`;

  if (kind === 'tag') {
    return `${head}
      <path d="M560 150h340a60 60 0 0 1 60 60v780a60 60 0 0 1-60 60H560l-170-450z" fill="${p.soft}" stroke="${p.ink}" stroke-width="5"/>
      <path d="M560 150 390 600 560 1050" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <circle cx="700" cy="300" r="30" fill="${p.bg}" stroke="${p.ink}" stroke-width="5"/>
      ${star(760, 560, 6, 78, 38, p.accent)}
      <text x="760" y="780" font-family="${SERIF}" font-size="56" font-weight="700" letter-spacing="3" fill="${p.ink}" text-anchor="middle">HANDMADE</text>
      <path d="M650 812h220" ${stroke(p.accent, 2.6)}/>
      <text x="760" y="880" font-family="${SANS}" font-size="22" font-weight="600" letter-spacing="9" fill="${p.ink}" text-anchor="middle" opacity=".75">SMALL BATCH</text>
    </svg>`;
  }
  if (kind === 'apothecary') {
    return `${head}
      <rect x="150" y="150" width="900" height="900" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
      <rect x="186" y="186" width="828" height="828" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <path d="M150 150h900M150 1050h900" ${stroke(p.ink, 10)}/>
      <g transform="translate(600 430) scale(1.5)">${MOTIFS.leaf.draw(p.ink, p.accent)}</g>
      ${brand(700, 'Botanica', 96)}
      ${rule(p, 760, 300)}
      <text x="600" y="830" font-family="${SANS}" font-size="28" font-weight="600" letter-spacing="14" fill="${p.ink}" text-anchor="middle" opacity=".8">EXTRACT NO. 04</text>
      <text x="600" y="900" font-family="${SANS}" font-size="24" font-weight="500" letter-spacing="8" fill="${p.ink}" text-anchor="middle" opacity=".55">50 ML</text></svg>`;
  }
  if (kind === 'jar') {
    return `${head}
      <path d="M292 1010V540a308 308 0 0 1 616 0v470z" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
      <path d="M330 1010V542a270 270 0 0 1 540 0v468z" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <g transform="translate(600 470) scale(1.05)">${MOTIFS.coffee.draw(p.ink, p.accent)}</g>
      <text x="600" y="716" font-family="${SERIF}" font-size="62" font-weight="700" letter-spacing="5" fill="${p.ink}" text-anchor="middle">ROASTERY</text>
      ${rule(p, 758, 240)}
      <text x="600" y="824" font-family="${SANS}" font-size="24" font-weight="600" letter-spacing="11" fill="${p.ink}" text-anchor="middle" opacity=".75">SINGLE ORIGIN</text>
      ${Array.from({ length: 5 }, (_, i) => star(492 + i * 54, 902, 5, 15, 6.5, p.accent)).join('')}</svg>`;
  }
  if (kind === 'price') {
    return `${head}
      <path d="M250 320 600 150l350 170v560a40 40 0 0 1-40 40H290a40 40 0 0 1-40-40z" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
      <circle cx="600" cy="230" r="26" fill="${p.bg}" stroke="${p.ink}" stroke-width="5"/>
      ${star(600, 470, 8, 90, 44, p.accent)}
      <text x="600" y="700" font-family="${SERIF}" font-size="120" font-weight="700" fill="${p.ink}" text-anchor="middle">100</text>
      ${rule(p, 760, 260)}
      <text x="600" y="830" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="12" fill="${p.ink}" text-anchor="middle" opacity=".75">PERCENT PURE</text></svg>`;
  }
  return `${head}
    <rect x="220" y="360" width="760" height="520" rx="24" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
    <rect x="252" y="392" width="696" height="456" rx="14" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
    <path d="M600 360V210" ${stroke(p.ink, 6)}/>
    <circle cx="600" cy="180" r="44" fill="${p.bg}" stroke="${p.ink}" stroke-width="6"/>
    ${brand(560, 'Atelier', 92)}
    ${rule(p, 610, 280)}
    <text x="600" y="700" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="12" fill="${p.ink}" text-anchor="middle" opacity=".75">MADE IN PORTUGAL</text>
    <text x="600" y="800" font-family="${SANS}" font-size="22" font-weight="500" letter-spacing="8" fill="${p.ink}" text-anchor="middle" opacity=".55">EST. 1987</text></svg>`;
}

/* ------------------------------------------------------------------- ribbons */

type RibbonKind = 'folded' | 'scroll' | 'flags' | 'rosette';

function ribbon(kind: RibbonKind, p: Palette, id: string): string {
  const w = 1200;
  const h = 1200;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${p.bg}"/>`;
  if (kind === 'folded') {
    return `${head}
      <path d="M260 300 120 366v468l140 66z" fill="${p.ink}"/>
      <path d="M940 300l140 66v468l-140 66z" fill="${p.ink}"/>
      <path d="M260 300 120 366l140 66z" fill="${p.accent}" opacity=".55"/>
      <path d="M940 300l140 66-140 66z" fill="${p.accent}" opacity=".55"/>
      <rect x="260" y="300" width="680" height="600" fill="${p.accent}"/>
      <rect x="290" y="330" width="620" height="540" fill="none" stroke="${p.bg}" stroke-width="2.4" opacity=".5"/>
      <text x="600" y="590" font-family="${SERIF}" font-size="96" font-weight="700" letter-spacing="8" fill="${p.bg}" text-anchor="middle">AWARD</text>
      <path d="M450 650h300" fill="none" stroke="${p.bg}" stroke-width="3" opacity=".7"/>
      <text x="600" y="734" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="14" fill="${p.bg}" text-anchor="middle" opacity=".9">BEST IN SHOW</text></svg>`;
  }
  if (kind === 'scroll') {
    return `${head}
      <path d="M240 420 100 570l140 150z" fill="${p.accent}"/>
      <path d="M960 420l140 150-140 150z" fill="${p.accent}"/>
      <rect x="220" y="400" width="760" height="340" fill="${p.soft}" stroke="${p.ink}" stroke-width="5"/>
      <path d="M250 430h700" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <path d="M250 710h700" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <text x="600" y="600" font-family="${SERIF}" font-size="92" font-weight="700" letter-spacing="8" fill="${p.ink}" text-anchor="middle">SALE</text>
      <text x="600" y="666" font-family="${SANS}" font-size="24" font-weight="600" letter-spacing="13" fill="${p.ink}" text-anchor="middle" opacity=".7">UP TO HALF PRICE</text></svg>`;
  }
  if (kind === 'flags') {
    return `${head}
      <path d="M120 300h960" ${stroke(p.ink, 6)}/>
      ${[180, 400, 620, 830].map((x, i) => `
        <path d="M${x} 300h180v320l-90-70-90 70z" fill="${i % 2 ? p.accent : p.ink}"/>
        ${star(x + 90, 420, 5, 34, 15, i % 2 ? p.ink : p.accent)}`).join('')}
      <text x="600" y="820" font-family="${SERIF}" font-size="80" font-weight="700" letter-spacing="8" fill="${p.ink}" text-anchor="middle">FESTIVE</text>
      ${rule(p, 880, 280)}</svg>`;
  }
  return `${head}
    ${Array.from({ length: 24 }, (_, i) => {
      const a = (i * 15) * (Math.PI / 180);
      const x = 600 + 300 * Math.cos(a);
      const y = 520 + 300 * Math.sin(a);
      return `<circle cx="${n(x)}" cy="${n(y)}" r="54" fill="${i % 2 ? p.accent : p.ink}"/>`;
    }).join('')}
    <circle cx="600" cy="520" r="270" fill="${p.bg}" stroke="${p.ink}" stroke-width="5"/>
    <circle cx="600" cy="520" r="238" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
    ${star(600, 470, 5, 62, 26, p.ink)}
    <text x="600" y="620" font-family="${SANS}" font-size="34" font-weight="700" letter-spacing="10" fill="${p.ink}" text-anchor="middle">PREMIUM</text>
    <path d="M534 770 500 1040l40-26 28 26 6-270z" fill="${p.accent}"/>
    <path d="M666 770 700 1040l-40-26-28 26-6-270z" fill="${p.ink}"/></svg>`;
}

/* --------------------------------------------------------------------- awards */

function award(kind: 'rosette' | 'medal' | 'crest' | 'seal', p: Palette, id: string): string {
  const w = 1200;
  const h = 1200;
  const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${p.bg}"/>`;
  if (kind === 'rosette') {
    return `${head}
      <path d="M470 640 380 1080l120-60 100 60z" fill="${p.accent}"/>
      <path d="M730 640 820 1080l-120-60-100 60z" fill="${p.ink}"/>
      <circle cx="600" cy="470" r="300" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
      <circle cx="600" cy="470" r="262" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      ${arcText('Award of Excellence', { cx: 600, cy: 470, r: 218, size: 38, color: p.ink, tracking: 160 })}
      ${star(600, 470, 5, 96, 40, p.accent)}
      <text x="600" y="640" font-family="${SANS}" font-size="24" font-weight="600" letter-spacing="12" fill="${p.ink}" text-anchor="middle" opacity=".75">2026</text></svg>`;
  }
  if (kind === 'medal') {
    return `${head}
      <path d="M470 120 560 470h-90z" fill="${p.accent}"/>
      <path d="M730 120 640 470h90z" fill="${p.ink}"/>
      <circle cx="600" cy="680" r="280" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
      <circle cx="600" cy="680" r="230" fill="none" stroke="${p.accent}" stroke-width="3"/>
      ${star(600, 620, 5, 110, 46, p.ink)}
      <text x="600" y="830" font-family="${SANS}" font-size="28" font-weight="700" letter-spacing="12" fill="${p.ink}" text-anchor="middle">GOLD</text></svg>`;
  }
  if (kind === 'crest') {
    const ticks = Array.from({ length: 48 }, (_, i) => {
      const a = (i * 7.5) * (Math.PI / 180);
      const r1 = 404;
      const r2 = i % 4 === 0 ? 372 : 386;
      return `<path d="M${n(600 + r1 * Math.cos(a))} ${n(600 + r1 * Math.sin(a))}L${n(600 + r2 * Math.cos(a))} ${n(600 + r2 * Math.sin(a))}" ${stroke(p.accent, 2.4)}/>`;
    }).join('');
    return `${head}
    <circle cx="600" cy="600" r="420" ${stroke(p.ink, 5)}/>
    ${ticks}
    <circle cx="600" cy="600" r="330" fill="none" stroke="${p.ink}" stroke-width="2"/>
    <text x="600" y="600" font-family="${SERIF}" font-size="150" font-weight="700" fill="${p.ink}" text-anchor="middle" dominant-baseline="central">NO.1</text>
    ${rule(p, 700, 240)}
    <text x="600" y="760" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="13" fill="${p.accent}" text-anchor="middle">BEST DESIGN</text></svg>`;
  }
  return `${head}
    <circle cx="600" cy="600" r="420" fill="none" stroke="${p.ink}" stroke-width="6"/>
    <circle cx="600" cy="600" r="384" fill="none" stroke="${p.accent}" stroke-width="2"/>
    ${arcText('Certificate of Quality', { cx: 600, cy: 600, r: 336, size: 40, color: p.ink, tracking: 180 })}
    ${arcText('Since 1998', { cx: 600, cy: 600, r: 336, size: 30, color: p.accent, tracking: 220, at: 'bottom' })}
    ${star(600, 560, 6, 100, 52, p.accent)}
    <text x="600" y="760" font-family="${SERIF}" font-size="64" font-weight="700" letter-spacing="4" fill="${p.ink}" text-anchor="middle">PREMIUM</text></svg>`;
}

/* ------------------------------------------------------------------ monograms */

const MARKS: Record<string, { label: string; draw: (p: Palette) => string }> = { ...EXTRA_MARKS,
  orbit: { label: 'Orbit', draw: (p) => `<circle cx="0" cy="0" r="60" ${stroke(p.ink, 12)}/><ellipse cx="0" cy="0" rx="104" ry="44" ${stroke(p.accent, 9)} transform="rotate(-28)"/><circle cx="0" cy="0" r="16" fill="${p.ink}"/>` },
  prism: { label: 'Prism', draw: (p) => `<path d="M0-96 96 74H-96z" ${stroke(p.ink, 12)}/><path d="M0-96 0 74M0 74 48 0" ${stroke(p.accent, 9)}/>` },
  arcs: { label: 'Arcs', draw: (p) => `${[100, 74, 48].map((r, i) => `<path d="M${-r} 40a${r} ${r} 0 0 1 ${r * 2} 0" ${stroke(i === 1 ? p.accent : p.ink, 11)}/>`).join('')}<circle cx="0" cy="40" r="10" fill="${p.accent}"/>` },
  leaf: { label: 'Leaf', draw: (p) => `<path d="M0-100C60-70 86-20 0 92-86-20-60-70 0-100z" fill="${p.ink}"/><path d="M0-70v130" ${stroke(p.accent, 8)}/>` },
  wave: { label: 'Wave', draw: (p) => `${[0, 1, 2].map((i) => `<path d="M-96 ${-40 + i * 44}q24-34 48 0t48 0 48 0" ${stroke(i === 1 ? p.accent : p.ink, 12)}/>`).join('')}` },
  hex: { label: 'Hex', draw: (p) => `<path d="M0-100 88-50v100L0 100-88 50z" ${stroke(p.ink, 12)}/><path d="M0-56 48-28v56L0 56-48 28z" fill="${p.accent}"/>` },
  chevron: { label: 'Chevron', draw: (p) => `${[0, 1, 2].map((i) => `<path d="M-76 ${-60 + i * 52} 0 ${-10 + i * 52} 76 ${-60 + i * 52}" ${stroke(i === 2 ? p.accent : p.ink, 14)}/>`).join('')}` },
  sun: { label: 'Sun', draw: (p) => `<circle cx="0" cy="0" r="46" fill="${p.ink}"/>${Array.from({ length: 12 }, (_, i) => { const a = (i * 30) * Math.PI / 180; return `<path d="M${n(62 * Math.cos(a))} ${n(62 * Math.sin(a))}L${n(96 * Math.cos(a))} ${n(96 * Math.sin(a))}" ${stroke(p.accent, 10)}/>`; }).join('')}` },
  petal: { label: 'Petal', draw: (p) => `${[0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="-48" rx="34" ry="52" fill="${i % 2 ? p.accent : p.ink}" transform="rotate(${i * 90})"/>`).join('')}<circle cx="0" cy="0" r="14" fill="${p.bg}"/>` },
  lens: { label: 'Lens', draw: (p) => `<circle cx="-26" cy="-26" r="66" ${stroke(p.ink, 13)}/><circle cx="32" cy="32" r="66" ${stroke(p.accent, 13)}/>` },
  knot: { label: 'Knot', draw: (p) => `<path d="M-70-70 70 70M70-70-70 70" ${stroke(p.ink, 13)}/><circle cx="0" cy="0" r="46" ${stroke(p.accent, 13)}/>` },
  spiral: { label: 'Spiral', draw: (p) => `<path d="M0-90a90 90 0 1 1-64 154 64 64 0 1 0 90-110 40 40 0 1 1 28 68" ${stroke(p.ink, 12)}/><circle cx="0" cy="0" r="10" fill="${p.accent}"/>` },
};

function monogram(mark: string, p: Palette, word: string): string {
  const w = 1200;
  const h = 1200;
  const draw = MARKS[mark];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">
  <rect width="${w}" height="${h}" fill="${p.bg}"/>
  <circle cx="600" cy="540" r="360" fill="${p.soft}"/>
  <circle cx="600" cy="540" r="360" fill="none" stroke="${p.ink}" stroke-width="2.4"/>
  <g transform="translate(600 540) scale(2.1)">${draw.draw(p)}</g>
  <text x="600" y="1010" font-family="${SANS}" font-size="52" font-weight="700" letter-spacing="22" fill="${p.ink}" text-anchor="middle">${esc(word.toUpperCase())}</text>
  <path d="M420 1050h360" ${stroke(p.accent, 2.4)}/>
</svg>`;
}

/* ---------------------------------------------------------------- catalogue */

interface Recipe {
  id: string;
  title: string;
  family: VectorFamily;
  w: number;
  h: number;
  render: () => string;
}

const RECIPES: Recipe[] = [];

const pushEmblem = (motifKey: string, top: string, bottom: string, opts: { note?: string } = {}) => {
  const motif = MOTIFS[motifKey];
  PALETTES.forEach((p) => {
    RECIPES.push({
      id: `v-emblem-${motifKey}-${p.name.toLowerCase()}`,
      title: `${motif.label} ${p.name}`,
      family: 'Emblems',
      w: 1200,
      h: 1200,
      render: () => emblem({ motif: motifKey, palette: p, ring: p.name === 'Bone' ? 'beaded' : 'double', top: top, bottom: bottom, note: opts.note }, `v-emblem-${motifKey}-${p.name}`),
    });
  });
};

pushEmblem('coffee', 'Coffee Roasters', 'Small Batch', { note: 'Est. 1998' });
pushEmblem('leaf', 'Botanical Studio', 'Organic', { note: 'Grown With Care' });
pushEmblem('mountain', 'Alpine Club', 'Est. 1924', { note: 'Explore More' });
pushEmblem('anchor', 'Harbour Supply', 'Est. 1902', { note: 'Open Water' });
pushEmblem('wheat', 'Artisan Bakery', 'Baked Daily', { note: 'Since 1976' });
pushEmblem('sun', 'Sunrise Coffee', 'Roasted Here', { note: 'Morning Light' });
pushEmblem('star', 'Heritage Goods', 'Est. 1965', { note: 'Quality First' });
pushEmblem('dumbbell', 'Strength Club', 'Train Hard', { note: 'Since 2011' });
pushEmblem('camera', 'Photo Studio', 'Est. 1984', { note: 'Captured' });
pushEmblem('paw', 'Pet Care', 'Loved Daily', { note: 'Happy Paws' });
pushEmblem('gem', 'Fine Jewellery', 'Handmade', { note: 'Est. 1957' });
pushEmblem('flower', 'Florist Atelier', 'Fresh Daily', { note: 'Seasonal' });
pushEmblem('wave', 'Surf Club', 'Since 1968', { note: 'Ride The Tide' });
pushEmblem('flask', 'Laboratory', 'Est. 1921', { note: 'Precision' });
pushEmblem('crown', 'Premium Bar', 'Est. 1934', { note: 'Crafted' });
pushEmblem('feather', 'Writing Co', 'Est. 1891', { note: 'Made By Hand' });
pushEmblem('compass', 'Expedition', 'Est. 1908', { note: 'True North' });
pushEmblem('scissors', 'Barber Shop', 'Est. 2014', { note: 'Sharp Cuts' });
pushEmblem('glass', 'Wine Bar', 'Est. 1996', { note: 'By The Glass' });
pushEmblem('note', 'Sound Studio', 'Est. 2009', { note: 'Recorded Live' });
pushEmblem('bike', 'Cycle Club', 'Est. 2003', { note: 'Ride Together' });
pushEmblem('book', 'Independent Press', 'Est. 1971', { note: 'First Editions' });
pushEmblem('hammer', 'Workshop', 'Est. 1988', { note: 'Built By Hand' });
pushEmblem('plane', 'Aero Club', 'Est. 1932', { note: 'Clear Skies' });

PALETTES.forEach((p, i) => {
  const monograms = ['VE', 'AK', 'LM'] as const;
  RECIPES.push(
    { id: `v-seal-ve-${i}`, title: `Seal ${p.name}`, family: 'Seals', w: 1200, h: 1200, render: () => seal(p, monograms[i % 3], 'Certified Quality', 'Est. 1998') },
    { id: `v-seal-ak-${i}`, title: `Seal Crest ${p.name}`, family: 'Seals', w: 1200, h: 1200, render: () => seal(p, 'AK', 'Crafted Goods', 'Small Batches') },
  );
});

(Object.keys(MARKS) as string[]).forEach((mark) => {
  PALETTES.slice(0, 4).forEach((p) => {
    RECIPES.push({
      id: `v-mono-${mark}-${p.name.toLowerCase()}`,
      title: `${MARKS[mark].label} Mark ${p.name}`,
      family: 'Monograms',
      w: 1200,
      h: 1200,
      render: () => monogram(mark, p, 'Vekly'),
    });
  });
});

const PATTERN_LABELS: Record<PatternKind, string> = {
  deco: 'Art Deco Fans', herringbone: 'Herringbone', dots: 'Dot Grid', waves: 'Rolling Waves',
  chevron: 'Chevron', stripe: 'Diagonal Stripe', terrazzo: 'Terrazzo', grid: 'Blueprint Grid', scallop: 'Scallop Shell',
};

(Object.keys(PATTERN_LABELS) as PatternKind[]).forEach((kind) => {
  PALETTES.forEach((p) => {
    RECIPES.push({
      id: `v-pattern-${kind}-${p.name.toLowerCase()}`,
      title: `${PATTERN_LABELS[kind]} ${p.name}`,
      family: 'Patterns',
      w: 1200,
      h: 1200,
      render: () => pattern(kind, p, `pt-${kind}-${p.name.toLowerCase()}`),
    });
  });
});

const FRAME_LABELS: Record<FrameKind, string> = { deco: 'Art Deco Frame', rule: 'Classic Border', arch: 'Arch Frame', oval: 'Oval Frame', scallop: 'Scallop Border' };

(Object.keys(FRAME_LABELS) as FrameKind[]).forEach((kind) => {
  PALETTES.forEach((p) => {
    RECIPES.push({
      id: `v-frame-${kind}-${p.name.toLowerCase()}`,
      title: `${FRAME_LABELS[kind]} ${p.name}`,
      family: 'Frames',
      w: 1200,
      h: 1600,
      render: () => frame(kind, p, `fr-${kind}-${p.name.toLowerCase()}`),
    });
  });
});

const LABEL_LABELS: Record<LabelKind, string> = { tag: 'Hang Tag', apothecary: 'Apothecary Label', jar: 'Jar Label', price: 'Price Label', swing: 'Swing Tag' };

(Object.keys(LABEL_LABELS) as LabelKind[]).forEach((kind) => {
  PALETTES.forEach((p) => {
    RECIPES.push({
      id: `v-label-${kind}-${p.name.toLowerCase()}`,
      title: `${LABEL_LABELS[kind]} ${p.name}`,
      family: 'Labels',
      w: 1200,
      h: 1200,
      render: () => label(kind, p, `lb-${kind}-${p.name}`),
    });
  });
});

const RIBBON_LABELS: Record<RibbonKind, string> = { folded: 'Folded Banner', scroll: 'Scroll Banner', flags: 'Bunting Flags', rosette: 'Rosette Badge' };

(Object.keys(RIBBON_LABELS) as RibbonKind[]).forEach((kind) => {
  PALETTES.forEach((p) => {
    RECIPES.push({
      id: `v-ribbon-${kind}-${p.name.toLowerCase()}`,
      title: `${RIBBON_LABELS[kind]} ${p.name}`,
      family: 'Ribbons',
      w: 1200,
      h: 1200,
      render: () => ribbon(kind, p, `rb-${kind}-${p.name}`),
    });
  });
});

const AWARD_LABELS = { rosette: 'Rosette Award', medal: 'Gold Medal', crest: 'Crest Award', seal: 'Certificate Seal' } as const;

(Object.keys(AWARD_LABELS) as (keyof typeof AWARD_LABELS)[]).forEach((kind) => {
  PALETTES.forEach((p) => {
    RECIPES.push({
      id: `v-award-${kind}-${p.name.toLowerCase()}`,
      title: `${AWARD_LABELS[kind]} ${p.name}`,
      family: 'Awards',
      w: 1200,
      h: 1200,
      render: () => award(kind, p, `aw-${kind}-${p.name}`),
    });
  });
});

RECIPES.push(...ORNAMENT_RECIPES, ...PATTERN_RECIPES, ...LETTER_RECIPES, ...BADGE_RECIPES, ...BORDER_RECIPES, ...ARROW_RECIPES, ...CORNER_RECIPES, ...DIVIDER_RECIPES, ...NUMERAL_RECIPES, ...WREATH_RECIPES);

const FAMILY_ORDER: VectorFamily[] = ['Emblems', 'Monograms', 'Seals', 'Ornaments', 'Patterns', 'Frames', 'Corners', 'Dividers', 'Labels', 'Ribbons', 'Awards', 'Badges', 'Arrows', 'Alphabet', 'Numerals', 'Wreaths'];
const PALETTE_ORDER = PALETTES.map((p) => p.name.toLowerCase());

const paletteRank = (id: string) => {
  const tail = id.slice(id.lastIndexOf('-') + 1);
  const rank = PALETTE_ORDER.indexOf(tail);
  return rank === -1 ? PALETTE_ORDER.length : rank;
};

RECIPES.sort((a, b) => {
  const family = FAMILY_ORDER.indexOf(a.family) - FAMILY_ORDER.indexOf(b.family);
  return family !== 0 ? family : paletteRank(a.id) - paletteRank(b.id);
});

export const VECTOR_TEMPLATES: VectorTemplate[] = RECIPES.map(({ id, title, family, w, h }) => ({ id, title, family, w, h, keywords: FAMILY_KEYWORDS[family] }));
export const VECTOR_FAMILIES: VectorFamily[] = FAMILY_ORDER;

const cache = new Map<string, string>();

export function vectorSvg(id: string): string {
  const hit = cache.get(id);
  if (hit) return hit;
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) return '';
  const svg = recipe.render();
  if (cache.size > 800) cache.delete(cache.keys().next().value as string);
  cache.set(id, svg);
  return svg;
}

export function vectorById(id: string): VectorTemplate | undefined {
  return VECTOR_TEMPLATES.find((t) => t.id === id);
}

export const VECTOR_COUNT = VECTOR_TEMPLATES.length;
