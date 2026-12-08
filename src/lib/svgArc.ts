/**
 * Convert SVG elliptical arc commands to cubic Béziers.
 *
 * Fabric's SVG path parser silently flattens some `A` commands (large-arc=1,
 * sweep=0 combinations) into a retraced line, which made whole illustrations
 * disappear. Normalising arcs here keeps every motif geometrically faithful
 * before it reaches the canvas.
 */

const TAU = Math.PI * 2;

function tokenize(d: string): string[] {
  return d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)(?:[eE][-+]?\d+)?/g) ?? [];
}

function arcToCubics(x1: number, y1: number, rx: number, ry: number, angle: number, largeArc: number, sweep: number, x2: number, y2: number): string[] {
  if (rx === 0 || ry === 0) return [`L ${x2} ${y2}`];
  const phi = (angle * Math.PI) / 180;
  const cosPhi = Math.cos(phi);
  const sinPhi = Math.sin(phi);
  const dx2 = (x1 - x2) / 2;
  const dy2 = (y1 - y2) / 2;
  const x1p = cosPhi * dx2 + sinPhi * dy2;
  const y1p = -sinPhi * dx2 + cosPhi * dy2;
  const rx2 = rx * rx;
  const ry2 = ry * ry;
  const lambda = (x1p * x1p) / rx2 + (y1p * y1p) / ry2;
  if (lambda > 1) {
    const s = Math.sqrt(lambda);
    rx *= s;
    ry *= s;
  }
  const num = rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p;
  const den = rx * rx * y1p * y1p + ry * ry * x1p * x1p;
  const coef = Math.sqrt(Math.max(0, num / den)) * (largeArc === sweep ? -1 : 1);
  const cxp = (coef * rx * y1p) / ry;
  const cyp = (-coef * ry * x1p) / rx;
  const cx = cosPhi * cxp - sinPhi * cyp + (x1 + x2) / 2;
  const cy = sinPhi * cxp + cosPhi * cyp + (y1 + y2) / 2;
  const vectorAngle = (ux: number, uy: number, vx: number, vy: number) => {
    const dot = ux * vx + uy * vy;
    const len = Math.sqrt((ux * ux + uy * uy) * (vx * vx + vy * vy));
    const sign = ux * vy - uy * vx < 0 ? -1 : 1;
    return sign * Math.acos(Math.min(1, Math.max(-1, len === 0 ? 1 : dot / len)));
  };
  const startAngle = vectorAngle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
  let deltaAngle = vectorAngle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
  if (sweep === 0 && deltaAngle > 0) deltaAngle -= TAU;
  else if (sweep === 1 && deltaAngle < 0) deltaAngle += TAU;

  const segments = Math.max(1, Math.ceil(Math.abs(deltaAngle) / (Math.PI / 2)));
  const step = deltaAngle / segments;
  const k = (4 / 3) * Math.tan(step / 4);

  const out: string[] = [];
  const pointAt = (theta: number) => ({
    x: cx + rx * Math.cos(theta) * cosPhi - ry * Math.sin(theta) * sinPhi,
    y: cy + rx * Math.cos(theta) * sinPhi + ry * Math.sin(theta) * cosPhi,
  });
  const derivativeAt = (theta: number) => ({
    x: -rx * Math.sin(theta) * cosPhi - ry * Math.cos(theta) * sinPhi,
    y: -rx * Math.sin(theta) * sinPhi + ry * Math.cos(theta) * cosPhi,
  });
  for (let i = 0; i < segments; i += 1) {
    const start = startAngle + i * step;
    const end = start + step;
    const p0 = pointAt(start);
    const p3 = i === segments - 1 ? { x: x2, y: y2 } : pointAt(end);
    const d0 = derivativeAt(start);
    const d1 = derivativeAt(end);
    const c1 = { x: p0.x + k * d0.x, y: p0.y + k * d0.y };
    const c2 = { x: p3.x - k * d1.x, y: p3.y - k * d1.y };
    out.push(`C ${+c1.x.toFixed(4)} ${+c1.y.toFixed(4)} ${+c2.x.toFixed(4)} ${+c2.y.toFixed(4)} ${+p3.x.toFixed(4)} ${+p3.y.toFixed(4)}`);
  }
  return out;
}

function convertPath(d: string): string {
  const tokens = tokenize(d);
  const out: string[] = [];
  let i = 0;
  let cx = 0;
  let cy = 0;
  let startX = 0;
  let startY = 0;
  let command = '';
  const num = () => Number(tokens[i++]);
  while (i < tokens.length) {
    if (/[a-zA-Z]/.test(tokens[i])) { command = tokens[i++]; }
    const rel = command === command.toLowerCase();
    switch (command.toUpperCase()) {
      case 'M': {
        const x = num(); const y = num();
        cx = rel ? cx + x : x; cy = rel ? cy + y : y;
        startX = cx; startY = cy;
        out.push(`M ${cx} ${cy}`);
        command = rel ? 'l' : 'L';
        break;
      }
      case 'L': { const x = num(); const y = num(); cx = rel ? cx + x : x; cy = rel ? cy + y : y; out.push(`L ${cx} ${cy}`); break; }
      case 'H': { const x = num(); cx = rel ? cx + x : x; out.push(`L ${cx} ${cy}`); break; }
      case 'V': { const y = num(); cy = rel ? cy + y : y; out.push(`L ${cx} ${cy}`); break; }
      case 'C': {
        const x1 = num(); const y1 = num(); const x2 = num(); const y2 = num(); const x = num(); const y = num();
        const ox = rel ? cx : 0; const oy = rel ? cy : 0;
        out.push(`C ${x1 + ox} ${y1 + oy} ${x2 + ox} ${y2 + oy} ${x + ox} ${y + oy}`);
        cx = x + ox; cy = y + oy;
        break;
      }
      case 'S': {
        const x2 = num(); const y2 = num(); const x = num(); const y = num();
        const ox = rel ? cx : 0; const oy = rel ? cy : 0;
        out.push(`C ${cx} ${cy} ${x2 + ox} ${y2 + oy} ${x + ox} ${y + oy}`);
        cx = x + ox; cy = y + oy;
        break;
      }
      case 'Q': {
        const x1 = num(); const y1 = num(); const x = num(); const y = num();
        const ox = rel ? cx : 0; const oy = rel ? cy : 0;
        out.push(`Q ${x1 + ox} ${y1 + oy} ${x + ox} ${y + oy}`);
        cx = x + ox; cy = y + oy;
        break;
      }
      case 'T': {
        const x = num(); const y = num();
        const ox = rel ? cx : 0; const oy = rel ? cy : 0;
        out.push(`Q ${cx} ${cy} ${x + ox} ${y + oy}`);
        cx = x + ox; cy = y + oy;
        break;
      }
      case 'A': {
        const rx = num(); const ry = num(); const rotation = num(); const large = num(); const sweep = num(); const x = num(); const y = num();
        const ox = rel ? cx : 0; const oy = rel ? cy : 0;
        const segments = arcToCubics(cx, cy, Math.abs(rx), Math.abs(ry), rotation, large ? 1 : 0, sweep ? 1 : 0, x + ox, y + oy);
        out.push(...segments);
        cx = x + ox; cy = y + oy;
        break;
      }
      case 'Z': { out.push('Z'); cx = startX; cy = startY; break; }
      default: {
        // Unknown token: skip one number to avoid an infinite loop.
        i += 1;
        break;
      }
    }
  }
  return out.join(' ');
}

/** Rewrite every `d` attribute so no elliptical arc reaches Fabric's parser. */
export function arcsToCubic(svg: string): string {
  if (!/d\s*=\s*"[^"]*[Aa][^"]*"/.test(svg)) return svg;
  return svg.replace(/\sd\s*=\s*"([^"]*)"/g, (match, d: string) => ` d="${convertPath(d)}"`);
}
