/**
 * Arrows: the most downloaded vector category on every marketplace.
 *
 * Each arrow is one solid silhouette plus one accent detail, drawn on a shared
 * centre line so a set lines up when it is dropped into a layout. Heads are
 * generated from a single helper, which keeps the angles honest.
 */

import { PALETTES, n, stroke, type Palette, type VectorRecipe } from './kit';

const C = 600;

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  ${body}
</svg>`;

/** Solid arrow head whose tip sits on (x,y), pointing along `angle` degrees. */
function head(x: number, y: number, angle: number, size: number, fill: string): string {
  const a = (angle * Math.PI) / 180;
  const bx = x - Math.cos(a) * size;
  const by = y - Math.sin(a) * size;
  const px = -Math.sin(a) * size * 0.52;
  const py = Math.cos(a) * size * 0.52;
  return `<path d="M${n(x)} ${n(y)}L${n(bx + px)} ${n(by + py)}L${n(bx - px)} ${n(by - py)}Z" fill="${fill}"/>`;
}

function block(p: Palette): string {
  return shell(
    p,
    `<path d="M300 486h330V368l270 232-270 232V714H300z" fill="${p.ink}"/>
     <path d="M300 486v228" ${stroke(p.accent, 46)}/>`,
  );
}

function chevrons(p: Palette): string {
  const one = (x: number, color: string) =>
    `<path d="M${x} 356 ${x + 96} 600 ${x} 844" fill="none" stroke="${color}" stroke-width="62" stroke-linecap="square"/>`;
  return shell(p, `${one(244, p.ink)}${one(500, p.ink)}${one(756, p.accent)}`);
}

function curve(p: Palette): string {
  return shell(
    p,
    `<path d="M236 858C236 520 400 356 762 356" fill="none" stroke="${p.ink}" stroke-width="62" stroke-linecap="round"/>
     ${head(858, 356, 0, 168, p.ink)}
     <circle cx="236" cy="858" r="46" fill="${p.accent}"/>`,
  );
}

function circleArrow(p: Palette): string {
  return shell(
    p,
    `<circle cx="${C}" cy="${C}" r="400" fill="none" stroke="${p.ink}" stroke-width="64"/>
     ${head(548, 200, 172, 186, p.ink)}
     <circle cx="${C}" cy="${C}" r="150" fill="none" stroke="${p.accent}" stroke-width="16"/>`,
  );
}

function split(p: Palette): string {
  return shell(
    p,
    `<path d="M236 600h240" ${stroke(p.ink, 62)}/>
     <path d="M476 600C640 600 660 396 800 396" fill="none" stroke="${p.ink}" stroke-width="58" stroke-linecap="round"/>
     <path d="M476 600C640 600 660 804 800 804" fill="none" stroke="${p.ink}" stroke-width="58" stroke-linecap="round"/>
     ${head(892, 396, -6, 150, p.accent)}
     ${head(892, 804, 6, 150, p.accent)}`,
  );
}

function doubleHead(p: Palette): string {
  return shell(
    p,
    `<path d="M330 600h540" ${stroke(p.ink, 66)}/>
     ${head(972, 600, 0, 176, p.ink)}
     ${head(228, 600, 180, 176, p.ink)}
     <circle cx="${C}" cy="${C}" r="54" fill="${p.accent}"/>`,
  );
}

function banner(p: Palette): string {
  return shell(
    p,
    `<path d="M300 452h330V340l270 260-270 260V748H300z" fill="${p.ink}"/>
     <path d="M300 452 196 540l104 88z" fill="${p.accent}"/>`,
  );
}

function lozenge(p: Palette): string {
  return shell(
    p,
    `<path d="M600 176 1024 600 600 1024 176 600Z" fill="none" stroke="${p.ink}" stroke-width="34"/>
     <path d="M600 258 942 600 600 942 258 600Z" fill="none" stroke="${p.accent}" stroke-width="10"/>
     <path d="M424 600h250" ${stroke(p.ink, 34)}/>
     ${head(700, 600, 0, 104, p.ink)}`,
  );
}

const KINDS = {
  block: { label: 'Block Arrow', draw: block },
  chevrons: { label: 'Chevron Arrow', draw: chevrons },
  curve: { label: 'Curved Arrow', draw: curve },
  circle: { label: 'Circle Arrow', draw: circleArrow },
  split: { label: 'Split Arrow', draw: split },
  double: { label: 'Double Arrow', draw: doubleHead },
  banner: { label: 'Tail Arrow', draw: banner },
  lozenge: { label: 'Lozenge Arrow', draw: lozenge },
} as const;

type Kind = keyof typeof KINDS;

export const ARROW_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as Kind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-arrow-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Arrows' as const,
    w: 1200,
    h: 1200,
    render: () => KINDS[kind].draw(p),
  })),
);
