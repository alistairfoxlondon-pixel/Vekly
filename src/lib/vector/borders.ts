/**
 * Portrait borders, second set.
 *
 * A border is the quietest thing on a page and the first thing a printer gets
 * wrong, so these are built from precise insets: every rule sits on a fixed
 * margin and every corner mark is mirrored from one definition.
 */

import { PALETTES, n, stroke, type Palette, type VectorRecipe } from './kit';

const W = 1200;
const H = 1600;

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${p.bg}"/>
  ${body}
</svg>`;

const rect = (inset: number, color: string, width: number) =>
  `<rect x="${inset}" y="${inset}" width="${W - inset * 2}" height="${H - inset * 2}" fill="none" stroke="${color}" stroke-width="${width}"/>`;

const diamond = (x: number, y: number, r: number, fill: string) =>
  `<path d="M${n(x)} ${n(y - r)}L${n(x + r)} ${n(y)}L${n(x)} ${n(y + r)}L${n(x - r)} ${n(y)}Z" fill="${fill}"/>`;

const corners = (fn: (sx: number, sy: number) => string) =>
  [
    [0, 0],
    [1, 0],
    [0, 1],
    [1, 1],
  ]
    .map(([sx, sy]) => fn(sx, sy))
    .join('');

function cornerRules(p: Palette): string {
  const block = (sx: number, sy: number) => {
    const x = sx ? W - 72 : 72;
    const y = sy ? H - 72 : 72;
    const dx = sx ? -104 : 104;
    const dy = sy ? -104 : 104;
    const ix = x + dx * 0.46;
    const iy = y + dy * 0.46;
    return `<path d="M${n(x)} ${n(y)}h${n(dx)}v${n(dy)}h${n(-dx)}z" fill="${p.accent}"/>
      <path d="M${n(ix)} ${n(iy)}h${n(dx * 0.5)}v${n(dy * 0.5)}h${n(-dx * 0.5)}z" fill="${p.bg}"/>
      <path d="M${n(x)} ${n(y)}h${n(dx)}v${n(dy)}" fill="none" stroke="${p.ink}" stroke-width="2"/>`;
  };
  const mids = [
    [W / 2, 72],
    [W / 2, H - 72],
    [72, H / 2],
    [W - 72, H / 2],
  ]
    .map(([x, y]) => diamond(x, y, 13, p.ink))
    .join('');
  return shell(p, `${rect(72, p.ink, 3)}${rect(104, p.accent, 1.6)}${corners(block)}${mids}`);
}

function braid(p: Palette): string {
  const corner = (sx: number, sy: number) => {
    const x = sx ? W - 76 : 76;
    const y = sy ? H - 76 : 76;
    return `<circle cx="${n(x)}" cy="${n(y)}" r="24" fill="${p.accent}"/>`;
  };
  const tick = (x: number, y: number) => diamond(x, y, 9, p.accent);
  return shell(
    p,
    `${rect(76, p.ink, 5.5)}${rect(120, p.ink, 2)}${rect(142, p.accent, 1.4)}
     ${corners(corner)}
     ${tick(W / 2, 120)}${tick(W / 2, H - 120)}${tick(120, H / 2)}${tick(W - 120, H / 2)}
     <path d="M${W / 2 - 54} 76h108M${W / 2 - 54} ${H - 76}h108" ${stroke(p.accent, 2.4)}/>`,
  );
}

function pinstripe(p: Palette): string {
  const block = (sx: number, sy: number) => {
    const x = sx ? W - 122 : 122;
    const y = sy ? H - 122 : 122;
    return `<rect x="${n(x - 22)}" y="${n(y - 22)}" width="44" height="44" fill="${p.accent}"/>`;
  };
  return shell(
    p,
    `${rect(60, p.ink, 4.6)}${rect(84, p.ink, 2.2)}${rect(104, p.accent, 1.6)}${rect(122, p.ink, 1)}
     ${corners(block)}
     ${diamond(W / 2, 60, 16, p.accent)}${diamond(W / 2, H - 60, 16, p.accent)}
     ${diamond(60, H / 2, 16, p.accent)}${diamond(W - 60, H / 2, 16, p.accent)}`,
  );
}

const KINDS = {
  corners: { label: 'Corner Rule Border', draw: cornerRules },
  braid: { label: 'Beaded Border', draw: braid },
  pinstripe: { label: 'Pinstripe Border', draw: pinstripe },
} as const;

type Kind = keyof typeof KINDS;

export const BORDER_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as Kind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-frame-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Frames' as const,
    w: W,
    h: H,
    render: () => KINDS[kind].draw(p),
  })),
);
