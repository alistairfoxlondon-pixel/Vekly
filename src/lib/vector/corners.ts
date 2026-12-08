/**
 * Corner ornaments.
 *
 * A decorated page usually needs its four corners finished before anything
 * else reads as designed. Each asset here is one corner drawn against the top
 * left of a square, sized so four copies (rotated) frame a page without
 * crowding it. Everything is explicit geometry: rules, brackets, scrolls,
 * laurel leaves and beads, each of which arrives in the editor as its own
 * object.
 */

import { PALETTES, n, stroke, type Palette, type VectorRecipe } from './kit';

type CornerKind = 'bracket' | 'rosette' | 'bead' | 'deco' | 'knot' | 'ribbon' | 'chamfer' | 'step';

const SIZE = 600;

/* --------------------------------------------------------------- primitives */

/** L shaped double rule hugging the top and left edges. */
function armRules(p: Palette, inset: number, span: number, weight: number): string {
  const x = inset;
  const y = inset;
  return `<path d="M${x} ${n(y + span)}V${y}H${n(x + span)}" ${stroke(p.ink, weight)}/>
    <path d="M${n(x + 10)} ${n(y + span - 18)}V${n(y + 10)}H${n(x + span - 18)}" ${stroke(p.accent, Math.max(1.2, weight * 0.42))}/>`;
}

/** Lens leaf springing from a point along an angle. */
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

function lozenge(cx: number, cy: number, r: number, fill: string, ry = r): string {
  return `<path d="M${n(cx)} ${n(cy - ry)} L${n(cx + r)} ${n(cy)} L${n(cx)} ${n(cy + ry)} L${n(cx - r)} ${n(cy)} Z" fill="${fill}"/>`;
}

/** Tapered taper running from (x1,y) to (x2,y), ending in a point. */
function taper(x1: number, x2: number, y: number, w1: number, w2: number, fill: string): string {
  const dir = x2 > x1 ? 1 : -1;
  const tip = x2 + dir * w2;
  return `<path d="M${n(x1)} ${n(y - w1 / 2)} H${n(x2)} L${n(tip)} ${n(y)} L${n(x2)} ${n(y + w2 / 2)} H${n(x1)} ${n(y + w1 / 2)} Z" fill="${fill}"/>`;
}

/* ------------------------------------------------------------------- styles */

const KINDS: Record<CornerKind, { label: string; draw: (p: Palette) => string }> = {
  bracket: {
    label: 'Corner Bracket',
    draw: (p) => {
      const i = 74;
      const span = 390;
      return `${armRules(p, i, span, 5)}
        <path d="M${i + 62} ${i + 62}h58M${i + 62} ${i + 62}v58" ${stroke(p.accent, 2.2)}/>
        ${lozenge(i + 78, i + 78, 22, p.ink)}
        ${lozenge(i + 78, i + 78, 11, p.accent)}
        <circle cx="${i + span}" cy="${i + 5}" r="5" fill="${p.accent}"/>
        <circle cx="${i + 5}" cy="${i + span}" r="5" fill="${p.accent}"/>`;
    },
  },
  rosette: {
    label: 'Rosette Corner',
    draw: (p) => {
      const i = 74;
      const cx = i + 146;
      const cy = i + 146;
      const ticks: string[] = [];
      for (let k = 0; k < 8; k += 1) {
        const a = ((k * 45 + 22.5) * Math.PI) / 180;
        if (a > Math.PI / 2) continue;
        ticks.push(`<path d="M${n(cx + Math.cos(a) * 76)} ${n(cy + Math.sin(a) * 76)}L${n(cx + Math.cos(a) * 94)} ${n(cy + Math.sin(a) * 94)}" ${stroke(k % 2 ? p.accent : p.ink, 2)}/>`);
      }
      return `${armRules(p, i, 380, 4.4)}
        <circle cx="${cx}" cy="${cy}" r="62" fill="none" stroke="${p.ink}" stroke-width="4"/>
        <circle cx="${cx}" cy="${cy}" r="42" fill="none" stroke="${p.accent}" stroke-width="1.6"/>
        <circle cx="${cx}" cy="${cy}" r="18" fill="none" stroke="${p.ink}" stroke-width="2.2"/>
        <circle cx="${cx}" cy="${cy}" r="6" fill="${p.accent}"/>
        ${ticks.join('')}
        <circle cx="${i + 358}" cy="${i + 74}" r="4" fill="${p.accent}"/>
        <circle cx="${i + 74}" cy="${i + 358}" r="4" fill="${p.accent}"/>`;
    },
  },
  bead: {
    label: 'Bead Corner',
    draw: (p) => {
      const i = 74;
      const r = 262;
      const beads: string[] = [];
      for (let k = 0; k <= 11; k += 1) {
        const a = ((k * 7 + 2) * Math.PI) / 180;
        const size = 4 + 6 * Math.sin(((k + 1) / 13) * Math.PI);
        beads.push(`<circle cx="${n(i + Math.cos(a) * r)}" cy="${n(i + Math.sin(a) * r)}" r="${n(size)}" fill="${k % 3 === 0 ? p.accent : p.ink}"/>`);
      }
      return `${armRules(p, i, 360, 4)}
        <path d="M${i + r} ${i} a${r} ${r} 0 0 1 ${-r} ${r}" ${stroke(p.ink, 2)}/>
        <path d="M${i + r - 20} ${i} a${r - 20} ${r - 20} 0 0 1 ${-(r - 20)} ${r - 20}" ${stroke(p.accent, 1.2)}/>
        ${beads.join('')}
        ${lozenge(i + 96, i + 96, 18, p.accent)}`;
    },
  },
  deco: {
    label: 'Deco Corner',
    draw: (p) => {
      const i = 70;
      const arcs: string[] = [];
      for (let k = 0; k < 4; k += 1) {
        const r = 74 + k * 64;
        arcs.push(`<path d="M${n(i + r)} ${i}a${n(r)} ${n(r)} 0 0 0 ${n(-r)} ${n(r)}" ${stroke(k % 2 ? p.accent : p.ink, k === 0 ? 5 : 2.2)}/>`);
      }
      const rays: string[] = [];
      for (let k = 1; k <= 4; k += 1) {
        const a = ((k * 18) * Math.PI) / 180;
        rays.push(`<path d="M${n(i + 20 + Math.cos(a) * 26)} ${n(i + 20 + Math.sin(a) * 26)}L${n(i + 20 + Math.cos(a) * 52)} ${n(i + 20 + Math.sin(a) * 52)}" ${stroke(p.accent, 2)}/>`);
      }
      return `${armRules(p, i - 22, 404, 5.4)}
        ${arcs.join('')}${rays.join('')}
        <path d="M${i + 300} ${i - 22}h22M${i - 22} ${i + 300}v22" ${stroke(p.accent, 3)}/>`;
    },
  },
  knot: {
    label: 'Knot Corner',
    draw: (p) => {
      const i = 84;
      const cx = i + 118;
      const cy = i + 118;
      const r = 62;
      return `<path d="M${i - 14} ${i + 330}V${i - 14}H${i + 330}" ${stroke(p.ink, 3.4)}/>
        <path d="M${i - 4} ${i + 314}V${i - 4}H${i + 314}" ${stroke(p.accent, 1.4)}/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.ink}" stroke-width="8"/>
        <circle cx="${cx}" cy="${cy}" r="${r - 12}" fill="none" stroke="${p.accent}" stroke-width="1.6"/>
        ${lozenge(cx, cy, 26, p.ink)}
        ${lozenge(cx, cy, 15, p.bg)}
        <circle cx="${i + 250}" cy="${i + 40}" r="6" fill="${p.accent}"/>
        <circle cx="${i + 40}" cy="${i + 250}" r="6" fill="${p.accent}"/>`;
    },
  },
  ribbon: {
    label: 'Ribbon Corner',
    draw: (p) => {
      const i = 70;
      const band = `M${i + 26} ${i + 316} L${i + 316} ${i + 26} L${i + 288} ${i - 2} L${i - 2} ${i + 288} Z`;
      return `<path d="M${i - 16} ${i + 360}V${i - 16}H${i + 360}" ${stroke(p.ink, 3.2)}/>
        <path d="${band}" fill="${p.accent}"/>
        <path d="M${i + 316} ${i + 26} L${i + 288} ${i - 2} L${i + 316} ${i - 2} Z" fill="${p.ink}"/>
        <path d="M${i + 26} ${i + 316} L${i - 2} ${i + 288} L${i + 26} ${i + 288} Z" fill="${p.ink}"/>
        ${lozenge(i + 120, i + 120, 18, p.bg)}
        ${lozenge(i + 120, i + 120, 9, p.accent)}
        <circle cx="${i + 292}" cy="${i + 60}" r="5" fill="${p.accent}"/>
        <circle cx="${i + 60}" cy="${i + 292}" r="5" fill="${p.accent}"/>`;
    },
  },
  chamfer: {
    label: 'Chamfer Corner',
    draw: (p) => {
      const i = 66;
      const cut = 232;
      const beads: string[] = [];
      for (let k = 1; k <= 3; k += 1) {
        const t = k / 4;
        beads.push(`<circle cx="${n(i + cut * t)}" cy="${n(i + cut * (1 - t))}" r="5" fill="${p.accent}"/>`);
      }
      return `<path d="M${i} ${i + 380}V${i + cut}L${i + cut} ${i}H${i + 380}" ${stroke(p.ink, 5)}/>
        <path d="M${i + 18} ${i + 364}V${i + cut + 16}L${i + cut + 16} ${i + 18}H${i + 364}" ${stroke(p.accent, 1.4)}/>
        <path d="M${i + cut / 2 - 20} ${i + cut / 2 + 20}L${i + cut / 2 + 20} ${i + cut / 2 - 20}" ${stroke(p.accent, 2.2)}/>
        ${beads.join('')}
        <circle cx="${i + 300}" cy="${i + 2}" r="4" fill="${p.accent}"/>
        <circle cx="${i + 2}" cy="${i + 300}" r="4" fill="${p.accent}"/>`;
    },
  },
  step: {
    label: 'Step Corner',
    draw: (p) => {
      const i = 70;
      const steps = [0, 46, 92];
      const bars = steps.map((s, idx) => `<path d="M${i + s} ${i + 360}V${i + s}H${i + 360}" ${stroke(idx === 1 ? p.accent : p.ink, idx === 0 ? 6 : 2.4)}/>`).join('');
      return `${bars}
        <path d="M${i + 160} ${i - 14}v44M${i - 14} ${i + 160}h44" ${stroke(p.accent, 2.4)}/>
        ${lozenge(i + 120, i + 120, 20, p.ink)}
        ${lozenge(i + 120, i + 120, 10, p.bg)}
        <circle cx="${i + 300}" cy="${i + 30}" r="4" fill="${p.accent}"/>
        <circle cx="${i + 30}" cy="${i + 300}" r="4" fill="${p.accent}"/>`;
    },
  },
};

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}"><rect width="${SIZE}" height="${SIZE}" fill="${p.bg}"/>${body}</svg>`;

export const CORNER_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as CornerKind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-corner-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Corners' as const,
    w: SIZE,
    h: SIZE,
    render: () => shell(p, KINDS[kind].draw(p)),
  })),
);
