// Export helpers: PNG/JPG (raster), SVG (native vector), PDF,
// AI (PDF compatible vector file, modern .ai files are PDF based),
// EPS (PostScript paths/text writer) and editable project JSON.

type AnyCanvas = any;

function saveBlob(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
const slug = (s: string) => (s || 'vekly-design').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'vekly-design';

/**
 * Raster export. PNG keeps whatever transparency the page has; JPEG cannot, so
 * it is composited onto the page colour instead of the black Fabric would
 * otherwise use for empty pixels (which is what a selection-only JPEG is).
 */
export function exportRaster(canvas: AnyCanvas, title: string, format: 'png' | 'jpeg', multiplier = 2, background = '#ffffff') {
  const previous = canvas.backgroundColor;
  if (format === 'jpeg') canvas.set?.({ backgroundColor: background });
  let url: string;
  try {
    url = canvas.toDataURL({ format, multiplier, quality: 0.92 });
  } finally {
    if (format === 'jpeg' && previous !== undefined) canvas.set?.({ backgroundColor: previous });
  }
  const a = document.createElement('a');
  a.href = url!; a.download = `${slug(title)}.${format === 'jpeg' ? 'jpg' : 'png'}`; a.click();
}
const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * The layer an object belongs to in an exported document. Frames, illustrations
 * and type get their own layer, backgrounds stay separate, and ordinary shapes
 * collect into one, so an exported SVG opens with a readable layer stack rather
 * than eighty anonymous paths.
 */
export function layerKeyFor(name: string, type: string): string {
  const clean = String(name || '').trim();
  if (!clean || clean === '__bg' || clean === 'Background') return 'Background';
  if (clean.includes(' / ')) return clean.split(' / ')[0].trim() || 'Objects';
  if (type === 'text' || type === 'textbox' || type === 'i-text') return 'Type';
  if (/^(Panel|Page panel|Rule|Disc|Shape|Rect|Path|Polygon|Circle|Ellipse|Line|Vertex)/.test(clean)) return 'Objects';
  return clean;
}

/** Wrap consecutive same-layer elements in named groups so the stack survives. */
export function groupSvgIntoLayers(svg: string, objects: { name?: string; type?: string }[]): string {
  if (!objects.length) return svg;
  let doc: Document;
  try { doc = new DOMParser().parseFromString(svg, 'image/svg+xml'); } catch { return svg; }
  const root = doc.documentElement;
  if (!root || root.nodeName.toLowerCase() !== 'svg' || doc.querySelector('parsererror')) return svg;
  const skip = new Set(['defs', 'desc', 'title', 'metadata', 'style']);
  const paintables = [...root.children].filter((node) => !skip.has(node.tagName.toLowerCase()));
  // Fabric may paint the canvas background as one extra leading rect.
  const lead = paintables.length - objects.length;
  if (lead < 0 || lead > 1) return svg;
  const keys = paintables.map((_, index) => {
    if (index < lead) return 'Background';
    const object = objects[index - lead];
    return layerKeyFor(object?.name || '', object?.type || '');
  });
  const runs: { key: string; nodes: Element[] }[] = [];
  paintables.forEach((node, index) => {
    const key = keys[index];
    const last = runs[runs.length - 1];
    if (last && last.key === key) last.nodes.push(node);
    else runs.push({ key, nodes: [node] });
  });
  const seen = new Map<string, number>();
  runs.forEach((run) => {
    const wrapper = doc.createElementNS(SVG_NS, 'g');
    const count = (seen.get(run.key) || 0) + 1;
    seen.set(run.key, count);
    const slug = run.key.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'layer';
    wrapper.setAttribute('id', count > 1 ? `${slug}-${count}` : slug);
    wrapper.setAttribute('data-layer', run.key);
    run.nodes.forEach((node) => {
      root.removeChild(node);
      wrapper.appendChild(node);
    });
    root.appendChild(wrapper);
  });
  try { return new XMLSerializer().serializeToString(doc); } catch { return svg; }
}

/** SVG at a print size, still one element per object and every layer live. */
export function buildExportSvg(canvas: AnyCanvas, scale = 1): string {
  const w = canvas.width || 1080;
  const h = canvas.height || 1080;
  const opts: any = scale === 1 ? {} : {
    width: Math.round(w * scale), height: Math.round(h * scale), viewBox: { x: 0, y: 0, width: w, height: h },
  };
  const objects = (canvas.getObjects() || [])
    .filter((object: any) => object.excludeFromExport !== true && object.visible !== false)
    .map((object: any) => ({ name: object.name, type: object.type }));
  return groupSvgIntoLayers(canvas.toSVG(opts), objects);
}
export function exportSVG(canvas: AnyCanvas, title: string, scale = 1) {
  const svg = buildExportSvg(canvas, scale);
  saveBlob(`${slug(title)}.svg`, new Blob([svg], { type: 'image/svg+xml' }));
  return svg;
}
export function exportJSON(canvas: AnyCanvas, title: string) {
  saveBlob(`${slug(title)}.vekly.json`, new Blob([JSON.stringify(canvas.toJSON(['name', 'vxType']), null, 2)], { type: 'application/json' }));
}

/**
 * Clean Fabric SVG so svg2pdf can convert it faithfully (vector paths + live text):
 * - drop <desc>, move inline style paint/font props to presentation attributes
 * - replace percentage rect dimensions (canvas background) with absolute page size
 * - trim transform attribute whitespace Fabric emits (" translate(...)")
 */
function sanitizeSvgForPdf(svgStr: string, w: number, h: number): string {
  const doc = new DOMParser().parseFromString(svgStr, 'image/svg+xml');
  doc.querySelectorAll('desc').forEach((n) => n.remove());
  const dim = (v: string | null, fallback: number) => {
    if (!v) return fallback;
    if (v.trim().endsWith('%')) return (parseFloat(v) / 100) * fallback;
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : fallback;
  };
  doc.querySelectorAll('*').forEach((el) => {
    const st = el.getAttribute('style');
    if (st) {
      for (const part of st.split(';')) {
        const i = part.indexOf(':');
        if (i < 0) continue;
        const k = part.slice(0, i).trim().toLowerCase();
        const v = part.slice(i + 1).trim();
        if (!v) continue;
        if (['fill', 'stroke', 'stroke-width', 'opacity', 'fill-rule', 'font-family', 'font-size', 'font-weight', 'font-style', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit', 'text-anchor'].includes(k)) {
          el.setAttribute(k, v);
        }
      }
      el.removeAttribute('style');
    }
    const tr = el.getAttribute('transform');
    if (tr) el.setAttribute('transform', tr.trim());
    if (el.tagName.toLowerCase() === 'rect') {
      if ((el.getAttribute('width') || '').includes('%')) el.setAttribute('width', String(dim(el.getAttribute('width'), w)));
      if ((el.getAttribute('height') || '').includes('%')) el.setAttribute('height', String(dim(el.getAttribute('height'), h)));
    }
  });
  return new XMLSerializer().serializeToString(doc.documentElement);
}
/** Vector PDF (via svg2pdf). Used for .pdf, and as the payload of PDF-compatible .ai files. */
export async function buildVectorPdf(canvas: AnyCanvas, scale = 1): Promise<Blob> {
  const { jsPDF } = await import('jspdf');
  const mod: any = await import('svg2pdf.js');
  const svg2pdf = mod.svg2pdf ?? mod.default;
  if (typeof svg2pdf !== 'function') throw new Error('svg2pdf module did not expose a converter function');
  const baseW = canvas.width || 1080, baseH = canvas.height || 1080;
  const w = Math.round(baseW * scale), h = Math.round(baseH * scale);
  const makeDoc = () => new jsPDF({ orientation: w >= h ? 'landscape' : 'portrait', unit: 'px', format: [w, h], hotfixes: ['px_scaling'] });
  const parseSvg = (s: string) => new DOMParser().parseFromString(s, 'image/svg+xml').documentElement as unknown as SVGSVGElement;
  const source = scale === 1
    ? canvas.toSVG()
    : canvas.toSVG({ width: w, height: h, viewBox: { x: 0, y: 0, width: baseW, height: baseH } } as any);
  const svgStr = sanitizeSvgForPdf(source, w, h);
  try {
    const doc: any = makeDoc();
    await svg2pdf(doc, parseSvg(svgStr), { x: 0, y: 0, width: w, height: h });
    return doc.output('blob');
  } catch (err) {
    console.error('Vector PDF conversion failed', err);
    throw new Error('Vector export failed. No objects were removed; try SVG or the project format.');
  }
}
export async function exportAI(canvas: AnyCanvas, title: string, scale = 1) {
  // This is a PDF-compatible vector payload, not a native Illustrator document.
  // Never disguise a raster fallback as an editable vector .ai file.
  const blob = await buildVectorPdf(canvas, scale);
  if (blob.size < 8) throw new Error('AI export returned an empty file. Try SVG or project file.');
  saveBlob(`${slug(title)}.ai`, blob);
}
export async function exportPDF(canvas: AnyCanvas, title: string, scale = 1) {
  const blob = await buildVectorPdf(canvas, scale);
  if (blob.size < 8) throw new Error('Vector PDF export returned an empty file. Try SVG or project JSON.');
  saveBlob(`${slug(title)}.pdf`, blob);
}

/* ---------------- EPS writer (transform-aware paths + live text) ---------------- */
function parseColor(v: string | null | undefined): [number, number, number] | null {
  if (!v || v === 'none') return null;
  const s = v.trim();
  const hex = s.match(/^#([0-9a-f]{6}|[0-9a-f]{3})$/i);
  if (hex) {
    let hh = hex[1];
    if (hh.length === 3) hh = hh.split('').map((c) => c + c).join('');
    return [0, 2, 4].map((i) => parseInt(hh.slice(i, i + 2), 16) / 255) as [number, number, number];
  }
  const rgb = s.match(/rgba?\(([^)]+)\)/);
  if (rgb) {
    const parts = rgb[1].split(',').map((n) => n.trim());
    if (parts.length > 3 && Number(parts[3]) < 1) return null;
    return parts.slice(0, 3).map((n) => Math.min(1, parseFloat(n) / (n.includes('%') ? 100 : 255))) as [number, number, number];
  }
  const named: Record<string, [number, number, number]> = { black: [0, 0, 0], white: [1, 1, 1], red: [1, 0, 0], green: [0, 0.5, 0], blue: [0, 0, 1], gray: [0.5, 0.5, 0.5], grey: [0.5, 0.5, 0.5] };
  return named[s.toLowerCase()] ?? null;
}
const f3 = (n: number) => n.toFixed(2);
type Mat = [number, number, number, number, number, number]; // x' = a*x + c*y + e, y' = b*x + d*y + f
const mId = (): Mat => [1, 0, 0, 1, 0, 0];
function mMul(m1: Mat, m2: Mat): Mat {
  return [
    m1[0] * m2[0] + m1[2] * m2[1], m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3], m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4], m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}
function mApply(m: Mat, x: number, y: number): [number, number] {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
}
function parseTransform(s: string | null): Mat {
  if (!s) return mId();
  let m = mId();
  const re = /(matrix|translate|scale|rotate|skewX|skewY)\s*\(([^)]*)\)/g;
  let t: RegExpExecArray | null;
  while ((t = re.exec(s))) {
    const nums = t[2].split(/[\s,]+/).filter(Boolean).map(Number);
    const kind = t[1];
    let n: Mat = mId();
    if (kind === 'matrix' && nums.length >= 6) n = [nums[0], nums[1], nums[2], nums[3], nums[4], nums[5]];
    else if (kind === 'translate') n = [1, 0, 0, 1, nums[0] || 0, nums[1] || 0];
    else if (kind === 'scale') n = [nums[0] || 1, 0, 0, nums.length > 1 ? nums[1] : nums[0] || 1, 0, 0];
    else if (kind === 'rotate') {
      const a = ((nums[0] || 0) * Math.PI) / 180, cos = Math.cos(a), sin = Math.sin(a);
      const rot: Mat = [cos, sin, -sin, cos, 0, 0];
      n = nums.length > 2 ? mMul([1, 0, 0, 1, nums[1], nums[2]], mMul(rot, [1, 0, 0, 1, -nums[1], -nums[2]])) : rot;
    } else if (kind === 'skewX') n = [1, 0, Math.tan(((nums[0] || 0) * Math.PI) / 180), 1, 0, 0];
    else if (kind === 'skewY') n = [1, Math.tan(((nums[0] || 0) * Math.PI) / 180), 0, 1, 0, 0];
    m = mMul(m, n);
  }
  return m;
}
const STYLE_KEYS = ['fill', 'stroke', 'stroke-width', 'opacity', 'fill-rule', 'font-family', 'font-size', 'font-weight', 'font-style'];
function styleOf(el: Element, inherited: Record<string, string>): Record<string, string> {
  const o: Record<string, string> = { ...inherited };
  for (const k of STYLE_KEYS) {
    const v = el.getAttribute(k);
    if (v) o[k] = v;
  }
  const st = el.getAttribute('style');
  if (st) {
    for (const part of st.split(';')) {
      const i = part.indexOf(':');
      if (i < 0) continue;
      const k = part.slice(0, i).trim().toLowerCase();
      const v = part.slice(i + 1).trim();
      if (v && STYLE_KEYS.includes(k)) o[k] = v;
    }
  }
  return o;
}
function pathToPs(d: string, pt: (x: number, y: number) => [number, number]): string {
  const tokens = d.match(/[MLHVCSQTAZmlhvcsqtaz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g) ?? [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0;
  let pcx = 0, pcy = 0, pqx = 0, pqy = 0, prevCurve = false, prevQuad = false;
  const num = () => parseFloat(tokens[i++]);
  const P = (px: number, py: number) => { const [X, Y] = pt(px, py); return `${f3(X)} ${f3(Y)}`; };
  const has = () => i < tokens.length && /[-0-9.]/.test(tokens[i]);
  let out = 'newpath\n';
  while (i < tokens.length) {
    if (/[A-Za-z]/.test(tokens[i])) cmd = tokens[i++];
    if (!cmd) break;
    const rel = cmd === cmd.toLowerCase();
    const C = cmd.toUpperCase();
    if (C === 'Z') { out += 'closepath\n'; x = sx; y = sy; prevCurve = prevQuad = false; continue; }
    if (C === 'M') { x = num() + (rel ? x : 0); y = num() + (rel ? y : 0); sx = x; sy = y; out += `${P(x, y)} moveto\n`; cmd = rel ? 'l' : 'L'; prevCurve = prevQuad = false; continue; }
    if (C === 'L') { while (has()) { x = num() + (rel ? x : 0); y = num() + (rel ? y : 0); out += `${P(x, y)} lineto\n`; } prevCurve = prevQuad = false; continue; }
    if (C === 'H') { while (has()) { x = num() + (rel ? x : 0); out += `${P(x, y)} lineto\n`; } prevCurve = prevQuad = false; continue; }
    if (C === 'V') { while (has()) { y = num() + (rel ? y : 0); out += `${P(x, y)} lineto\n`; } prevCurve = prevQuad = false; continue; }
    if (C === 'C') {
      while (has()) { const ox = x, oy = y; const x1 = num() + (rel ? ox : 0), y1 = num() + (rel ? oy : 0), x2 = num() + (rel ? ox : 0), y2 = num() + (rel ? oy : 0); x = num() + (rel ? ox : 0); y = num() + (rel ? oy : 0); out += `${P(x1, y1)} ${P(x2, y2)} ${P(x, y)} curveto\n`; pcx = x2; pcy = y2; }
      prevCurve = true; prevQuad = false; continue;
    }
    if (C === 'S') {
      while (has()) { const ox = x, oy = y; const x2 = num() + (rel ? ox : 0), y2 = num() + (rel ? oy : 0); x = num() + (rel ? ox : 0); y = num() + (rel ? oy : 0); const x1 = prevCurve ? 2 * ox - pcx : ox, y1 = prevCurve ? 2 * oy - pcy : oy; out += `${P(x1, y1)} ${P(x2, y2)} ${P(x, y)} curveto\n`; pcx = x2; pcy = y2; }
      prevCurve = true; prevQuad = false; continue;
    }
    if (C === 'Q') {
      while (has()) { const ox = x, oy = y; const qx = num() + (rel ? ox : 0), qy = num() + (rel ? oy : 0); x = num() + (rel ? ox : 0); y = num() + (rel ? oy : 0); const c1x = ox + (2 / 3) * (qx - ox), c1y = oy + (2 / 3) * (qy - oy), c2x = x + (2 / 3) * (qx - x), c2y = y + (2 / 3) * (qy - y); out += `${P(c1x, c1y)} ${P(c2x, c2y)} ${P(x, y)} curveto\n`; pqx = qx; pqy = qy; }
      prevQuad = true; prevCurve = false; continue;
    }
    if (C === 'T') {
      while (has()) { const ox = x, oy = y; x = num() + (rel ? ox : 0); y = num() + (rel ? oy : 0); const qx = prevQuad ? 2 * ox - pqx : ox, qy = prevQuad ? 2 * oy - pqy : oy; const c1x = ox + (2 / 3) * (qx - ox), c1y = oy + (2 / 3) * (qy - oy), c2x = x + (2 / 3) * (qx - x), c2y = y + (2 / 3) * (qy - y); out += `${P(c1x, c1y)} ${P(c2x, c2y)} ${P(x, y)} curveto\n`; pqx = qx; pqy = qy; }
      prevQuad = true; prevCurve = false; continue;
    }
    if (C === 'A') { while (has()) { num(); num(); num(); num(); num(); x = num() + (rel ? x : 0); y = num() + (rel ? y : 0); out += `${P(x, y)} lineto\n`; } prevCurve = prevQuad = false; continue; }
    break;
  }
  return out;
}
function circlePathD(cx: number, cy: number, rx: number, ry: number): string {
  const k = 0.5522847498;
  return `M ${cx - rx} ${cy} C ${cx - rx} ${cy - ry * k} ${cx - rx * k} ${cy - ry} ${cx} ${cy - ry} C ${cx + rx * k} ${cy - ry} ${cx + rx} ${cy - ry * k} ${cx + rx} ${cy} C ${cx + rx} ${cy + ry * k} ${cx + rx * k} ${cy + ry} ${cx} ${cy + ry} C ${cx - rx * k} ${cy + ry} ${cx - rx} ${cy + ry * k} ${cx - rx} ${cy} Z`;
}
function escapePs(s: string): string {
  let out = '';
  for (const ch of s) {
    const c = ch.codePointAt(0) ?? 63;
    if (ch === '\\') out += '\\\\';
    else if (ch === '(') out += '\\(';
    else if (ch === ')') out += '\\)';
    else if (c >= 32 && c < 127) out += ch;
    else if (c < 256) out += '\\' + c.toString(8).padStart(3, '0');
    else out += '?';
  }
  return out;
}
function epsFontName(family: string, bold: boolean, italic: boolean): string {
  const f = (family || '').toLowerCase();
  const serif = /georgia|times|playfair|merriweather|lora|garamond|baskerville|crimson|libre|serif|palatino|century|cambria|sitka|constantia|slab|fraunces|cormorant|dm serif|abr|alfa/.test(f);
  const mono = /courier|consolas|mono|lucida console/.test(f);
  const base = mono ? 'Courier' : serif ? 'Times' : 'Helvetica';
  if (bold && italic) return base === 'Times' ? 'Times-BoldItalic' : `${base}-BoldOblique`;
  if (bold) return `${base}-Bold`;
  if (italic) return base === 'Times' ? 'Times-Italic' : `${base}-Oblique`;
  return base === 'Times' ? 'Times-Roman' : base;
}
/**
 * PostScript has no alpha channel, so semi-transparent paint is composited
 * against the page background before the EPS writer runs. Colours become
 * opaque, geometry is untouched, and every object still arrives as its own
 * path.
 */
export function flattenAlphaForEps(svgText: string, background: string): string {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
  if (doc.querySelector('parsererror')) return svgText;
  const bg = parseColor(background) ?? [1, 1, 1];
  const blend = (c: [number, number, number], a: number): [number, number, number] => [
    bg[0] + (c[0] - bg[0]) * a, bg[1] + (c[1] - bg[1]) * a, bg[2] + (c[2] - bg[2]) * a,
  ];
  const hex = (c: [number, number, number]) => `#${c.map((v) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('')}`;
  for (const el of [...doc.querySelectorAll('*')]) {
    const styleText = el.getAttribute('style') || '';
    const pairs = styleText.split(';').map((p) => p.split(':')).filter((p) => p.length >= 2);
    const styles: Record<string, string> = {};
    pairs.forEach(([k, v]) => { styles[k.trim()] = v.trim(); });
    const numOf = (key: string) => {
      const raw = el.getAttribute(key) ?? styles[key];
      const value = raw === null || raw === undefined ? 1 : parseFloat(raw);
      return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 1;
    };
    const alpha = numOf('opacity');
    const fillAlpha = alpha * numOf('fill-opacity');
    const strokeAlpha = alpha * numOf('stroke-opacity');
    const fillPaint = styles.fill ?? el.getAttribute('fill');
    const strokePaint = styles.stroke ?? el.getAttribute('stroke');
    const colourAlpha = (paint: string | null): number => {
      const match = (paint || '').match(/^rgba\(([^)]+)\)/i);
      if (!match) return 1;
      const parts = match[1].split(',').map((v) => parseFloat(v));
      return parts.length > 3 && Number.isFinite(parts[3]) ? Math.min(1, Math.max(0, parts[3])) : 1;
    };
    if (alpha >= 1 && fillAlpha * colourAlpha(fillPaint) >= 1 && strokeAlpha * colourAlpha(strokePaint) >= 1) continue;
    const opaquePaint = (paint: string | null): [number, number, number] | null => {
      const direct = parseColor(paint);
      if (direct) return direct;
      const rgba = (paint || '').match(/^rgba?\(([^)]+)\)/i);
      if (!rgba) return null;
      const parts = rgba[1].split(',').map((v) => parseFloat(v));
      if (parts.length < 3 || parts.slice(0, 3).some((v) => !Number.isFinite(v))) return null;
      return parts.slice(0, 3).map((v) => Math.min(1, Math.max(0, v / 255))) as [number, number, number];
    };
    const repaint = (paint: string | null, a: number): string | null => {
      if (!paint || paint === 'none') return paint;
      const paintAlpha = colourAlpha(paint);
      const combined = a * paintAlpha;
      if (combined >= 1) return paint;
      const colour = opaquePaint(paint);
      return colour ? hex(blend(colour, combined)) : paint;
    };
    const fill = repaint(fillPaint, fillAlpha);
    const stroke = repaint(strokePaint, strokeAlpha);
    if (fill !== null) { styles.fill = fill; el.setAttribute('fill', fill); }
    if (stroke !== null) { styles.stroke = stroke; el.setAttribute('stroke', stroke); }
    delete styles.opacity;
    delete styles['fill-opacity'];
    delete styles['stroke-opacity'];
    el.removeAttribute('opacity');
    el.removeAttribute('fill-opacity');
    el.removeAttribute('stroke-opacity');
    const rebuilt = Object.entries(styles).map(([k, v]) => `${k}: ${v}`).join('; ');
    if (rebuilt) el.setAttribute('style', rebuilt); else el.removeAttribute('style');
  }
  return new XMLSerializer().serializeToString(doc.documentElement);
}

export function inspectEPSCompatibility(svgText: string): string[] {
  const doc = new DOMParser().parseFromString(svgText, 'image/svg+xml');
  if (doc.querySelector('parsererror')) return ['SVG markup is malformed'];
  const issues = new Set<string>();
  if (doc.querySelector('image')) issues.add('embedded or linked raster images');
  if (doc.querySelector('linearGradient, radialGradient, pattern, mask, filter')) issues.add('gradients, patterns, masks, or filters');
  if (doc.querySelector('[clip-path], [mask], [filter]')) issues.add('clipping or filter effects');
  const allowedTags = new Set(['svg', 'g', 'defs', 'desc', 'title', 'path', 'rect', 'circle', 'ellipse', 'polygon', 'polyline', 'line', 'text', 'tspan']);
  for (const el of [...doc.querySelectorAll('*')]) {
    const tag = el.tagName.toLowerCase();
    if (!allowedTags.has(tag)) issues.add(`unsupported SVG element <${tag}>`);
    if (el.hasAttribute('class')) issues.add('CSS classes requiring a stylesheet');
    const styleText = el.getAttribute('style') || '';
    const styles = Object.fromEntries(styleText.split(';').map((p) => p.split(':').map((s) => s.trim())).filter((p) => p.length === 2));
    const opacity = el.getAttribute('opacity') ?? styles.opacity;
    if (opacity && Number(opacity) < 1) issues.add('transparency or opacity below 100%');
    if (styles.fill?.startsWith('url(') || el.getAttribute('fill')?.startsWith('url(')) issues.add('referenced paint servers');
    for (const paint of [styles.fill, styles.stroke, el.getAttribute('fill'), el.getAttribute('stroke')]) {
      if (paint && paint !== 'none' && !parseColor(paint)) issues.add(`unsupported paint color: ${paint}`);
    }
    const dashValue = (styles['stroke-dasharray'] ?? el.getAttribute('stroke-dasharray') ?? '').trim().toLowerCase();
    if (dashValue && dashValue !== 'none' && dashValue !== '0') issues.add('dashed strokes');
    if (el.tagName.toLowerCase() === 'text') {
      const anchor = styles['text-anchor'] || el.getAttribute('text-anchor');
      if ([...(el.textContent || '')].some((char) => (char.codePointAt(0) ?? 0) > 127)) issues.add('non-ASCII text that cannot be preserved by this PostScript writer');
    }
  }
  return [...issues];
}

export function buildEPS(canvas: AnyCanvas, scale = 1): string {
  const baseW = canvas.width || 1080, baseH = canvas.height || 1080;
  const w = Math.round(baseW * scale), h = Math.round(baseH * scale);
  const background = typeof (canvas as any).backgroundColor === 'string' ? (canvas as any).backgroundColor : '#ffffff';
  const svg = flattenAlphaForEps(canvas.toSVG() as string, background);
  const issues = inspectEPSCompatibility(svg);
  if (issues.length) throw new Error(`EPS cannot faithfully represent ${issues.join(', ')}. Export SVG or PDF-compatible AI instead.`);
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  let body = '';
  const avgScale = (m: Mat) => (Math.hypot(m[0], m[1]) + Math.hypot(m[2], m[3])) / 2;
  const ptFor = (m: Mat) => (x: number, y: number): [number, number] => { const [X, Y] = mApply(m, x, y); return [X, baseH - Y]; };
  const firstNum = (v: string | null) => { const n = parseFloat(v || ''); return Number.isFinite(n) ? n : 0; };
  const dimVal = (v: string | null, fallback: number) => {
    if (!v) return fallback;
    if (v.trim().endsWith('%')) return (parseFloat(v) / 100) * fallback;
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : fallback;
  };
  function painted(ops: string, st: Record<string, string>, m: Mat): string {
    const fillRaw = (st['fill'] || '').trim();
    const strokeRaw = (st['stroke'] || '').trim();
    const fill = fillRaw && fillRaw !== 'none' ? parseColor(fillRaw) : null;
    const stroke = strokeRaw && strokeRaw !== 'none' ? parseColor(strokeRaw) : null;
    let out = '';
    if (fill) out += `${ops}${f3(fill[0])} ${f3(fill[1])} ${f3(fill[2])} setrgbcolor fill\n`;
    if (stroke) {
      const scale = avgScale(m);
      const sw = (parseFloat(st['stroke-width'] || '1') || 1) * scale;
      const cap = (st['stroke-linecap'] || 'butt').trim();
      const join = (st['stroke-linejoin'] || 'miter').trim();
      const capCode = cap === 'round' ? 1 : cap === 'square' ? 2 : 0;
      const joinCode = join === 'round' ? 1 : join === 'bevel' ? 2 : 0;
      const dash = (st['stroke-dasharray'] || '').match(/-?\d*\.?\d+/g)?.map((v) => Number(v) * scale).filter((v) => Number.isFinite(v) && v >= 0) ?? [];
      const dashOp = dash.length ? `[${dash.map((v) => f3(v)).join(' ')}] 0 setdash ` : '';
      out += `${capCode} setlinecap ${joinCode} setlinejoin ${dashOp}${ops}${f3(stroke[0])} ${f3(stroke[1])} ${f3(stroke[2])} setrgbcolor ${f3(Math.max(0.05, sw))} setlinewidth stroke\n`;
      if (dash.length) out += '[] 0 setdash\n';
    }
    return out;
  }
  function emitText(text: string, x: number, y: number, m: Mat, st: Record<string, string>) {
    if (!text.trim()) return;
    const [X, Yc] = mApply(m, x, y);
    const Ye = h - Yc;
    const size = (parseFloat(st['font-size'] || '24') || 24) * Math.hypot(m[2], m[3]);
    const weight = (st['font-weight'] || '').toLowerCase();
    const bold = weight === 'bold' || weight === 'bolder' || (parseInt(weight, 10) >= 600);
    const italic = (st['font-style'] || '').toLowerCase() === 'italic';
    const font = epsFontName(st['font-family'] || 'Arial', bold, italic);
    const col = parseColor(st['fill']) ?? [0, 0, 0];
    const rot = Math.atan2(m[1], m[0]);
    const cs = Math.cos(rot).toFixed(4), sn = Math.sin(rot).toFixed(4), nsn = (-Math.sin(rot)).toFixed(4);
    const anchor = (st['text-anchor'] || 'start').trim();
    const shifted = anchor === 'middle' || anchor === 'end';
    const offset = shifted ? `${anchor === 'middle' ? '2 div ' : ''}neg 0 rmoveto` : '0 0 rmoveto';
    const draw = shifted
      ? `(${escapePs(text)}) stringwidth pop ${offset} (${escapePs(text)}) show`
      : '0 0 moveto ' + `(${escapePs(text)}) show`;
    body += `q ${cs} ${nsn} ${sn} ${cs} ${f3(X)} ${f3(Ye)} cm BT /${font} findfont ${f3(size)} scalefont setfont ${f3(col[0])} ${f3(col[1])} ${f3(col[2])} setrgbcolor ${draw} ET Q\n`;
  }
  function walk(node: Node, mat: Mat, inherited: Record<string, string>) {
    if (node.nodeType !== 1) return;
    const el = node as Element;
    const tag = el.tagName.toLowerCase();
    if (tag === 'defs' || tag === 'clippath' || tag === 'desc' || tag === 'title' || tag === 'image') return;
    const st = styleOf(el, inherited);
    const m = mMul(mat, parseTransform(el.getAttribute('transform')));
    if (tag === 'path') {
      const d = el.getAttribute('d');
      if (d) body += painted(pathToPs(d, ptFor(m)), st, m);
      return;
    }
    if (tag === 'rect') {
      const x = firstNum(el.getAttribute('x')), y = firstNum(el.getAttribute('y'));
      const rw = dimVal(el.getAttribute('width'), 0), rh = dimVal(el.getAttribute('height'), 0);
      if (rw > 0 && rh > 0) body += painted(pathToPs(`M ${x} ${y} H ${x + rw} V ${y + rh} H ${x} Z`, ptFor(m)), st, m);
      return;
    }
    if (tag === 'circle' || tag === 'ellipse') {
      const cx = firstNum(el.getAttribute('cx')), cy = firstNum(el.getAttribute('cy'));
      const rx = tag === 'circle' ? firstNum(el.getAttribute('r')) : firstNum(el.getAttribute('rx'));
      const ry = tag === 'circle' ? firstNum(el.getAttribute('r')) : firstNum(el.getAttribute('ry'));
      if (rx > 0 && ry > 0) body += painted(pathToPs(circlePathD(cx, cy, rx, ry), ptFor(m)), st, m);
      return;
    }
    if (tag === 'polygon' || tag === 'polyline') {
      const nums = (el.getAttribute('points') || '').match(/-?\d*\.?\d+/g)?.map(Number) ?? [];
      if (nums.length >= 4) {
        let d = `M ${nums[0]} ${nums[1]}`;
        for (let i = 2; i + 1 < nums.length; i += 2) d += ` L ${nums[i]} ${nums[i + 1]}`;
        if (tag === 'polygon') d += ' Z';
        body += painted(pathToPs(d, ptFor(m)), st, m);
      }
      return;
    }
    if (tag === 'line') {
      const d = `M ${firstNum(el.getAttribute('x1'))} ${firstNum(el.getAttribute('y1'))} L ${firstNum(el.getAttribute('x2'))} ${firstNum(el.getAttribute('y2'))}`;
      body += painted(pathToPs(d, ptFor(m)), st, m);
      return;
    }
    if (tag === 'text') {
      const tspans = [...el.children].filter((cn) => cn.tagName.toLowerCase() === 'tspan');
      if (tspans.length) {
        for (const ts of tspans) {
          emitText(ts.textContent ?? '', firstNum(ts.getAttribute('x') ?? el.getAttribute('x')), firstNum(ts.getAttribute('y') ?? el.getAttribute('y')), m, styleOf(ts, st));
        }
      } else {
        emitText(el.textContent ?? '', firstNum(el.getAttribute('x')), firstNum(el.getAttribute('y')), m, st);
      }
      return;
    }
    el.childNodes.forEach((ch) => walk(ch, m, st));
  }
  walk(doc.documentElement, mId(), {});
  const prolog = `%!PS-Adobe-3.0 EPSF-3.0\n%%Creator: Vekly\n%%BoundingBox: 0 0 ${w} ${h}\n%%Pages: 1\n%%EndComments\n`;
  const wrap = scale === 1 ? `${body}` : `gsave\n${scale} ${scale} scale\n${body}grestore\n`;
  return `${prolog}${wrap}showpage\n%%EOF\n`;
}
export function exportEPS(canvas: AnyCanvas, title: string, scale = 1) {
  saveBlob(`${slug(title)}.eps`, new Blob([buildEPS(canvas, scale)], { type: 'application/postscript' }));
}

/* ---------------- PSD (layered, Photoshop editable via ag-psd) ---------------- */
const PS_FONTS: Record<string, string> = {
  Arial: 'ArialMT', 'Arial Black': 'Arial-Black', Bahnschrift: 'Bahnschrift', Calibri: 'Calibri',
  Cambria: 'Cambria', Candara: 'Candara', 'Century Gothic': 'CenturyGothic', 'Comic Sans MS': 'ComicSansMS',
  Consolas: 'Consolas', Constantia: 'Constantia', Corbel: 'Corbel', 'Courier New': 'CourierNewPSMT',
  'Franklin Gothic Medium': 'FranklinGothic-Medium', Gabriola: 'Gabriola', Georgia: 'Georgia', Impact: 'Impact',
  'Lucida Console': 'LucidaConsole', 'Lucida Handwriting': 'LucidaHandwriting-Italic',
  'Palatino Linotype': 'PalatinoLinotype-Roman', Rockwell: 'Rockwell', 'Segoe Print': 'SegoePrint',
  'Segoe UI': 'SegoeUI', 'Sitka Text': 'SitkaText', Tahoma: 'Tahoma', 'Times New Roman': 'TimesNewRomanPSMT',
  'Trebuchet MS': 'TrebuchetMS', Verdana: 'Verdana',
};
const PS_FONTS_BOLD: Record<string, string> = {
  Arial: 'Arial-BoldMT', 'Arial Black': 'Arial-Black', Calibri: 'Calibri-Bold', Georgia: 'Georgia-Bold',
  'Segoe UI': 'SegoeUI-Bold', Tahoma: 'Tahoma-Bold', 'Times New Roman': 'TimesNewRomanPS-BoldMT',
  'Trebuchet MS': 'TrebuchetMS-Bold', Verdana: 'Verdana-Bold', 'Courier New': 'CourierNewPS-BoldMT',
};
function psFontName(family: string, bold: boolean): string {
  if (bold && PS_FONTS_BOLD[family]) return PS_FONTS_BOLD[family];
  return PS_FONTS[family] ?? family.replace(/\s+/g, '') + (bold ? '-Bold' : '');
}
function hexToRgb(color: string): { r: number; g: number; b: number } | null {
  const m = color.match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}
function renderPsdLayer(o: any, W0: number, H0: number, mult: number): any | null {
  let rect: any;
  try { rect = o.getBoundingRect(); } catch { return null; }
  if (!rect || rect.width <= 0 || rect.height <= 0) return null;
  if (rect.right < 0 || rect.bottom < 0 || rect.left > W0 || rect.top > H0) return null;
  const full = document.createElement('canvas');
  full.width = Math.max(1, Math.ceil(W0 * mult)); full.height = Math.max(1, Math.ceil(H0 * mult));
  const ctx = full.getContext('2d')!;
  ctx.setTransform(mult, 0, 0, mult, 0, 0);
  try { o.render(ctx); } catch { return null; }
  const left = Math.max(0, Math.floor(rect.left * mult));
  const top = Math.max(0, Math.floor(rect.top * mult));
  const right = Math.min(full.width, Math.ceil((rect.left + rect.width) * mult));
  const bottom = Math.min(full.height, Math.ceil((rect.top + rect.height) * mult));
  if (right <= left || bottom <= top) return null;
  const crop = document.createElement('canvas');
  crop.width = right - left; crop.height = bottom - top;
  crop.getContext('2d')!.drawImage(full, left, top, crop.width, crop.height, 0, 0, crop.width, crop.height);
  const layer: any = { name: (o.name || o.type || 'Layer').slice(0, 60), canvas: crop, left, top, hidden: o.visible === false, opacity: o.opacity ?? 1 };
  const isText = o.type === 'textbox' || o.type === 'text' || o.type === 'i-text';
  if (isText && o.text) {
    const fs = (o.fontSize || 24) * mult * (o.scaleY || 1);
    const fill = hexToRgb(typeof o.fill === 'string' ? o.fill : '#141414') ?? { r: 20, g: 20, b: 20 };
    const meas = document.createElement('canvas').getContext('2d')!;
    meas.font = `${o.fontStyle === 'italic' ? 'italic ' : ''}${o.fontWeight === 'bold' ? 'bold ' : ''}${(o.fontSize || 24)}px ${o.fontFamily || 'Arial'}`;
    const firstLine = String(o.text).split('\n')[0];
    const lineW = meas.measureText(firstLine).width * (o.scaleX || 1) * mult;
    const boxW = (o.width || rect.width / mult) * (o.scaleX || 1) * mult;
    const x = o.textAlign === 'center' ? left + (boxW - lineW) / 2 : o.textAlign === 'right' ? left + boxW - lineW : left;
    layer.text = {
      text: o.text,
      transform: [1, 0, 0, 1, x, top + fs * 0.8],
      style: { font: { name: psFontName(o.fontFamily || 'Arial', o.fontWeight === 'bold') }, fontSize: fs, fillColor: fill },
    };
  }
  return layer;
}
export async function exportPSD(canvas: AnyCanvas, title: string) {
  const { writePsd } = await import('ag-psd');
  const W0 = canvas.width || 1080, H0 = canvas.height || 1080;
  const mult = Math.max(1, Math.min(2, Math.floor(8000 / Math.max(W0, H0))));
  const composite: HTMLCanvasElement = canvas.toCanvasElement(mult);
  const objects: any[] = canvas.getObjects().filter((o: any) => o.excludeFromExport !== true);
  const layers: any[] = [];
  for (const o of objects.slice(0, 80)) {
    const layer = renderPsdLayer(o, W0, H0, mult);
    if (layer) layers.push(layer);
  }
  layers.reverse();
  if (!layers.length) { exportRaster(canvas, title, 'png', 2); return; }
  const psd: any = { width: W0 * mult, height: H0 * mult, canvas: composite, children: layers };
  const buffer = writePsd(psd, { noBackground: true, generateThumbnail: false });
  saveBlob(`${slug(title)}.psd`, new Blob([buffer], { type: 'image/vnd.adobe.photoshop' }));
}
