import type { HolidayTemplate } from './holiday';

export type ReviewStatus = 'pending-human-review';
export interface AssetProvenance {
  assetId: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  region: string;
  keywords: string[];
  style: string;
  intendedUse: string[];
  sourceFile: string;
  sourceMethod: string;
  createdAt: string;
  originalityReview: ReviewStatus;
  license: string;
  commercialUse: 'not-cleared';
  sourceFormat: 'SVG';
  editable: 'separate SVG objects; group can be ungrouped in Vekly';
}

const taxonomy: Record<string, { category: string; subcategory: string; region: string; keywords: string[]; use: string[] }> = {
  'harvest-lantern': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['pumpkin', 'autumn', 'jack-o-lantern', 'harvest'], use: ['poster', 'invitation', 'sticker'] },
  'moon-bat': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['moon', 'bat', 'night', 'spooky'], use: ['poster', 'social post', 'sticker'] },
  potion: { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['potion', 'apothecary', 'witch', 'bottle'], use: ['poster', 'packaging', 'sticker'] },
  'winter-bauble': { category: 'Christmas and winter', subcategory: 'Ornament', region: 'International', keywords: ['ornament', 'bauble', 'winter', 'star'], use: ['greeting card', 'packaging', 'social post'] },
  'diwali-diya': { category: 'Diwali', subcategory: 'Festival illustration', region: 'South Asia', keywords: ['diya', 'lamp', 'light', 'celebration'], use: ['greeting card', 'poster', 'social post'] },
  maple: { category: 'Canada Day', subcategory: 'Regional symbol', region: 'Canada', keywords: ['maple leaf', 'Canada', 'leaf'], use: ['poster', 'social post', 'badge'] },
  'new-year': { category: 'New Year', subcategory: 'Celebration', region: 'International', keywords: ['fireworks', 'celebration', 'new year'], use: ['banner', 'social post', 'greeting card'] },
  'spring-lantern': { category: 'Lunar New Year', subcategory: 'Festival illustration', region: 'East Asia', keywords: ['lantern', 'lunar new year', 'spring'], use: ['greeting card', 'poster', 'social post'] },
  'haunted-house': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['haunted house', 'house', 'night'], use: ['poster', 'invitation', 'sticker'] },
  'ghost-lantern': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['ghost', 'lantern', 'halloween'], use: ['poster', 'invitation', 'sticker'] },
  'witch-candle': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['candle', 'witch', 'stars'], use: ['poster', 'invitation', 'sticker'] },
  'web-medallion': { category: 'Halloween', subcategory: 'Decorative element', region: 'International', keywords: ['spider web', 'medallion', 'frame'], use: ['border', 'badge', 'sticker'] },
  'evergreen-wreath': { category: 'Christmas and winter', subcategory: 'Seasonal decoration', region: 'International', keywords: ['evergreen', 'wreath', 'winter'], use: ['greeting card', 'packaging', 'poster'] },
  'graduation-cap': { category: 'Graduation', subcategory: 'Celebration illustration', region: 'International', keywords: ['graduation', 'cap', 'education'], use: ['invitation', 'announcement', 'social post'] },
  'earth-globe': { category: 'Earth Day', subcategory: 'Environmental illustration', region: 'International', keywords: ['earth', 'globe', 'leaf', 'environment'], use: ['campaign poster', 'social post', 'web graphic'] },
  'birthday-cake': { category: 'Birthday', subcategory: 'Celebration illustration', region: 'International', keywords: ['birthday', 'cake', 'candles'], use: ['greeting card', 'invitation', 'sticker'] },
  'valentine-rose': { category: "Valentine's Day", subcategory: 'Floral illustration', region: 'International', keywords: ['valentine', 'rose', 'flower'], use: ['greeting card', 'invitation', 'social post'] },
  'pride-rainbow': { category: 'Pride', subcategory: 'Celebration graphic', region: 'International', keywords: ['pride', 'rainbow', 'community'], use: ['event poster', 'banner', 'social post'] },
  'sale-tag': { category: 'Retail promotion', subcategory: 'Price graphic', region: 'Commercial', keywords: ['sale', 'price tag', 'retail', 'discount'], use: ['promotion', 'price label', 'banner'] },
  'harvest-wheat': { category: 'Autumn harvest', subcategory: 'Seasonal illustration', region: 'International', keywords: ['wheat', 'harvest', 'autumn', 'grain'], use: ['greeting card', 'poster', 'packaging'] },
};

export function buildHolidayAssetRegistry(elements: readonly { id: string; label: string }[]): AssetProvenance[] {
  return elements.map((element) => {
    const details = taxonomy[element.id] ?? { category: 'Seasonal', subcategory: 'Illustration', region: 'Unspecified', keywords: [], use: ['decorative graphic'] };
    return {
      assetId: `VEK-HOL-${element.id.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`,
      name: element.label,
      description: `Independently authored vector artwork: ${element.label}.`,
      category: details.category,
      subcategory: details.subcategory,
      region: details.region,
      keywords: [...new Set([element.label.toLowerCase(), ...details.keywords])],
      style: 'Hand-authored flat vector illustration',
      intendedUse: details.use,
      sourceFile: 'src/lib/holiday.ts',
      sourceMethod: 'Original SVG geometry authored in this repository; no external artwork sources recorded.',
      createdAt: 'Not recorded',
      originalityReview: 'pending-human-review',
      license: 'Project licensing is not established; no license is granted by this metadata record.',
      commercialUse: 'not-cleared',
      sourceFormat: 'SVG',
      editable: 'separate SVG objects; group can be ungrouped in Vekly',
    };
  });
}

function normalizedTree(node: Element, ignorePaint = false): string {
  const attrs = [...node.attributes]
    .filter((a) => a.name !== 'xmlns' && !(ignorePaint && ['fill', 'stroke', 'style', 'opacity'].includes(a.name)))
    .map((a) => [a.name, a.value] as const)
    .sort(([a], [b]) => a.localeCompare(b));
  const attributes = attrs.map(([name, value]) => `${name}=${JSON.stringify(value)}`).join('|');
  const children = [...node.children].map((child) => normalizedTree(child, ignorePaint)).join('');
  const text = [...node.childNodes].filter((child) => child.nodeType === 3).map((child) => child.textContent?.trim() || '').join('');
  return `<${node.localName}|${attributes}>${text}${children}</${node.localName}>`;
}

export interface AssetInspection {
  assetId: string;
  technicalStatus: 'pass' | 'reject';
  reasons: string[];
  originalityStatus: 'unique-in-library' | 'duplicate' | 'near-duplicate' | 'not-checked';
  publishable: false;
  note: string;
}

/** Technical gate only. A pass is not visual, originality, cultural, or legal approval. */
export function inspectHolidayLibrary(
  elements: readonly { id: string; label: string; svg: string }[],
  parser: (source: string) => Document = (source) => new DOMParser().parseFromString(source, 'image/svg+xml'),
): AssetInspection[] {
  const manifest = buildHolidayAssetRegistry(elements);
  const exact = new Map<string, number>();
  const geometry = new Map<string, number>();
  const results: AssetInspection[] = [];

  elements.forEach((asset, index) => {
    const reasons: string[] = [];
    let exactKey = '';
    let geometryKey = '';
    try {
      const doc = parser(asset.svg);
      const root = doc.documentElement;
      if (doc.querySelector('parsererror') || root?.localName !== 'svg') reasons.push('Malformed SVG document');
      if (root?.namespaceURI !== 'http://www.w3.org/2000/svg') reasons.push('Missing SVG namespace');
      const box = (root?.getAttribute('viewBox') || '').trim().split(/[ ,]+/).map(Number);
      if (box.length !== 4 || !box.every(Number.isFinite) || box[2] <= 0 || box[3] <= 0) reasons.push('Invalid or missing viewBox');
      if (!root?.querySelector('path,rect,circle,ellipse,line,polyline,polygon')) reasons.push('No supported vector geometry');
      if (root?.querySelector('script,foreignObject,iframe,object,embed')) reasons.push('Active or embedded non-vector content');
      for (const el of [...(root?.querySelectorAll('*') || [])]) {
        if ([...el.attributes].some((attr) => attr.name.toLowerCase().startsWith('on'))) reasons.push('Event-handler attribute found');
        for (const attr of ['href', 'xlink:href']) {
          const ref = el.getAttribute(attr);
          if (ref && !ref.startsWith('#') && !ref.startsWith('data:image/')) reasons.push('External resource reference found');
        }
      }
      if (root) {
        exactKey = normalizedTree(root);
        geometryKey = normalizedTree(root, true);
      }
    } catch {
      reasons.push('SVG inspection failed');
    }

    let originalityStatus: AssetInspection['originalityStatus'] = 'unique-in-library';
    if (exactKey && exact.has(exactKey)) originalityStatus = 'duplicate';
    else if (geometryKey && geometry.has(geometryKey)) originalityStatus = 'near-duplicate';
    else if (!exactKey || !geometryKey) originalityStatus = 'not-checked';
    if (exactKey) exact.set(exactKey, (exact.get(exactKey) ?? 0) + 1);
    if (geometryKey) geometry.set(geometryKey, (geometry.get(geometryKey) ?? 0) + 1);
    if (originalityStatus === 'duplicate') reasons.push('Exact structural duplicate detected within this batch');
    if (originalityStatus === 'near-duplicate') reasons.push('Same SVG geometry with paint-only differences detected within this batch');

    results.push({
      assetId: manifest[index].assetId,
      technicalStatus: reasons.length ? 'reject' : 'pass',
      reasons,
      originalityStatus,
      publishable: false,
      note: 'Human visual, cultural-context, originality, and licensing approval is still required.',
    });
  });
  return results;
}

export function buildHolidayTemplateRegistry(templates: readonly HolidayTemplate[]) {
  return templates.map((template) => ({
    assetId: `VEK-TPL-${template.id.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`,
    name: template.title,
    description: template.subtitle,
    category: template.event,
    subcategory: template.kind,
    keywords: [template.event.toLowerCase(), template.kind.toLowerCase(), template.title.toLowerCase()],
    style: 'Hand-composed editable template',
    intendedUse: [template.kind.toLowerCase(), 'editable event design'],
    sourceFile: 'src/lib/holiday.ts and src/App.tsx template renderer',
    sourceMethod: 'Original composition and editable text/shapes; template uses vector source components.',
    createdAt: 'Not recorded',
    originalityReview: 'pending-human-review' as const,
    license: 'Project licensing is not established; no license is granted by this metadata record.',
    commercialUse: 'not-cleared' as const,
  }));
}

export function inspectHolidayTemplates(templates: readonly HolidayTemplate[]) {
  const ids = new Set<string>();
  return templates.map((template) => {
    const reasons: string[] = [];
    if (!template.id || ids.has(template.id)) reasons.push('Missing or duplicate template ID');
    ids.add(template.id);
    if (!template.title.trim() || !template.subtitle.trim() || !template.cta.trim()) reasons.push('Missing editable text content');
    if (!/^#[0-9a-f]{6}$/i.test(template.background) || !/^#[0-9a-f]{6}$/i.test(template.ink) || !/^#[0-9a-f]{6}$/i.test(template.accent)) reasons.push('Invalid palette color');
    return { templateId: template.id, technicalStatus: reasons.length ? 'reject' as const : 'pass' as const, reasons, publishable: false as const, note: 'Layout and cultural-context approval require human review.' };
  });
}
