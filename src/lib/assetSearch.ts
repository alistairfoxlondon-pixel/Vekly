import {
  CATEGORIES, GENERATED_FAMILIES, HALLOWEEN_FAMILIES, MOTIFS, PALETTE_COUNT,
  assetSvg, getAsset, getFamilyElement, getHalloweenFamilyElement,
  type AssetSpec,
} from './catalog';
import { HOLIDAY_ELEMENTS } from './holiday';
import { buildHolidayAssetRegistry } from './assetQuality';

export interface ElementSearchResult {
  id: string;
  label: string;
  svg: string;
  kind: 'Holiday source' | 'Motif' | 'Illustration family' | 'Category';
  category: string;
  keywords: string[];
  score: number;
}

function words(value: string): string[] {
  return value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}
function scoreText(queryTokens: string[], fields: string[]): number | null {
  if (!queryTokens.length) return null;
  const normalized = fields.map((field) => words(field));
  const all = normalized.flat();
  let score = 0;
  for (const queryToken of queryTokens) {
    const match = all.find((candidate) => candidate === queryToken || (queryToken.length >= 3 && candidate.startsWith(queryToken)));
    if (!match) return null;
    score += match === queryToken ? 2 : 1;
    if (normalized[0]?.some((word) => word === queryToken)) score += 12;
    else if (normalized[0]?.some((word) => queryToken.length >= 3 && word.startsWith(queryToken))) score += 6;
    else if (normalized[1]?.some((word) => word === queryToken || (queryToken.length >= 3 && word.startsWith(queryToken)))) score += 4;
  }
  const phrase = words(queryTokens.join(' ')).join(' ');
  const primary = words(fields[0] || '').join(' ');
  if (phrase && primary.includes(phrase)) score += 10;
  return score;
}

/** Search source assets and named catalog families. Every token must match metadata or name. */
export function searchElementCatalog(query: string, maxResults = 240): ElementSearchResult[] {
  const tokens = words(query);
  if (!tokens.length) return [];
  const results: ElementSearchResult[] = [];
  const ids = new Set<string>();
  const add = (item: ElementSearchResult | null) => {
    if (item && !ids.has(item.id)) { ids.add(item.id); results.push(item); }
  };

  const provenance = buildHolidayAssetRegistry(HOLIDAY_ELEMENTS);
  HOLIDAY_ELEMENTS.forEach((asset, index) => {
    const record = provenance[index];
    const score = scoreText(tokens, [asset.label, record.category, record.subcategory, record.region, ...record.keywords]);
    if (score !== null) add({ id: asset.id, label: asset.label, svg: asset.svg, kind: 'Holiday source', category: record.category, keywords: record.keywords, score: score + 20 });
  });

  for (const motif of MOTIFS) {
    const score = scoreText(tokens, [motif.label, motif.id, 'vector motif']);
    if (score === null) continue;
    const spec: AssetSpec = { id: `search-${motif.id}`, categoryIndex: 0, motifId: motif.id, label: motif.label, paletteIndex: (motif.id.length * 37) % PALETTE_COUNT, mode: 'filled', rotation: 0, cluster: false };
    add({ id: spec.id, label: motif.label, svg: assetSvg(spec), kind: 'Motif', category: 'Vector motif', keywords: [motif.id], score: score + 4 });
  }

  for (const family of HALLOWEEN_FAMILIES) {
    const score = scoreText(tokens, [family, 'Halloween', 'spooky seasonal illustration']);
    if (score === null) continue;
    const asset = getHalloweenFamilyElement(family, 0);
    add({ id: asset.id, label: family.replace(/([a-z])([A-Z])/g, '$1 $2'), svg: asset.svg, kind: 'Illustration family', category: 'Halloween', keywords: ['halloween', 'spooky'], score: score + 3 });
  }
  for (const family of GENERATED_FAMILIES) {
    const score = scoreText(tokens, [family, 'vector illustration family']);
    if (score === null) continue;
    const asset = getFamilyElement(family, 0);
    add({ id: asset.id, label: family.replace(/([a-z])([A-Z])/g, '$1 $2'), svg: asset.svg, kind: 'Illustration family', category: 'Illustration', keywords: [], score });
  }

  const categoryMatches: { category: typeof CATEGORIES[number]; score: number }[] = [];
  for (const category of CATEGORIES) {
    const score = scoreText(tokens, [category.name, category.topic, category.type, category.style]);
    if (score !== null) categoryMatches.push({ category, score });
  }
  categoryMatches.sort((a, b) => b.score - a.score || a.category.name.localeCompare(b.category.name));
  for (const { category, score } of categoryMatches.slice(0, maxResults)) {
    const spec = getAsset(category.index, 0);
    add({ id: `category-${category.index}-${spec.id}`, label: category.name, svg: assetSvg(spec), kind: 'Category', category: `${category.topic} · ${category.type}`, keywords: [category.style], score: score - 1 });
  }

  return results.sort((a, b) => b.score - a.score || a.label.localeCompare(b.label) || a.id.localeCompare(b.id)).slice(0, maxResults);
}
