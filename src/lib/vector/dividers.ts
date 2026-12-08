/**
 * Dividers: the horizontal furniture of a page.
 *
 * Section breaks, menu rules, invitation separators. Each divider is drawn
 * across a wide canvas so it drops in at any column width, and every piece
 * (rule, diamond, leaf, bead) is separate geometry so it can be recoloured or
 * removed on its own.
 */

import { PALETTES, n, stroke, type Palette, type VectorRecipe } from './kit';

type DividerKind = 'diamond' | 'sprig' | 'triple' | 'fleuron' | 'step' | 'taper' | 'bead' | 'star';

const W = 1200;
const H = 400;
const MID = H / 2;

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${p.bg}"/>${body}</svg>`;

const lozenge = (cx: number, cy: number, r: number, fill: string, ry = r) =>
  `<path d="M${n(cx)} ${n(cy - ry)} L${n(cx + r)} ${n(cy)} L${n(cx)} ${n(cy + ry)} L${n(cx - r)} ${n(cy)} Z" fill="${fill}"/>`;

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

const KINDS: Record<DividerKind, { label: string; draw: (p: Palette) => string }> = {
  diamond: {
    label: 'Diamond Rule',
    draw: (p) => `${lozenge(600, MID, 18, p.accent)}
      <path d="M120 ${MID}h440M640 ${MID}h440" ${stroke(p.ink, 3.4)}/>
      <path d="M120 ${MID - 10}h440M640 ${MID - 10}h440" ${stroke(p.accent, 1.2)}/>
      ${lozenge(120, MID, 7, p.ink)}${lozenge(1080, MID, 7, p.ink)}`,
  },
  sprig: {
    label: 'Sprig Rule',
    draw: (p) => {
      const leaves: string[] = [];
      for (let k = 0; k < 3; k += 1) {
        const y = MID + 46 - k * 34;
        const len = 46 - k * 5;
        leaves.push(leaf(600, y, len, 11, -156, k % 2 ? p.accent : p.ink));
        leaves.push(leaf(600, y, len, 11, -24, k % 2 ? p.ink : p.accent));
      }
      return `<path d="M120 ${MID}h430M650 ${MID}h430" ${stroke(p.ink, 2.4)}/>
        <path d="M600 ${MID + 62}V${MID - 54}" ${stroke(p.accent, 2)}/>
        ${leaves.join('')}
        ${lozenge(600, MID - 74, 8, p.accent)}`;
    },
  },
  triple: {
    label: 'Triple Rule',
    draw: (p) => `<path d="M120 ${MID - 18}h960" ${stroke(p.ink, 3)}/>
      <path d="M120 ${MID}h960" ${stroke(p.accent, 8)}/>
      <path d="M120 ${MID + 18}h960" ${stroke(p.ink, 1.4)}/>
      ${lozenge(600, MID, 26, p.bg)}${lozenge(600, MID, 15, p.accent)}`,
  },
  fleuron: {
    label: 'Fleuron Rule',
    draw: (p) => `<path d="M120 ${MID}h396M684 ${MID}h396" ${stroke(p.ink, 2.2)}/>
      ${leaf(588, MID, 58, 13, 180, p.ink)}
      ${leaf(612, MID, 58, 13, 0, p.ink)}
      ${leaf(588, MID, 44, 10, 180, p.accent)}
      ${leaf(612, MID, 44, 10, 0, p.accent)}
      ${lozenge(600, MID, 15, p.accent)}
      ${lozenge(600, MID, 7, p.bg)}`,
  },
  step: {
    label: 'Step Rule',
    draw: (p) => {
      const steps: string[] = [];
      for (let x = 180; x <= 1020; x += 60) {
        steps.push(`<path d="M${x} ${MID + 12}l30-24 30 24" ${stroke(p.ink, 3)}/>`);
      }
      return `${steps.join('')}
        <path d="M120 ${MID - 26}h960" ${stroke(p.accent, 1.6)}/>
        ${lozenge(120, MID - 26, 8, p.accent)}${lozenge(1080, MID - 26, 8, p.accent)}`;
    },
  },
  taper: {
    label: 'Taper Rule',
    draw: (p) => `<path d="M150 ${MID - 6}H560L600 ${MID}L560 ${MID + 6}H150Z" fill="${p.ink}"/>
      <path d="M1050 ${MID - 6}H640L600 ${MID}L640 ${MID + 6}H1050Z" fill="${p.ink}"/>
      <path d="M150 ${MID - 20}h420M1050 ${MID - 20}H630" ${stroke(p.accent, 1.2)}/>
      ${lozenge(600, MID, 10, p.accent)}
      ${lozenge(600, MID, 4, p.bg)}`,
  },
  bead: {
    label: 'Bead Rule',
    draw: (p) => {
      const beads: string[] = [];
      for (let k = 0; k < 22; k += 1) {
        const x = 150 + k * 43;
        const big = k % 3 === 0;
        beads.push(`<circle cx="${x}" cy="${MID}" r="${big ? 9 : 5}" fill="${big ? p.accent : p.ink}"/>`);
      }
      return `<path d="M120 ${MID - 16}h960M120 ${MID + 16}h960" ${stroke(p.ink, 1.6)}/>${beads.join('')}`;
    },
  },
  star: {
    label: 'Star Rule',
    draw: (p) => {
      const points: string[] = [];
      for (let k = 0; k < 10; k += 1) {
        const r = k % 2 === 0 ? 26 : 11;
        const a = ((k * 36 - 90) * Math.PI) / 180;
        points.push(`${n(600 + r * Math.cos(a))},${n(MID + r * Math.sin(a))}`);
      }
      return `<path d="M120 ${MID}h408M672 ${MID}h408" ${stroke(p.ink, 3)}/>
        <polygon points="${points.join(' ')}" fill="${p.accent}"/>
        <circle cx="600" cy="${MID}" r="6" fill="${p.bg}"/>
        <circle cx="156" cy="${MID}" r="5" fill="${p.accent}"/>
        <circle cx="1044" cy="${MID}" r="5" fill="${p.accent}"/>`;
    },
  },
};

export const DIVIDER_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as DividerKind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-divider-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Dividers' as const,
    w: W,
    h: H,
    render: () => shell(p, KINDS[kind].draw(p)),
  })),
);
