/**
 * Scene → SVG string.
 *
 * Used for template thumbnails and as a dependency-free fallback if the
 * Fabric preview canvas cannot run. Text is wrapped with a conservative glyph
 * estimate, so the markup is always complete and self-contained.
 */
import type { Scene, SceneNode } from './compose';
import { motifSvg } from '../catalog';
import { HOLIDAY_ELEMENTS } from '../holiday';
import { frameForArchetype, pageFrameSvg } from '../vector/pageFrame';

const escapeXml = (value: string) => value
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

/** Approximate advance width of one character, in em units. */
function charWidth(ch: string): number {
  if (ch === ' ') return 0.29;
  if ('il.,:;\'"!|'.includes(ch)) return 0.28;
  if ('mwMW@'.includes(ch)) return 0.9;
  if (ch >= 'A' && ch <= 'Z') return 0.72;
  if (ch >= '0' && ch <= '9') return 0.58;
  if ('-–—/()[]'.includes(ch)) return 0.36;
  return 0.56;
}

/** Conservative safety margin: the estimate must never be narrower than a
 *  typical webfont, or wrapping disagrees with the Fabric render. */
const SAFETY = 1.05;

export function estimateWidth(text: string, fontSize: number, charSpacing = 0): number {
  let width = 0;
  for (const ch of text) width += charWidth(ch) * fontSize + (charSpacing / 1000) * fontSize;
  return width;
}

export function wrapLines(text: string, maxWidth: number, fontSize: number, charSpacing = 0): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && estimateWidth(candidate, fontSize, charSpacing) * SAFETY > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
  }
  return lines.filter((line, index) => line.length > 0 || index === 0);
}

export function sceneToSvg(scene: Scene): string {
  const parts: string[] = [];
  parts.push(`<rect x="0" y="0" width="${scene.width}" height="${scene.height}" fill="${scene.background}"/>`);
  const frame = pageFrameSvg(scene.width, scene.height, {
    ink: scene.palette.ink, accent: scene.palette.accent, bg: scene.palette.bg,
  }, frameForArchetype(scene.archetype));
  if (frame) parts.push(frame.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, ''));
  for (const node of scene.nodes) {
    if (node.t === 'rect') {
      const rx = node.rx ? ` rx="${node.rx}"` : '';
      const stroke = node.stroke && node.strokeWidth ? ` stroke="${node.stroke}" stroke-width="${node.strokeWidth}"` : '';
      parts.push(`<rect x="${node.x}" y="${node.y}" width="${node.w}" height="${node.h}"${rx} fill="${node.fill}" opacity="${node.opacity ?? 1}"${stroke}/>`);
    } else if (node.t === 'circle') {
      const stroke = node.stroke && node.strokeWidth ? ` stroke="${node.stroke}" stroke-width="${node.strokeWidth}"` : '';
      parts.push(`<circle cx="${node.cx}" cy="${node.cy}" r="${node.r}" fill="${node.fill}" opacity="${node.opacity ?? 1}"${stroke}/>`);
    } else if (node.t === 'line') {
      const dash = node.dash ? ` stroke-dasharray="${node.dash.join(' ')}"` : '';
      parts.push(`<line x1="${node.x1}" y1="${node.y1}" x2="${node.x2}" y2="${node.y2}" stroke="${node.stroke}" stroke-width="${node.strokeWidth}" stroke-linecap="round" opacity="${node.opacity ?? 1}"${dash}/>`);
    } else if (node.t === 'motif') {
      parts.push(motifNode(node));
    }
  }
  // Text paints above the scenery, exactly like the editor.
  for (const node of scene.nodes) {
    if (node.t !== 'text') continue;
    parts.push(textNode(node));
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${scene.width} ${scene.height}" width="${scene.width}" height="${scene.height}">${parts.join('')}</svg>`;
}

function textNode(node: Extract<SceneNode, { t: 'text' }>): string {
  const lines = wrapLines(node.text, node.w, node.size, node.charSpacing ?? 0);
  const anchor = node.align === 'center' ? 'middle' : node.align === 'right' ? 'end' : 'start';
  const x = node.align === 'center' ? node.x + node.w / 2 : node.align === 'right' ? node.x + node.w : node.x;
  const lineHeight = node.size * node.lineHeight;
  const first = node.y + node.size * 0.82;
  const tspans = lines.map((line, index) => `<tspan x="${x}" y="${first + index * lineHeight}">${escapeXml(line)}</tspan>`).join('');
  return `<text font-family="${escapeXml(node.family)}, sans-serif" font-size="${node.size}" font-weight="${node.weight === 'bold' ? 700 : 400}" fill="${node.color}" text-anchor="${anchor}" opacity="${node.opacity ?? 1}"${node.charSpacing ? ` letter-spacing="${(node.charSpacing / 1000) * node.size}"` : ''}>${tspans}</text>`;
}

const HOLIDAY_BY_ID = new Map(HOLIDAY_ELEMENTS.map((item) => [item.id, item.svg]));

/** Inline motif geometry, scaled from its source viewBox into the scene box. */
function motifNode(node: Extract<SceneNode, { t: 'motif' }>): string {
  const holiday = HOLIDAY_BY_ID.get(node.motifId);
  const size = node.size;
  const x = node.cx - size / 2;
  const y = node.cy - size / 2;
  const opacity = node.opacity ?? 1;
  if (holiday) {
    const body = holiday.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    const scale = size / 200;
    return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">${body}</g>`;
  }
  const body = motifSvg(node.motifId, node.a, node.b, node.mode)
    .replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  const scale = size / 100;
  return `<g transform="translate(${x} ${y}) scale(${scale})" opacity="${opacity}">${body}</g>`;
}
