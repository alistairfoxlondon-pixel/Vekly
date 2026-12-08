/**
 * Template scene renderer shared by the editor and the preview dialog.
 *
 * Compositions are planned by the deterministic engine in `design/compose.ts`
 * and then materialised as editable Fabric objects. Because the preview runs
 * through exactly the same code path as the editor, what you preview is what
 * you get.
 */
import {
  Canvas, Rect, Circle, Line, Textbox, Text, Group, util as fabricUtil, loadSVGFromString,
} from 'fabric';
import { assetSvg, ensureFontLoaded, motifSvg, type TemplateSpec } from './catalog';
import { buildVectorObjects } from './vector/build';
import { frameForArchetype, pageFrameSvg } from './vector/pageFrame';
import { arcsToCubic } from './svgArc';
import { HOLIDAY_ELEMENTS } from './holiday';
import type { Measurer, Scene, SceneNode } from './design/compose';
import { type DesignPalette } from './design/palettes';
import { curatedTemplateAt, curatedPalette, specForCurated, type HolidayTemplate } from './design/curated';
import { planTemplate } from './design/plan';
import { readableInk } from './design/color';

export { planTemplate, curatedTemplateAt, curatedPalette, specForCurated };
export type { HolidayTemplate };

export function tag(obj: any, name: string, vxType = '') { obj.set({ name, vxType }); return obj; }

export function textOn(bg: string): string {
  return readableInk(bg);
}

/** Fabric-backed text measurement, so fitting uses the real rendered metrics. */
export function createFabricMeasurer(): Measurer {
  const width = (text: string, opts: { fontSize: number; fontFamily: string; fontWeight?: string; charSpacing?: number }) => {
    const line = text.split('\n')[0] ?? '';
    const probe = new Text(line, {
      fontSize: opts.fontSize,
      fontFamily: opts.fontFamily,
      fontWeight: (opts.fontWeight ?? 'normal') as any,
      charSpacing: opts.charSpacing ?? 0,
    });
    return probe.width;
  };
  const height = (text: string, opts: { width: number; fontSize: number; fontFamily: string; fontWeight?: string; lineHeight?: number; charSpacing?: number }) => {
    const box = new Textbox(text, {
      width: Math.max(1, opts.width),
      fontSize: opts.fontSize,
      fontFamily: opts.fontFamily,
      fontWeight: (opts.fontWeight ?? 'normal') as any,
      lineHeight: opts.lineHeight ?? 1.16,
      charSpacing: opts.charSpacing ?? 0,
      splitByGrapheme: false,
    });
    return box.height;
  };
  return { width, height };
}

async function svgToGroup(svg: string, size: number, cx: number, cy: number, opacity: number): Promise<Group | null> {
  try {
    const parsed = await loadSVGFromString(arcsToCubic(svg));
    const objects = parsed.objects.filter((o): o is NonNullable<typeof o> => Boolean(o));
    if (!objects.length) return null;
    const group = fabricUtil.groupSVGElements(objects, parsed.options) as unknown as Group | null;
    if (!group) return null;
    group.set({ left: cx, top: cy, originX: 'center', originY: 'center', opacity: Math.max(0, Math.min(1, opacity)) });
    if (size && size !== 100) group.scaleToWidth(size);
    return group;
  } catch {
    return null;
  }
}

/** Motif artwork, exploded into individual editable objects. */
function motifObjects(node: Extract<SceneNode, { t: 'motif' }>): any[] {
  const curated = HOLIDAY_ELEMENTS.find((item) => item.id === node.motifId);
  const svg = curated ? curated.svg : motifSvg(node.motifId, node.a, node.b, node.mode);
  try {
    return buildVectorObjects(svg, {
      x: node.cx,
      y: node.cy,
      width: node.size,
      maxHeight: node.size,
      prefix: 'Illustration',
      opacity: node.opacity ?? 1,
    }).objects;
  } catch {
    return [];
  }
}

/** Materialise a planned scene onto a Fabric canvas. */
export async function renderScene(cv: Canvas, scene: Scene): Promise<void> {
  cv.setDimensions({ width: scene.width, height: scene.height });
  cv.clear();
  cv.backgroundColor = scene.background;
  const bg = new Rect({
    left: 0, top: 0, width: scene.width, height: scene.height, fill: scene.background, name: '__bg',
    selectable: true, evented: false, lockMovementX: true, lockMovementY: true, lockRotation: true, lockScalingX: true, lockScalingY: true,
  });
  tag(bg, 'Background', 'background'); cv.add(bg);

  // The border is built from separate rules, corner blocks and accent marks so
  // each piece can be recoloured, moved or deleted on its own.
  const frameStyle = frameForArchetype(scene.archetype);
  if (frameStyle !== 'none') {
    const svg = pageFrameSvg(scene.width, scene.height, {
      ink: scene.palette.ink, accent: scene.palette.accent, bg: scene.palette.bg,
    }, frameStyle);
    buildVectorObjects(svg, { x: scene.width / 2, y: scene.height / 2, prefix: 'Frame' })
      .objects.forEach((object) => cv.add(object));
  }

  // Resolve every illustration before the layout pass: motif loading is async,
  // and appending them afterwards would paint illustrations on top of copy and
  // panels that are meant to sit above them.
  const motifInstances = new Map<number, any[]>();
  scene.nodes.forEach((node, index) => {
    if (node.t !== 'motif') return;
    const objects = motifObjects(node);
    if (!objects.length) return;
    motifInstances.set(index, objects);
  });

  const shapeCounts = new Map<string, number>();
  const numbered = (base: string) => {
    const next = (shapeCounts.get(base) || 0) + 1;
    shapeCounts.set(base, next);
    return next > 1 ? `${base} ${next}` : base;
  };
  scene.nodes.forEach((node, index) => {
    if (node.t === 'rect') {
      const rect = new Rect({
        left: node.x, top: node.y, width: node.w, height: node.h, rx: node.rx, ry: node.rx,
        fill: node.fill, opacity: node.opacity ?? 1, angle: node.angle ?? 0,
        stroke: node.stroke, strokeWidth: node.strokeWidth ?? 0,
      });
      const thin = Math.min(node.w, node.h) <= Math.max(3, scene.width * 0.012);
      const full = node.w >= scene.width * 0.9 && node.h >= scene.height * 0.9;
      tag(rect, numbered(full ? 'Page panel' : thin ? 'Rule' : 'Panel'), 'shape');
      cv.add(rect);
    } else if (node.t === 'circle') {
      const circle = new Circle({
        left: node.cx - node.r, top: node.cy - node.r, radius: node.r,
        fill: node.fill, opacity: node.opacity ?? 1, stroke: node.stroke, strokeWidth: node.strokeWidth ?? 0,
      });
      tag(circle, numbered('Disc'), 'shape');
      cv.add(circle);
    } else if (node.t === 'line') {
      const line = new Line([node.x1, node.y1, node.x2, node.y2], {
        stroke: node.stroke, strokeWidth: node.strokeWidth, opacity: node.opacity ?? 1, fill: '',
        strokeLineCap: 'round', strokeDashArray: node.dash,
      });
      tag(line, numbered('Rule'), 'shape');
      cv.add(line);
    } else if (node.t === 'text') {
      const text = new Textbox(node.text, {
        left: node.x, top: node.y, width: node.w, fontSize: node.size, fontFamily: node.family,
        fontWeight: node.weight as any, fill: node.color, textAlign: node.align,
        lineHeight: node.lineHeight, charSpacing: node.charSpacing ?? 0, opacity: node.opacity ?? 1,
        splitByGrapheme: false,
      });
      tag(text, node.text.slice(0, 30) || 'Text', 'textbox');
      cv.add(text);
    } else {
      motifInstances.get(index)?.forEach((object) => cv.add(object));
    }
  });
  cv.discardActiveObject();
  cv.requestRenderAll();
}

/** Resolve webfonts before planning, so fitting uses the real glyph widths. */
async function readyFonts(families: string[]): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts) return;
  for (const family of families) if (family) ensureFontLoaded(family);
  await Promise.all(families.filter(Boolean).flatMap((family) => [
    document.fonts.load(`700 40px "${family}"`).catch(() => undefined),
    document.fonts.load(`400 24px "${family}"`).catch(() => undefined),
  ]));
}

export async function renderTemplateScene(cv: Canvas, spec: TemplateSpec): Promise<void> {
  await readyFonts([spec.headlineFont, spec.bodyFont]);
  const scene = planTemplate(spec, createFabricMeasurer());
  await renderScene(cv, scene);
}

export { assetSvg, HOLIDAY_ELEMENTS };
