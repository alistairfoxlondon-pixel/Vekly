/**
 * Wreaths: laurel, olive, oak and fern rings for certificates and covers.
 *
 * A wreath is the one frame shape that has to stay open at the top so type can
 * sit inside it, and every leaf is drawn as its own closed path so a finished
 * crown can be recoloured leaf by leaf or thinned out in the editor.
 */

import { PALETTES, n, star, stroke, type Palette, type VectorRecipe } from './kit';

const W = 1200;
const H = 1200;
const CX = 600;
const CY = 600;
const R = 372;

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${p.bg}"/>${body}</svg>`;

const mirror = (body: string) => `<g transform="translate(${W} 0) scale(-1 1)">${body}</g>`;

const point = (deg: number, radius = R) => {
  const a = (deg * Math.PI) / 180;
  return { x: CX + Math.cos(a) * radius, y: CY + Math.sin(a) * radius };
};

function leaf(cx: number, cy: number, len: number, wide: number, angle: number, fill: string): string {
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const px = -dy;
  const py = dx;
  const tipX = cx + dx * len;
  const tipY = cy + dy * len;
  const midX = cx + dx * len * 0.5;
  const midY = cy + dy * len * 0.5;
  return `<path d="M${n(cx)} ${n(cy)} Q${n(midX + px * wide)} ${n(midY + py * wide)} ${n(tipX)} ${n(tipY)} Q${n(midX - px * wide)} ${n(midY - py * wide)} ${n(cx)} ${n(cy)} Z" fill="${fill}"/>`;
}

/** Leaves hanging off an arc, alternating sides of the stem and tapering at the tip. */
function branch(deg0: number, deg1: number, count: number, len: number, wide: number, fill: string, radius = R, tilt = 22): string {
  const parts: string[] = [];
  const dir = deg1 > deg0 ? 1 : -1;
  for (let i = 0; i < count; i += 1) {
    const t = count === 1 ? 0.5 : i / (count - 1);
    const deg = deg0 + (deg1 - deg0) * t;
    const pt = point(deg, radius);
    const scale = 0.6 + 0.4 * Math.sin(Math.PI * Math.min(1, Math.max(0, t)));
    const side = i % 2 === 0 ? tilt : -tilt;
    parts.push(leaf(pt.x, pt.y, len * scale, wide * scale, deg + 90 * dir + side, fill));
  }
  return parts.join('');
}

function ringLeaves(count: number, len: number, wide: number, fill: string, radius = R, tilt = 0): string {
  const parts: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const deg = (i * 360) / count;
    const pt = point(deg, radius);
    const side = i % 2 === 0 ? 26 : -26;
    parts.push(leaf(pt.x, pt.y, len, wide, deg + 90 + side + tilt, fill));
  }
  return parts.join('');
}

function stem(deg0: number, deg1: number, colour: string, radius = R, width = 3): string {
  const a = point(deg0, radius);
  const b = point(deg1, radius);
  const sweep = deg1 > deg0 ? 1 : 0;
  return `<path d="M${n(a.x)} ${n(a.y)} A${radius} ${radius} 0 0 ${sweep} ${n(b.x)} ${n(b.y)}" ${stroke(colour, width)}/>`;
}

function acorn(x: number, y: number, angle: number, p: Palette): string {
  const a = (angle * Math.PI) / 180;
  const dx = Math.cos(a);
  const dy = Math.sin(a);
  const px = -dy;
  const py = dx;
  const nutX = x + dx * 32;
  const nutY = y + dy * 32;
  return `<ellipse cx="${n(nutX)}" cy="${n(nutY)}" rx="14" ry="20" transform="rotate(${n(angle + 90)} ${n(nutX)} ${n(nutY)})" fill="${p.accent}"/>
    <path d="M${n(x - px * 16)} ${n(y - py * 16)} Q${n(x + dx * 14)} ${n(y + dy * 14)} ${n(x + px * 16)} ${n(y + py * 16)} Z" fill="${p.ink}"/>
    <path d="M${n(x)} ${n(y)}l${n(-dx * 10)} ${n(-dy * 10)}" ${stroke(p.ink, 4)}/>`;
}

type WreathKind = 'laurel' | 'olive' | 'oak' | 'fern' | 'ribbon' | 'star' | 'double' | 'arch';

const KINDS: Record<WreathKind, { label: string; draw: (p: Palette) => string }> = {
  laurel: {
    label: 'Laurel Wreath',
    draw: (p) => {
      const left = `${stem(100, 250, p.accent)}${branch(100, 250, 13, 62, 21, p.ink)}`;
      return `${left}${mirror(left)}
        <circle cx="600" cy="968" r="8" fill="${p.accent}"/>
        <circle cx="600" cy="256" r="5" fill="${p.accent}"/>`;
    },
  },
  olive: {
    label: 'Olive Wreath',
    draw: (p) => {
      const berries = [122, 152, 182, 212, 238].flatMap((deg) => {
        const pt = point(deg, R - 34);
        return `<circle cx="${n(pt.x)}" cy="${n(pt.y)}" r="9" fill="${p.accent}"/>`;
      });
      const left = `${stem(100, 250, p.ink)}${branch(100, 250, 15, 50, 14, p.ink, R, 16)}${berries}`;
      return `${left}${mirror(`${berries}${left}`)}`;
    },
  },
  oak: {
    label: 'Oak Wreath',
    draw: (p) => {
      const tip = point(250, R);
      const tip2 = point(250, R - 46);
      const left = `${stem(104, 250, p.accent)}${branch(104, 250, 9, 58, 28, p.ink)}${acorn(tip2.x, tip2.y, 250 + 70, p)}${acorn(tip.x, tip.y, 250 - 30, p)}`;
      return `${left}${mirror(left)}`;
    },
  },
  fern: {
    label: 'Fern Wreath',
    draw: (p) => {
      const left = `${stem(96, 252, p.ink, R, 4)}${branch(96, 252, 21, 40, 11, p.ink, R, 48)}
        <circle cx="600" cy="972" r="7" fill="${p.accent}"/>`;
      return `${left}${mirror(left)}`;
    },
  },
  ribbon: {
    label: 'Ribbon Wreath',
    draw: (p) => {
      const left = `${stem(102, 244, p.accent)}${branch(102, 244, 10, 54, 18, p.ink)}`;
      return `${left}${mirror(left)}
        <path d="M430 884 L366 950 L386 994 L452 928 Z" fill="${p.accent}"/>
        <path d="M770 884 L834 950 L814 994 L748 928 Z" fill="${p.accent}"/>
        <rect x="430" y="838" width="340" height="60" rx="3" fill="${p.accent}"/>
        <rect x="440" y="848" width="320" height="40" rx="2" ${stroke(p.bg, 2)}/>`;
    },
  },
  star: {
    label: 'Star Wreath',
    draw: (p) => {
      const left = `${stem(132, 254, p.accent)}${branch(132, 254, 10, 50, 17, p.ink)}`;
      return `${left}${mirror(left)}
        ${star(600, 206, 5, 84, 34, p.accent)}
        <circle cx="600" cy="206" r="12" fill="${p.bg}"/>`;
    },
  },
  double: {
    label: 'Double Wreath',
    draw: (p) => {
      return `<circle cx="${CX}" cy="${CY}" r="340" ${stroke(p.ink, 1.6)}/>
        <circle cx="${CX}" cy="${CY}" r="262" ${stroke(p.accent, 1.4)}/>
        ${ringLeaves(26, 56, 18, p.ink, 386)}
        ${ringLeaves(20, 34, 11, p.accent, 302)}
        <circle cx="${CX}" cy="140" r="7" fill="${p.accent}"/>
        <circle cx="${CX}" cy="1060" r="7" fill="${p.accent}"/>`;
    },
  },
  arch: {
    label: 'Arch Wreath',
    draw: (p) => {
      const left = `${stem(190, 350, p.accent)}${branch(190, 350, 14, 50, 17, p.ink)}`;
      const drop = point(190, R);
      const dropR = point(350, R);
      const innerA = point(198, 300);
      const innerB = point(342, 300);
      const tail = (x: number, y: number, dir: 1 | -1) =>
        `<path d="M${n(x)} ${n(y)}v72" ${stroke(p.accent, 2.4)}/>
         ${leaf(x, y + 26, 32, 10, 96, p.ink)}
         ${leaf(x, y + 52, 28, 9, 66 * dir, p.ink)}
         <circle cx="${n(x)}" cy="${n(y + 84)}" r="7" fill="${p.accent}"/>`;
      return `${left}
        <path d="M${n(innerA.x)} ${n(innerA.y)} A300 300 0 0 1 ${n(innerB.x)} ${n(innerB.y)}" ${stroke(p.ink, 1.4)}/>
        ${tail(drop.x, drop.y, -1)}
        ${tail(dropR.x, dropR.y, 1)}`;
    },
  },
};

export const WREATH_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as WreathKind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-wreath-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Wreaths' as const,
    w: W,
    h: H,
    render: () => shell(p, KINDS[kind].draw(p)),
  })),
);
