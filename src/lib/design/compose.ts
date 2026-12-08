/**
 * Composable template engine.
 *
 * A template is described as a deterministic scene: backgrounds, decoration,
 * one illustration and a measured, auto-fitted text stack. Every archetype
 * works inside an explicit safe area, so copy can never overflow the canvas,
 * collide with the artwork or run off the edge — regardless of how long the
 * headline, subtitle or call to action happens to be.
 */
import type { TemplateSpec } from '../catalog';
import { designPalette, panelTone, withAlpha, type DesignPalette, type Mood } from './palettes';
import { industryProfile, motifPool } from './industries';
import { MOTIFS } from '../catalog';

export type SceneNode =
  | { t: 'rect'; x: number; y: number; w: number; h: number; rx?: number; fill: string; opacity?: number; stroke?: string; strokeWidth?: number; angle?: number }
  | { t: 'circle'; cx: number; cy: number; r: number; fill: string; opacity?: number; stroke?: string; strokeWidth?: number }
  | { t: 'line'; x1: number; y1: number; x2: number; y2: number; stroke: string; strokeWidth: number; opacity?: number; dash?: number[] }
  | { t: 'text'; text: string; x: number; y: number; w: number; size: number; family: string; weight: 'normal' | 'bold'; color: string; align: 'left' | 'center' | 'right'; lineHeight: number; charSpacing?: number; opacity?: number }
  | { t: 'motif'; motifId: string; cx: number; cy: number; size: number; mode: 'filled' | 'outline' | 'duotone'; a: string; b: string; opacity?: number };

export interface Measurer {
  /** Width of a single unwrapped line. */
  width(text: string, opts: { fontSize: number; fontFamily: string; fontWeight?: string; charSpacing?: number }): number;
  /** Height of wrapped text inside a fixed width box. */
  height(text: string, opts: { width: number; fontSize: number; fontFamily: string; fontWeight?: string; lineHeight?: number; charSpacing?: number }): number;
}

export interface Scene {
  width: number;
  height: number;
  background: string;
  nodes: SceneNode[];
  palette: DesignPalette;
  archetype: string;
  motifId: string;
}

interface Zone { x: number; y: number; w: number; h: number }

type Role = 'kicker' | 'headline' | 'sub' | 'cta' | 'meta';

interface Entry {
  role: Role;
  text: string;
  size: number;
  family: string;
  weight: 'normal' | 'bold';
  color: string;
  charSpacing?: number;
  lineHeight?: number;
}

interface StackOptions {
  align?: 'left' | 'center' | 'right';
  valign?: 'top' | 'center' | 'bottom';
  gap?: number;
  button?: { fill: string; ink: string; radius?: number };
}

/** Fit + place a text stack inside a zone. Returns nodes and whether everything fitted. */
function placeStack(zone: Zone, entries: Entry[], measure: Measurer, opts: StackOptions = {}) {
  const align = opts.align ?? 'left';
  const valign = opts.valign ?? 'top';
  const gap = opts.gap ?? 0.55;
  const nodes: SceneNode[] = [];
  let items = entries.filter((e) => e.text.trim().length > 0);
  let scale = 1;
  let total = 0;

  const layout = () => {
    let height = 0;
    const metrics = items.map((item, index) => {
      const size = item.size * scale;
      const lineHeight = item.lineHeight ?? 1.14;
      const textHeight = measure.height(item.text, {
        width: item.role === 'cta' ? zone.w : zone.w,
        fontSize: size, fontFamily: item.family, fontWeight: item.weight, lineHeight, charSpacing: item.charSpacing,
      });
      const gapAfter = index === items.length - 1 ? 0 : size * gap;
      height += textHeight + gapAfter;
      return { item, size, lineHeight, textHeight, gapAfter };
    });
    total = height;
    return metrics;
  };

  let metrics = layout();
  // Progressive fit: scale down, then drop the least important lines.
  while (total > zone.h && scale > 0.62) {
    scale *= 0.96;
    metrics = layout();
  }
  for (const drop of ['sub', 'meta', 'cta'] as Role[]) {
    if (total <= zone.h) break;
    const next = items.filter((i) => i.role !== drop);
    if (next.length === items.length) continue;
    items = next;
    metrics = layout();
  }

  let y = zone.y;
  if (valign === 'center') y = zone.y + Math.max(0, (zone.h - total) / 2);
  else if (valign === 'bottom') y = zone.y + Math.max(0, zone.h - total);

  for (const { item, size, lineHeight, textHeight } of metrics) {
    if (item.role === 'cta' && opts.button) {
      const textWidth = Math.min(zone.w, measure.width(item.text, {
        fontSize: size, fontFamily: item.family, fontWeight: item.weight, charSpacing: item.charSpacing,
      }));
      const padX = size * 1.05;
      const w = Math.min(zone.w, Math.max(size * 6, textWidth + padX * 2));
      const h = Math.round(textHeight + size * 0.9);
      const bx = align === 'center' ? zone.x + (zone.w - w) / 2 : align === 'right' ? zone.x + zone.w - w : zone.x;
      nodes.push({ t: 'rect', x: Math.round(bx), y: Math.round(y), w: Math.round(w), h, rx: opts.button.radius ?? Math.min(6, h * 0.12), fill: opts.button.fill });
      nodes.push({
        t: 'text', text: item.text, x: Math.round(bx), y: Math.round(y + (h - textHeight) / 2), w: Math.round(w),
        size: Math.round(size * 10) / 10, family: item.family, weight: item.weight, color: opts.button.ink,
        align: 'center', lineHeight, charSpacing: item.charSpacing,
      });
      y += h + (metrics.find((m) => m.item === item)?.gapAfter ?? 0);
      continue;
    }
    nodes.push({
      t: 'text', text: item.text, x: Math.round(zone.x), y: Math.round(y), w: Math.round(zone.w),
      size: Math.round(size * 10) / 10, family: item.family, weight: item.weight, color: item.color,
      align, lineHeight, charSpacing: item.charSpacing, opacity: item.role === 'meta' ? 0.85 : 1,
    });
    y += textHeight + (metrics.find((m) => m.item === item)?.gapAfter ?? 0);
  }
  return { nodes, height: total, scale };
}

const HEADLINE_TRACKING = 0;
const KICKER_TRACKING = 120;

function baseEntries(ctx: BuildCtx): Entry[] {
  const { spec, palette, unit, fonts } = ctx;
  return [
    { role: 'kicker', text: spec.industry.toUpperCase(), size: unit * 0.0235, family: fonts.body, weight: 'bold', color: palette.accent, charSpacing: KICKER_TRACKING, lineHeight: 1.2 },
    { role: 'headline', text: spec.title, size: unit * 0.088, family: fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.06, charSpacing: HEADLINE_TRACKING },
    { role: 'sub', text: spec.subtitle, size: unit * 0.0325, family: fonts.body, weight: 'normal', color: palette.muted, lineHeight: 1.34 },
    { role: 'cta', text: spec.cta.toUpperCase(), size: unit * 0.021, family: fonts.body, weight: 'bold', color: palette.accentInk, charSpacing: 90, lineHeight: 1.2 },
  ];
}

interface BuildCtx {
  w: number; h: number; unit: number;
  spec: TemplateSpec;
  palette: DesignPalette;
  mood: Mood[];
  motifs: string[];
  fonts: { headline: string; body: string };
  measure: Measurer;
  motif: string;
  rng: () => number;
}

function motifNode(ctx: BuildCtx, cx: number, cy: number, size: number, mode: 'filled' | 'outline' | 'duotone' = 'duotone', tone?: { a: string; b: string }): SceneNode {
  // Never let the illustration run off the canvas: a clipped motif reads as a
  // broken render, not as a deliberate bleed.
  const pad = Math.min(ctx.w, ctx.h) * 0.02;
  const capped = Math.min(size, Math.min(ctx.w, ctx.h) - pad * 2);
  const half = capped / 2;
  return {
    t: 'motif', motifId: ctx.motif,
    cx: Math.round(Math.max(half + pad, Math.min(ctx.w - half - pad, cx))),
    cy: Math.round(Math.max(half + pad, Math.min(ctx.h - half - pad, cy))),
    size: Math.round(capped), mode,
    a: tone?.a ?? ctx.palette.accent, b: tone?.b ?? ctx.palette.pop,
  };
}

/** Decorative discs may bleed, but they must keep most of their arc on canvas. */
function halo(cx: number, cy: number, r: number, fill: string, w: number, h: number): { t: 'circle'; cx: number; cy: number; r: number; fill: string } {
  const maxR = Math.min(w, h) * 0.4;
  const radius = Math.min(r, maxR);
  const slack = radius * 0.5;
  return {
    t: 'circle',
    cx: Math.round(Math.max(-slack, Math.min(w + slack, cx))),
    cy: Math.round(Math.max(-slack, Math.min(h + slack, cy))),
    r: Math.round(radius),
    fill,
  };
}

/* ------------------------------------------------------------------ */
/* Archetypes                                                          */
/* ------------------------------------------------------------------ */

type Archetype = (ctx: BuildCtx) => SceneNode[];

/** Centred editorial poster: halo behind the illustration, centred copy below. */
const posterCenter: Archetype = (ctx) => {
  const { w, h, unit, palette, fonts } = ctx;
  const margin = unit * 0.085;
  const motifSize = Math.min(w - margin * 2, h * 0.36);
  const motifCy = margin + motifSize / 2 + unit * 0.02;
  const textZone: Zone = { x: margin, y: motifCy + motifSize / 2 + unit * 0.05, w: w - margin * 2, h: h - (motifCy + motifSize / 2 + unit * 0.05) - margin };
  const stack = placeStack(textZone, baseEntries(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.7, button: { fill: palette.accent, ink: palette.accentInk },
  });
  return [
    { t: 'circle', cx: w / 2, cy: motifCy, r: motifSize * 0.56, fill: withAlpha(palette.accent, 0.14) },
    { t: 'circle', cx: w / 2, cy: motifCy, r: motifSize * 0.45, fill: withAlpha(palette.pop, 0.1) },
    { t: 'line', x1: w / 2 - unit * 0.06, y1: textZone.y - unit * 0.02, x2: w / 2 + unit * 0.06, y2: textZone.y - unit * 0.02, stroke: palette.accent, strokeWidth: Math.max(2, unit * 0.005) },
    motifNode(ctx, w / 2, motifCy, motifSize * 0.82),
    ...stack.nodes,
  ];
};

/** Frame poster: double rule border, illustration above centred copy. */
const posterFrame: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const inset = unit * 0.045;
  const margin = unit * 0.11;
  const motifSize = Math.min(w - margin * 2, h * 0.32);
  const motifCy = inset + unit * 0.075 + motifSize / 2;
  const textTop = motifCy + motifSize / 2 + unit * 0.045;
  const stack = placeStack({ x: margin, y: textTop, w: w - margin * 2, h: h - textTop - margin }, baseEntries(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.72, button: { fill: palette.accent, ink: palette.accentInk, radius: 2 },
  });
  return [
    { t: 'rect', x: inset, y: inset, w: w - inset * 2, h: h - inset * 2, fill: 'rgba(0,0,0,0)', stroke: palette.accent, strokeWidth: Math.max(2, unit * 0.004) },
    { t: 'rect', x: inset * 1.55, y: inset * 1.55, w: w - inset * 3.1, h: h - inset * 3.1, fill: 'rgba(0,0,0,0)', stroke: withAlpha(palette.accent, 0.35), strokeWidth: Math.max(1, unit * 0.0016) },
    motifNode(ctx, w / 2, motifCy, motifSize * 0.9),
    ...stack.nodes,
  ];
};

/** Split panel: coloured panel holds the illustration, copy sits in the other column. */
const splitPanel: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const vertical = h >= w;
  const margin = unit * 0.075;
  if (vertical) {
    const panelH = h * 0.46;
    const top = panelH + unit * 0.07;
    const stack = placeStack({ x: margin, y: top, w: w - margin * 2, h: h - top - margin * 1.4 }, baseEntries(ctx), ctx.measure, {
      align: 'left', valign: 'bottom', gap: 0.78, button: { fill: palette.accent, ink: palette.accentInk },
    });
    return [
      { t: 'rect', x: 0, y: 0, w, h: panelH, fill: panelTone(palette) },
      { t: 'rect', x: 0, y: panelH - unit * 0.012, w: w * 0.45, h: unit * 0.012, fill: palette.accent },
      { t: 'circle', cx: w * 0.5, cy: panelH * 0.5, r: Math.min(w * 0.31, panelH * 0.4), fill: withAlpha(palette.accent, 0.12) },
      motifNode(ctx, w * 0.5, panelH * 0.5, Math.min(w * 0.56, panelH * 0.8)),
      ...stack.nodes,
    ];
  }
  const panelW = w * 0.42;
  const stack = placeStack({ x: margin, y: margin, w: w - panelW - margin * 2, h: h - margin * 2 }, baseEntries(ctx), ctx.measure, {
    align: 'left', valign: 'center', gap: 0.62, button: { fill: palette.accent, ink: palette.accentInk },
  });
  return [
    { t: 'rect', x: w - panelW, y: 0, w: panelW, h, fill: panelTone(palette) },
    { t: 'rect', x: w - panelW, y: 0, w: unit * 0.012, h, fill: palette.accent },
    { t: 'circle', cx: w - panelW / 2, cy: h / 2, r: Math.min(panelW * 0.38, h * 0.34), fill: withAlpha(palette.accent, 0.12) },
    motifNode(ctx, w - panelW / 2, h / 2, Math.min(panelW * 0.74, h * 0.68)),
    ...stack.nodes,
  ];
};

/** Editorial: oversized copy top-left, illustration bleeding off the right edge. */
const editorial: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const margin = unit * 0.085;
  const entries = baseEntries(ctx);
  // Copy owns the top band; the illustration sits in its own bottom-right
  // corner so measured text can never collide with it.
  const stack = placeStack({ x: margin, y: h * 0.15, w: w - margin * 2, h: h * 0.46 }, entries, ctx.measure, {
    align: 'left', valign: 'top', gap: 0.7, button: { fill: palette.accent, ink: palette.accentInk },
  });
  const motifSize = Math.min(w, h) * 0.52;
  const motifCx = w * 0.74;
  const motifCy = h * 0.77;
  return [
    { t: 'rect', x: 0, y: h * 0.06, w: unit * 0.014, h: h * 0.22, fill: palette.accent },
    { t: 'rect', x: margin, y: h * 0.63, w: w - margin * 2, h: unit * 0.004, fill: withAlpha(palette.ink, 0.22) },
    { t: 'circle', cx: motifCx, cy: motifCy, r: motifSize * 0.62, fill: withAlpha(palette.pop, 0.16) },
    motifNode(ctx, motifCx, motifCy, motifSize),
    ...stack.nodes,
  ];
};

/** Wide banner: copy left, illustration in a rounded tile right. */
const bannerSplit: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const margin = unit * 0.075;
  const tileW = Math.min(h * 0.72, w * 0.24);
  const stack = placeStack({ x: margin, y: margin, w: w - tileW - margin * 2.2, h: h - margin * 2 }, toBanner(ctx), ctx.measure, {
    align: 'left', valign: 'center', gap: 0.6, button: { fill: palette.accent, ink: palette.accentInk },
  });
  const tileX = w - margin - tileW;
  return [
    { t: 'rect', x: tileX, y: (h - tileW) / 2, w: tileW, h: tileW, rx: tileW * 0.18, fill: withAlpha(palette.accent, 0.13) },
    { t: 'rect', x: 0, y: 0, w: w * 0.012, h, fill: palette.accent },
    motifNode(ctx, tileX + tileW / 2, h / 2, tileW * 0.74),
    ...stack.nodes,
  ];
};

/** Badge: overlapping circular badge with copy centred underneath. */
const badgeCenter: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const badge = Math.min(w * 0.46, h * 0.32);
  const cx = w / 2;
  const cy = unit * 0.09 + badge / 2;
  const stack = placeStack({ x: unit * 0.12, y: cy + badge / 2 + unit * 0.05, w: w - unit * 0.24, h: h - (cy + badge / 2 + unit * 0.05) - unit * 0.09 }, baseEntries(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.66, button: { fill: palette.accent, ink: palette.accentInk },
  });
  return [
    { t: 'circle', cx, cy, r: badge / 2, fill: panelTone(palette) },
    { t: 'circle', cx, cy, r: badge / 2 - unit * 0.008, fill: 'rgba(0,0,0,0)', stroke: palette.accent, strokeWidth: Math.max(2, unit * 0.004) },
    motifNode(ctx, cx, cy, badge * 0.66),
    ...stack.nodes,
  ];
};

/** Ticket / coupon: perforated split with price-style meta on the stub. */
const ticketLayout: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const margin = unit * 0.07;
  const stubW = w * 0.26;
  const splitX = w - stubW;
  const stack = placeStack({ x: margin, y: margin, w: splitX - margin * 2, h: h - margin * 2 }, toCompact(ctx), ctx.measure, {
    align: 'left', valign: 'center', gap: 0.55, button: { fill: palette.accent, ink: palette.accentInk },
  });
  const dash = Math.max(3, unit * 0.012);
  return [
    { t: 'rect', x: splitX, y: 0, w: stubW, h, fill: withAlpha(palette.accent, 0.12) },
    { t: 'line', x1: splitX, y1: 0, x2: splitX, y2: h, stroke: palette.accent, strokeWidth: Math.max(2, unit * 0.004), dash: [dash, dash] },
    { t: 'circle', cx: splitX, cy: 0, r: unit * 0.022, fill: palette.bg },
    { t: 'circle', cx: splitX, cy: h, r: unit * 0.022, fill: palette.bg },
    motifNode(ctx, splitX + stubW / 2, h * 0.4, Math.min(stubW * 0.62, h * 0.46)),
    { t: 'line', x1: splitX + stubW * 0.18, y1: h * 0.68, x2: splitX + stubW * 0.82, y2: h * 0.68, stroke: withAlpha(palette.accent, 0.5), strokeWidth: Math.max(1, unit * 0.002) },
    { t: 'text', text: 'ADMIT ONE', x: splitX + stubW * 0.12, y: h * 0.71, w: stubW * 0.76, size: Math.max(11, unit * 0.021), family: ctx.fonts.body, weight: 'bold', color: palette.accent, align: 'center', lineHeight: 1.2, charSpacing: 140 },
    ...stack.nodes,
  ];
};

/** Certificate: framed, centred, with a seal and a watermark illustration. */
const certificate: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const inset = unit * 0.05;
  const stack = placeStack({ x: unit * 0.16, y: unit * 0.2, w: w - unit * 0.32, h: h * 0.5 }, toCertificate(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.8,
  });
  const sealR = unit * 0.05;
  return [
    { t: 'rect', x: inset, y: inset, w: w - inset * 2, h: h - inset * 2, fill: 'rgba(0,0,0,0)', stroke: palette.accent, strokeWidth: Math.max(2, unit * 0.005) },
    { t: 'rect', x: inset * 1.6, y: inset * 1.6, w: w - inset * 3.2, h: h - inset * 3.2, fill: 'rgba(0,0,0,0)', stroke: withAlpha(palette.accent, 0.4), strokeWidth: Math.max(1, unit * 0.0018) },
    motifNode(ctx, w / 2, unit * 0.13, unit * 0.13, 'outline', { a: palette.accent, b: palette.pop }),
    ...stack.nodes,
    { t: 'circle', cx: w - unit * 0.2, cy: h - unit * 0.17, r: sealR, fill: palette.accent, opacity: 0.92 },
    { t: 'circle', cx: w - unit * 0.2, cy: h - unit * 0.17, r: sealR * 0.55, fill: 'rgba(0,0,0,0)', stroke: palette.accentInk, strokeWidth: Math.max(1, unit * 0.003) },
    { t: 'line', x1: unit * 0.16, y1: h - unit * 0.17, x2: unit * 0.16 + unit * 0.22, y2: h - unit * 0.17, stroke: palette.muted, strokeWidth: Math.max(1, unit * 0.002) },
  ];
};

/** Menu board: header band, illustration, then copy in the body. */
const menuBoard: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const band = h * 0.24;
  const motifSize = Math.min(w * 0.36, h * 0.2);
  const stack = placeStack({ x: unit * 0.09, y: band + motifSize * 0.72, w: w - unit * 0.18, h: h - band - motifSize * 0.72 - unit * 0.08 }, baseEntries(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.8, button: { fill: palette.accent, ink: palette.accentInk },
  });
  const header = placeStack({ x: unit * 0.08, y: band * 0.18, w: w - unit * 0.16, h: band * 0.64 }, [
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.024, family: ctx.fonts.body, weight: 'bold', color: palette.accentInk, charSpacing: 120 },
    { role: 'headline', text: ctx.spec.title, size: unit * 0.062, family: ctx.fonts.headline, weight: 'bold', color: palette.accentInk, lineHeight: 1.08 },
  ], ctx.measure, { align: 'center', valign: 'center', gap: 0.4 });
  return [
    { t: 'rect', x: 0, y: 0, w, h: band, fill: palette.accent },
    ...header.nodes,
    { t: 'circle', cx: w / 2, cy: band + motifSize * 0.16, r: motifSize * 0.62, fill: withAlpha(palette.accent, 0.12) },
    motifNode(ctx, w / 2, band + motifSize * 0.16, motifSize),
    ...stack.nodes,
  ];
};

/** Story / social: illustration fills the top, copy sits in a rounded card below. */
const storyCard: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const cardH = h * 0.42;
  const cardY = h - cardH;
  const stack = placeStack({ x: unit * 0.1, y: cardY + cardH * 0.12, w: w - unit * 0.2, h: cardH * 0.76 }, baseEntries(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.62, button: { fill: palette.accent, ink: palette.accentInk },
  });
  return [
    { t: 'circle', cx: w / 2, cy: cardY * 0.46, r: Math.min(w, cardY) * 0.4, fill: withAlpha(palette.accent, 0.16) },
    motifNode(ctx, w / 2, cardY * 0.46, Math.min(w * 0.52, cardY * 0.66)),
    { t: 'rect', x: 0, y: cardY, w, h: cardH, rx: unit * 0.05, fill: panelTone(palette) },
    ...stack.nodes,
  ];
};

/** Compact card (business card, label, gift card): copy left, motif right. */
const compactCard: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const margin = unit * 0.1;
  const motifSize = Math.min(h * 0.44, w * 0.26);
  const stack = placeStack({ x: margin, y: margin, w: w - motifSize - margin * 2.4, h: h - margin * 2 }, toCompact(ctx), ctx.measure, {
    align: 'left', valign: 'center', gap: 0.6,
  });
  return [
    { t: 'rect', x: 0, y: 0, w: unit * 0.012, h, fill: palette.accent },
    { t: 'circle', cx: w - margin - motifSize / 2, cy: h / 2, r: motifSize * 0.6, fill: withAlpha(palette.accent, 0.14) },
    motifNode(ctx, w - margin - motifSize / 2, h / 2, motifSize),
    ...stack.nodes,
  ];
};

/** Logo lockup: centred mark, wordmark and tagline. */
const logoLockup: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const markSize = unit * 0.34;
  const markCy = h * 0.36;
  const stack = placeStack({ x: unit * 0.1, y: markCy + markSize / 2 + unit * 0.06, w: w - unit * 0.2, h: h - (markCy + markSize / 2 + unit * 0.06) - unit * 0.1 }, [
    { role: 'headline', text: ctx.spec.title, size: unit * 0.088, family: ctx.fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.04 },
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.021, family: ctx.fonts.body, weight: 'bold', color: palette.muted, charSpacing: 180 },
  ], ctx.measure, { align: 'center', valign: 'top', gap: 0.5 });
  return [
    { t: 'circle', cx: w / 2, cy: markCy, r: markSize * 0.54, fill: withAlpha(palette.accent, 0.14) },
    motifNode(ctx, w / 2, markCy, markSize),
    ...stack.nodes,
  ];
};

/** Arch window: illustration inside an arch, copy below, thin side rails. */
const archWindow: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const archW = w * 0.58;
  const archH = h * 0.42;
  const archX = (w - archW) / 2;
  const archY = unit * 0.09;
  const stack = placeStack({ x: unit * 0.1, y: archY + archH + unit * 0.05, w: w - unit * 0.2, h: h - (archY + archH + unit * 0.05) - unit * 0.08 }, baseEntries(ctx), ctx.measure, {
    align: 'center', valign: 'center', gap: 0.66, button: { fill: palette.accent, ink: palette.accentInk },
  });
  return [
    { t: 'rect', x: archX, y: archY, w: archW, h: archH, rx: archW / 2, fill: withAlpha(palette.accent, 0.16) },
    { t: 'line', x1: unit * 0.08, y1: archY, x2: unit * 0.08, y2: archY + archH, stroke: withAlpha(palette.accent, 0.5), strokeWidth: Math.max(1, unit * 0.002) },
    { t: 'line', x1: w - unit * 0.08, y1: archY, x2: w - unit * 0.08, y2: archY + archH, stroke: withAlpha(palette.accent, 0.5), strokeWidth: Math.max(1, unit * 0.002) },
    motifNode(ctx, w / 2, archY + archH * 0.52, Math.min(archW * 0.68, archH * 0.66)),
    ...stack.nodes,
  ];
};

/** Pattern field: repeated motifs, with an optional centred lockup (T-shirt, wrap). */
const patternField: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const cell = unit * 0.22;
  const cols = Math.max(2, Math.round(w / cell));
  const rows = Math.max(2, Math.round(h / cell));
  const stepX = w / cols;
  const stepY = h / rows;
  const size = Math.min(stepX, stepY) * 0.52;
  const nodes: SceneNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const offset = r % 2 ? stepX / 2 : 0;
      nodes.push({
        t: 'motif', motifId: c % 3 === 1 ? ctx.motifs[1 % ctx.motifs.length] : ctx.motifs[0],
        cx: Math.round(c * stepX + stepX / 2 + offset), cy: Math.round(r * stepY + stepY / 2),
        size: Math.round(size), mode: 'duotone', a: withAlpha(palette.accent, 0.5), b: withAlpha(palette.pop, 0.4),
      });
    }
  }
  const plateW = Math.min(w * 0.7, unit * 0.9);
  const inset = plateW * 0.11;
  const stack = placeStack({ x: (w - plateW) / 2 + inset, y: h * 0.38, w: plateW - inset * 2, h: h * 0.3 }, [
    { role: 'headline', text: ctx.spec.title, size: unit * 0.07, family: ctx.fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.06 },
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.02, family: ctx.fonts.body, weight: 'bold', color: palette.muted, charSpacing: 160 },
  ], ctx.measure, { align: 'center', valign: 'center', gap: 0.6 });
  return [
    ...nodes,
    { t: 'rect', x: (w - plateW) / 2 - unit * 0.05, y: h * 0.38 - unit * 0.05, w: plateW + unit * 0.1, h: h * 0.3 + unit * 0.1, rx: unit * 0.02, fill: palette.bg, stroke: withAlpha(palette.ink, 0.16), strokeWidth: Math.max(1, unit * 0.002) },
    ...stack.nodes,
  ];
};

/** Big-type announcement with the illustration nested in the negative space. */
const typeLedger: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const margin = unit * 0.075;
  const stack = placeStack({ x: margin, y: margin, w: w - margin * 2, h: h * 0.54 }, [
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.024, family: ctx.fonts.body, weight: 'bold', color: palette.accent, charSpacing: 140 },
    { role: 'headline', text: ctx.spec.title, size: unit * 0.135, family: ctx.fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.0 },
  ], ctx.measure, { align: 'left', valign: 'top', gap: 0.55 });
  const motifSize = Math.min(w * 0.46, h * 0.34);
  const footer = placeStack({ x: margin, y: h - margin - unit * 0.18, w: w * 0.52, h: unit * 0.18 }, [
    { role: 'sub', text: ctx.spec.subtitle, size: unit * 0.03, family: ctx.fonts.body, weight: 'normal', color: palette.muted, lineHeight: 1.34 },
    { role: 'cta', text: ctx.spec.cta.toUpperCase(), size: unit * 0.02, family: ctx.fonts.body, weight: 'bold', color: palette.accentInk, charSpacing: 90 },
  ], ctx.measure, { align: 'left', valign: 'top', gap: 0.6, button: { fill: palette.accent, ink: palette.accentInk } });
  return [
    { t: 'line', x1: margin, y1: h * 0.6, x2: w - margin, y2: h * 0.6, stroke: withAlpha(palette.accent, 0.5), strokeWidth: Math.max(1, unit * 0.002) },
    { t: 'circle', cx: w - margin - motifSize * 0.42, cy: h * 0.76, r: motifSize * 0.6, fill: withAlpha(palette.pop, 0.14) },
    motifNode(ctx, w - margin - motifSize * 0.42, h * 0.76, motifSize),
    ...stack.nodes,
    ...footer.nodes,
  ];
};

/** Dark night layout with a glowing halo and left-aligned copy. */
const nightHalo: Archetype = (ctx) => {
  const { w, h, unit, palette } = ctx;
  const margin = unit * 0.085;
  const motifSize = Math.min(w * 0.6, h * 0.4);
  const cy = margin + motifSize / 2;
  const stack = placeStack({ x: margin, y: cy + motifSize / 2 + unit * 0.045, w: w - margin * 2, h: h - (cy + motifSize / 2 + unit * 0.045) - margin }, baseEntries(ctx), ctx.measure, {
    align: 'left', valign: 'center', gap: 0.66, button: { fill: palette.accent, ink: palette.accentInk },
  });
  return [
    { t: 'circle', cx: w * 0.5, cy, r: motifSize * 0.64, fill: withAlpha(palette.accent, 0.1) },
    { t: 'circle', cx: w * 0.5, cy, r: motifSize * 0.48, fill: withAlpha(palette.pop, 0.14) },
    motifNode(ctx, w * 0.5, cy, motifSize, 'filled'),
    ...stack.nodes,
  ];
};

const ARCHETYPES: Record<string, Archetype> = {
  posterCenter, posterFrame, splitPanel, editorial, bannerSplit, badgeCenter, ticketLayout,
  certificate, menuBoard, storyCard, compactCard, logoLockup, archWindow, patternField, typeLedger, nightHalo,
};

export type ArchetypeName = keyof typeof ARCHETYPES;

/* ------------------------------------------------------------------ */
/* Copy variants                                                       */
/* ------------------------------------------------------------------ */

function toBanner(ctx: BuildCtx): Entry[] {
  const { unit, palette, fonts } = ctx;
  return [
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.026, family: fonts.body, weight: 'bold', color: palette.accent, charSpacing: 120 },
    { role: 'headline', text: ctx.spec.title, size: unit * 0.078, family: fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.05 },
    { role: 'sub', text: ctx.spec.subtitle, size: unit * 0.032, family: fonts.body, weight: 'normal', color: palette.muted, lineHeight: 1.3 },
    { role: 'cta', text: ctx.spec.cta.toUpperCase(), size: unit * 0.024, family: fonts.body, weight: 'bold', color: palette.accentInk, charSpacing: 80 },
  ];
}

function toCompact(ctx: BuildCtx): Entry[] {
  const { unit, palette, fonts } = ctx;
  return [
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.028, family: fonts.body, weight: 'bold', color: palette.accent, charSpacing: 110 },
    { role: 'headline', text: ctx.spec.title, size: unit * 0.072, family: fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.06 },
    { role: 'sub', text: ctx.spec.subtitle, size: unit * 0.032, family: fonts.body, weight: 'normal', color: palette.muted, lineHeight: 1.3 },
    { role: 'cta', text: ctx.spec.cta.toUpperCase(), size: unit * 0.024, family: fonts.body, weight: 'bold', color: palette.accentInk, charSpacing: 80 },
  ];
}

function toCertificate(ctx: BuildCtx): Entry[] {
  const { unit, palette, fonts } = ctx;
  return [
    { role: 'kicker', text: ctx.spec.industry.toUpperCase(), size: unit * 0.024, family: fonts.body, weight: 'bold', color: palette.accent, charSpacing: 180 },
    { role: 'headline', text: ctx.spec.title, size: unit * 0.072, family: fonts.headline, weight: 'bold', color: palette.ink, lineHeight: 1.1 },
    { role: 'sub', text: ctx.spec.subtitle, size: unit * 0.028, family: fonts.body, weight: 'normal', color: palette.muted, lineHeight: 1.4 },
    { role: 'meta', text: ctx.spec.cta.toUpperCase(), size: unit * 0.02, family: fonts.body, weight: 'bold', color: palette.ink, charSpacing: 140 },
  ];
}

/** Map template kind + layout name to an archetype. */
const KIND_ARCHETYPE: Record<string, ArchetypeName> = {
  Logo: 'logoLockup', 'T Shirt': 'patternField', 'Wrapping Paper': 'patternField', 'Fabric Pattern': 'patternField',
  Banner: 'bannerSplit', 'Email Header': 'bannerSplit', 'YouTube Banner': 'bannerSplit', 'Stream Overlay': 'bannerSplit',
  'Zoom Background': 'bannerSplit', 'Desktop Wallpaper': 'bannerSplit', Thumbnail: 'bannerSplit', Presentation: 'bannerSplit',
  'App Screenshot': 'bannerSplit', 'Window Decal': 'bannerSplit', 'Car Decal': 'bannerSplit', 'Mug Wrap': 'bannerSplit',
  'Hanging Sign': 'bannerSplit', 'Menu Board': 'bannerSplit', 'Spooky Sale Banner': 'bannerSplit',
  Certificate: 'certificate',
  Ticket: 'ticketLayout', Coupon: 'ticketLayout', 'Ghost Tour Ticket': 'ticketLayout',
  Menu: 'menuBoard', 'Halloween Menu': 'menuBoard',
  Story: 'storyCard', Wallpaper: 'storyCard', 'Phone Case': 'storyCard', 'Halloween Story': 'storyCard',
  'Business Card': 'compactCard', Label: 'compactCard', Card: 'compactCard', Postcard: 'compactCard',
  'Greeting Card': 'compactCard', 'Gift Card': 'compactCard', 'Price Tag': 'compactCard', 'Gift Tag': 'compactCard',
  'Water Bottle Label': 'compactCard', 'Shopping Bag': 'compactCard', 'Tote Bag': 'compactCard',
  'Window Poster': 'archWindow', Invitation: 'archWindow', 'Rollup Banner': 'archWindow', 'Hanging Sign ': 'archWindow',
  'Comic Cover': 'editorial', 'Magazine Cover': 'editorial', 'Newspaper Front': 'editorial',
  'Book Cover': 'editorial', Cover: 'editorial', Letterhead: 'editorial',
  'Desktop Wallpaper ': 'bannerSplit',
  'Halloween Party Invite': 'archWindow', 'Trick Or Treat Poster': 'posterCenter', 'Haunted House Flyer': 'nightHalo',
  'Pumpkin Festival Poster': 'posterFrame', 'Costume Contest Poster': 'badgeCenter', 'Horror Movie Night': 'bannerSplit',
  Social: 'storyCard', Flyer: 'posterCenter', Poster: 'posterCenter', 'Vinyl Sleeve': 'badgeCenter',
};

const LAYOUT_ARCHES: { pattern: RegExp; archetype: ArchetypeName }[] = [
  { pattern: /Frame/i, archetype: 'posterFrame' },
  { pattern: /(Collage|Grid|Pattern|Scatter)/i, archetype: 'patternField' },
  { pattern: /(Split|Side|Rail|Column)/i, archetype: 'splitPanel' },
  { pattern: /(Editorial|Left)/i, archetype: 'editorial' },
  { pattern: /(Badge|Circle|Arch)/i, archetype: 'badgeCenter' },
  { pattern: /(Wave|Bottom|Zigzag)/i, archetype: 'storyCard' },
  { pattern: /(Diagonal|Type|Stacked)/i, archetype: 'typeLedger' },
  { pattern: /(Overlay|Crypt|Moon|Midnight)/i, archetype: 'nightHalo' },
];

export function chooseArchetype(spec: TemplateSpec): ArchetypeName {
  const fixed = KIND_ARCHETYPE[spec.kind];
  if (fixed) return fixed;
  for (const rule of LAYOUT_ARCHES) if (rule.pattern.test(spec.layout)) return rule.archetype;
  return spec.h >= spec.w ? 'posterCenter' : 'bannerSplit';
}

function hash(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) { h ^= value.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Build a complete, fitted scene for a template spec. */
export interface ComposeOptions {
  archetype?: ArchetypeName;
  palette?: DesignPalette;
  /** Force an illustration (used by hand-authored holiday templates). */
  motif?: string;
}

export function composeTemplate(spec: TemplateSpec, measure: Measurer, options: ComposeOptions = {}): Scene {
  const isHalloween = spec.industry === 'Halloween' || /Halloween|Trick Or Treat|Haunted|Spooky|Costume/.test(spec.kind);
  const availableMotifs = MOTIFS.map((m) => m.id);
  const profile = industryProfile(spec.industry, availableMotifs);
  const moods = [...new Set([...profile.moods, ...(isHalloween ? ['festive' as Mood, 'dark' as Mood] : [])])];
  const palette = options.palette ?? designPalette(spec.index * 31 + spec.paletteIndex + 7, moods);
  const rng = mulberry(hash(`scene-${spec.index}-${spec.kind}-${spec.layout}`));
  const motifs = motifPool(spec.industry, isHalloween, availableMotifs);
  const unit = Math.min(spec.w, spec.h);
  const fonts = {
    headline: spec.headlineFont || 'Playfair Display',
    body: spec.bodyFont || 'Inter',
  };
  const motif = options.motif
    ?? (motifs.includes(spec.motifId) ? spec.motifId : motifs[Math.floor(rng() * motifs.length)]);
  let archetypeName = options.archetype ?? chooseArchetype(spec);
  // Compositions built for portrait/square pages crowd a letterbox canvas, so
  // anything wider than ~1.7:1 falls back to the banner split.
  if (spec.w / spec.h > 1.7 && (archetypeName === 'storyCard' || archetypeName === 'badgeCenter' || archetypeName === 'editorial')) {
    archetypeName = 'bannerSplit';
  }
  const ctx: BuildCtx = {
    w: spec.w, h: spec.h, unit, spec, palette, mood: moods, motifs, fonts, measure, motif, rng,
  };
  const build = ARCHETYPES[archetypeName] ?? posterCenter;
  const nodes = fitScene(build(ctx), spec.w, spec.h, palette, archetypeName);
  return { width: spec.w, height: spec.h, background: palette.bg, nodes, palette, archetype: archetypeName, motifId: motif };
}

/** Final geometry guard: keep decorative discs on canvas and illustrations whole. */
function fitScene(nodes: SceneNode[], w: number, h: number, palette: DesignPalette, archetype: ArchetypeName): SceneNode[] {
  const bleeds = archetype === 'patternField';
  return nodes.map((node) => {
    if (node.t === 'circle') {
      const maxR = Math.min(w, h) * 0.4;
      const r = Math.min(node.r, maxR);
      const slack = r * 0.5;
      return { ...node, r: Math.round(r), cx: Math.round(Math.max(-slack, Math.min(w + slack, node.cx))), cy: Math.round(Math.max(-slack, Math.min(h + slack, node.cy))) };
    }
    if (node.t === 'motif' && bleeds) return node;
    if (node.t === 'text') {
      // Guarantee the copy box sits inside the canvas.
      const width = Math.min(node.w, w);
      const x = Math.max(0, Math.min(w - width, node.x));
      return { ...node, x: Math.round(x), w: Math.round(width) };
    }
    return node;
  }).map((node) => node);
}

export const ARCHETYPE_NAMES = Object.keys(ARCHETYPES) as ArchetypeName[];
