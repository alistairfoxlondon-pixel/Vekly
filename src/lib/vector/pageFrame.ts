/**
 * Page frames for templates.
 *
 * A template border is not one shape with one colour: it is a pair of rules,
 * four corner blocks and a set of accent marks, each drawn as its own path so
 * the frame can be rebuilt, recoloured or partly removed in the editor. The
 * geometry is generated for the exact page aspect, so nothing stretches.
 */
export interface FramePalette { ink: string; accent: string; bg: string }

export type PageFrameStyle = 'none' | 'rule' | 'bracket' | 'corner' | 'bead';

const n = (v: number) => Math.round(v * 100) / 100;

export function pageFrameSvg(w: number, h: number, p: FramePalette, style: PageFrameStyle): string {
  if (style === 'none') return '';
  const unit = Math.min(w, h);
  const inset = unit * 0.042;
  const gap = unit * 0.011;
  const weight = Math.max(1.2, unit * 0.0034);
  const parts: string[] = [];

  parts.push(`<rect data-name="Outer rule" x="${n(inset)}" y="${n(inset)}" width="${n(w - inset * 2)}" height="${n(h - inset * 2)}" fill="none" stroke="${p.ink}" stroke-width="${n(weight)}" opacity="0.82"/>`);
  parts.push(`<rect data-name="Inner rule" x="${n(inset + gap)}" y="${n(inset + gap)}" width="${n(w - (inset + gap) * 2)}" height="${n(h - (inset + gap) * 2)}" fill="none" stroke="${p.accent}" stroke-width="${n(weight * 0.55)}" opacity="0.72"/>`);

  const corner = (cx: number, cy: number, sx: number, sy: number) => {
    const arm = unit * 0.052;
    const t = inset + gap * 2.4;
    const x = cx + sx * t;
    const y = cy + sy * t;
    if (style === 'bracket') {
      return `<path data-name="Corner bracket" d="M${n(x)} ${n(y + sy * arm)}V${n(y)}H${n(x + sx * arm)}" fill="none" stroke="${p.accent}" stroke-width="${n(weight * 2.6)}"/>
        <rect data-name="Corner stud" x="${n(x - sx * 4)}" y="${n(y - sy * 4)}" width="8" height="8" fill="${p.accent}"/>`;
    }
    if (style === 'corner') {
      return `<path data-name="Corner tick" d="M${n(x)} ${n(y + sy * arm)}V${n(y)}H${n(x + sx * arm)}" fill="none" stroke="${p.ink}" stroke-width="${n(weight * 1.5)}"/>
        <path data-name="Corner notch" d="M${n(x + sx * arm * 0.34)} ${n(y)}h${n(sx * arm * 0.3)}M${n(x)} ${n(y + sy * arm * 0.34)}v${n(sy * arm * 0.3)}" fill="none" stroke="${p.accent}" stroke-width="${n(weight)}"/>`;
    }
    if (style === 'bead') {
      return `<circle data-name="Corner bead" cx="${n(x + sx * arm * 0.4)}" cy="${n(y + sy * arm * 0.4)}" r="${n(unit * 0.0055)}" fill="${p.accent}"/>`;
    }
    return '';
  };

  if (style === 'bracket' || style === 'corner' || style === 'bead') {
    parts.push(corner(0, 0, 1, 1));
    parts.push(corner(w, 0, -1, 1));
    parts.push(corner(0, h, 1, -1));
    parts.push(corner(w, h, -1, -1));
  }

  if (style === 'bead') {
    const step = unit * 0.052;
    const y = inset + gap * 2.4;
    const bead = (x: number) => `<circle data-name="Bead" cx="${n(x)}" cy="${n(y)}" r="${n(unit * 0.0042)}" fill="${p.ink}" opacity="0.55"/>`;
    let marks = '';
    for (let x = inset + step; x < w - inset - step * 0.5 && x < inset + step * 14; x += step) {
      marks += bead(x) + bead(w - x);
    }
    parts.push(marks);
  }

  if (style !== 'bead') {
    const mid = inset + gap * 3.2;
    const size = unit * 0.008;
    const diamond = (cx: number, cy: number) =>
      `<rect data-name="Edge diamond" x="${n(cx - size)}" y="${n(cy - size)}" width="${n(size * 2)}" height="${n(size * 2)}" transform="rotate(45 ${n(cx)} ${n(cy)})" fill="${p.accent}"/>`;
    parts.push(diamond(w / 2, mid));
    parts.push(diamond(w / 2, h - mid));
    parts.push(diamond(mid, h / 2));
    parts.push(diamond(w - mid, h / 2));
    parts.push(`<path data-name="Edge tick" d="M${n(w / 2 - unit * 0.05)} ${n(mid)}h${n(unit * -0.028)}M${n(w / 2 + unit * 0.022)} ${n(mid)}h${n(unit * 0.028)}" fill="none" stroke="${p.accent}" stroke-width="${n(weight * 0.8)}"/>`);
    parts.push(`<path data-name="Edge tick" d="M${n(w / 2 - unit * 0.05)} ${n(h - mid)}h${n(unit * -0.028)}M${n(w / 2 + unit * 0.022)} ${n(h - mid)}h${n(unit * 0.028)}" fill="none" stroke="${p.accent}" stroke-width="${n(weight * 0.8)}"/>`);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(w)} ${n(h)}">${parts.join('')}</svg>`;
}

/** Which frame a layout earns. Restrained on purpose: type stays the hero. */
export function frameForArchetype(archetype: string): PageFrameStyle {
  if (archetype === 'posterFrame') return 'bracket';
  if (archetype === 'archWindow') return 'corner';
  if (archetype === 'badgeCenter') return 'bead';
  if (archetype === 'patternField' || archetype === 'storyCard') return 'rule';
  if (archetype === 'editorial') return 'rule';
  return 'none';
}
