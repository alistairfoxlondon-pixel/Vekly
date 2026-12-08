/**
 * Ornaments: the typographic furniture of a brand kit.
 *
 * Dividers, keylines, corners, brackets, flourishes and sprigs are what make a
 * stationery set feel finished, so these are drawn as clean editable geometry
 * rather than as texture. Every piece is square and optically centred, which
 * keeps the library grid calm.
 */

import { PALETTES, n, stroke, type Palette, type VectorRecipe } from './kit';

/* --------------------------------------------------------------- primitives */

/** A lens shaped leaf springing from (cx,cy) along `angle`, in degrees. */
function leaf(cx: number, cy: number, len: number, wide: number, angle: number, fill: string): string {
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const px = -dy;
  const py = dx;
  const tipX = cx + dx * len;
  const tipY = cy + dy * len;
  const midX = cx + dx * len * 0.52;
  const midY = cy + dy * len * 0.52;
  return `<path d="M${n(cx)} ${n(cy)} Q${n(midX + px * wide)} ${n(midY + py * wide)} ${n(tipX)} ${n(tipY)} Q${n(midX - px * wide)} ${n(midY - py * wide)} ${n(cx)} ${n(cy)} Z" fill="${fill}"/>`;
}

/** Horizontal rule that swells from `w1` at x1 to `w2` at x2, then ends in a point. */
function taper(x1: number, x2: number, y: number, w1: number, w2: number, fill: string): string {
  const dir = x2 > x1 ? 1 : -1;
  const tip = x2 + dir * w2;
  return `<path d="M${n(x1)} ${n(y - w1 / 2)} H${n(x2)} L${n(tip)} ${n(y)} L${n(x2)} ${n(y + w2 / 2)} H${n(x1)} ${n(y + w1 / 2)} Z" fill="${fill}"/>`;
}

/** Diamond (rotated square) of half-diagonal `r` centred at (cx,cy). */
function lozenge(cx: number, cy: number, r: number, fill: string, ry = r): string {
  return `<path d="M${n(cx)} ${n(cy - ry)} L${n(cx + r)} ${n(cy)} L${n(cx)} ${n(cy + ry)} L${n(cx - r)} ${n(cy)} Z" fill="${fill}"/>`;
}

/** Tapered petal between two radii, used by the fan ornaments. */
function petal(cx: number, cy: number, angle: number, r1: number, r2: number, w1: number, w2: number, fill: string): string {
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const px = -dy;
  const py = dx;
  const p = (r: number, side: number, w: number) =>
    `${n(cx + dx * r + px * side * w)} ${n(cy + dy * r + py * side * w)}`;
  return `<path d="M${p(r1, -1, w1 / 2)} L${p(r2, -1, w2 / 2)} A${n(r2)} ${n(r2)} 0 0 0 ${p(r2, 1, w2 / 2)} L${p(r1, 1, w1 / 2)} A${n(r1)} ${n(r1)} 0 0 1 ${p(r1, -1, w1 / 2)} Z" fill="${fill}"/>`;
}

/** Mirror helper: draws the right half again flipped about x = 600. */
const mirror = (body: string) => `<g transform="translate(1200 0) scale(-1 1)">${body}</g>`;

/* ------------------------------------------------------------------- kinds */

type OrnamentKind = 'divider' | 'keyline' | 'flourish' | 'corner' | 'bracket' | 'sprig' | 'spark' | 'swag';

const frame = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  ${body}
</svg>`;

function divider(p: Palette): string {
  const half = `
    ${taper(96, 468, 600, 5, 24, p.ink)}
    <circle cx="506" cy="600" r="11" fill="${p.accent}"/>
    ${lozenge(560, 600, 18, p.ink)}`;
  return frame(
    p,
    `${half}${mirror(half)}
     ${lozenge(600, 600, 78, p.ink)}
     ${lozenge(600, 600, 54, p.bg)}
     ${lozenge(600, 600, 28, p.accent)}`,
  );
}

function keyline(p: Palette): string {
  const half = `
    <path d="M110 600H500" ${stroke(p.ink, 9)}/>
    <path d="M180 552H500" ${stroke(p.ink, 2.6)}/>
    <path d="M180 648H500" ${stroke(p.ink, 2.6)}/>
    ${lozenge(530, 552, 11, p.accent)}
    ${lozenge(530, 648, 11, p.accent)}
    <circle cx="558" cy="600" r="9" fill="${p.ink}"/>`;
  return frame(
    p,
    `${half}${mirror(half)}
     ${lozenge(600, 600, 44, p.ink)}
     ${lozenge(600, 600, 26, p.bg)}
     ${lozenge(600, 600, 12, p.accent)}`,
  );
}

function flourish(p: Palette): string {
  const hub = { x: 600, y: 830 };
  const petals = Array.from({ length: 9 }, (_, i) => {
    const angle = -158 + i * 16.5;
    return petal(hub.x, hub.y, angle, 132, 424, 20, 42, p.ink);
  }).join('');
  const tips = Array.from({ length: 5 }, (_, i) => {
    const a = (-142 + i * 33) * (Math.PI / 180);
    return `<circle cx="${n(hub.x + 462 * Math.cos(a))}" cy="${n(hub.y + 462 * Math.sin(a))}" r="9" fill="${p.accent}"/>`;
  }).join('');
  return frame(
    p,
    `<path d="M${n(hub.x - 448)} ${n(hub.y)}A448 448 0 0 1 ${n(hub.x + 448)} ${n(hub.y)}" ${stroke(p.accent, 3)}/>
     ${petals}${tips}
     <circle cx="${hub.x}" cy="${hub.y}" r="104" fill="${p.ink}"/>
     <circle cx="${hub.x}" cy="${hub.y}" r="68" fill="${p.bg}"/>
     ${lozenge(hub.x, hub.y, 28, p.accent)}`,
  );
}

function corner(p: Palette): string {
  const arm = `
    <path d="M70 336V70H336" ${stroke(p.ink, 13)}/>
    <path d="M132 292V132H292" ${stroke(p.ink, 2.6)}/>
    <path d="M70 404V336M404 70H336" ${stroke(p.accent, 3.4)}/>
    ${lozenge(70, 70, 30, p.ink)}
    ${lozenge(70, 70, 16, p.accent)}
    <circle cx="336" cy="70" r="9" fill="${p.accent}"/>
    <circle cx="70" cy="336" r="9" fill="${p.accent}"/>`;
  const top = `${arm}<g transform="translate(1200 0) scale(-1 1)">${arm}</g>`;
  const bottom = `<g transform="translate(0 1200) scale(1 -1)">${top}</g>`;
  return frame(p, top + bottom);
}

function bracket(p: Palette): string {
  const beads = Array.from({ length: 13 }, (_, i) => {
    const a = ((200 + (i * 140) / 12) * Math.PI) / 180;
    return `<circle cx="${n(600 + 296 * Math.cos(a))}" cy="${n(600 + 296 * Math.sin(a))}" r="7" fill="${p.accent}"/>`;
  }).join('');
  return frame(
    p,
    `<path d="M240 820V600A360 360 0 0 1 960 600V820" ${stroke(p.ink, 11)}/>
     <path d="M300 820V604A300 300 0 0 1 900 604V820" ${stroke(p.ink, 2.4)}/>
     ${beads}
     ${lozenge(600, 236, 34, p.accent)}
     ${lozenge(600, 236, 18, p.bg)}
     <path d="M196 820H300M900 820H1004" ${stroke(p.ink, 11)}/>`,
  );
}

function sprig(p: Palette): string {
  const pinnae = Array.from({ length: 9 }, (_, i) => {
    const y = 940 - i * 74;
    const swell = Math.sin((Math.PI * (i + 0.6)) / 9.4);
    const len = 62 + 148 * swell;
    const wide = len * 0.28;
    return (
      leaf(600, y, len, wide, -152, p.ink) +
      leaf(600, y, len, wide, -28, p.ink) +
      leaf(600, y + 30, len * 0.54, wide * 0.54, -136, p.accent) +
      leaf(600, y + 30, len * 0.54, wide * 0.54, -44, p.accent)
    );
  }).join('');
  return frame(
    p,
    `<path d="M600 1052C594 860 606 560 600 268" ${stroke(p.ink, 7)}/>
     ${pinnae}
     ${leaf(600, 268, 96, 26, -90, p.ink)}`,
  );
}

function spark(p: Palette): string {
  const rays = Array.from({ length: 32 }, (_, i) => {
    const a = ((i * 360) / 32) * (Math.PI / 180);
    const long = i % 2 === 0;
    const inner = 168;
    const outer = long ? 428 : 352;
    const width = long ? 13 : 7;
    const x1 = 600 + inner * Math.cos(a);
    const y1 = 600 + inner * Math.sin(a);
    const x2 = 600 + outer * Math.cos(a);
    const y2 = 600 + outer * Math.sin(a);
    return `<path d="M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}" ${stroke(long ? p.ink : p.accent, width)}/>`;
  }).join('');
  const dots = Array.from({ length: 24 }, (_, i) => {
    const a = ((i * 360) / 24 + 7.5) * (Math.PI / 180);
    return `<circle cx="${n(600 + 474 * Math.cos(a))}" cy="${n(600 + 474 * Math.sin(a))}" r="6" fill="${p.ink}"/>`;
  }).join('');
  return frame(
    p,
    `${rays}${dots}
     <circle cx="600" cy="600" r="130" ${stroke(p.ink, 3)}/>
     <circle cx="600" cy="600" r="44" fill="${p.accent}"/>`,
  );
}

function swag(p: Palette): string {
  const at = (t: number) => {
    const mt = 1 - t;
    return {
      x: mt * mt * 250 + 2 * mt * t * 600 + t * t * 950,
      y: mt * mt * 430 + 2 * mt * t * 1010 + t * t * 430,
    };
  };
  const beads = Array.from({ length: 23 }, (_, i) => {
    const t = i / 22;
    if (Math.abs(t - 0.5) < 0.1) return '';
    const { x, y } = at(t);
    const r = 6 + 14 * Math.sin(Math.PI * t);
    return `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${i % 3 === 0 ? p.accent : p.ink}"/>`;
  }).join('');
  const arm = `
    <path d="M250 250V404" ${stroke(p.ink, 4)}/>
    ${lozenge(250, 232, 16, p.ink)}
    <circle cx="250" cy="430" r="27" ${stroke(p.ink, 4)}/>
    <circle cx="250" cy="430" r="8" fill="${p.accent}"/>`;
  return frame(
    p,
    `${beads}${arm}<g transform="translate(1200 0) scale(-1 1)">${arm}</g>
     <circle cx="600" cy="720" r="74" fill="${p.bg}" stroke="${p.ink}" stroke-width="4"/>
     ${lozenge(600, 720, 48, p.ink)}
     ${lozenge(600, 720, 28, p.accent)}
     ${leaf(600, 800, 70, 20, 90, p.ink)}`,
  );
}

const KINDS: Record<OrnamentKind, { label: string; draw: (p: Palette) => string }> = {
  divider: { label: 'Rule Divider', draw: divider },
  keyline: { label: 'Triple Keyline', draw: keyline },
  flourish: { label: 'Deco Fan', draw: flourish },
  corner: { label: 'Corner Flourish', draw: corner },
  bracket: { label: 'Arch Bracket', draw: bracket },
  sprig: { label: 'Fern Frond', draw: sprig },
  spark: { label: 'Sunburst', draw: spark },
  swag: { label: 'Bead Swag', draw: swag },
};

export const ORNAMENT_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as OrnamentKind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-ornament-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Ornaments' as const,
    w: 1200,
    h: 1200,
    render: () => KINDS[kind].draw(p),
  })),
);
