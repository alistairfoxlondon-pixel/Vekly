/**
 * Seamless patterns, second set.
 *
 * These are true repeating tiles: every element is laid out on whole rows and
 * columns that overflow the canvas, so the artwork stays seamless when it is
 * clipped, cropped or repeated across a full page.
 */

import { PALETTES, n, stroke, type Palette, type VectorRecipe } from './kit';

const SIZE = 1200;

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}">
  <rect width="${SIZE}" height="${SIZE}" fill="${p.bg}"/>
  ${body}
</svg>`;

/* ------------------------------------------------------------------- lattices */

function hexes(p: Palette): string {
  const s = 118;
  const dx = Math.sqrt(3) * s;
  const dy = 1.5 * s;
  const pts = (cx: number, cy: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((60 * i - 90) * Math.PI) / 180;
      return `${n(cx + s * Math.cos(a))},${n(cy + s * Math.sin(a))}`;
    }).join(' ');
  let out = '';
  let row = 0;
  for (let y = -dy; y < SIZE + dy; y += dy, row += 1) {
    for (let x = -dx; x < SIZE + dx; x += dx) {
      const cx = x + (row % 2 ? dx / 2 : 0);
      const filled = (row + Math.round(x / dx)) % 5 === 0;
      out += `<polygon points="${pts(cx, y)}" fill="${filled ? p.accent : 'none'}" stroke="${p.ink}" stroke-width="2.6"/>`;
    }
  }
  return out;
}

function lattice(p: Palette): string {
  const r = 186;
  let out = '';
  let row = 0;
  for (let y = 0; y <= SIZE + r * 2; y += r * 1.6, row += 1) {
    for (let x = -r; x <= SIZE + r * 2; x += r * 2) {
      const cx = x + (row % 2 ? r : 0);
      out += `<circle cx="${n(cx)}" cy="${n(y)}" r="${r}" ${stroke(p.ink, 2.4)}/>`;
      if ((row + x) % 3 === 0) out += `<circle cx="${n(cx)}" cy="${n(y)}" r="9" fill="${p.accent}"/>`;
    }
  }
  return out;
}

function gingham(p: Palette): string {
  const step = 120;
  const bars: string[] = [];
  for (let x = 0; x < SIZE; x += step) {
    bars.push(`<rect x="${x}" y="0" width="${step * 0.44}" height="${SIZE}" fill="${p.ink}" opacity=".16"/>`);
    bars.push(`<rect x="${x + step * 0.7}" y="0" width="${step * 0.16}" height="${SIZE}" fill="${p.accent}" opacity=".85"/>`);
  }
  const vertical = bars.join('');
  const horizontal = `<g>${bars.join('')}</g>`;
  return `${vertical}<g transform="rotate(90 600 600)">${horizontal}</g>`;
}

function triangles(p: Palette): string {
  const s = 188;
  const h = (Math.sqrt(3) / 2) * s;
  let out = '';
  let row = 0;
  for (let y = -h; y < SIZE + h; y += h, row += 1) {
    for (let x = -s; x < SIZE + s; x += s) {
      const cx = x + (row % 2 ? s / 2 : 0);
      const up = (row + Math.round(x / s)) % 2 === 0;
      const points = up
        ? `${n(cx)},${n(y)} ${n(cx + s / 2)},${n(y + h)} ${n(cx - s / 2)},${n(y + h)}`
        : `${n(cx)},${n(y + h)} ${n(cx + s / 2)},${n(y)} ${n(cx - s / 2)},${n(y)}`;
      const accent = (row * 3 + Math.round(x / s)) % 7 === 0;
      out += `<polygon points="${points}" fill="${accent ? p.accent : 'none'}" stroke="${p.ink}" stroke-width="2.6"/>`;
    }
  }
  return out;
}

function bricks(p: Palette): string {
  const bw = 400;
  const bh = 168;
  let out = '';
  let row = 0;
  for (let y = -bh; y < SIZE + bh; y += bh, row += 1) {
    let col = 0;
    for (let x = -bw; x < SIZE + bw; x += bw, col += 1) {
      const cx = x + (row % 2 ? bw / 2 : 0);
      const accent = row % 4 === 1 && col % 3 === 1;
      out += `<rect x="${n(cx)}" y="${n(y)}" width="${bw}" height="${bh}" fill="${accent ? p.accent : 'none'}" stroke="${p.ink}" stroke-width="2.4"/>`;
    }
  }
  return out;
}

function scales(p: Palette): string {
  const r = 158;
  let out = '';
  let row = 0;
  for (let y = -r; y < SIZE + r * 2; y += r, row += 1) {
    for (let x = -r * 2; x < SIZE + r * 2; x += r * 2) {
      const cx = x + (row % 2 ? r : 0);
      const accent = (row + Math.round(x / (r * 2))) % 4 === 0;
      out += `<path d="M${n(cx - r)} ${n(y)}a${r} ${r} 0 0 1 ${r * 2} 0Z" fill="${accent ? p.accent : p.soft}" stroke="${p.ink}" stroke-width="2.6"/>`;
    }
  }
  return out;
}

const KINDS = {
  hex: { label: 'Honeycomb', draw: hexes },
  lattice: { label: 'Circle Lattice', draw: lattice },
  gingham: { label: 'Gingham Check', draw: gingham },
  triangles: { label: 'Triangle Tile', draw: triangles },
  bricks: { label: 'Running Bond', draw: bricks },
  scales: { label: 'Fish Scale', draw: scales },
} as const;

type Kind = keyof typeof KINDS;

export const PATTERN_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as Kind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-pattern-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Patterns' as const,
    w: 1200,
    h: 1200,
    render: () => shell(p, KINDS[kind].draw(p)),
  })),
);
