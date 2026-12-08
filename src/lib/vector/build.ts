/**
 * Turn parsed vector primitives into independent Fabric objects.
 *
 * One leaf in, one object out: a frame arrives as its rules, corner blocks,
 * diamonds and type, not as one merged group. Every object keeps its own fill,
 * stroke and name, so it can be selected, recoloured, restyled and exported.
 */
import { Circle, Ellipse, Path, Polygon, Rect, Text } from 'fabric';
import { leavesBox, parseVectorSvg, transformPath, type Mat, type VectorLeaf } from './nodes';

export interface BuildOptions {
  /** Centre of the artwork, in canvas units. */
  x?: number;
  y?: number;
  /** Target width; the art scales uniformly to it. */
  width?: number;
  maxHeight?: number;
  /** Layer name prefix, usually the asset title. */
  prefix?: string;
  opacity?: number;
  /** Drop a full-bleed backdrop so borders can sit over an existing page. */
  omitBackground?: boolean;
}

export interface BuiltVector {
  objects: any[];
  width: number;
  height: number;
  scale: number;
}

const FALLBACK_FILL = '#151b23';

function paint(leaf: VectorLeaf, scale: number, opacity: number) {
  const fill = leaf.fill && leaf.fill !== 'none' && !leaf.fill.includes('url(') ? leaf.fill : undefined;
  const stroke = leaf.stroke && leaf.stroke !== 'none' ? leaf.stroke : undefined;
  const common: any = {
    name: leaf.name,
    vxType: 'vector',
    fill: fill ?? (stroke ? '' : undefined),
    stroke,
    strokeWidth: stroke ? Math.max(0.4, leaf.strokeWidth * scale) : 0,
    opacity: Math.min(1, Math.max(0, leaf.opacity * opacity)),
    strokeLineCap: 'round',
    strokeLineJoin: 'round',
  };
  if (leaf.fillRule === 'evenodd') common.fillRule = 'evenodd';
  if (!fill && !stroke) {
    common.fill = FALLBACK_FILL;
  }
  return common;
}

function buildLeaf(leaf: VectorLeaf, m: Mat, scale: number, opacity: number): any | null {
  const options = paint(leaf, scale, opacity);
  try {
    switch (leaf.kind) {
      case 'path':
        return new Path(transformPath(leaf.d, m), options);
      case 'rect': {
        const x = m[0] * leaf.x + m[4];
        const y = m[3] * leaf.y + m[5];
        return new Rect({
          ...options,
          left: x,
          top: y,
          width: Math.max(0.1, leaf.w * m[0]),
          height: Math.max(0.1, leaf.h * m[3]),
          rx: leaf.rx * m[0],
          ry: leaf.ry * m[3],
          originX: 'left',
          originY: 'top',
        });
      }
      case 'circle': {
        const cx = m[0] * leaf.cx + m[4];
        const cy = m[3] * leaf.cy + m[5];
        const r = leaf.r * m[0];
        return new Circle({ ...options, radius: r, left: cx - r, top: cy - r, originX: 'left', originY: 'top' });
      }
      case 'ellipse': {
        const cx = m[0] * leaf.cx + m[4];
        const cy = m[3] * leaf.cy + m[5];
        const rx = leaf.rx * m[0];
        const ry = leaf.ry * m[3];
        return new Ellipse({ ...options, rx, ry, left: cx - rx, top: cy - ry, originX: 'left', originY: 'top' });
      }
      case 'polygon': {
        const pts: number[] = [];
        for (let i = 0; i + 1 < leaf.points.length; i += 2) {
          pts.push(leaf.points[i] * m[0] + m[4], leaf.points[i + 1] * m[3] + m[5]);
        }
        const xs = pts.filter((_, i) => i % 2 === 0);
        const ys = pts.filter((_, i) => i % 2 === 1);
        const minX = Math.min(...xs);
        const minY = Math.min(...ys);
        const local: { x: number; y: number }[] = [];
        for (let i = 0; i + 1 < pts.length; i += 2) local.push({ x: pts[i] - minX, y: pts[i + 1] - minY });
        return new Polygon(local as any, { ...options, left: minX, top: minY, originX: 'left', originY: 'top' });
      }
      case 'line': {
        const d = `M ${leaf.x1} ${leaf.y1} L ${leaf.x2} ${leaf.y2}`;
        return new Path(transformPath(d, m), { ...options, fill: '' });
      }
      case 'text': {
        const size = Math.max(1, leaf.size * scale);
        const x = m[0] * leaf.x + m[4];
        const y = m[3] * leaf.y + m[5];
        return new Text(leaf.text, {
          ...options,
          fill: options.fill ?? FALLBACK_FILL,
          stroke: undefined,
          strokeWidth: 0,
          fontSize: size,
          fontFamily: leaf.family,
          fontWeight: leaf.weight,
          charSpacing: leaf.size ? (leaf.tracking / leaf.size) * 1000 : 0,
          left: x,
          top: y + size * 0.2,
          originX: leaf.anchor === 'middle' ? 'center' : leaf.anchor === 'end' ? 'right' : 'left',
          originY: 'bottom',
          angle: leaf.angle,
          editable: true,
          splitByGrapheme: false,
        });
      }
      default:
        return null;
    }
  } catch (error) {
    console.warn('Skipped a vector primitive', error);
    return null;
  }
}

/** Build editable objects for an authored SVG, centred at (x, y). */
export function buildVectorObjects(svg: string, opts: BuildOptions = {}): BuiltVector {
  const parsed = parseVectorSvg(svg, { omitBackground: opts.omitBackground });
  const leaves = parsed.leaves;
  const box = leavesBox(leaves);
  let scale = opts.width && opts.width > 0 ? opts.width / box.w : 1;
  if (opts.maxHeight && box.h * scale > opts.maxHeight) scale = opts.maxHeight / box.h;
  const destX = opts.x ?? box.x + box.w / 2;
  const destY = opts.y ?? box.y + box.h / 2;
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  const tx = destX - cx * scale;
  const ty = destY - cy * scale;
  const m: Mat = [scale, 0, 0, scale, tx, ty];
  const opacity = opts.opacity ?? 1;
  const objects: any[] = [];
  for (const leaf of leaves) {
    const built = buildLeaf(leaf, m, scale, opacity);
    if (!built) continue;
    if (opts.prefix) built.set({ name: `${opts.prefix} / ${leaf.name}` });
    objects.push(built);
  }
  return { objects, width: box.w * scale, height: box.h * scale, scale };
}

/** Count how many independent objects an asset will produce. */
export function vectorObjectCount(svg: string): number {
  return parseVectorSvg(svg).leaves.length;
}
