/**
 * Browsable, deterministic element library.
 *
 * Every entry is generated from an index, so nothing is stored: the library
 * addresses millions of distinct parametrically drawn vectors while shipping no
 * artwork payload and never fetching a texture.
 * The index space is split into contiguous blocks per family: block `f` starts
 * at `f * PER_FAMILY`, and the seed inside a block drives the parametric
 * generator in `catalog.ts`. Browsing a family therefore never repeats a shape
 * and never touches the network.
 */
import { GENERATED_FAMILIES, getFamilyElement } from './catalog';

/** Seeds per family block. 57 families × 36,864 = 2,101,248 elements. */
export const PER_FAMILY = 36864;
export const ELEMENT_LIBRARY_SIZE = GENERATED_FAMILIES.length * PER_FAMILY;

export interface LibraryFamily {
  /** Stable id used in state and URLs. */
  id: string;
  /** Generator family name. */
  name: string;
  /** Human label, e.g. "Rainbow Bands". */
  label: string;
  count: number;
  start: number;
}

const humanize = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').replace(/([A-Z])([A-Z][a-z])/g, '$1 $2');

export const LIBRARY_FAMILIES: LibraryFamily[] = GENERATED_FAMILIES.map((name, i) => ({
  id: `f${i}`,
  name,
  label: humanize(name),
  count: PER_FAMILY,
  start: i * PER_FAMILY,
}));

export interface LibraryElement {
  id: string;
  /** Short display name, used for tooltips and layer names. */
  label: string;
  svg: string;
  family: string;
  familyLabel: string;
  index: number;
}

const cleaned = new Map<string, string>();

function svgFor(family: string, seed: number): string {
  const key = `${family}:${seed}`;
  const hit = cleaned.get(key);
  if (hit) return hit;
  const element = getFamilyElement(family, seed);
  const svg = element.svg;
  if (cleaned.size > 900) cleaned.clear();
  cleaned.set(key, svg);
  return svg;
}

/** Element at a flat library index (0 … ELEMENT_LIBRARY_SIZE - 1). */
export function elementAt(index: number): LibraryElement {
  const i = ((index % ELEMENT_LIBRARY_SIZE) + ELEMENT_LIBRARY_SIZE) % ELEMENT_LIBRARY_SIZE;
  const fam = LIBRARY_FAMILIES[Math.floor(i / PER_FAMILY)];
  const seed = i % PER_FAMILY;
  return {
    id: `lib-${fam.id}-${seed}`,
    label: `${fam.label} ${String(seed + 1).padStart(5, '0')}`,
    svg: svgFor(fam.name, seed),
    family: fam.name,
    familyLabel: fam.label,
    index: i,
  };
}

export function elementAtInFamily(familyId: string, offset: number): LibraryElement {
  const fam = LIBRARY_FAMILIES.find((f) => f.id === familyId) ?? LIBRARY_FAMILIES[0];
  return elementAt(fam.start + (((offset % PER_FAMILY) + PER_FAMILY) % PER_FAMILY));
}

/** A page of elements from one family block. */
export function libraryPage(familyId: string, offset: number, limit: number): LibraryElement[] {
  const out: LibraryElement[] = [];
  for (let i = 0; i < limit; i++) out.push(elementAtInFamily(familyId, offset + i));
  return out;
}

export interface LibraryHit extends LibraryElement {
  score: number;
}

/**
 * Search the whole library by family name and index, e.g. "sunburst",
 * "bauhaus 42" or "grid 0071". Only the matching blocks are materialised, so a
 * query never builds the full library.
 */
export function searchLibrary(query: string, limit = 240): LibraryHit[] {
  const tokens = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!tokens.length) return [];
  const words = tokens.filter((t) => !/^\d+$/.test(t));
  const numbers = tokens.filter((t) => /^\d+$/.test(t));
  const hits: LibraryHit[] = [];
  for (const fam of LIBRARY_FAMILIES) {
    const haystack = fam.label.toLowerCase();
    if (words.length && !words.every((w) => haystack.includes(w))) continue;
    // Number tokens narrow to seeds that contain those digits (1-based labels).
    const seeds: number[] = [];
    if (!numbers.length) {
      for (let s = 0; s < Math.min(PER_FAMILY, limit); s++) seeds.push(s);
    } else {
      for (let s = 0; s < PER_FAMILY && seeds.length < limit; s++) {
        const num = String(s + 1).padStart(5, '0');
        if (numbers.every((n) => num.includes(n))) seeds.push(s);
      }
    }
    for (const seed of seeds) {
      if (hits.length >= limit) break;
      const index = fam.start + seed;
      hits.push({ ...elementAt(index), score: words.length ? 100 - fam.label.length : 50 });
    }
    if (hits.length >= limit) break;
  }
  return hits;
}

/** Count of elements whose family matches a free-text query. */
export function countLibraryMatches(query: string): number {
  const tokens = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter((t) => t && !/^\d+$/.test(t));
  if (!tokens.length) return ELEMENT_LIBRARY_SIZE;
  return LIBRARY_FAMILIES.filter((f) => tokens.every((t) => f.label.toLowerCase().includes(t))).reduce((sum, f) => sum + f.count, 0);
}
