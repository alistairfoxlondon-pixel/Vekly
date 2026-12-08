/** Template planning: turns a template spec into a fitted, deterministic scene. */
import type { TemplateSpec } from '../catalog';
import { composeTemplate, type Measurer, type Scene } from './compose';
import { CURATED_ARCHETYPE, curatedPalette, curatedTemplateAt, specForCurated } from './curated';
import { estimateWidth, wrapLines } from './sceneSvg';

export function planTemplate(spec: TemplateSpec, measure: Measurer): Scene {
  const curated = curatedTemplateAt(spec.index);
  if (curated) {
    const planned = specForCurated(spec.index)!;
    return composeTemplate({ ...planned, ...spec }, measure, {
      palette: curatedPalette(curated),
      archetype: CURATED_ARCHETYPE[curated.layout] ?? 'posterFrame',
      motif: curated.motif,
    });
  }
  return composeTemplate(spec, measure);
}

let measureCtx: CanvasRenderingContext2D | null | undefined;
/** Real browser metrics when available, so thumbnails wrap exactly like the editor. */
export function browserMeasurer(): Measurer {
  if (measureCtx === undefined) {
    measureCtx = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
  }
  const ctx = measureCtx;
  if (!ctx) return estimatedMeasurer;
  const font = (opts: { fontSize: number; fontFamily: string; fontWeight?: string }) =>
    `${opts.fontWeight === 'normal' ? 400 : 700} ${opts.fontSize}px "${opts.fontFamily}", sans-serif`;
  return {
    width: (text, opts) => {
      ctx.font = font(opts);
      return ctx.measureText(text).width + ((opts.charSpacing ?? 0) / 1000) * opts.fontSize * text.length;
    },
    height: (text, opts) => {
      ctx.font = font(opts);
      const lines = wrapWith((t) => ctx.measureText(t).width + ((opts.charSpacing ?? 0) / 1000) * opts.fontSize * t.length, text, opts.width);
      return lines * opts.fontSize * (opts.lineHeight ?? 1.16);
    },
  };
}

function wrapWith(width: (text: string) => number, text: string, maxWidth: number): number {
  let lines = 1;
  let current = 0;
  for (const word of text.split(/\s+/)) {
    const w = width(word);
    const space = current > 0 ? width(' ') : 0;
    if (current > 0 && current + space + w > maxWidth) { lines++; current = w; } else current += space + w;
  }
  return lines;
}

/** Fast approximation used for thumbnails (no canvas required). */
export const estimatedMeasurer: Measurer = {
  width: (text, opts) => estimateWidth(text, opts.fontSize, opts.charSpacing),
  height: (text, opts) => wrapLines(text, opts.width, opts.fontSize, opts.charSpacing).length
    * opts.fontSize * (opts.lineHeight ?? 1.16),
};
