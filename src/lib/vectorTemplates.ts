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

export type VectorFamily =
  | 'Emblems'
  | 'Monograms'
  | 'Seals'
  | 'Patterns'
  | 'Frames'
  | 'Labels'
  | 'Ribbons'
  | 'Awards';

export interface VectorTemplate {
  id: string;
  title: string;
  family: VectorFamily;
  w: number;
  h: number;
}

/* ------------------------------------------------------------------ palette */

interface Palette {
  name: string;
  bg: string;
  ink: string;
  accent: string;
  soft: string;
}

const PALETTES: Palette[] = [
  { name: 'Noir', bg: '#12141a', ink: '#f4f1ea', accent: '#c9a227', soft: '#1d2029' },
  { name: 'Ivory', bg: '#f6f1e7', ink: '#241f1a', accent: '#b08968', soft: '#e9e0d1' },
  { name: 'Forest', bg: '#17332c', ink: '#f0ead9', accent: '#c8b78c', soft: '#204038' },
  { name: 'Clay', bg: '#f5e6d8', ink: '#3f261c', accent: '#b4562f', soft: '#eed6c2' },
  { name: 'Midnight', bg: '#111c33', ink: '#eef2f8', accent: '#8fb2e0', soft: '#1a2842' },
  { name: 'Rose', bg: '#fbefF1', ink: '#3a1f2a', accent: '#bd6f88', soft: '#f2dde2' },
  { name: 'Slate', bg: '#eef1f5', ink: '#1b2430', accent: '#4b6a88', soft: '#dde3ea' },
  { name: 'Bone', bg: '#fbfaf7', ink: '#191919', accent: '#191919', soft: '#efeee9' },
];

/* ------------------------------------------------------------------ helpers */

const n = (value: number) => Math.round(value * 100) / 100;

const esc = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const SANS = "'Inter','Helvetica Neue',Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',serif";

/** Advance width of a glyph in em units, used to space arc text evenly. */
function advance(ch: string): number {
  if (ch === ' ') return 0.28;
  if ("ijlt.,:;'|!".includes(ch)) return 0.27;
  if ('frI'.includes(ch)) return 0.38;
  if ('mwMW'.includes(ch)) return 0.85;
  if ('ABCDEFGHKLMNOPQRSTUVXYZ'.includes(ch)) return 0.68;
  if ('abcdghkpqnouvxyz'.includes(ch)) return 0.55;
  if ('0123456789'.includes(ch)) return 0.56;
  return 0.42;
}

interface ArcOptions {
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
function arcText(text: string, o: ArcOptions): string {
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
const rule = (p: Palette, y: number, width = 220, size = 1200) =>
  `<path d="M${n(size / 2 - width / 2)} ${y}h${width}" fill="none" stroke="${p.accent}" stroke-width="3"/>`;

const line = (x: number, y: number, w: number, color: string, weight = 1, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(weight)}" fill="${color}" ${extra}/>`;

function star(cx: number, cy: number, points: number, outer: number, inner: number, fill: string, rotate = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < points * 2; i += 1) {
    const r = i % 2 === 0 ? outer : inner;
    const a = ((i * 180) / points + rotate) * (Math.PI / 180);
    pts.push(`${n(cx + r * Math.cos(a))},${n(cy + r * Math.sin(a))}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}"/>`;
}

/** Two mirrored laurel branches hugging a circle. */
function laurel(cx: number, cy: number, r: number, color: string, leaves = 7): string {
  const branch = (dir: 1 | -1) => {
    const parts: string[] = [];
    for (let i = 0; i < leaves; i += 1) {
      const t = i / (leaves - 1);
      const a = (-36 + t * 72) * (Math.PI / 180);
      const x = cx + dir * (r * Math.sin(a) + 6 * t);
      const y = cy + r * Math.cos(a) * 0.94 - 10 * t;
      const size = 26 - 9 * t;
      const rot = dir * (-30 + t * 58);
      parts.push(`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(size)}" ry="${n(size * 0.42)}" fill="${color}" transform="rotate(${n(rot)} ${n(x)} ${n(y)})"/>`);
    }
    return parts.join('');
  };
  return branch(1) + branch(-1);
}

/* ------------------------------------------------------------------- motifs */

/**
 * Motifs are drawn inside a 100 × 100 box centred on the origin so any ring
 * size can scale them without rebalancing the artwork.
 */
type Motif = (ink: string, accent: string) => string;

const stroke = (color: string, width = 4.4) =>
  `fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"`;

const MOTIFS: Record<string, { label: string; draw: Motif }> = {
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

function pattern(kind: PatternKind, p: Palette, id: string): string {
  const size = 1200;
  const defs: Record<PatternKind, string> = {
    deco: `<pattern id="${id}" width="160" height="160" patternUnits="userSpaceOnUse">
      <path d="M0 160a80 80 0 0 1 160 0" fill="none" stroke="${p.accent}" stroke-width="4"/>
      <path d="M0 160a56 56 0 0 1 112 0" fill="none" stroke="${p.ink}" stroke-width="2"/>
      <path d="M24 160a32 32 0 0 1 64 0" fill="none" stroke="${p.accent}" stroke-width="4"/>
      <circle cx="80" cy="152" r="5" fill="${p.ink}"/>
    </pattern>`,
    herringbone: `<pattern id="${id}" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="120" height="120" fill="${p.bg}"/>
      <rect x="0" y="0" width="60" height="30" fill="${p.ink}"/>
      <rect x="60" y="30" width="60" height="30" fill="${p.ink}"/>
      <rect x="0" y="60" width="60" height="30" fill="${p.accent}"/>
      <rect x="60" y="90" width="60" height="30" fill="${p.accent}"/>
    </pattern>`,
    dots: `<pattern id="${id}" width="90" height="90" patternUnits="userSpaceOnUse">
      <circle cx="22" cy="22" r="12" fill="${p.ink}"/>
      <circle cx="67" cy="67" r="7" fill="${p.accent}"/>
    </pattern>`,
    waves: `<pattern id="${id}" width="200" height="80" patternUnits="userSpaceOnUse">
      <path d="M0 40q25-28 50 0t50 0 50 0 50 0" fill="none" stroke="${p.ink}" stroke-width="5"/>
      <path d="M0 66q25-28 50 0t50 0 50 0 50 0" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
    </pattern>`,
    chevron: `<pattern id="${id}" width="120" height="80" patternUnits="userSpaceOnUse">
      <path d="M0 60 60 20l60 40" fill="none" stroke="${p.ink}" stroke-width="8"/>
      <path d="M0 80 60 40l60 40" fill="none" stroke="${p.accent}" stroke-width="3"/>
    </pattern>`,
    stripe: `<pattern id="${id}" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <rect width="34" height="64" fill="${p.ink}"/>
      <rect x="46" width="8" height="64" fill="${p.accent}"/>
    </pattern>`,
    terrazzo: `<pattern id="${id}" width="180" height="180" patternUnits="userSpaceOnUse">
      ${[[24, 40, 14], [78, 22, 9], [132, 52, 17], [46, 104, 11], [108, 112, 8], [160, 130, 12], [20, 156, 8], [86, 166, 10]]
        .map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 3 === 0 ? p.accent : p.ink}" opacity="${i % 3 === 0 ? 1 : .85}"/>`).join('')}
    </pattern>`,
    grid: `<pattern id="${id}" width="96" height="96" patternUnits="userSpaceOnUse">
      <path d="M96 0H0v96" fill="none" stroke="${p.ink}" stroke-width="2.4"/>
      <circle cx="0" cy="0" r="7" fill="${p.accent}"/>
    </pattern>`,
    scallop: `<pattern id="${id}" width="120" height="60" patternUnits="userSpaceOnUse">
      <path d="M0 60a60 60 0 0 1 120 0" fill="none" stroke="${p.ink}" stroke-width="3"/>
      <path d="M60 60a60 60 0 0 1 120 0" fill="none" stroke="${p.accent}" stroke-width="3"/>
    </pattern>`,
  };
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">
  <defs>${defs[kind]}</defs>
  <rect width="${size}" height="${size}" fill="${p.bg}"/>
  <rect width="${size}" height="${size}" fill="url(#${id})"/>
</svg>`;
}

/* -------------------------------------------------------------------- frames */

type FrameKind = 'deco' | 'rule' | 'arch' | 'laurel' | 'scallop';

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
  if (kind === 'laurel') {
    return common(`
      <rect x="96" y="96" width="${w - 192}" height="${h - 192}" fill="none" stroke="${p.ink}" stroke-width="3"/>
      <g transform="translate(${w / 2} ${h / 2})">
        ${laurel(0, 0, 470, p.ink, 8)}
        <path d="M0-470v-40M0 470v40" ${stroke(p.accent, 3)}/>
      </g>
      <circle cx="${w / 2}" cy="${h / 2}" r="352" fill="none" stroke="${p.accent}" stroke-width="1.6"/>`);
  }
  return common(`
    <defs><pattern id="${id}" width="120" height="120" patternUnits="userSpaceOnUse">
      <path d="M60 0a60 60 0 0 0 0 120 60 60 0 0 0 0-120z" fill="none" stroke="${p.accent}" stroke-width="2"/>
    </pattern></defs>
    <rect x="104" y="104" width="${w - 208}" height="${h - 208}" fill="none" stroke="${p.ink}" stroke-width="4"/>
    <rect x="132" y="132" width="${w - 264}" height="${h - 264}" fill="none" stroke="${p.accent}" stroke-width="2"/>
    <rect x="150" y="150" width="${w - 300}" height="${h - 300}" fill="url(#${id})" opacity=".5"/>`);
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
      <text x="600" y="900" font-family="${SANS}" font-size="24" font-weight="500" letter-spacing="8" fill="${p.ink}" text-anchor="middle" opacity=".55">50 ML</text>`;
  }
  if (kind === 'jar') {
    return `${head}
      <path d="M292 1010V540a308 308 0 0 1 616 0v470z" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
      <path d="M330 1010V542a270 270 0 0 1 540 0v468z" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <g transform="translate(600 470) scale(1.05)">${MOTIFS.coffee.draw(p.ink, p.accent)}</g>
      <text x="600" y="716" font-family="${SERIF}" font-size="62" font-weight="700" letter-spacing="5" fill="${p.ink}" text-anchor="middle">ROASTERY</text>
      ${rule(p, 758, 240)}
      <text x="600" y="824" font-family="${SANS}" font-size="24" font-weight="600" letter-spacing="11" fill="${p.ink}" text-anchor="middle" opacity=".75">SINGLE ORIGIN</text>
      ${Array.from({ length: 5 }, (_, i) => star(492 + i * 54, 902, 5, 15, 6.5, p.accent)).join('')}`;
  }
  if (kind === 'price') {
    return `${head}
      <path d="M250 320 600 150l350 170v560a40 40 0 0 1-40 40H290a40 40 0 0 1-40-40z" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
      <circle cx="600" cy="230" r="26" fill="${p.bg}" stroke="${p.ink}" stroke-width="5"/>
      ${star(600, 470, 8, 90, 44, p.accent)}
      <text x="600" y="700" font-family="${SERIF}" font-size="120" font-weight="700" fill="${p.ink}" text-anchor="middle">100</text>
      ${rule(p, 760, 260)}
      <text x="600" y="830" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="12" fill="${p.ink}" text-anchor="middle" opacity=".75">PERCENT PURE</text>`;
  }
  return `${head}
    <rect x="220" y="360" width="760" height="520" rx="24" fill="${p.soft}" stroke="${p.ink}" stroke-width="6"/>
    <rect x="252" y="392" width="696" height="456" rx="14" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
    <path d="M600 360V210" ${stroke(p.ink, 6)}/>
    <circle cx="600" cy="180" r="44" fill="${p.bg}" stroke="${p.ink}" stroke-width="6"/>
    ${brand(560, 'Atelier', 92)}
    ${rule(p, 610, 280)}
    <text x="600" y="700" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="12" fill="${p.ink}" text-anchor="middle" opacity=".75">MADE IN PORTUGAL</text>
    <text x="600" y="800" font-family="${SANS}" font-size="22" font-weight="500" letter-spacing="8" fill="${p.ink}" text-anchor="middle" opacity=".55">EST. 1987</text>`;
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
      <text x="600" y="734" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="14" fill="${p.bg}" text-anchor="middle" opacity=".9">BEST IN SHOW</text>`;
  }
  if (kind === 'scroll') {
    return `${head}
      <path d="M240 420 100 570l140 150z" fill="${p.accent}"/>
      <path d="M960 420l140 150-140 150z" fill="${p.accent}"/>
      <rect x="220" y="400" width="760" height="340" fill="${p.soft}" stroke="${p.ink}" stroke-width="5"/>
      <path d="M250 430h700" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <path d="M250 710h700" fill="none" stroke="${p.accent}" stroke-width="2.4"/>
      <text x="600" y="600" font-family="${SERIF}" font-size="92" font-weight="700" letter-spacing="8" fill="${p.ink}" text-anchor="middle">SALE</text>
      <text x="600" y="666" font-family="${SANS}" font-size="24" font-weight="600" letter-spacing="13" fill="${p.ink}" text-anchor="middle" opacity=".7">UP TO HALF PRICE</text>`;
  }
  if (kind === 'flags') {
    return `${head}
      <path d="M120 300h960" ${stroke(p.ink, 6)}/>
      ${[180, 400, 620, 830].map((x, i) => `
        <path d="M${x} 300h180v320l-90-70-90 70z" fill="${i % 2 ? p.accent : p.ink}"/>
        ${star(x + 90, 420, 5, 34, 15, i % 2 ? p.ink : p.accent)}`).join('')}
      <text x="600" y="820" font-family="${SERIF}" font-size="80" font-weight="700" letter-spacing="8" fill="${p.ink}" text-anchor="middle">FESTIVE</text>
      ${rule(p, 880, 280)}`;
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
    <path d="M666 770 700 1040l-40-26-28 26-6-270z" fill="${p.ink}"/>`;
}

/* --------------------------------------------------------------------- awards */

function award(kind: 'rosette' | 'medal' | 'laurel' | 'laurelCircle', p: Palette, id: string): string {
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
      <text x="600" y="640" font-family="${SANS}" font-size="24" font-weight="600" letter-spacing="12" fill="${p.ink}" text-anchor="middle" opacity=".75">2026</text>`;
  }
  if (kind === 'medal') {
    return `${head}
      <path d="M470 120 560 470h-90z" fill="${p.accent}"/>
      <path d="M730 120 640 470h90z" fill="${p.ink}"/>
      <circle cx="600" cy="680" r="280" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
      <circle cx="600" cy="680" r="230" fill="none" stroke="${p.accent}" stroke-width="3"/>
      ${star(600, 620, 5, 110, 46, p.ink)}
      <text x="600" y="830" font-family="${SANS}" font-size="28" font-weight="700" letter-spacing="12" fill="${p.ink}" text-anchor="middle">GOLD</text>`;
  }
  if (kind === 'laurel') {
    return `${head}
      <g transform="translate(600 640)">${laurel(0, 0, 380, p.ink, 9)}</g>
      <circle cx="600" cy="640" r="300" fill="none" stroke="${p.accent}" stroke-width="2"/>
      <text x="600" y="600" font-family="${SERIF}" font-size="120" font-weight="700" fill="${p.ink}" text-anchor="middle">NO. 1</text>
      ${rule(p, 680, 300)}
      <text x="600" y="760" font-family="${SANS}" font-size="26" font-weight="600" letter-spacing="14" fill="${p.ink}" text-anchor="middle" opacity=".75">BEST DESIGN</text>`;
  }
  return `${head}
    <circle cx="600" cy="600" r="420" fill="none" stroke="${p.ink}" stroke-width="6"/>
    <circle cx="600" cy="600" r="384" fill="none" stroke="${p.accent}" stroke-width="2"/>
    ${arcText('Certificate of Quality', { cx: 600, cy: 600, r: 336, size: 40, color: p.ink, tracking: 180 })}
    ${arcText('Since 1998', { cx: 600, cy: 600, r: 336, size: 30, color: p.accent, tracking: 220, at: 'bottom' })}
    ${star(600, 560, 6, 100, 52, p.accent)}
    <text x="600" y="760" font-family="${SERIF}" font-size="64" font-weight="700" letter-spacing="4" fill="${p.ink}" text-anchor="middle">PREMIUM</text>`;
}

/* ------------------------------------------------------------------ monograms */

type MonogramMark = 'orbit' | 'prism' | 'arcs' | 'leaf' | 'wave' | 'hex' | 'chevron' | 'sun' | 'petal' | 'lens' | 'knot' | 'spiral';

const MARKS: Record<MonogramMark, { label: string; draw: (p: Palette) => string }> = {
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

function monogram(mark: MonogramMark, p: Palette, word: string): string {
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

PALETTES.forEach((p, i) => {
  const monograms = ['VE', 'AK', 'LM'] as const;
  RECIPES.push(
    { id: `v-seal-ve-${i}`, title: `Seal ${p.name}`, family: 'Seals', w: 1200, h: 1200, render: () => seal(p, monograms[i % 3], 'Certified Quality', 'Est. 1998') },
    { id: `v-seal-ak-${i}`, title: `Seal Crest ${p.name}`, family: 'Seals', w: 1200, h: 1200, render: () => seal(p, 'AK', 'Crafted Goods', 'Small Batches') },
  );
});

(Object.keys(MARKS) as MonogramMark[]).forEach((mark) => {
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
  PALETTES.slice(0, 5).forEach((p) => {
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

const FRAME_LABELS: Record<FrameKind, string> = { deco: 'Art Deco Frame', rule: 'Classic Border', arch: 'Arch Frame', laurel: 'Laurel Frame', scallop: 'Scallop Border' };

(Object.keys(FRAME_LABELS) as FrameKind[]).forEach((kind) => {
  PALETTES.slice(0, 4).forEach((p) => {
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
  PALETTES.slice(0, 4).forEach((p) => {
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
  PALETTES.slice(0, 4).forEach((p) => {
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

const AWARD_LABELS = { rosette: 'Rosette Award', medal: 'Gold Medal', laurel: 'Laurel Award', laurelCircle: 'Certificate Seal' } as const;

(Object.keys(AWARD_LABELS) as (keyof typeof AWARD_LABELS)[]).forEach((kind) => {
  PALETTES.slice(0, 4).forEach((p) => {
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

export const VECTOR_TEMPLATES: VectorTemplate[] = RECIPES.map(({ id, title, family, w, h }) => ({ id, title, family, w, h }));
export const VECTOR_FAMILIES: VectorFamily[] = ['Emblems', 'Monograms', 'Seals', 'Patterns', 'Frames', 'Labels', 'Ribbons', 'Awards'];

const cache = new Map<string, string>();

export function vectorSvg(id: string): string {
  const hit = cache.get(id);
  if (hit) return hit;
  const recipe = RECIPES.find((r) => r.id === id);
  if (!recipe) return '';
  const svg = recipe.render();
  if (cache.size > 400) cache.delete(cache.keys().next().value as string);
  cache.set(id, svg);
  return svg;
}

export function vectorById(id: string): VectorTemplate | undefined {
  return VECTOR_TEMPLATES.find((t) => t.id === id);
}

export const VECTOR_COUNT = VECTOR_TEMPLATES.length;
