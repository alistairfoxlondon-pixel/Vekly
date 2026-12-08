/** Colour maths used by the design engine: parsing, contrast and mixing. */

export interface Rgb { r: number; g: number; b: number }

export function parseHex(hex: string): Rgb {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return { r: 17, g: 24, b: 39 };
  let value = m[1];
  if (value.length === 3) value = value.split('').map((c) => c + c).join('');
  const n = parseInt(value, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

export function toHex({ r, g, b }: Rgb): string {
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  return `#${[clamp(r), clamp(g), clamp(b)].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}

/** WCAG relative luminance. */
export function luminance(hex: string): number {
  const { r, g, b } = parseHex(hex);
  const channel = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channel[0] + 0.7152 * channel[1] + 0.0722 * channel[2];
}

export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

export function readableInk(background: string): string {
  return contrast('#141414', background) >= contrast('#FFFFFF', background) ? '#141414' : '#FFFFFF';
}

export function mix(a: string, b: string, weight = 0.5): string {
  const ca = parseHex(a);
  const cb = parseHex(b);
  const t = Math.max(0, Math.min(1, weight));
  return toHex({ r: ca.r + (cb.r - ca.r) * t, g: ca.g + (cb.g - ca.g) * t, b: ca.b + (cb.b - ca.b) * t });
}

export function lighten(hex: string, amount: number): string {
  return mix(hex, '#FFFFFF', amount);
}

export function darken(hex: string, amount: number): string {
  return mix(hex, '#0B0B0F', amount);
}

/** Nudge `color` until it reaches `min` contrast against `background`. */
export function ensureContrast(color: string, background: string, min = 4.5): string {
  if (contrast(color, background) >= min) return color;
  const toward = readableInk(background);
  let best = color;
  let bestRatio = contrast(color, background);
  for (let step = 1; step <= 10; step++) {
    const candidate = mix(color, toward, step / 10);
    const ratio = contrast(candidate, background);
    if (ratio > bestRatio) { best = candidate; bestRatio = ratio; }
    if (ratio >= min) return candidate;
  }
  return best;
}

/** Distance in RGB space, used to keep neighbouring tones distinguishable. */
export function distance(a: string, b: string): number {
  const ca = parseHex(a);
  const cb = parseHex(b);
  return Math.sqrt((ca.r - cb.r) ** 2 + (ca.g - cb.g) ** 2 + (ca.b - cb.b) ** 2);
}
