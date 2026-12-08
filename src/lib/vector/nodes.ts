/**
 * Vector scene parsing.
 *
 * The library and the template engine author artwork as SVG text, which is a
 * good portable format and a terrible editing format: once a whole frame is a
 * single string it arrives on the canvas as one flattened group. This module
 * reads our own SVG back into a flat list of independent primitives, with every
 * transform baked into the geometry, so each rule, corner ornament and letter
 * becomes its own Fabric object with its own fill, stroke and name.
 *
 * Supported: rect, circle, ellipse, line, polyline, polygon, path and text,
 * nested groups and transforms. Arcs are normalised to cubics first. Pattern
 * fills are reported rather than silently flattened.
 */
import { arcsToCubic } from '../svgArc';

export type Mat = [number, number, number, number, number, number];

export const matId = (): Mat => [1, 0, 0, 1, 0, 0];
export const matMul = (m1: Mat, m2: Mat): Mat => [
  m1[0] * m2[0] + m1[2] * m2[1], m1[1] * m2[0] + m1[3] * m2[1],
  m1[0] * m2[2] + m1[2] * m2[3], m1[1] * m2[2] + m1[3] * m2[3],
  m1[0] * m2[4] + m1[2] * m2[5] + m1[4], m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
];
const apply = (m: Mat, x: number, y: number): [number, number] => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];

export function parseTransform(value: string | null): Mat {
  if (!value) return matId();
  let m = matId();
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let hit: RegExpExecArray | null;
  while ((hit = re.exec(value))) {
    const nums = hit[2].split(/[\s,]+/).filter(Boolean).map(Number);
    const kind = hit[1];
    let next: Mat = matId();
    if (kind === 'matrix' && nums.length >= 6) next = [nums[0], nums[1], nums[2], nums[3], nums[4], nums[5]];
    else if (kind === 'translate') next = [1, 0, 0, 1, nums[0] || 0, nums[1] || 0];
    else if (kind === 'scale') next = [nums[0] || 1, 0, 0, nums.length > 1 ? nums[1] : nums[0] || 1, 0, 0];
    else if (kind === 'rotate') {
      const a = ((nums[0] || 0) * Math.PI) / 180;
      const rot: Mat = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0];
      next = nums.length > 2 ? matMul([1, 0, 0, 1, nums[1], nums[2]], matMul(rot, [1, 0, 0, 1, -nums[1], -nums[2]])) : rot;
    } else if (kind === 'skewX') next = [1, 0, Math.tan(((nums[0] || 0) * Math.PI) / 180), 1, 0, 0];
    else if (kind === 'skewY') next = [1, Math.tan(((nums[0] || 0) * Math.PI) / 180), 0, 1, 0, 0];
    m = matMul(m, next);
  }
  return m;
}

const num = (v: number) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? 0 : r;
};

/** Tokenise a path `d` attribute (arcs must already be cubic). */
const pathTokens = (d: string) => d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g) ?? [];

/** Rewrite path data so every coordinate passes through `m`. */
export function transformPath(d: string, m: Mat): string {
  const tokens = pathTokens(d);
  const out: string[] = [];
  let i = 0;
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  let prevCubic: [number, number] | null = null;
  let prevQuad: [number, number] | null = null;
  const read = () => Number(tokens[i++]);
  const pt = (x: number, y: number, rel: boolean) => {
    const [px, py] = apply(m, rel ? cx + x : x, rel ? cy + y : y);
    return `${num(px)} ${num(py)}`;
  };
  while (i < tokens.length) {
    const tok = tokens[i];
    if (!/^[a-zA-Z]$/.test(tok)) { i += 1; continue; }
    i += 1;
    const rel = tok === tok.toLowerCase();
    const cmd = tok.toUpperCase();
    if (cmd === 'M') {
      const first = read();
      const second = read();
      const [px, py] = apply(m, rel ? cx + first : first, rel ? cy + second : second);
      cx = rel ? cx + first : first;
      cy = rel ? cy + second : second;
      sx = cx; sy = cy;
      out.push(`M ${num(px)} ${num(py)}`);
      prevCubic = null; prevQuad = null;
    } else if (cmd === 'L') {
      const x = read(); const y = read();
      out.push(`L ${pt(x, y, rel)}`);
      cx = rel ? cx + x : x; cy = rel ? cy + y : y;
      prevCubic = null; prevQuad = null;
    } else if (cmd === 'H') {
      const x = read();
      const nx = rel ? cx + x : x;
      const p = apply(m, nx, cy);
      out.push(`L ${num(p[0])} ${num(p[1])}`);
      cx = nx;
      prevCubic = null; prevQuad = null;
    } else if (cmd === 'V') {
      const y = read();
      const ny = rel ? cy + y : y;
      const p = apply(m, cx, ny);
      out.push(`L ${num(p[0])} ${num(p[1])}`);
      cy = ny;
      prevCubic = null; prevQuad = null;
    } else if (cmd === 'C') {
      const x1 = read(); const y1 = read(); const x2 = read(); const y2 = read(); const x = read(); const y = read();
      const c1: [number, number] = [rel ? cx + x1 : x1, rel ? cy + y1 : y1];
      const c2: [number, number] = [rel ? cx + x2 : x2, rel ? cy + y2 : y2];
      const end: [number, number] = [rel ? cx + x : x, rel ? cy + y : y];
      const a = apply(m, c1[0], c1[1]); const b = apply(m, c2[0], c2[1]); const e = apply(m, end[0], end[1]);
      out.push(`C ${num(a[0])} ${num(a[1])} ${num(b[0])} ${num(b[1])} ${num(e[0])} ${num(e[1])}`);
      prevCubic = c2; prevQuad = null;
      cx = end[0]; cy = end[1];
    } else if (cmd === 'S') {
      const x2 = read(); const y2 = read(); const x = read(); const y = read();
      const c1: [number, number] = prevCubic ? [2 * cx - prevCubic[0], 2 * cy - prevCubic[1]] : [cx, cy];
      const c2: [number, number] = [rel ? cx + x2 : x2, rel ? cy + y2 : y2];
      const end: [number, number] = [rel ? cx + x : x, rel ? cy + y : y];
      const a = apply(m, c1[0], c1[1]); const b = apply(m, c2[0], c2[1]); const e = apply(m, end[0], end[1]);
      out.push(`C ${num(a[0])} ${num(a[1])} ${num(b[0])} ${num(b[1])} ${num(e[0])} ${num(e[1])}`);
      prevCubic = c2; prevQuad = null;
      cx = end[0]; cy = end[1];
    } else if (cmd === 'Q') {
      const x1 = read(); const y1 = read(); const x = read(); const y = read();
      const c1: [number, number] = [rel ? cx + x1 : x1, rel ? cy + y1 : y1];
      const end: [number, number] = [rel ? cx + x : x, rel ? cy + y : y];
      const a = apply(m, c1[0], c1[1]); const e = apply(m, end[0], end[1]);
      out.push(`Q ${num(a[0])} ${num(a[1])} ${num(e[0])} ${num(e[1])}`);
      prevQuad = c1; prevCubic = null;
      cx = end[0]; cy = end[1];
    } else if (cmd === 'T') {
      const x = read(); const y = read();
      const c1: [number, number] = prevQuad ? [2 * cx - prevQuad[0], 2 * cy - prevQuad[1]] : [cx, cy];
      const end: [number, number] = [rel ? cx + x : x, rel ? cy + y : y];
      const a = apply(m, c1[0], c1[1]); const e = apply(m, end[0], end[1]);
      out.push(`Q ${num(a[0])} ${num(a[1])} ${num(e[0])} ${num(e[1])}`);
      prevQuad = c1; prevCubic = null;
      cx = end[0]; cy = end[1];
    } else if (cmd === 'Z') {
      out.push('Z');
      cx = sx; cy = sy;
      prevCubic = null; prevQuad = null;
    } else {
      i += 1;
    }
  }
  return out.join(' ');
}

export interface Box { x: number; y: number; w: number; h: number }

/** Conservative bounds of path data: every command point is included. */
export function pathBox(d: string): Box {
  const tokens = pathTokens(d);
  let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
  const push = (x: number, y: number) => {
    if (x < minX) minX = x; if (y < minY) minY = y;
    if (x > maxX) maxX = x; if (y > maxY) maxY = y;
  };
  let cx = 0; let cy = 0; let sx = 0; let sy = 0;
  let i = 0;
  let rel = false;
  while (i < tokens.length) {
    const tok = tokens[i];
    if (!/^[a-zA-Z]$/.test(tok)) { i += 1; continue; }
    i += 1;
    const cmd = tok.toUpperCase();
    rel = tok === tok.toLowerCase();
    const read = () => Number(tokens[i++]);
    if (cmd === 'M' || cmd === 'L' || cmd === 'T') {
      const x = read(); const y = read();
      const px = rel ? cx + x : x; const py = rel ? cy + y : y;
      push(px, py);
      cx = px; cy = py;
      if (cmd === 'M') { sx = px; sy = py; }
    } else if (cmd === 'H') {
      const x = read(); cx = rel ? cx + x : x; push(cx, cy);
    } else if (cmd === 'V') {
      const y = read(); cy = rel ? cy + y : y; push(cx, cy);
    } else if (cmd === 'C') {
      for (let k = 0; k < 3; k += 1) {
        const x = read(); const y = read();
        push(rel ? cx + x : x, rel ? cy + y : y);
        if (k === 2) { cx = rel ? cx + x : x; cy = rel ? cy + y : y; }
      }
    } else if (cmd === 'S' || cmd === 'Q') {
      for (let k = 0; k < 2; k += 1) {
        const x = read(); const y = read();
        push(rel ? cx + x : x, rel ? cy + y : y);
        if (k === 1) { cx = rel ? cx + x : x; cy = rel ? cy + y : y; }
      }
    } else if (cmd === 'Z') {
      cx = sx; cy = sy;
    }
  }
  if (!Number.isFinite(minX)) return { x: 0, y: 0, w: 1, h: 1 };
  return { x: minX, y: minY, w: Math.max(0.01, maxX - minX), h: Math.max(0.01, maxY - minY) };
}

export interface LeafBase {
  name: string;
  fill: string | null;
  stroke: string | null;
  strokeWidth: number;
  opacity: number;
  fillRule: 'nonzero' | 'evenodd';
}

export type VectorLeaf =
  | (LeafBase & { kind: 'path'; d: string })
  | (LeafBase & { kind: 'rect'; x: number; y: number; w: number; h: number; rx: number; ry: number })
  | (LeafBase & { kind: 'circle'; cx: number; cy: number; r: number })
  | (LeafBase & { kind: 'ellipse'; cx: number; cy: number; rx: number; ry: number })
  | (LeafBase & { kind: 'polygon'; points: number[] })
  | (LeafBase & { kind: 'line'; x1: number; y1: number; x2: number; y2: number })
  | (LeafBase & {
    kind: 'text'; x: number; y: number; text: string; size: number; family: string;
    weight: string; anchor: 'start' | 'middle' | 'end'; tracking: number; angle: number;
  });

export interface ParsedVector {
  leaves: VectorLeaf[];
  width: number;
  height: number;
  /** Shapes painted with a `url(#…)` reference, which cannot stay editable. */
  patternRefs: number;
}

const SKIP = new Set(['defs', 'pattern', 'clipPath', 'mask', 'linearGradient', 'radialGradient', 'style', 'title', 'desc', 'metadata', 'filter']);

const firstFamily = (value: string | null): string => {
  if (!value) return 'Inter';
  const clean = value.replace(/['"]/g, '');
  const first = clean.split(',')[0].trim();
  return first || 'Inter';
};

const hasStroke = (stroke: string | null) => !!stroke && stroke !== 'none' && stroke !== 'transparent';

const attrNum = (el: Element, name: string): number | null => {
  const raw = el.getAttribute(name);
  if (raw === null || raw.trim() === '') return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
};

function styleOf(el: Element): Pick<LeafBase, 'fill' | 'stroke' | 'strokeWidth' | 'opacity' | 'fillRule'> {
  const fill = el.getAttribute('fill');
  const stroke = el.getAttribute('stroke');
  const sw = attrNum(el, 'stroke-width');
  const op = attrNum(el, 'opacity');
  const fo = attrNum(el, 'fill-opacity');
  const so = attrNum(el, 'stroke-opacity');
  const rule = el.getAttribute('fill-rule');
  const opacity = Math.min(1, Math.max(0, op ?? 1)) * Math.min(1, Math.max(0, fo ?? 1));
  return {
    fill: fill === null ? '#000000' : fill,
    stroke: stroke === null ? null : stroke,
    strokeWidth: sw !== null && sw > 0 ? sw : hasStroke(stroke) ? 1 : 0,
    opacity: so !== null ? opacity * Math.min(1, Math.max(0, so)) : opacity,
    fillRule: rule === 'evenodd' ? 'evenodd' : 'nonzero',
  };
}

const labelFor = (el: Element, fallback: string): string => {
  const explicit = el.getAttribute('data-name');
  if (explicit) return explicit;
  const tag = el.tagName.toLowerCase();
  if (tag === 'text') {
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
    return text ? `Text ${text.slice(0, 22)}` : 'Text';
  }
  return fallback;
};

/** Parse an authored SVG into independent primitives with baked transforms. */
export function parseVectorSvg(svg: string, opts: { omitBackground?: boolean } = {}): ParsedVector {
  const clean = arcsToCubic(svg);
  const doc = new DOMParser().parseFromString(clean, 'image/svg+xml');
  const root = doc.documentElement;
  const leaves: VectorLeaf[] = [];
  let patternRefs = 0;

  const walk = (el: Element, ctm: Mat, path: string[]) => {
    const tag = el.tagName.toLowerCase();
    if (SKIP.has(tag)) return;
    const m = matMul(ctm, parseTransform(el.getAttribute('transform')));

    if (tag === 'g' || tag === 'svg') {
      const group = el.getAttribute('data-name') || '';
      const nextPath = group ? [...path, group] : path;
      Array.from(el.children).forEach((child) => walk(child, m, nextPath));
      return;
    }

    const style = styleOf(el);
    const fillRef = el.getAttribute('fill') || '';
    if (fillRef.includes('url(')) patternRefs += 1;
    const name = [...path, labelFor(el, tag === 'path' ? 'Path' : tag === 'polygon' ? 'Polygon' : tag === 'polyline' ? 'Polyline' : tag.charAt(0).toUpperCase() + tag.slice(1))].join(' / ');

    const push = (leaf: VectorLeaf) => { if (leaf.fill !== null || hasStroke(leaf.stroke)) leaves.push(leaf); };
    const base = { name, ...style };

    if (tag === 'rect') {
      const x = Number(el.getAttribute('x')) || 0;
      const y = Number(el.getAttribute('y')) || 0;
      const w = Number(el.getAttribute('width')) || 0;
      const h = Number(el.getAttribute('height')) || 0;
      if (w <= 0 || h <= 0) return;
      const rx = Number(el.getAttribute('rx')) || Number(el.getAttribute('ry')) || 0;
      const ry = Number(el.getAttribute('ry')) || rx;
      const axisAligned = m[1] === 0 && m[2] === 0 && m[0] > 0 && m[3] > 0;
      if (axisAligned) {
        push({ ...base, kind: 'rect', x: m[0] * x + m[4], y: m[3] * y + m[5], w: m[0] * w, h: m[3] * h, rx: rx * m[0], ry: ry * m[3] });
      } else {
        const r = Math.min(rx, w / 2, ry, h / 2);
        const d = r > 0
          ? `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w} ${y + r}V${y + h - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x} ${y + h - r}V${y + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`
          : `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
        push({ ...base, kind: 'path', d: transformPath(arcsToCubic(`<path d="${d}"/>`).match(/d="([^"]*)"/)?.[1] ?? d, m) });
      }
      return;
    }

    if (tag === 'circle') {
      const cx = Number(el.getAttribute('cx')) || 0;
      const cy = Number(el.getAttribute('cy')) || 0;
      const r = Number(el.getAttribute('r')) || 0;
      if (r <= 0) return;
      const uniform = m[1] === 0 && m[2] === 0 && Math.abs(m[0] - m[3]) < 0.0001 && m[0] > 0;
      const p = apply(m, cx, cy);
      if (uniform) push({ ...base, kind: 'circle', cx: p[0], cy: p[1], r: r * m[0] });
      else push({ ...base, kind: 'ellipse', cx: p[0], cy: p[1], rx: r * Math.hypot(m[0], m[1]), ry: r * Math.hypot(m[2], m[3]) });
      return;
    }

    if (tag === 'ellipse') {
      const cx = Number(el.getAttribute('cx')) || 0;
      const cy = Number(el.getAttribute('cy')) || 0;
      const rx = Number(el.getAttribute('rx')) || 0;
      const ry = Number(el.getAttribute('ry')) || 0;
      const p = apply(m, cx, cy);
      push({ ...base, kind: 'ellipse', cx: p[0], cy: p[1], rx: rx * Math.hypot(m[0], m[1]), ry: ry * Math.hypot(m[2], m[3]) });
      return;
    }

    if (tag === 'line') {
      const a = apply(m, Number(el.getAttribute('x1')) || 0, Number(el.getAttribute('y1')) || 0);
      const b = apply(m, Number(el.getAttribute('x2')) || 0, Number(el.getAttribute('y2')) || 0);
      push({ ...base, kind: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], strokeWidth: (style.strokeWidth || 1) * Math.hypot(m[0], m[1]) });
      return;
    }

    if (tag === 'polygon' || tag === 'polyline') {
      const nums = (el.getAttribute('points') || '').split(/[\s,]+/).filter(Boolean).map(Number);
      const points: number[] = [];
      for (let k = 0; k + 1 < nums.length; k += 2) {
        const p = apply(m, nums[k], nums[k + 1]);
        points.push(num(p[0]), num(p[1]));
      }
      if (points.length < 4) return;
      if (tag === 'polygon') push({ ...base, kind: 'polygon', points });
      else {
        let d = `M${points[0]} ${points[1]}`;
        for (let k = 2; k < points.length; k += 2) d += `L${points[k]} ${points[k + 1]}`;
        push({ ...base, kind: 'path', d });
      }
      return;
    }

    if (tag === 'path') {
      const d = el.getAttribute('d');
      if (!d) return;
      push({ ...base, kind: 'path', d: transformPath(d, m) });
      return;
    }

    if (tag === 'text') {
      const x = Number(el.getAttribute('x')) || 0;
      const y = Number(el.getAttribute('y')) || 0;
      const content = (el.textContent || '').trim();
      if (!content) return;
      const p = apply(m, x, y);
      const scaleX = Math.hypot(m[0], m[1]);
      const scaleY = Math.hypot(m[2], m[3]);
      const size = (Number(el.getAttribute('font-size')) || 16) * scaleY;
      const anchorAttr = el.getAttribute('text-anchor');
      const anchor = anchorAttr === 'middle' || anchorAttr === 'end' ? anchorAttr : 'start';
      const tracking = (Number(el.getAttribute('letter-spacing')) || 0) * scaleX;
      push({
        ...base,
        kind: 'text',
        x: p[0],
        y: p[1],
        text: content,
        size,
        family: firstFamily(el.getAttribute('font-family')),
        weight: el.getAttribute('font-weight') || 'normal',
        anchor,
        tracking,
        angle: (Math.atan2(m[1], m[0]) * 180) / Math.PI,
      });
      return;
    }
  };

  const viewBox = (root.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
  const width = Number(root.getAttribute('width')) || (viewBox.length === 4 ? viewBox[2] : 0) || 100;
  const height = Number(root.getAttribute('height')) || (viewBox.length === 4 ? viewBox[3] : 0) || 100;
  Array.from(root.children).forEach((child) => walk(child, matId(), []));

  if (opts.omitBackground && leaves.length > 1) {
    const full = leavesBox(leaves);
    const kept = leaves.filter((leaf) => {
      const b = leafBox(leaf);
      return !(b.w >= full.w * 0.95 && b.h >= full.h * 0.95 && !leaf.stroke);
    });
    if (kept.length) leaves.splice(0, leaves.length, ...kept);
  }

  // Distinct, stable layer names: repeated parts get an index suffix.
  const counts = new Map<string, number>();
  leaves.forEach((leaf) => counts.set(leaf.name, (counts.get(leaf.name) || 0) + 1));
  const seen = new Map<string, number>();
  leaves.forEach((leaf) => {
    if ((counts.get(leaf.name) || 0) < 2) return;
    const next = (seen.get(leaf.name) || 0) + 1;
    seen.set(leaf.name, next);
    leaf.name = `${leaf.name} ${next}`;
  });

  if (patternRefs > 0) {
    // Pattern fills cannot survive as editable objects, so the artwork must be
    // authored as explicit geometry instead.
    console.warn('Vector asset uses a pattern fill and will not edit cleanly');
  }
  return { leaves, width, height, patternRefs };
}

/** Bounds of one leaf, in canvas units. */
export function leafBox(leaf: VectorLeaf): Box {
  switch (leaf.kind) {
    case 'path': return pathBox(leaf.d);
    case 'rect': return { x: leaf.x, y: leaf.y, w: leaf.w, h: leaf.h };
    case 'circle': return { x: leaf.cx - leaf.r, y: leaf.cy - leaf.r, w: leaf.r * 2, h: leaf.r * 2 };
    case 'ellipse': return { x: leaf.cx - leaf.rx, y: leaf.cy - leaf.ry, w: leaf.rx * 2, h: leaf.ry * 2 };
    case 'polygon': {
      const xs = leaf.points.filter((_, i) => i % 2 === 0);
      const ys = leaf.points.filter((_, i) => i % 2 === 1);
      const x = Math.min(...xs); const y = Math.min(...ys);
      return { x, y, w: Math.max(0.01, Math.max(...xs) - x), h: Math.max(0.01, Math.max(...ys) - y) };
    }
    case 'line': {
      const x = Math.min(leaf.x1, leaf.x2); const y = Math.min(leaf.y1, leaf.y2);
      return { x, y, w: Math.max(0.01, Math.abs(leaf.x2 - leaf.x1)), h: Math.max(0.01, Math.abs(leaf.y2 - leaf.y1)) };
    }
    case 'text': {
      const perChar = leaf.family.toLowerCase().includes('georgia') || leaf.family.toLowerCase().includes('serif') ? 0.62 : 0.58;
      const w = Math.max(1, leaf.text.length * leaf.size * perChar + leaf.tracking * Math.max(0, leaf.text.length - 1));
      const anchorOffset = leaf.anchor === 'middle' ? w / 2 : leaf.anchor === 'end' ? w : 0;
      return { x: leaf.x - anchorOffset, y: leaf.y - leaf.size * 0.82, w, h: leaf.size * 1.1 };
    }
    default: return { x: 0, y: 0, w: 1, h: 1 };
  }
}

export function leavesBox(leaves: VectorLeaf[]): Box {
  if (!leaves.length) return { x: 0, y: 0, w: 1, h: 1 };
  let minX = Infinity; let minY = Infinity; let maxX = -Infinity; let maxY = -Infinity;
  for (const leaf of leaves) {
    const b = leafBox(leaf);
    minX = Math.min(minX, b.x); minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.w); maxY = Math.max(maxY, b.y + b.h);
  }
  return { x: minX, y: minY, w: Math.max(0.01, maxX - minX), h: Math.max(0.01, maxY - minY) };
}
