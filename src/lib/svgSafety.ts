const MAX_SVG_CHARS = 10 * 1024 * 1024;
const SAFE_STYLE_PROPERTIES = new Set([
  'fill', 'stroke', 'stroke-width', 'fill-opacity', 'stroke-opacity', 'opacity', 'fill-rule',
  'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset', 'font-family',
  'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'stop-color',
  'stop-opacity', 'color', 'display', 'visibility',
]);
const SAFE_NODES = new Set([
  'svg', 'g', 'defs', 'title', 'desc', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline',
  'polygon', 'text', 'tspan', 'textPath', 'linearGradient', 'radialGradient', 'stop', 'clipPath',
  'mask', 'pattern', 'symbol', 'use', 'image',
]);
const SAFE_DATA_IMAGE = /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=\s]+$/i;

export interface SanitizedSvg {
  svg: string;
  warnings: string[];
}

/** Sanitize untrusted SVG before giving it to Fabric or displaying it in the UI. */
export function sanitizeSvgForImport(source: string, parser: (source: string) => Document = (text) => new DOMParser().parseFromString(text, 'image/svg+xml')): SanitizedSvg {
  if (!source || source.length > MAX_SVG_CHARS) throw new Error('SVG is empty or larger than the 10 MB import limit.');
  if (/<!DOCTYPE|<!ENTITY/i.test(source)) throw new Error('SVG document types and entities are not allowed.');
  const doc = parser(source);
  if (doc.querySelector('parsererror') || doc.documentElement?.localName !== 'svg') throw new Error('The selected file is not valid SVG.');
  if (doc.documentElement.namespaceURI !== 'http://www.w3.org/2000/svg') throw new Error('SVG is missing the standard SVG namespace.');
  if (doc.querySelectorAll('*').length > 20000) throw new Error('SVG has too many elements to import safely.');

  const warnings = new Set<string>();
  for (const el of [...doc.querySelectorAll('*')]) {
    const name = el.localName;
    if (!SAFE_NODES.has(name)) {
      el.remove();
      warnings.add(`Removed unsupported or active element <${name}>`);
      continue;
    }
    for (const attr of [...el.attributes]) {
      const key = attr.name.toLowerCase();
      const value = attr.value.trim();
      if (key.startsWith('on')) {
        el.removeAttribute(attr.name);
        warnings.add('Removed event-handler attributes');
        continue;
      }
      if (key === 'class') {
        el.removeAttribute(attr.name);
        warnings.add('Removed stylesheet class references');
        continue;
      }
      if (key === 'style') {
        const safeRules = value.split(';').map((decl) => {
          const split = decl.indexOf(':');
          if (split < 0) return null;
          const prop = decl.slice(0, split).trim().toLowerCase();
          const val = decl.slice(split + 1).trim();
          if (!SAFE_STYLE_PROPERTIES.has(prop) || /expression\s*\(|javascript:|@import/i.test(val)) return null;
          if (/url\s*\(/i.test(val) && !/^url\(\s*#[^)]+\s*\)$/i.test(val)) return null;
          return `${prop}:${val}`;
        }).filter(Boolean);
        if (safeRules.length !== value.split(';').filter((x) => x.trim()).length) warnings.add('Removed unsafe or unsupported inline style declarations');
        if (safeRules.length) el.setAttribute('style', safeRules.join(';'));
        else el.removeAttribute('style');
        continue;
      }
      if (key === 'href' || key === 'xlink:href') {
        const isFragment = value.startsWith('#');
        const isSafeImage = name === 'image' && SAFE_DATA_IMAGE.test(value);
        if (!isFragment && !isSafeImage) {
          el.removeAttribute(attr.name);
          warnings.add('Removed external or unsupported resource references');
        }
        continue;
      }
      if (/url\s*\(/i.test(value) && !/^url\(\s*#[^)]+\s*\)$/i.test(value)) {
        el.removeAttribute(attr.name);
        warnings.add('Removed external paint/resource references');
      } else if (/javascript:|data:text\/html/i.test(value)) {
        el.removeAttribute(attr.name);
        warnings.add('Removed unsafe URL values');
      }
    }
  }
  const geometry = doc.documentElement.querySelector('path,rect,circle,ellipse,line,polyline,polygon,text');
  if (!geometry) throw new Error('SVG has no importable vector geometry.');
  return { svg: new XMLSerializer().serializeToString(doc.documentElement), warnings: [...warnings] };
}

export function svgDataUrlToText(dataUrl: string): string {
  const comma = dataUrl.indexOf(',');
  if (comma < 0 || !/^data:image\/svg\+xml(?:;|,)/i.test(dataUrl)) throw new Error('Not an SVG data URL.');
  const header = dataUrl.slice(0, comma);
  const payload = dataUrl.slice(comma + 1);
  if (header.toLowerCase().includes(';base64')) {
    const binary = atob(payload);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }
  return decodeURIComponent(payload);
}

export function svgTextToDataUrl(svgText: string): string {
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
}
