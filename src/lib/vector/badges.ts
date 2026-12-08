/**
 * Badges: the shapes a small brand puts on a crate, a shirt or a stamp.
 *
 * Shield, hexagon, arch, pennant and ticket all share one construction rule: an
 * outer silhouette, a single inset hairline, then type that sits on the optical
 * centre rather than the geometric one. Text is real `<text>`, so every badge
 * stays editable after it is placed.
 */

import { PALETTES, SANS, SERIF, esc, n, star, stroke, type Palette, type VectorRecipe } from './kit';

const C = 600;

const shell = (p: Palette, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1200">
  <rect width="1200" height="1200" fill="${p.bg}"/>
  ${body}
</svg>`;

const word = (text: string, x: number, y: number, size: number, color: string, opts: { track?: number; serif?: boolean; weight?: number } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" font-family="${opts.serif ? SERIF : SANS}" font-size="${size}" font-weight="${opts.weight ?? 700}" letter-spacing="${opts.track ?? 0}" fill="${color}" text-anchor="middle">${esc(text.toUpperCase())}</text>`;

const inset = (body: string, amount = 0.9) =>
  `<g transform="translate(${C} ${C}) scale(${amount}) translate(${-C} ${-C})">${body}</g>`;

const SHIELD = 'M600 148c142 60 262 76 344 82v330c0 246-152 400-344 492-192-92-344-246-344-492V230c82-6 202-22 344-82z';

function shield(p: Palette): string {
  return shell(
    p,
    `<path d="${SHIELD}" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
     ${inset(`<path d="${SHIELD}" fill="none" stroke="${p.accent}" stroke-width="4"/>`, 0.935)}
     ${word('Premium', C, 396, 58, p.ink, { track: 14 })}
     <path d="M${C - 120} 428h240" ${stroke(p.accent, 3)}/>
     ${star(C, 560, 5, 92, 40, p.accent)}
     ${word('Est. 2026', C, 700, 44, p.ink, { track: 12 })}
     <path d="M${C - 96} 784h192" ${stroke(p.ink, 2.4)}/>
     ${word('Small Batch', C, 856, 30, p.ink, { track: 8, weight: 600 })}`,
  );
}

function hexagon(p: Palette): string {
  const pts = (r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = ((60 * i - 90) * Math.PI) / 180;
      return `${n(C + r * Math.cos(a))},${n(C + r * Math.sin(a))}`;
    }).join(' ');
  return shell(
    p,
    `<polygon points="${pts(470)}" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
     <polygon points="${pts(428)}" fill="none" stroke="${p.accent}" stroke-width="3"/>
     <polygon points="${pts(398)}" fill="none" stroke="${p.ink}" stroke-width="1.6"/>
     ${word('VE', C, 660, 250, p.ink, { serif: true, weight: 700 })}
     ${word('Atelier', C, 340, 40, p.ink, { track: 14 })}
     ${word('Paris', C, 900, 34, p.accent, { track: 12 })}
     ${star(C, 806, 4, 22, 9, p.accent)}`,
  );
}

function arch(p: Palette): string {
  return shell(
    p,
    `<path d="M286 1002V560a314 314 0 0 1 628 0v442z" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
     <path d="M312 1002V562a288 288 0 0 1 576 0v440" fill="none" stroke="${p.accent}" stroke-width="3.2"/>
     ${word('Heritage', C, 636, 82, p.ink, { serif: true })}
     <path d="M${C - 118} 674h236" ${stroke(p.accent, 3)}/>
     ${word('Est. 1996', C, 748, 38, p.ink, { track: 12 })}
     <circle cx="${C}" cy="336" r="9" fill="${p.accent}"/>
     <path d="M${C - 70} 336h-54M${C + 70} 336h54" ${stroke(p.ink, 2.6)}/>`,
  );
}

function pennant(p: Palette): string {
  const outline = 'M600 1006 232 296h736z';
  return shell(
    p,
    `<path d="${outline}" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
     ${inset(`<path d="${outline}" fill="none" stroke="${p.accent}" stroke-width="3.2"/>`, 0.92)}
     <path d="M232 296h736" ${stroke(p.ink, 8)}/>
     ${word('Champion', C, 492, 74, p.ink, { serif: true })}
     ${star(C, 604, 5, 58, 24, p.accent)}
     ${word('Est. 2026', C, 676, 30, p.ink, { track: 10 })}
     <circle cx="232" cy="296" r="14" fill="${p.bg}" stroke="${p.ink}" stroke-width="5"/>
     <circle cx="968" cy="296" r="14" fill="${p.bg}" stroke="${p.ink}" stroke-width="5"/>`,
  );
}

function ticket(p: Palette): string {
  const outline = 'M264 360h672v194a46 46 0 0 0 0 92v194H264V646a46 46 0 0 0 0-92z';
  return shell(
    p,
    `<path d="${outline}" fill="${p.soft}" stroke="${p.ink}" stroke-width="8"/>
     ${inset(`<path d="${outline}" fill="none" stroke="${p.accent}" stroke-width="3"/>`, 0.962)}
     ${star(C, 434, 4, 20, 8, p.accent)}
     ${word('Admit One', C, 542, 66, p.ink, { serif: true })}
     <path d="M${C - 148} 578h296" ${stroke(p.accent, 3)}/>
     ${word('No. 004', C, 742, 36, p.ink, { track: 10 })}`,
  );
}

const KINDS = {
  shield: { label: 'Shield Badge', draw: shield },
  hexagon: { label: 'Hexagon Badge', draw: hexagon },
  arch: { label: 'Arch Badge', draw: arch },
  pennant: { label: 'Pennant Badge', draw: pennant },
  ticket: { label: 'Ticket Badge', draw: ticket },
} as const;

type Kind = keyof typeof KINDS;

export const BADGE_RECIPES: VectorRecipe[] = (Object.keys(KINDS) as Kind[]).flatMap((kind) =>
  PALETTES.map((p) => ({
    id: `v-badge-${kind}-${p.name.toLowerCase()}`,
    title: `${KINDS[kind].label} ${p.name}`,
    family: 'Badges' as const,
    w: 1200,
    h: 1200,
    render: () => KINDS[kind].draw(p),
  })),
);
