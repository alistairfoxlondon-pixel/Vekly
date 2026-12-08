import { ensureContrast, mix, readableInk } from './color';
import { mulberry32, hashSeed } from './rng';

export type Mood = 'festive' | 'warm' | 'cool' | 'dark' | 'luxe' | 'fresh' | 'bold' | 'soft' | 'earthy' | 'editorial';

export interface DesignPalette {
  name: string;
  mood: Mood[];
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  accent: string;
  accentInk: string;
  pop: string;
}

/**
 * Hand-picked, contrast-checked colour stories. Each entry is a complete
 * design system rather than a set of swatches: background, surface, text,
 * muted text, accent and a secondary "pop" for illustration detail.
 */
export const DESIGN_PALETTES: DesignPalette[] = [
  { name: 'Midnight Amber', mood: ['dark', 'luxe', 'festive'], bg: '#16121B', surface: '#241C2E', ink: '#F6ECDB', muted: '#C9B79A', accent: '#E0A94F', accentInk: '#1A1206', pop: '#8C6BB1' },
  { name: 'Pumpkin Noir', mood: ['dark', 'festive', 'bold'], bg: '#1B1420', surface: '#2A1D2E', ink: '#FBEDD9', muted: '#D2B39B', accent: '#F0762B', accentInk: '#1A0C02', pop: '#7C3AED' },
  { name: 'Cream Atelier', mood: ['soft', 'editorial', 'warm'], bg: '#F6EFE3', surface: '#EADFCB', ink: '#2B2018', muted: '#6E5B49', accent: '#B4552D', accentInk: '#FFF7EE', pop: '#2F6B5B' },
  { name: 'Sage Studio', mood: ['fresh', 'soft', 'earthy'], bg: '#F1F3EA', surface: '#DDE4D0', ink: '#22301F', muted: '#5A6A54', accent: '#3F6B4A', accentInk: '#F6FBF2', pop: '#C08B3E' },
  { name: 'Terracotta Sun', mood: ['warm', 'earthy', 'bold'], bg: '#FBEFE4', surface: '#F2D6C0', ink: '#38211A', muted: '#7C5647', accent: '#C65B36', accentInk: '#FFF6F0', pop: '#2C6E7F' },
  { name: 'Ocean Ledger', mood: ['cool', 'editorial', 'fresh'], bg: '#F0F6FA', surface: '#D7E7F1', ink: '#102A3A', muted: '#48657A', accent: '#0E6E8C', accentInk: '#F2FAFF', pop: '#E8A33D' },
  { name: 'Ink & Vermilion', mood: ['editorial', 'bold', 'luxe'], bg: '#111318', surface: '#1D2129', ink: '#F4F2ED', muted: '#A8ADB8', accent: '#D8412F', accentInk: '#FFF6F2', pop: '#E6C15A' },
  { name: 'Blush Ceremony', mood: ['soft', 'warm', 'luxe'], bg: '#FBF1F1', surface: '#F2DCDC', ink: '#3B2228', muted: '#7D5A62', accent: '#A64B62', accentInk: '#FFF7F8', pop: '#C9A227' },
  { name: 'Deep Forest', mood: ['dark', 'earthy', 'fresh'], bg: '#12211C', surface: '#1D3129', ink: '#EDF3E6', muted: '#AFC3AF', accent: '#D8B25E', accentInk: '#1A1604', pop: '#4F8A6B' },
  { name: 'Cobalt Pop', mood: ['bold', 'cool', 'festive'], bg: '#F2F5FF', surface: '#DDE5FF', ink: '#101A3A', muted: '#4A5580', accent: '#2547D0', accentInk: '#F5F7FF', pop: '#FF6B35' },
  { name: 'Candy Market', mood: ['festive', 'bold', 'soft'], bg: '#FFF4F7', surface: '#FFDCE7', ink: '#3A1230', muted: '#7B4A69', accent: '#E0347B', accentInk: '#FFF4F8', pop: '#3BB3A8' },
  { name: 'Golden Hour', mood: ['warm', 'luxe', 'festive'], bg: '#FDF4E3', surface: '#F6E3C1', ink: '#3A2713', muted: '#7A5F3A', accent: '#C78517', accentInk: '#FFF9EC', pop: '#2C5B54' },
  { name: 'Plum Theatre', mood: ['dark', 'luxe', 'editorial'], bg: '#1A1024', surface: '#2A1838', ink: '#F7EEF7', muted: '#C1A8C9', accent: '#D9A441', accentInk: '#1B1204', pop: '#E2507C' },
  { name: 'Mint Ledger', mood: ['fresh', 'cool', 'editorial'], bg: '#EEF8F4', surface: '#D4EDE3', ink: '#0F2E27', muted: '#446A60', accent: '#137A63', accentInk: '#F1FCF7', pop: '#E1633B' },
  { name: 'Rust Belt', mood: ['earthy', 'bold', 'warm'], bg: '#F7EDE4', surface: '#E7D3C3', ink: '#31211A', muted: '#755A49', accent: '#8C3B1E', accentInk: '#FFF5EF', pop: '#4F6F52' },
  { name: 'Arctic Report', mood: ['cool', 'editorial', 'soft'], bg: '#FFFFFF', surface: '#EFF3F7', ink: '#12202E', muted: '#5A6E80', accent: '#1F6FEB', accentInk: '#FFFFFF', pop: '#0FA3A3' },
  { name: 'Noir Mono', mood: ['editorial', 'luxe', 'bold'], bg: '#0E0E10', surface: '#1C1C20', ink: '#FAFAF7', muted: '#A1A1A8', accent: '#F4F4F0', accentInk: '#0E0E10', pop: '#C9A227' },
  { name: 'Spring Fête', mood: ['festive', 'fresh', 'soft'], bg: '#F3FAEA', surface: '#DFF0CA', ink: '#1E3413', muted: '#5A7345', accent: '#5D9B26', accentInk: '#F7FFEF', pop: '#E2769E' },
  { name: 'Desert Clay', mood: ['earthy', 'warm', 'editorial'], bg: '#F8F1E7', surface: '#E9DAC6', ink: '#33251A', muted: '#7A6450', accent: '#B4643A', accentInk: '#FFF8F2', pop: '#3E6A6B' },
  { name: 'Neon Arcade', mood: ['bold', 'festive', 'dark'], bg: '#0C0A1A', surface: '#171331', ink: '#F3EEFF', muted: '#A79BD6', accent: '#39E6C3', accentInk: '#04150F', pop: '#FE4A8B' },
  { name: 'Lilac Letterpress', mood: ['soft', 'editorial', 'luxe'], bg: '#F6F1FA', surface: '#E6DCF2', ink: '#2B1C3B', muted: '#64507C', accent: '#6B3FA0', accentInk: '#FBF7FF', pop: '#C9822F' },
  { name: 'Harvest Table', mood: ['warm', 'earthy', 'festive'], bg: '#FBF2E4', surface: '#F0DDBF', ink: '#33240F', muted: '#7A5C33', accent: '#A7631B', accentInk: '#FFF8EC', pop: '#5B6E2F' },
  { name: 'Winter Market', mood: ['festive', 'dark', 'earthy'], bg: '#132521', surface: '#1E3830', ink: '#F3EBDD', muted: '#B9CDBC', accent: '#D6AE63', accentInk: '#171204', pop: '#9C3B3B' },
  { name: 'Rosewood Fair', mood: ['warm', 'soft', 'festive'], bg: '#FDF1EC', surface: '#F5DACE', ink: '#3A201B', muted: '#82564A', accent: '#B23A48', accentInk: '#FFF6F4', pop: '#2F6B62' },
  { name: 'Electric Violet', mood: ['bold', 'cool', 'festive'], bg: '#120A26', surface: '#221244', ink: '#F5EDFF', muted: '#AE9AD6', accent: '#A46BFF', accentInk: '#150A2A', pop: '#FFC24A' },
  { name: 'Butter & Ink', mood: ['warm', 'editorial', 'soft'], bg: '#FFFBEF', surface: '#F7ECC8', ink: '#26201A', muted: '#6E6250', accent: '#3A3226', accentInk: '#FFF8E7', pop: '#D9A441' },
  { name: 'Sea Glass', mood: ['cool', 'soft', 'fresh'], bg: '#F2F9F8', surface: '#D9EDEA', ink: '#14302E', muted: '#4C6D69', accent: '#2F7F79', accentInk: '#F3FBF9', pop: '#E7A04A' },
  { name: 'Brick Lane', mood: ['earthy', 'bold', 'editorial'], bg: '#F6F1EB', surface: '#E4DAD0', ink: '#241F1C', muted: '#6B625A', accent: '#B03A2E', accentInk: '#FFF6F4', pop: '#1F4E79' },
  { name: 'Peach Soda', mood: ['soft', 'warm', 'festive'], bg: '#FFF6F0', surface: '#FFE1D1', ink: '#3A241C', muted: '#805F52', accent: '#E9693E', accentInk: '#FFF9F5', pop: '#3E8E7E' },
  { name: 'Ultramarine', mood: ['cool', 'bold', 'editorial'], bg: '#0F1533', surface: '#1B2450', ink: '#EFF2FF', muted: '#A5AFD8', accent: '#F0B429', accentInk: '#161003', pop: '#46C6E0' },
  { name: 'Olive Press', mood: ['earthy', 'fresh', 'editorial'], bg: '#F5F5EC', surface: '#E4E4CD', ink: '#2A2C1A', muted: '#62664A', accent: '#6C7A2E', accentInk: '#FAFCEE', pop: '#B4593A' },
  { name: 'Cherry Soda', mood: ['festive', 'bold', 'warm'], bg: '#FFF3F0', surface: '#FFDCD4', ink: '#3B1512', muted: '#7E4A42', accent: '#D42B32', accentInk: '#FFF6F5', pop: '#1F7A8C' },
  { name: 'Studio White', mood: ['editorial', 'soft', 'fresh'], bg: '#FFFFFF', surface: '#F2F2EF', ink: '#17181A', muted: '#5E6166', accent: '#17181A', accentInk: '#FFFFFF', pop: '#D9534F' },
  { name: 'Dusk Lavender', mood: ['soft', 'cool', 'luxe'], bg: '#1E1B2E', surface: '#2C2842', ink: '#F4F1FB', muted: '#B4ADD1', accent: '#CDB6FF', accentInk: '#1B1430', pop: '#E9A06B' },
  { name: 'Copper Kettle', mood: ['warm', 'earthy', 'luxe'], bg: '#F9F1E7', surface: '#EDDAC6', ink: '#2E211A', muted: '#7A6151', accent: '#A85C2B', accentInk: '#FFF9F3', pop: '#3A6B5C' },
  { name: 'Festival Bloom', mood: ['festive', 'bold', 'fresh'], bg: '#FFF8E9', surface: '#FFE9BF', ink: '#2C1F0C', muted: '#7A6435', accent: '#D2492B', accentInk: '#FFF7F1', pop: '#2F7D71' },
  { name: 'Moonlit Coral', mood: ['dark', 'soft', 'festive'], bg: '#1A1A26', surface: '#282838', ink: '#F7F3EE', muted: '#BFB6AF', accent: '#FF8C7A', accentInk: '#25100C', pop: '#7ED6C1' },
  { name: 'Paper Kraft', mood: ['earthy', 'editorial', 'warm'], bg: '#EFE6D8', surface: '#DFD2BE', ink: '#2B231B', muted: '#6E5E4C', accent: '#5A4632', accentInk: '#FBF4E9', pop: '#A8432F' },
  { name: 'Aqua Vitae', mood: ['fresh', 'cool', 'bold'], bg: '#0B2A33', surface: '#124250', ink: '#EDF9FB', muted: '#A3C9D1', accent: '#54E0C7', accentInk: '#04211B', pop: '#F2A65A' },
  { name: 'Saffron Silk', mood: ['luxe', 'warm', 'festive'], bg: '#2A1410', surface: '#3E1D16', ink: '#FBEFDF', muted: '#D3B49B', accent: '#E9A23B', accentInk: '#241203', pop: '#B44A5C' },
  { name: 'Verdant', mood: ['fresh', 'earthy', 'bold'], bg: '#F4FAF1', surface: '#DCF0D3', ink: '#122A16', muted: '#4C6B4F', accent: '#2E7D32', accentInk: '#F4FCF2', pop: '#E0A22B' },
  { name: 'Ice Cream Social', mood: ['soft', 'festive', 'warm'], bg: '#FFF7F6', surface: '#FFE6EE', ink: '#331E28', muted: '#7C5B67', accent: '#E86A92', accentInk: '#FFF8FA', pop: '#79C7C0' },
  { name: 'Blueprint', mood: ['cool', 'editorial', 'bold'], bg: '#0C2A4A', surface: '#123A63', ink: '#EAF4FF', muted: '#A7C4E0', accent: '#7FD1FF', accentInk: '#062033', pop: '#FFC857' },
  { name: 'Autumn Orchard', mood: ['warm', 'earthy', 'festive'], bg: '#FBF3E6', surface: '#F0DFC4', ink: '#33240F', muted: '#7A5F38', accent: '#B23F1C', accentInk: '#FFF7F0', pop: '#6B7A2A' },
  { name: 'Black Tie', mood: ['luxe', 'dark', 'editorial'], bg: '#101014', surface: '#1B1B22', ink: '#F6F4EE', muted: '#A9A6A0', accent: '#CBB07A', accentInk: '#151006', pop: '#7C8894' },
];

function normalizePalette(p: DesignPalette): DesignPalette {
  const bg = p.bg;
  const ink = ensureContrast(p.ink, bg, 7);
  const muted = ensureContrast(p.muted, bg, 4.5);
  const accent = ensureContrast(p.accent, bg, 3);
  const accentInk = ensureContrast(p.accentInk, accent, 4.5);
  const pop = ensureContrast(p.pop, bg, 2.2);
  const surface = p.surface;
  return { ...p, ink, muted, accent, accentInk, pop, surface };
}

const NORMALIZED = DESIGN_PALETTES.map(normalizePalette);
const BY_MOOD = new Map<Mood, DesignPalette[]>();
for (const palette of NORMALIZED) {
  for (const mood of palette.mood) {
    const list = BY_MOOD.get(mood) ?? [];
    list.push(palette);
    BY_MOOD.set(mood, list);
  }
}

export function palettesForMood(mood: Mood): DesignPalette[] {
  return BY_MOOD.get(mood) ?? NORMALIZED;
}

/** Deterministic palette selection from a seed, optionally constrained by mood. */
export function designPalette(seed: number, moods: Mood[] = []): DesignPalette {
  const rng = mulberry32(hashSeed(`palette-${seed}`));
  const pool = moods.length
    ? NORMALIZED.filter((p) => moods.some((m) => p.mood.includes(m)))
    : NORMALIZED;
  const list = pool.length ? pool : NORMALIZED;
  return list[Math.floor(rng() * list.length) % list.length];
}

/** Pick the partner palette for a two-tone panel, always with a visible difference. */
export function panelTone(palette: DesignPalette): string {
  return palette.surface === palette.bg ? mix(palette.bg, palette.ink, 0.08) : palette.surface;
}

export function accentSoft(palette: DesignPalette, amount = 0.9): string {
  return mix(palette.bg, palette.accent, amount);
}

export function withAlpha(hex: string, alpha: number): string {
  const a = Math.max(0, Math.min(1, alpha));
  return `rgba(${parseInt(hex.slice(1, 3), 16)},${parseInt(hex.slice(3, 5), 16)},${parseInt(hex.slice(5, 7), 16)},${a.toFixed(3)})`;
}

export { readableInk };
