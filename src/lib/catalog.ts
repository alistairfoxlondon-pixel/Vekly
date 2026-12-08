// Seeded creative catalog. Categories, motifs, palettes and templates are
// generated deterministically from indexes and seeds. No giant asset files.

import { hashSeed, mulberry32 } from './design/rng';
import { motifPool } from './design/industries';
export { hashSeed, mulberry32 };
export const rngFor = (key: string) => mulberry32(hashSeed(key));
export const pick = <T,>(rng: () => number, arr: readonly T[]): T => arr[Math.floor(rng() * arr.length)];

/* ---------------- Palettes ---------------- */
export interface Palette { name: string; colors: [string, string, string, string, string] }
export const PALETTES: Palette[] = [
  { name: 'Violet Pop', colors: ['#7C3AED', '#EC4899', '#F59E0B', '#111827', '#F5F3FF'] },
  { name: 'Ocean', colors: ['#0EA5E9', '#2563EB', '#2DD4BF', '#0F172A', '#ECFEFF'] },
  { name: 'Sunset', colors: ['#F97316', '#EF4444', '#FACC15', '#451A03', '#FFF7ED'] },
  { name: 'Forest', colors: ['#16A34A', '#065F46', '#84CC16', '#052E16', '#F0FDF4'] },
  { name: 'Mono Ink', colors: ['#111827', '#374151', '#9CA3AF', '#F9FAFB', '#FFFFFF'] },
  { name: 'Candy', colors: ['#F472B6', '#A78BFA', '#60A5FA', '#FDE68A', '#FFF1F2'] },
  { name: 'Citrus', colors: ['#FACC15', '#FB923C', '#84CC16', '#14532D', '#FEFCE8'] },
  { name: 'Berry', colors: ['#BE185D', '#7C3AED', '#312E81', '#FBCFE8', '#FDF2F8'] },
  { name: 'Retro', colors: ['#B45309', '#92400E', '#D97706', '#78350F', '#FFFBEB'] },
  { name: 'Arctic', colors: ['#38BDF8', '#818CF8', '#E0F2FE', '#1E3A8A', '#F8FAFC'] },
  { name: 'Coral Reef', colors: ['#FB7185', '#F97316', '#FACC15', '#7F1D1D', '#FFF7ED'] },
  { name: 'Midnight', colors: ['#6366F1', '#8B5CF6', '#06B6D4', '#0B1120', '#EEF2FF'] },
  { name: 'Botanical', colors: ['#65A30D', '#059669', '#FDE68A', '#365314', '#F7FEE7'] },
  { name: 'Velvet', colors: ['#9D174D', '#581C87', '#111827', '#F9A8D4', '#FDF4FF'] },
  { name: 'Citrus Pop', colors: ['#22C55E', '#EAB308', '#F97316', '#166534', '#FEFCE8'] },
  { name: 'Skyline', colors: ['#0284C7', '#64748B', '#94A3B8', '#0F172A', '#F1F5F9'] },
  { name: 'Peach', colors: ['#FB923C', '#FDBA74', '#FECACA', '#9A3412', '#FFF7ED'] },
  { name: 'Jungle', colors: ['#15803D', '#854D0E', '#A16207', '#052E16', '#FEFCE8'] },
  { name: 'Grape', colors: ['#9333EA', '#C026D3', '#F59E0B', '#3B0764', '#FAF5FF'] },
  { name: 'Lagoon', colors: ['#14B8A6', '#0D9488', '#67E8F9', '#134E4A', '#F0FDFA'] },
  { name: 'Rosewood', colors: ['#E11D48', '#881337', '#FDA4AF', '#4C0519', '#FFF1F2'] },
  { name: 'Sand', colors: ['#D6C48F', '#A16207', '#FEF3C7', '#713F12', '#FFFBEB'] },
  { name: 'Electric', colors: ['#06B6D4', '#3B82F6', '#A855F7', '#020617', '#F0F9FF'] },
  { name: 'Cream Café', colors: ['#92400E', '#B45309', '#FDE68A', '#451A03', '#FFFBEB'] },
  { name: 'Terracotta', colors: ['#C2410C', '#9A3412', '#D6C48F', '#431407', '#FFF7ED'] },
  { name: 'Sage Meadow', colors: ['#4D7C0F', '#65A30D', '#A3B18A', '#1A2E05', '#F7FEE7'] },
  { name: 'Denim', colors: ['#1D4ED8', '#3B82F6', '#93C5FD', '#172554', '#EFF6FF'] },
  { name: 'Blush Noir', colors: ['#DB2777', '#831843', '#F9A8D4', '#500724', '#FDF2F8'] },
  { name: 'Golden Hour', colors: ['#D97706', '#B45309', '#FDE68A', '#451A03', '#FFFBEB'] },
  { name: 'Deep Sea', colors: ['#0F766E', '#115E59', '#5EEAD4', '#042F2E', '#F0FDFA'] },
  { name: 'Lavender Field', colors: ['#7E22CE', '#A855F7', '#DDD6FE', '#3B0764', '#FAF5FF'] },
  { name: 'Charcoal Gold', colors: ['#111827', '#92400E', '#F59E0B', '#F9FAFB', '#111827'] },
  { name: 'Mint Sorbet', colors: ['#059669', '#34D399', '#A7F3D0', '#064E3B', '#ECFDF5'] },
  { name: 'Rustic Vineyard', colors: ['#881337', '#7C2D12', '#B45309', '#450A0A', '#FFF7ED'] },
  { name: 'Nordic Frost', colors: ['#0284C7', '#64748B', '#BAE6FD', '#0F172A', '#F8FAFC'] },
  { name: 'Papaya', colors: ['#EA580C', '#F97316', '#FDBA74', '#7C2D12', '#FFF7ED'] },
  { name: 'Ultra Violet', colors: ['#6D28D9', '#4C1D95', '#C4B5FD', '#2E1065', '#F5F3FF'] },
  { name: 'Olive Grove', colors: ['#3F6212', '#65A30D', '#D9F99D', '#1A2E05', '#F7FEE7'] },
  { name: 'Scarlet Studio', colors: ['#DC2626', '#991B1B', '#FCA5A5', '#450A0A', '#FEF2F2'] },
  { name: 'Azure Coast', colors: ['#0284C7', '#0369A1', '#7DD3FC', '#082F49', '#F0F9FF'] },
  { name: 'Honeycomb', colors: ['#B45309', '#D97706', '#FCD34D', '#451A03', '#FFFBEB'] },
  { name: 'Plum Velvet', colors: ['#86198F', '#701A75', '#F0ABFC', '#4A044E', '#FDF4FF'] },
  { name: 'Pistachio', colors: ['#65A30D', '#84CC16', '#D9F99D', '#365314', '#F7FEE7'] },
  { name: 'Cherry Cola', colors: ['#9F1239', '#881337', '#FB7185', '#4C0519', '#FFF1F2'] },
  { name: 'Harbor Lights', colors: ['#0E7490', '#155E75', '#67E8F9', '#083344', '#ECFEFF'] },
  { name: 'Bronze Age', colors: ['#92400E', '#78350F', '#D97706', '#451A03', '#FFFBEB'] },
  { name: 'Periwinkle', colors: ['#6366F1', '#818CF8', '#C7D2FE', '#1E1B4B', '#EEF2FF'] },
  { name: 'Kiwi Splash', colors: ['#16A34A', '#65A30D', '#BEF264', '#052E16', '#F0FDF4'] },
  { name: 'Midnight Garden', colors: ['#065F46', '#134E4A', '#2DD4BF', '#022C22', '#ECFDF5'] },
  { name: 'Desert Rose', colors: ['#BE5A83', '#9D4E6B', '#E8B4B8', '#5C2434', '#FDF2F4'] },
  { name: 'Aegean Sea', colors: ['#0369A1', '#075985', '#38BDF8', '#082F49', '#F0F9FF'] },
  { name: 'Matcha Cream', colors: ['#65A30D', '#3F6212', '#BEF264', '#1A2E05', '#F7FEE7'] },
  { name: 'Marigold', colors: ['#D97706', '#F59E0B', '#FCD34D', '#451A03', '#FFFBEB'] },
  { name: 'Slate Berry', colors: ['#4338CA', '#475569', '#94A3B8', '#0F172A', '#F1F5F9'] },
  { name: 'Peach Sorbet', colors: ['#FB923C', '#F472B6', '#FDBA74', '#7C2D12', '#FFF7ED'] },
  { name: 'Emerald City', colors: ['#047857', '#065F46', '#34D399', '#022C22', '#ECFDF5'] },
  { name: 'Ruby Slipper', colors: ['#BE123C', '#881337', '#FDA4AF', '#4C0519', '#FFF1F2'] },
  { name: 'Sapphire Night', colors: ['#1D4ED8', '#1E3A8A', '#60A5FA', '#172554', '#EFF6FF'] },
  { name: 'Amber Ale', colors: ['#B45309', '#92400E', '#F59E0B', '#451A03', '#FFFBEB'] },
  { name: 'Lilac Haze', colors: ['#9333EA', '#C084FC', '#DDD6FE', '#3B0764', '#FAF5FF'] },
  { name: 'Olive Oil', colors: ['#4D7C0F', '#365314', '#A3E635', '#1A2E05', '#F7FEE7'] },
  { name: 'Coral Sunset', colors: ['#F97316', '#FB7185', '#FDBA74', '#7F1D1D', '#FFF7ED'] },
  { name: 'Teal Depths', colors: ['#0F766E', '#134E4A', '#2DD4BF', '#042F2E', '#F0FDFA'] },
  { name: 'Burgundy', colors: ['#881337', '#6B0F2F', '#BE5A83', '#450A0A', '#FFF1F2'] },
  { name: 'Pumpkin Patch', colors: ['#F97316', '#7C2D12', '#FACC15', '#1C0A00', '#FFF3E0'] },
  { name: 'Witching Hour', colors: ['#7C3AED', '#4C1D95', '#F59E0B', '#150826', '#F3EFFF'] },
  { name: 'Ectoplasm', colors: ['#2DD4BF', '#0F766E', '#A3E635', '#04211D', '#ECFDF5'] },
  { name: 'Blood Moon', colors: ['#DC2626', '#7F1D1D', '#F97316', '#2A0505', '#FEF2F2'] },
  { name: 'Graveyard Fog', colors: ['#475569', '#334155', '#94A3B8', '#0F172A', '#F1F5F9'] },
  { name: 'Candy Corn', colors: ['#F59E0B', '#F97316', '#FDE68A', '#451A03', '#FFFBEB'] },
  { name: 'Potion No 9', colors: ['#16A34A', '#065F46', '#84CC16', '#052E16', '#F0FDF4'] },
  { name: 'Vampire Velvet', colors: ['#881337', '#450A0A', '#E11D48', '#2A0505', '#FFF1F2'] },
  { name: 'Harvest Moon', colors: ['#D97706', '#92400E', '#FDE68A', '#451A03', '#FFFBEB'] },
  { name: 'Spiderweb Silver', colors: ['#CBD5E1', '#64748B', '#F8FAFC', '#0F172A', '#F8FAFC'] },
  { name: 'Haunted Manor', colors: ['#6366F1', '#312E81', '#F59E0B', '#1E1B4B', '#EEF2FF'] },
  { name: 'Ghostly Mint', colors: ['#34D399', '#059669', '#FDE68A', '#064E3B', '#ECFDF5'] },
  { name: 'Crimson Crypt', colors: ['#991B1B', '#DC2626', '#FCA5A5', '#450A0A', '#FEF2F2'] },
  { name: 'Spellbound Violet', colors: ['#A855F7', '#7E22CE', '#F0ABFC', '#3B0764', '#FAF5FF'] },
  { name: 'Autumn Crypt', colors: ['#B45309', '#78350F', '#D97706', '#451A03', '#FFFBEB'] },
  { name: 'Midnight Pumpkin', colors: ['#F97316', '#FACC15', '#FB923C', '#FFF7ED', '#111827'] },
  { name: 'Toxic Slime', colors: ['#84CC16', '#16A34A', '#FACC15', '#1A2E05', '#F7FEE7'] },
  { name: 'Bone Yard', colors: ['#D6C48F', '#A16207', '#E7E5E4', '#292524', '#FAF9F6'] },
  { name: 'Sorcerer Teal', colors: ['#0D9488', '#155E75', '#2DD4BF', '#083344', '#ECFEFF'] },
  { name: 'Black Cat', colors: ['#F59E0B', '#FACC15', '#FDE68A', '#F9FAFB', '#111827'] },
  { name: 'Witches Brew', colors: ['#65A30D', '#3F6212', '#FDE68A', '#1A2E05', '#F7FEE7'] },
  { name: 'Dark Carnival', colors: ['#E11D48', '#7C3AED', '#F59E0B', '#2A0505', '#FFF1F2'] },
  { name: 'Phantom Blue', colors: ['#3B82F6', '#1E3A8A', '#93C5FD', '#172554', '#EFF6FF'] },
  { name: 'Devilish Plum', colors: ['#C026D3', '#86198F', '#F0ABFC', '#FAF5FF', '#2E1065'] },
];
export const HALLOWEEN_PALETTE_COUNT = 256;
function halloweenPaletteAt(rng: () => number, name: string): Palette {
  const sets: [number, number, number][] = [[24, 280, 160], [275, 25, 150], [160, 25, 280], [340, 30, 150], [45, 270, 160], [15, 200, 45]];
  const s = sets[Math.floor(rng() * sets.length)];
  const jit = () => Math.floor(rng() * 21) - 10;
  const h0 = (s[0] + jit() + 360) % 360, h1 = (s[1] + jit() + 360) % 360, h2 = (s[2] + jit() + 360) % 360;
  const dark = rng() > 0.82;
  return {
    name,
    colors: dark
      ? [hslToHex(h0, 85, 58), hslToHex(h1, 70, 62), hslToHex(h2, 75, 66), hslToHex(h0, 45, 95), hslToHex(h0, 35, 12)]
      : [hslToHex(h0, 82, 52), hslToHex(h1, 72, 55), hslToHex(h2, 68, 60), hslToHex(h0, 42, 11), hslToHex(h0, 50, 95)],
  };
}
for (let i = 0; i < 232; i++) PALETTES.push(halloweenPaletteAt(rngFor(`hpal-${i}`), `Halloween ${i + 25}`));
/** Halloween palettes live at curated indexes 64..319 of PALETTES. */
export function getHalloweenPalette(index: number): Palette {
  const i = ((index % HALLOWEEN_PALETTE_COUNT) + HALLOWEEN_PALETTE_COUNT) % HALLOWEEN_PALETTE_COUNT;
  return PALETTES[64 + i];
}

function hslToHex(h: number, s: number, l: number): string {
  const sn = s / 100; const ln = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sn * Math.min(ln, 1 - ln);
  const f = (n: number) => ln - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const to = (x: number) => Math.round(255 * x).toString(16).padStart(2, '0');
  return `#${to(f(0))}${to(f(8))}${to(f(4))}`.toUpperCase();
}
export const PALETTE_COUNT = 4096;
const HARMONY_OFFSETS: [number, number, number][] = [
  [0, 35, 80], [0, 180, 40], [0, 120, 240], [0, 150, 210], [0, 25, 55], [0, 190, 160],
];
export function getPalette(index: number): Palette {
  const i = ((index % PALETTE_COUNT) + PALETTE_COUNT) % PALETTE_COUNT;
  if (i < PALETTES.length) return PALETTES[i];
  const rng = rngFor(`palette-${i}`);
  const h = Math.floor(rng() * 360);
  const offs = HARMONY_OFFSETS[Math.floor(rng() * HARMONY_OFFSETS.length)];
  const sat = 58 + Math.floor(rng() * 30);
  const li = 46 + Math.floor(rng() * 16);
  return {
    name: `Studio ${i}`,
    colors: [
      hslToHex(h, sat, li),
      hslToHex((h + offs[1] + Math.floor(rng() * 21) - 10 + 360) % 360, Math.max(35, sat - 12), Math.min(68, li + 6)),
      hslToHex((h + offs[2] + Math.floor(rng() * 21) - 10 + 360) % 360, Math.max(30, sat - 22), Math.min(72, li + 12)),
      hslToHex(h, 32 + Math.floor(rng() * 20), 10 + Math.floor(rng() * 7)),
      hslToHex((h + offs[1]) % 360, 38 + Math.floor(rng() * 30), 94 + Math.floor(rng() * 5)),
    ],
  };
}

/* ---------------- Taxonomy: sampled categories from the full topic x type x style product ---------------- */
export const TOPICS = ['Poster', 'Logo', 'Social Post', 'Business Card', 'Flyer', 'Banner', 'Invitation', 'Presentation', 'Menu', 'Label', 'Shirt', 'Mug', 'Book Cover', 'Album Art', 'Website Hero', 'App Icon', 'Infographic', 'Certificate', 'Resume', 'Calendar', 'Card', 'Sticker', 'Packaging', 'Thumbnail', 'T Shirt Graphic', 'Tote Bag Art', 'Signage', 'Email Header', 'App Splash Screen', 'Vehicle Wrap', 'Window Decal', 'Packaging Box', 'Newsletter', 'Invoice', 'Phone Wallpaper', 'Desktop Wallpaper', 'Zoom Background', 'Stream Overlay', 'Price Tag', 'Gift Tag', 'Wrapping Paper', 'Fabric Pattern', 'Menu Board', 'Tattoo Flash', 'Nail Art', 'Pet Tag'] as const;
export const ASSET_TYPES = ['Icons', 'Shapes', 'Illustrations', 'Frames', 'Stickers', 'Patterns', 'Abstract', 'Nature', 'Animals', 'Food and Drink', 'Technology', 'People', 'Objects', 'Plants', 'Vehicles', 'Holidays', 'Sports', 'Decorations', 'Badges and Seals', 'Arrows and Pointers', 'Borders and Frames', 'Weather and Seasons', 'Music and Audio', 'Health and Wellness', 'Celebrations', 'Education', 'Finance', 'Real Estate', 'Ocean and Beach', 'Space and Astronomy', 'Fantasy', 'Seasonal', 'Wedding', 'Birthday', 'Graduation', 'Eco and Recycling', 'Minimal Symbols', 'Retro Travel'] as const;
export const STYLES = ['Flat', 'Line Outline', 'Pattern', 'Duotone', 'Neon', 'Pastel', 'Minimal', 'Vintage', 'Bold', 'Playful', 'Geometric', 'Organic', 'Editorial', 'Luxury', 'Retro', 'Fresh', 'Mono Tone', 'Collage', 'Line Art', 'Whimsical', 'Hand Lettered', 'Corporate', 'Paper Cut', 'Stencil', 'Art Deco', 'Bauhaus', 'Memphis Style', 'Swiss', 'Y2K', 'Cottagecore', 'Dark Mode', 'Warm Tone', 'Cool Tone', 'High Contrast'] as const;
export const TAXONOMY_SIZE = TOPICS.length * ASSET_TYPES.length * STYLES.length;
export const CATEGORY_COUNT = 16384;

export interface Category { index: number; topic: string; type: string; style: string; name: string }
function buildCategories(): Category[] {
  const all: Category[] = [];
  for (const topic of TOPICS) for (const type of ASSET_TYPES) for (const style of STYLES)
    all.push({ index: 0, topic, type, style, name: `${topic} ${type} ${style}` });
  const out: Category[] = [];
  for (let i = 0; i < CATEGORY_COUNT; i++) {
    const c = { ...all[Math.floor((i * TAXONOMY_SIZE) / CATEGORY_COUNT)] };
    c.index = i; out.push(c);
  }
  return out;
}
export const CATEGORIES: Category[] = buildCategories();

/* ---------------- Motifs (hand-authored primitives) ---------------- */
export type MotifMode = 'filled' | 'outline' | 'duotone';
const poly = (pts: [number, number][]) => pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
function starPts(cx: number, cy: number, outer: number, inner: number, n = 5): [number, number][] {
  const pts: [number, number][] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? outer : inner; const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  return pts;
}
function regPts(cx: number, cy: number, r: number, n: number, rot = -Math.PI / 2): [number, number][] {
  return Array.from({ length: n }, (_, i) => { const a = rot + (2 * Math.PI * i) / n; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as [number, number]; });
}
type Render = (a: string, b: string, mode: MotifMode) => string;
const mk = (render: Render) => render;
function at(a: string, b: string, mode: MotifMode, i = 0) {
  const fill = mode === 'outline' ? 'none' : mode === 'duotone' ? (i % 2 ? b : a) : a;
  const stroke = mode === 'outline' ? a : 'none';
  return `fill="${fill}" stroke="${stroke}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;
}
const lineAt = (a: string, b: string, mode: MotifMode, i = 0) =>
  `fill="none" stroke="${mode === 'duotone' && i % 2 ? b : a}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"`;

export interface Motif { id: string; label: string; render: Render }
const MOTIFS_RAW: Motif[] = [
  { id: 'star', label: 'Star', render: mk((a, b, m) => `<polygon points="${poly(starPts(50, 52, 40, 17))}" ${at(a, b, m)} />`) },
  { id: 'heart', label: 'Heart', render: mk((a, b, m) => `<path d="M50 86 C18 62 14 34 30 21 C42 11 56 20 50 38 C44 20 58 11 70 21 C86 34 82 62 50 86 Z" ${at(a, b, m)} />`) },
  { id: 'bolt', label: 'Bolt', render: mk((a, b, m) => `<polygon points="58,8 22,56 44,56 36,94 78,40 54,40" ${at(a, b, m)} />`) },
  { id: 'flower', label: 'Flower', render: mk((a, b, m) => [0, 60, 120, 180, 240, 300].map((r, i) => `<ellipse cx="50" cy="26" rx="13" ry="20" transform="rotate(${r} 50 50)" ${at(a, b, m, i)} />`).join('') + `<circle cx="50" cy="50" r="12" fill="${m === 'outline' ? 'none' : b}" stroke="${a}" stroke-width="6" />`) },
  { id: 'sun', label: 'Sun', render: mk((a, b, m) => { const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((r) => `<line x1="50" y1="8" x2="50" y2="24" transform="rotate(${r} 50 50)" ${lineAt(a, b, m)} />`).join(''); return rays + `<circle cx="50" cy="50" r="24" ${at(a, b, m)} />`; }) },
  { id: 'moon', label: 'Moon', render: mk((a, b, m) => `<path d="M66 12C45 12 28 29 28 50s17 38 38 38C58 82 52 68 52 50S58 18 66 12z" ${at(a, b, m)} /><circle cx="78" cy="34" r="3" fill="${b}" opacity=".9" /><circle cx="84" cy="58" r="2.4" fill="${b}" opacity=".8" />`) },
  { id: 'cloud', label: 'Cloud', render: mk((a, b, m) => `<circle cx="34" cy="58" r="18" ${at(a, b, m)} /><circle cx="56" cy="44" r="22" ${at(a, b, m)} /><rect x="34" y="52" width="44" height="24" rx="12" ${at(a, b, m)} />`) },
  { id: 'leaf', label: 'Leaf', render: mk((a, b, m) => `<path d="M82 18 C50 22 24 40 20 78 C58 76 80 52 82 18 Z" ${at(a, b, m)} /><path d="M28 72 C42 56 58 40 74 28" ${lineAt(b, a, m)} />`) },
  { id: 'tree', label: 'Tree', render: mk((a, b, m) => `<polygon points="50,8 78,52 22,52" ${at(a, b, m)} /><polygon points="50,34 84,76 16,76" ${at(a, b, m, 1)} /><rect x="44" y="74" width="12" height="18" ${at(a, b, m, 2)} />`) },
  { id: 'mountain', label: 'Mountains', render: mk((a, b, m) => `<polygon points="6,86 38,34 58,62 72,40 94,86" ${at(a, b, m)} /><circle cx="76" cy="24" r="10" ${at(a, b, m, 1)} />`) },
  { id: 'wave', label: 'Wave', render: mk((a, b, m) => `<path d="M6 62 C20 40 34 40 48 62 C62 84 76 84 94 58" ${lineAt(a, b, m)} /><path d="M6 38 C20 16 34 16 48 38 C62 60 76 60 94 34" ${lineAt(a, b, m, 1)} />`) },
  { id: 'diamond', label: 'Diamond', render: mk((a, b, m) => `<polygon points="50,8 88,36 50,92 12,36" ${at(a, b, m)} /><polyline points="12,36 88,36 50,92" ${lineAt(b, a, m)} />`) },
  { id: 'hex', label: 'Hexagon', render: mk((a, b, m) => `<polygon points="${poly(regPts(50, 50, 40, 6))}" ${at(a, b, m)} />`) },
  { id: 'arrow', label: 'Arrow', render: mk((a, b, m) => `<polygon points="14,38 60,38 60,20 90,50 60,80 60,62 14,62" ${at(a, b, m)} />`) },
  { id: 'check', label: 'Check', render: mk((a, b, m) => `<polyline points="16,54 42,78 86,24" ${lineAt(a, b, m)} />`) },
  { id: 'music', label: 'Music', render: mk((a, b, m) => `<ellipse cx="34" cy="74" rx="12" ry="9" ${at(a, b, m)} /><rect x="43" y="16" width="6" height="58" ${at(a, b, m)} /><path d="M49 16 C62 20 70 28 70 42 C62 30 56 28 49 28 Z" ${at(a, b, m, 1)} />`) },
  { id: 'coffee', label: 'Coffee', render: mk((a, b, m) => `<path d="M22 34 L28 78 L72 78 L78 34 Z" ${at(a, b, m)} /><path d="M78 42 A14 14 0 1 1 78 66" ${lineAt(a, b, m)} /><path d="M38 12 C34 18 42 20 38 26" ${lineAt(a, b, m, 1)} /><path d="M56 12 C52 18 60 20 56 26" ${lineAt(a, b, m, 2)} />`) },
  { id: 'rocket', label: 'Rocket', render: mk((a, b, m) => `<path d="M50 6 C66 22 70 44 62 66 L38 66 C30 44 34 22 50 6 Z" ${at(a, b, m)} /><circle cx="50" cy="36" r="9" fill="${m === 'outline' ? 'none' : b}" stroke="${a}" stroke-width="5" /><polygon points="38,62 22,84 40,80" ${at(a, b, m, 1)} /><polygon points="62,62 78,84 60,80" ${at(a, b, m, 1)} />`) },
  { id: 'butterfly', label: 'Butterfly', render: mk((a, b, m) => `<ellipse cx="32" cy="36" rx="20" ry="13" transform="rotate(-28 32 36)" ${at(a, b, m)} /><ellipse cx="68" cy="36" rx="20" ry="13" transform="rotate(28 68 36)" ${at(a, b, m, 1)} /><ellipse cx="34" cy="64" rx="15" ry="10" transform="rotate(24 34 64)" ${at(a, b, m, 1)} /><ellipse cx="66" cy="64" rx="15" ry="10" transform="rotate(-24 66 64)" ${at(a, b, m)} /><rect x="46" y="28" width="8" height="46" rx="4" ${at(a, b, m, 2)} />`) },
  { id: 'paw', label: 'Paw', render: mk((a, b, m) => `<ellipse cx="50" cy="66" rx="22" ry="17" ${at(a, b, m)} /><circle cx="22" cy="44" r="8" ${at(a, b, m, 1)} /><circle cx="40" cy="32" r="9" ${at(a, b, m)} /><circle cx="62" cy="32" r="9" ${at(a, b, m, 1)} /><circle cx="79" cy="44" r="8" ${at(a, b, m)} />`) },
  { id: 'crown', label: 'Crown', render: mk((a, b, m) => `<polygon points="12,74 18,30 38,54 50,22 62,54 82,30 88,74" ${at(a, b, m)} /><circle cx="18" cy="26" r="6" ${at(a, b, m, 1)} /><circle cx="50" cy="18" r="6" ${at(a, b, m, 1)} /><circle cx="82" cy="26" r="6" ${at(a, b, m, 1)} /><rect x="14" y="78" width="72" height="8" rx="4" ${at(a, b, m, 2)} />`) },
  { id: 'gem', label: 'Gem', render: mk((a, b, m) => `<polygon points="28,16 72,16 90,40 50,88 10,40" ${at(a, b, m)} /><polyline points="10,40 90,40 50,88" ${lineAt(b, a, m)} /><polyline points="28,16 40,40 50,88" ${lineAt(b, a, m, 1)} />`) },
  { id: 'anchor', label: 'Anchor', render: mk((a, b, m) => `<circle cx="50" cy="20" r="10" ${lineAt(a, b, m)} /><line x1="50" y1="30" x2="50" y2="84" ${lineAt(a, b, m)} /><line x1="26" y1="44" x2="74" y2="44" ${lineAt(a, b, m, 1)} /><path d="M20 60 A32 32 0 0 0 80 60" ${lineAt(a, b, m)} /><path d="M20 60 L14 72 M20 60 L32 66 M80 60 L86 72 M80 60 L68 66" ${lineAt(a, b, m, 1)} />`) },
  { id: 'umbrella', label: 'Umbrella', render: mk((a, b, m) => `<path d="M10 52 A40 36 0 0 1 90 52 C78 44 70 54 60 48 C52 43 44 54 34 48 C26 43 18 52 10 52 Z" ${at(a, b, m)} /><path d="M50 16 L50 72 A12 12 0 0 0 74 72" ${lineAt(a, b, m, 1)} />`) },
  { id: 'gift', label: 'Gift', render: mk((a, b, m) => `<rect x="18" y="38" width="64" height="52" rx="4" ${at(a, b, m)} /><rect x="12" y="24" width="76" height="16" rx="4" ${at(a, b, m, 1)} /><rect x="45" y="24" width="10" height="66" ${at(a, b, m, 2)} /><circle cx="38" cy="16" r="9" ${at(a, b, m, 1)} /><circle cx="62" cy="16" r="9" ${at(a, b, m, 1)} />`) },
  { id: 'bell', label: 'Bell', render: mk((a, b, m) => `<path d="M50 12 C30 12 24 30 24 50 L16 68 L84 68 L76 50 C76 30 70 12 50 12 Z" ${at(a, b, m)} /><circle cx="50" cy="80" r="8" ${at(a, b, m, 1)} /><circle cx="50" cy="10" r="5" ${at(a, b, m, 2)} />`) },
  { id: 'home', label: 'Home', render: mk((a, b, m) => `<polygon points="50,10 90,48 78,48 78,88 22,88 22,48 10,48" ${at(a, b, m)} /><rect x="42" y="62" width="16" height="26" ${at(a, b, m, 1)} />`) },
  { id: 'pin', label: 'Location', render: mk((a, b, m) => `<path d="M50 94 C50 94 16 58 16 34 A34 34 0 1 1 84 34 C84 58 50 94 50 94 Z" ${at(a, b, m)} /><circle cx="50" cy="34" r="13" fill="${m === 'outline' ? 'none' : '#FFFFFF'}" stroke="${a}" stroke-width="5" />`) },
  { id: 'bulb', label: 'Idea', render: mk((a, b, m) => `<circle cx="50" cy="42" r="26" ${at(a, b, m)} /><rect x="40" y="66" width="20" height="8" ${at(a, b, m, 1)} /><rect x="42" y="76" width="16" height="8" ${at(a, b, m, 2)} /><path d="M50 4 L50 10 M16 22 L22 28 M84 22 L78 28" ${lineAt(a, b, m, 1)} />`) },
  { id: 'trophy', label: 'Trophy', render: mk((a, b, m) => `<path d="M28 16 L72 16 L72 44 C72 60 62 68 50 68 C38 68 28 60 28 44 Z" ${at(a, b, m)} /><path d="M28 24 C14 24 16 46 32 48 M72 24 C86 24 84 46 68 48" ${lineAt(a, b, m, 1)} /><rect x="45" y="68" width="10" height="12" ${at(a, b, m, 2)} /><rect x="32" y="80" width="36" height="9" rx="3" ${at(a, b, m, 1)} />`) },
  { id: 'flame', label: 'Flame', render: mk((a, b, m) => `<path d="M50 6 C60 24 78 36 78 58 A28 28 0 1 1 22 58 C22 40 34 32 38 18 C44 28 46 30 50 28 C46 18 48 12 50 6 Z" ${at(a, b, m)} />`) },
  { id: 'drop', label: 'Drop', render: mk((a, b, m) => `<path d="M50 8 C50 8 18 48 18 64 A32 32 0 0 0 82 64 C82 48 50 8 50 8 Z" ${at(a, b, m)} />`) },
  { id: 'camera', label: 'Camera', render: mk((a, b, m) => `<rect x="10" y="30" width="80" height="54" rx="10" ${at(a, b, m)} /><rect x="38" y="18" width="24" height="14" rx="4" ${at(a, b, m, 1)} /><circle cx="50" cy="57" r="16" fill="${m === 'outline' ? 'none' : '#FFFFFF'}" stroke="${a}" stroke-width="6" />`) },
  { id: 'chat', label: 'Chat', render: mk((a, b, m) => `<path d="M14 18 L86 18 L86 66 L40 66 L22 84 L22 66 L14 66 Z" ${at(a, b, m)} /><circle cx="34" cy="42" r="5" fill="#FFFFFF" /><circle cx="50" cy="42" r="5" fill="#FFFFFF" /><circle cx="66" cy="42" r="5" fill="#FFFFFF" />`) },
  { id: 'mail', label: 'Mail', render: mk((a, b, m) => `<rect x="10" y="24" width="80" height="54" rx="8" ${at(a, b, m)} /><polyline points="16,30 50,56 84,30" ${lineAt(b, a, m)} />`) },
  { id: 'chart', label: 'Chart', render: mk((a, b, m) => `<line x1="16" y1="14" x2="16" y2="84" ${lineAt(a, b, m)} /><line x1="16" y1="84" x2="90" y2="84" ${lineAt(a, b, m)} /><rect x="28" y="54" width="12" height="30" ${at(a, b, m)} /><rect x="48" y="38" width="12" height="46" ${at(a, b, m, 1)} /><rect x="68" y="22" width="12" height="62" ${at(a, b, m, 2)} />`) },
  { id: 'snow', label: 'Snowflake', render: mk((a, b, m) => [0, 60, 120, 180, 240, 300].map((r, i) => `<g transform="rotate(${r} 50 50)"><line x1="50" y1="50" x2="50" y2="10" stroke="${i % 2 ? b : a}" stroke-width="6" stroke-linecap="round"/><path d="M50 22l-9-8M50 22l9-8M50 38l-11-9M50 38l11-9" stroke="${i % 2 ? b : a}" stroke-width="5" stroke-linecap="round" fill="none"/></g>`).join('') + `<circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'balloon', label: 'Balloon', render: mk((a, b, m) => `<ellipse cx="50" cy="38" rx="30" ry="34" ${at(a, b, m)} /><polygon points="44,70 56,70 50,80" ${at(a, b, m, 1)} /><path d="M50 80 C40 88 60 92 50 98" ${lineAt(a, b, m, 1)} />`) },
  { id: 'user', label: 'Person', render: mk((a, b, m) => `<circle cx="50" cy="34" r="18" ${at(a, b, m)} /><path d="M18 88 C18 64 32 54 50 54 C68 54 82 64 82 88 Z" ${at(a, b, m, 1)} />`) },
  { id: 'fish', label: 'Fish', render: mk((a, b, m) => `<path d="M14 50 C34 28 58 24 74 38 L92 24 L88 50 L92 76 L74 62 C58 76 34 72 14 50 Z" ${at(a, b, m)} /><circle cx="34" cy="46" r="5" fill="${m === 'outline' ? 'none' : '#FFFFFF'}" stroke="${a}" stroke-width="4" />`) },
  { id: 'bird', label: 'Bird', render: mk((a, b, m) => `<ellipse cx="46" cy="56" rx="30" ry="22" transform="rotate(-14 46 56)" ${at(a, b, m)} /><circle cx="70" cy="38" r="14" ${at(a, b, m, 1)} /><polygon points="82,34 96,40 82,47" ${at(a, b, m, 1)} /><path d="M32 52 C42 44 56 48 58 60 C48 66 36 62 32 52 Z" fill="${m === 'outline' ? 'none' : '#FFFFFF'}" opacity=".85" />`) },
  { id: 'cat', label: 'Cat', render: mk((a, b, m) => `<polygon points="24,34 30,12 48,26" ${at(a, b, m)} /><polygon points="76,34 70,12 52,26" ${at(a, b, m)} /><circle cx="50" cy="56" r="30" ${at(a, b, m)} /><circle cx="40" cy="52" r="4" fill="#FFFFFF" /><circle cx="60" cy="52" r="4" fill="#FFFFFF" /><path d="M44 66 Q50 71 56 66" ${lineAt(b, a, m)} />`) },
  { id: 'apple', label: 'Apple', render: mk((a, b, m) => `<path d="M50 30 C38 16 14 24 16 48 C18 72 36 90 50 90 C64 90 82 72 84 48 C86 24 62 16 50 30 Z" ${at(a, b, m)} /><path d="M50 28 C50 18 56 12 64 10" ${lineAt(a, b, m, 1)} /><path d="M62 12 C72 4 84 8 86 18 C78 26 66 24 62 12 Z" ${at(a, b, m, 1)} />`) },
  { id: 'car', label: 'Car', render: mk((a, b, m) => `<path d="M14 62 L24 40 L38 38 L48 24 L68 24 L80 40 L90 44 L90 66 L80 66 A14 14 0 0 0 52 66 L46 66 A14 14 0 0 0 18 66 L14 66 Z" ${at(a, b, m)} /><circle cx="32" cy="68" r="10" fill="${m === 'outline' ? 'none' : '#FFFFFF'}" stroke="${a}" stroke-width="5" /><circle cx="68" cy="68" r="10" fill="${m === 'outline' ? 'none' : '#FFFFFF'}" stroke="${a}" stroke-width="5" />`) },
  { id: 'plane', label: 'Plane', render: mk((a, b, m) => `<path d="M8 54 L92 18 L62 84 L50 62 Z" ${at(a, b, m)} /><path d="M50 62 L92 18" ${lineAt(b, a, m)} />`) },
  { id: 'key', label: 'Key', render: mk((a, b, m) => `<circle cx="32" cy="50" r="18" ${lineAt(a, b, m)} /><line x1="46" y1="50" x2="88" y2="50" ${lineAt(a, b, m)} /><line x1="74" y1="50" x2="74" y2="64" ${lineAt(a, b, m, 1)} /><line x1="88" y1="50" x2="88" y2="68" ${lineAt(a, b, m, 1)} />`) },
  { id: 'lock', label: 'Lock', render: mk((a, b, m) => `<path d="M32 42 L32 32 A18 18 0 0 1 68 32 L68 42" ${lineAt(a, b, m)} /><rect x="22" y="42" width="56" height="46" rx="8" ${at(a, b, m)} /><circle cx="50" cy="62" r="6" fill="#FFFFFF" />`) },
  { id: 'clock', label: 'Clock', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" ${lineAt(a, b, m)} /><polyline points="50,50 50,30 64,40" ${lineAt(a, b, m, 1)} />`) },
  { id: 'smile', label: 'Smile', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" ${at(a, b, m)} /><circle cx="37" cy="42" r="4" fill="#FFFFFF" /><circle cx="63" cy="42" r="4" fill="#FFFFFF" /><path d="M34 60 A20 20 0 0 0 66 60" ${lineAt(b, a, m)} />`) },
  { id: 'scissors', label: 'Scissors', render: mk((a, b, m) => `<circle cx="28" cy="72" r="11" ${lineAt(a, b, m)} /><circle cx="28" cy="30" r="11" ${lineAt(a, b, m, 1)} /><line x1="36" y1="64" x2="84" y2="20" ${lineAt(a, b, m)} /><line x1="36" y1="38" x2="84" y2="82" ${lineAt(a, b, m, 1)} />`) },
  { id: 'compass', label: 'Compass Star', render: mk((a, b, m) => `<circle cx="50" cy="50" r="40" fill="none" stroke="${a}" stroke-width="6" /><polygon points="50,15 61,50 50,85 39,50" ${at(a, b, m)} /><polygon points="15,50 50,61 85,50 50,39" fill="${b}" opacity=".8" /><circle cx="50" cy="50" r="6" fill="#FFFFFF" />`) },
  { id: 'cube', label: 'Cube', render: mk((a, b, m) => `<polygon points="50,8 88,30 88,70 50,92 12,70 12,30" ${at(a, b, m)} /><polyline points="12,30 50,52 88,30" ${lineAt(b, a, m)} /><line x1="50" y1="52" x2="50" y2="92" ${lineAt(b, a, m, 1)} />`) },
  { id: 'sphere', label: 'Sphere', render: mk((a, b, m) => `<circle cx="50" cy="50" r="40" ${at(a, b, m)} /><path d="M24 38 A34 34 0 0 1 44 20" ${lineAt(b, a, m)} opacity=".9" /><ellipse cx="50" cy="50" rx="40" ry="14" fill="none" stroke="${b}" stroke-width="4" opacity=".55" />`) },
  { id: 'orbit', label: 'Orbit', render: mk((a, b, m) => `<circle cx="50" cy="50" r="18" ${at(a, b, m)} /><ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(-24 50 50)" fill="none" stroke="${a}" stroke-width="5" /><circle cx="82" cy="36" r="6" ${at(a, b, m, 1)} />`) },
  { id: 'target', label: 'Target', render: mk((a, b, m) => `<circle cx="50" cy="50" r="40" fill="none" stroke="${a}" stroke-width="6" /><circle cx="50" cy="50" r="26" fill="none" stroke="${b}" stroke-width="6" /><circle cx="50" cy="50" r="10" ${at(a, b, m)} />`) },
  { id: 'layers', label: 'Layers', render: mk((a, b, m) => `<polygon points="50,10 90,32 50,54 10,32" ${at(a, b, m)} /><polyline points="10,50 50,72 90,50" ${lineAt(a, b, m)} /><polyline points="10,68 50,90 90,68" ${lineAt(a, b, m, 1)} />`) },
  { id: 'burst', label: 'Burst', render: mk((a, b, m) => `<polygon points="${poly(starPts(50, 50, 42, 30, 8))}" ${at(a, b, m)} /><circle cx="50" cy="50" r="14" fill="${b}" opacity=".9" />`) },
  { id: 'plus', label: 'Plus', render: mk((a, b, m) => `<rect x="38" y="10" width="24" height="80" ${at(a, b, m)} /><rect x="10" y="38" width="80" height="24" ${at(a, b, m, 1)} />`) },
  { id: 'zigzag', label: 'Zigzag', render: mk((a, b, m) => `<polyline points="8,70 24,36 40,70 56,36 72,70 88,36" ${lineAt(a, b, m)} />`) },
  { id: 'archway', label: 'Arch', render: mk((a, b, m) => `<path d="M18 90 L18 50 A32 32 0 0 1 82 50 L82 90 Z" ${at(a, b, m)} /><path d="M36 90 L36 58 A14 14 0 0 1 64 58 L64 90 Z" fill="${b}" opacity=".9" />`) },
  { id: 'knot', label: 'Interlocking Rings', render: mk((a, b, m) => `<circle cx="38" cy="50" r="20" fill="none" stroke="${a}" stroke-width="8" /><circle cx="62" cy="50" r="20" fill="none" stroke="${b}" stroke-width="8" /><circle cx="50" cy="38" r="20" fill="none" stroke="${a}" stroke-width="8" opacity=".65" /><circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'eye', label: 'Eye', render: mk((a, b, m) => `<path d="M6 50 C24 24 76 24 94 50 C76 76 24 76 6 50 Z" ${at(a, b, m)} /><circle cx="50" cy="50" r="16" fill="${m === 'outline' ? 'none' : b}" stroke="${a}" stroke-width="5" /><circle cx="50" cy="50" r="7" fill="${a}" />`) },
  { id: 'spark', label: 'Spark', render: mk((a, b, m) => `<polygon points="${poly(starPts(50, 50, 42, 10, 4))}" ${at(a, b, m)} />`) },
  { id: 'owl', label: 'Owl', render: mk((a, b, m) => `<polygon points="26,34 32,12 46,26" ${at(a, b, m)} /><polygon points="74,34 68,12 54,26" ${at(a, b, m, 1)} /><ellipse cx="50" cy="56" rx="30" ry="34" ${at(a, b, m, 2)} /><circle cx="38" cy="50" r="8" fill="#FFFFFF" /><circle cx="62" cy="50" r="8" fill="#FFFFFF" /><circle cx="38" cy="50" r="3.5" fill="${a}" /><circle cx="62" cy="50" r="3.5" fill="${a}" /><polygon points="44,62 56,62 50,72" fill="${b}" />`) },
  { id: 'fox', label: 'Fox', render: mk((a, b, m) => `<polygon points="16,14 34,30 50,22 66,30 84,14 82,52 50,90 18,52" ${at(a, b, m)} /><ellipse cx="50" cy="68" rx="15" ry="12" fill="#FFFFFF" opacity=".9" /><circle cx="36" cy="46" r="4" fill="#FFFFFF" /><circle cx="64" cy="46" r="4" fill="#FFFFFF" /><polygon points="44,72 56,72 50,82" fill="${b}" />`) },
  { id: 'whale', label: 'Whale', render: mk((a, b, m) => `<path d="M12 60 C20 36 50 26 72 40 L92 24 L88 50 L94 64 L74 60 C56 78 24 78 12 60 Z" ${at(a, b, m)} /><circle cx="34" cy="54" r="4" fill="#FFFFFF" /><path d="M20 70 C34 78 56 78 70 68" ${lineAt(b, a, m)} />`) },
  { id: 'bee', label: 'Bee', render: mk((a, b, m) => `<ellipse cx="34" cy="32" rx="17" ry="9" transform="rotate(-32 34 32)" fill="#FFFFFF" opacity=".8" /><ellipse cx="66" cy="32" rx="17" ry="9" transform="rotate(32 66 32)" fill="#FFFFFF" opacity=".8" /><ellipse cx="50" cy="58" rx="24" ry="18" ${at(a, b, m)} /><path d="M42 44 C38 52 38 64 42 72 M58 44 C62 52 62 64 58 72" fill="none" stroke="#FFFFFF" stroke-width="5" /><circle cx="50" cy="58" r="4" fill="#FFFFFF" /><path d="M44 42 C40 32 34 28 28 26 M56 42 C60 32 66 28 72 26" ${lineAt(a, b, m)} />`) },
  { id: 'snail', label: 'Snail', render: mk((a, b, m) => `<circle cx="38" cy="54" r="24" ${at(a, b, m)} /><path d="M38 54 m-13 0 a13 13 0 1 1 13 13 a7 7 0 1 0 -7 -7" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" /><path d="M28 82 C24 66 42 60 58 62 L84 66 C92 68 92 82 82 82 Z" ${at(a, b, m, 1)} /><path d="M82 64 C86 54 84 46 80 40 M74 63 C74 54 72 48 68 42" ${lineAt(a, b, m)} /><circle cx="80" cy="38" r="4" fill="${a}" /><circle cx="68" cy="40" r="4" fill="${a}" />`) },
  { id: 'turtle', label: 'Turtle', render: mk((a, b, m) => `<path d="M18 70 A32 28 0 0 1 82 70 Z" ${at(a, b, m)} /><rect x="16" y="68" width="68" height="9" rx="4" ${at(a, b, m, 1)} /><circle cx="50" cy="56" r="10" fill="${b}" opacity=".85" /><circle cx="86" cy="62" r="10" ${at(a, b, m, 2)} /><circle cx="89" cy="60" r="3" fill="#FFFFFF" /><rect x="24" y="78" width="12" height="10" rx="4" ${at(a, b, m, 2)} /><rect x="62" y="78" width="12" height="10" rx="4" ${at(a, b, m, 2)} />`) },
  { id: 'mushroom', label: 'Mushroom', render: mk((a, b, m) => `<path d="M14 52 A36 30 0 0 1 86 52 C70 44 30 44 14 52 Z" ${at(a, b, m)} /><path d="M42 50 L42 82 C42 88 58 88 58 82 L58 50 Z" ${at(a, b, m, 1)} /><circle cx="36" cy="36" r="5" fill="#FFFFFF" /><circle cx="60" cy="30" r="4" fill="#FFFFFF" /><circle cx="50" cy="44" r="3.5" fill="#FFFFFF" />`) },
  { id: 'cactus', label: 'Cactus', render: mk((a, b, m) => `<path d="M42 46 C28 46 26 36 26 28" fill="none" stroke="${a}" stroke-width="11" stroke-linecap="round" /><path d="M58 36 C72 36 74 26 74 18" fill="none" stroke="${a}" stroke-width="11" stroke-linecap="round" /><rect x="42" y="16" width="16" height="72" rx="8" ${at(a, b, m)} /><circle cx="50" cy="12" r="6" fill="${b}" />`) },
  { id: 'pine', label: 'Pine Tree', render: mk((a, b, m) => `<polygon points="50,6 72,38 28,38" ${at(a, b, m)} /><polygon points="50,30 78,64 22,64" ${at(a, b, m, 1)} /><polygon points="50,54 82,88 18,88" ${at(a, b, m, 2)} /><rect x="44" y="86" width="12" height="10" fill="${b}" />`) },
  { id: 'palm', label: 'Palm Tree', render: mk((a, b, m) => `<path d="M44 92 C46 66 50 48 58 32" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round" /><path d="M58 32 C44 18 28 16 16 26 M58 32 C54 14 42 6 30 8 M58 32 C68 14 82 10 92 18 M58 32 C72 24 86 26 92 36" ${lineAt(b, a, m)} /><circle cx="56" cy="36" r="5" fill="${a}" />`) },
  { id: 'acorn', label: 'Acorn', render: mk((a, b, m) => `<path d="M26 46 C26 70 40 88 50 92 C60 88 74 70 74 46 Z" ${at(a, b, m)} /><path d="M20 46 A30 18 0 0 1 80 46 Z" ${at(a, b, m, 1)} /><path d="M50 28 C52 20 58 14 66 12" ${lineAt(a, b, m)} />`) },
  { id: 'lantern', label: 'Lantern', render: mk((a, b, m) => `<rect x="38" y="10" width="24" height="8" rx="3" fill="${b}" /><polygon points="32,26 68,26 78,74 22,74" ${at(a, b, m)} /><ellipse cx="50" cy="54" rx="9" ry="16" fill="${b}" opacity=".95" /><rect x="34" y="78" width="32" height="8" rx="3" fill="${b}" />`) },
  { id: 'candle', label: 'Candle', render: mk((a, b, m) => `<ellipse cx="50" cy="85" rx="19" ry="5" fill="${b}" /><rect x="40" y="44" width="20" height="38" rx="4" ${at(a, b, m)} /><path d="M50 16 C58 26 58 34 50 40 C42 34 42 26 50 16 Z" fill="${b}" />`) },
  { id: 'book', label: 'Open Book', render: mk((a, b, m) => `<path d="M50 24 C38 14 22 14 12 20 L12 80 C22 74 38 74 50 84 Z" ${at(a, b, m)} /><path d="M50 24 C62 14 78 14 88 20 L88 80 C78 74 62 74 50 84 Z" ${at(a, b, m, 1)} /><path d="M20 34 C28 30 38 30 44 34 M20 48 C28 44 38 44 44 48 M80 34 C72 30 62 30 56 34 M80 48 C72 44 62 44 56 48" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'pencil', label: 'Pencil', render: mk((a, b, m) => `<g transform="rotate(-32 50 50)"><rect x="15" y="42" width="52" height="16" ${at(a, b, m)} /><polygon points="67,42 67,58 88,50" fill="${b}" stroke="${a}" stroke-width="4" stroke-linejoin="round" /><rect x="7" y="42" width="9" height="16" fill="${b}" stroke="${a}" stroke-width="4" /></g>`) },
  { id: 'headphones', label: 'Headphones', render: mk((a, b, m) => `<path d="M24 64 C24 28 76 28 76 64" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round" /><rect x="14" y="56" width="17" height="28" rx="8" ${at(a, b, m)} /><rect x="69" y="56" width="17" height="28" rx="8" ${at(a, b, m, 1)} /><path d="M32 48 C40 36 60 36 68 48" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'kite', label: 'Kite', render: mk((a, b, m) => `<g transform="rotate(14 50 46)"><polygon points="50,8 84,42 50,86 16,42" ${at(a, b, m)} /><polygon points="50,8 84,42 50,48" fill="${b}" opacity=".85" /><line x1="50" y1="48" x2="50" y2="86" stroke="#FFFFFF" stroke-width="4" /></g><path d="M58 66 C72 74 60 84 74 92" ${lineAt(a, b, m)} />`) },
  { id: 'cake', label: 'Cake', render: mk((a, b, m) => `<rect x="16" y="84" width="68" height="6" rx="3" fill="${b}" /><rect x="22" y="62" width="56" height="20" rx="4" ${at(a, b, m)} /><rect x="30" y="44" width="40" height="18" rx="4" ${at(a, b, m, 1)} /><circle cx="38" cy="44" r="5" fill="${b}" /><circle cx="50" cy="42" r="5" fill="${b}" /><circle cx="62" cy="44" r="5" fill="${b}" /><path d="M38 38 L38 30 M50 36 L50 28 M62 38 L62 30" stroke="${a}" stroke-width="4" stroke-linecap="round" /><circle cx="38" cy="26" r="4" fill="${b}" /><circle cx="50" cy="24" r="4" fill="${b}" /><circle cx="62" cy="26" r="4" fill="${b}" />`) },
  { id: 'icecream', label: 'Ice Cream', render: mk((a, b, m) => `<polygon points="32,52 68,52 50,92" ${at(a, b, m, 1)} /><path d="M38 62 L56 76 M62 62 L44 76 M42 54 L58 54" stroke="${a}" stroke-width="4" stroke-linecap="round" fill="none" /><circle cx="38" cy="42" r="13" ${at(a, b, m)} /><circle cx="62" cy="42" r="13" ${at(a, b, m, 2)} /><circle cx="50" cy="28" r="12" ${at(a, b, m, 1)} /><circle cx="50" cy="13" r="5" fill="${b}" />`) },
  { id: 'pizza', label: 'Pizza Slice', render: mk((a, b, m) => `<path d="M18 28 A44 44 0 0 1 82 28 L50 90 Z" ${at(a, b, m)} /><path d="M21 30 A41 41 0 0 1 79 30" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" /><circle cx="42" cy="46" r="6" fill="${b}" /><circle cx="60" cy="54" r="6" fill="${b}" /><circle cx="52" cy="70" r="5" fill="${b}" />`) },
  { id: 'carrot', label: 'Carrot', render: mk((a, b, m) => `<path d="M50 28 C40 14 28 10 20 14 C26 24 36 30 46 32 M50 28 C52 12 60 4 68 4 C68 16 62 26 54 30 M50 28 C60 14 72 10 80 14 C74 24 64 30 54 32" ${lineAt(a, b, m)} /><g transform="rotate(18 50 56)"><polygon points="36,28 64,28 52,92" ${at(a, b, m, 1)} /><path d="M42 44 L56 42 M46 58 L58 56 M49 72 L57 71" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none" /></g>`) },
  { id: 'burger', label: 'Burger', render: mk((a, b, m) => `<path d="M22 44 A28 22 0 0 1 78 44 Z" ${at(a, b, m)} /><circle cx="38" cy="32" r="3" fill="#FFFFFF" /><circle cx="52" cy="27" r="3" fill="#FFFFFF" /><circle cx="64" cy="34" r="3" fill="#FFFFFF" /><rect x="20" y="50" width="60" height="10" rx="5" ${at(a, b, m, 1)} /><polygon points="24,62 38,70 50,62 62,70 76,62 76,68 24,68" fill="${b}" /><path d="M24 74 L76 74 C74 86 62 90 50 90 C38 90 26 86 24 74 Z" ${at(a, b, m, 2)} />`) },
  { id: 'teapot', label: 'Teapot', render: mk((a, b, m) => `<polygon points="28,54 8,42 14,66 30,68" ${at(a, b, m, 1)} /><path d="M26 62 C26 40 74 40 74 62 C74 80 58 88 50 88 C42 88 26 80 26 62 Z" ${at(a, b, m)} /><path d="M74 54 C90 54 90 74 72 74" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><rect x="40" y="34" width="20" height="7" rx="3" fill="${b}" /><circle cx="50" cy="30" r="4" fill="${b}" />`) },
  { id: 'magnet', label: 'Magnet', render: mk((a, b, m) => `<path d="M30 20 L30 54 A20 20 0 0 0 70 54 L70 20" fill="none" stroke="${a}" stroke-width="16" /><rect x="21" y="10" width="18" height="17" rx="3" fill="${b}" /><rect x="61" y="10" width="18" height="17" rx="3" fill="${b}" />`) },
  { id: 'ship', label: 'Sailship', render: mk((a, b, m) => `<polygon points="14,66 86,66 74,84 26,84" ${at(a, b, m)} /><line x1="50" y1="62" x2="50" y2="16" stroke="${a}" stroke-width="5" stroke-linecap="round" /><polygon points="50,20 50,58 26,58" ${at(a, b, m, 1)} /><polygon points="50,26 50,58 72,58" ${at(a, b, m, 2)} /><polygon points="50,13 67,19 50,26" fill="${b}" /><path d="M10 90 C20 84 30 90 40 86 M58 90 C68 84 78 90 88 86" ${lineAt(b, a, m)} />`) },
  { id: 'rainbow', label: 'Rainbow', render: mk((a, b, m) => `<path d="M12 78 A38 38 0 0 1 88 78" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round" /><path d="M23 78 A27 27 0 0 1 77 78" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" /><path d="M34 78 A16 16 0 0 1 66 78" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" opacity=".65" /><circle cx="14" cy="78" r="9" ${at(a, b, m, 1)} /><circle cx="86" cy="78" r="9" ${at(a, b, m, 1)} />`) },
  { id: 'sprig', label: 'Leaf Sprig', render: mk((a, b, m) => `<path d="M50 92 C50 66 50 42 50 16" ${lineAt(a, b, m)} /><ellipse cx="36" cy="66" rx="14" ry="6" transform="rotate(-38 36 66)" ${at(a, b, m)} /><ellipse cx="64" cy="66" rx="14" ry="6" transform="rotate(38 64 66)" ${at(a, b, m, 1)} /><ellipse cx="37" cy="46" rx="12" ry="5" transform="rotate(-38 37 46)" ${at(a, b, m, 1)} /><ellipse cx="63" cy="46" rx="12" ry="5" transform="rotate(38 63 46)" ${at(a, b, m)} /><ellipse cx="39" cy="28" rx="10" ry="4.5" transform="rotate(-38 39 28)" ${at(a, b, m)} /><ellipse cx="61" cy="28" rx="10" ry="4.5" transform="rotate(38 61 28)" ${at(a, b, m, 1)} />`) },
  { id: 'wheat', label: 'Wheat', render: mk((a, b, m) => `<path d="M50 94 C50 70 50 46 50 22" ${lineAt(a, b, m)} /><ellipse cx="40" cy="24" rx="5" ry="12" transform="rotate(-24 40 24)" ${at(a, b, m)} /><ellipse cx="60" cy="24" rx="5" ry="12" transform="rotate(24 60 24)" ${at(a, b, m, 1)} /><ellipse cx="40" cy="42" rx="5" ry="12" transform="rotate(-24 40 42)" ${at(a, b, m, 1)} /><ellipse cx="60" cy="42" rx="5" ry="12" transform="rotate(24 60 42)" ${at(a, b, m)} /><ellipse cx="41" cy="60" rx="4.5" ry="11" transform="rotate(-24 41 60)" ${at(a, b, m)} /><ellipse cx="59" cy="60" rx="4.5" ry="11" transform="rotate(24 59 60)" ${at(a, b, m, 1)} />`) },
  { id: 'atom', label: 'Atom', render: mk((a, b, m) => `<ellipse cx="50" cy="50" rx="40" ry="15" fill="none" stroke="${a}" stroke-width="5" /><ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(60 50 50)" fill="none" stroke="${b}" stroke-width="5" /><ellipse cx="50" cy="50" rx="40" ry="15" transform="rotate(120 50 50)" fill="none" stroke="${a}" stroke-width="5" opacity=".7" /><circle cx="50" cy="50" r="9" fill="${b}" stroke="${a}" stroke-width="4" />`) },
  { id: 'bone', label: 'Bone', render: mk((a, b, m) => `<g transform="rotate(-24 50 50)"><rect x="26" y="42" width="48" height="16" rx="8" ${at(a, b, m)} /><circle cx="26" cy="41" r="11" ${at(a, b, m)} /><circle cx="26" cy="59" r="11" ${at(a, b, m, 1)} /><circle cx="74" cy="41" r="11" ${at(a, b, m, 1)} /><circle cx="74" cy="59" r="11" ${at(a, b, m)} /></g>`) },
  { id: 'feather', label: 'Feather', render: mk((a, b, m) => `<path d="M26 80 C30 44 52 20 86 12 C84 46 60 74 30 84 Z" ${at(a, b, m)} /><path d="M30 82 C44 62 60 42 80 20" ${lineAt(b, a, m)} />`) },
  { id: 'shell', label: 'Seashell', render: mk((a, b, m) => `<path d="M16 80 A36 36 0 0 1 84 80 L50 88 Z" ${at(a, b, m)} /><path d="M50 84 L26 52 M50 84 L38 44 M50 84 L50 40 M50 84 L62 44 M50 84 L74 52" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'starfish', label: 'Starfish', render: mk((a, b, m) => `<polygon points="${poly(starPts(50, 52, 40, 20))}" ${at(a, b, m)} /><circle cx="50" cy="52" r="4" fill="${b}" /><circle cx="38" cy="44" r="3" fill="${b}" /><circle cx="62" cy="44" r="3" fill="${b}" /><circle cx="42" cy="64" r="3" fill="${b}" /><circle cx="58" cy="64" r="3" fill="${b}" />`) },
  { id: 'octopus', label: 'Octopus', render: mk((a, b, m) => `<path d="M24 64 A26 26 0 0 1 76 64 L76 72 C70 64 64 74 58 65 C52 75 46 65 40 73 C34 65 28 73 24 70 Z" ${at(a, b, m)} /><circle cx="40" cy="52" r="5" fill="#FFFFFF" /><circle cx="60" cy="52" r="5" fill="#FFFFFF" /><circle cx="40" cy="52" r="2.2" fill="${a}" /><circle cx="60" cy="52" r="2.2" fill="${a}" /><path d="M44 62 A7 7 0 0 0 56 62" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" />`) },
  { id: 'penguin', label: 'Penguin', render: mk((a, b, m) => `<ellipse cx="50" cy="56" rx="27" ry="38" ${at(a, b, m)} /><ellipse cx="50" cy="64" rx="16" ry="27" fill="#FFFFFF" /><circle cx="41" cy="40" r="4" fill="#FFFFFF" /><circle cx="59" cy="40" r="4" fill="#FFFFFF" /><circle cx="41" cy="40" r="1.8" fill="${a}" /><circle cx="59" cy="40" r="1.8" fill="${a}" /><polygon points="44,48 56,48 50,57" fill="${b}" /><ellipse cx="50" cy="9" rx="4" ry="5" fill="${b}" /><ellipse cx="38" cy="94" rx="9" ry="4" fill="${b}" /><ellipse cx="62" cy="94" rx="9" ry="4" fill="${b}" />`) },
  { id: 'bear', label: 'Bear', render: mk((a, b, m) => `<circle cx="27" cy="29" r="13" ${at(a, b, m)} /><circle cx="73" cy="29" r="13" ${at(a, b, m)} /><circle cx="27" cy="29" r="6" fill="${b}" /><circle cx="73" cy="29" r="6" fill="${b}" /><circle cx="50" cy="56" r="31" ${at(a, b, m, 1)} /><ellipse cx="50" cy="68" rx="14" ry="10" fill="#FFFFFF" /><ellipse cx="50" cy="64" rx="6" ry="4" fill="${b}" /><circle cx="38" cy="52" r="4" fill="#FFFFFF" /><circle cx="62" cy="52" r="4" fill="#FFFFFF" /><circle cx="38" cy="52" r="2" fill="${a}" /><circle cx="62" cy="52" r="2" fill="${a}" />`) },
  { id: 'rabbit', label: 'Rabbit', render: mk((a, b, m) => `<ellipse cx="36" cy="24" rx="8" ry="21" ${at(a, b, m)} /><ellipse cx="64" cy="24" rx="8" ry="21" ${at(a, b, m, 1)} /><ellipse cx="36" cy="26" rx="3.5" ry="13" fill="${b}" /><ellipse cx="64" cy="26" rx="3.5" ry="13" fill="${b}" /><circle cx="50" cy="64" r="27" ${at(a, b, m, 2)} /><circle cx="40" cy="60" r="4" fill="#FFFFFF" /><circle cx="60" cy="60" r="4" fill="#FFFFFF" /><polygon points="45,70 55,70 50,77" fill="${b}" /><rect x="45" y="79" width="10" height="8" rx="2" fill="#FFFFFF" />`) },
  { id: 'elephant', label: 'Elephant', render: mk((a, b, m) => `<ellipse cx="44" cy="56" rx="31" ry="24" ${at(a, b, m)} /><rect x="26" y="72" width="11" height="18" rx="4" ${at(a, b, m, 1)} /><rect x="56" y="72" width="11" height="18" rx="4" ${at(a, b, m, 1)} /><circle cx="72" cy="50" r="19" ${at(a, b, m, 2)} /><circle cx="64" cy="52" r="10" fill="${b}" opacity=".85" /><path d="M86 58 C94 70 86 86 72 84" fill="none" stroke="${a}" stroke-width="10" stroke-linecap="round" /><circle cx="76" cy="46" r="3.5" fill="#FFFFFF" />`) },
  { id: 'giraffe', label: 'Giraffe', render: mk((a, b, m) => `<polygon points="36,90 54,90 62,36 46,36" ${at(a, b, m)} /><polygon points="44,36 80,34 88,48 60,56 42,48" ${at(a, b, m, 1)} /><path d="M54 34 L52 20 M70 33 L72 19" stroke="${a}" stroke-width="4" stroke-linecap="round" /><circle cx="51" cy="17" r="5" fill="${b}" /><circle cx="73" cy="16" r="5" fill="${b}" /><circle cx="48" cy="62" r="5" fill="${b}" /><circle cx="53" cy="76" r="4" fill="${b}" /><circle cx="84" cy="46" r="3.5" fill="${a}" /><circle cx="66" cy="44" r="3.5" fill="#FFFFFF" />`) },
  { id: 'deer', label: 'Deer', render: mk((a, b, m) => `<path d="M36 32 C30 22 24 16 18 12 M32 24 C28 20 24 18 20 18 M38 30 C38 20 40 12 44 6 M66 32 C72 22 78 16 84 12 M70 24 C74 20 78 18 82 18 M64 30 C64 20 62 12 58 6" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" /><polygon points="32,38 68,38 62,68 50,86 38,68" ${at(a, b, m)} /><ellipse cx="30" cy="44" rx="9" ry="5" transform="rotate(-30 30 44)" ${at(a, b, m, 1)} /><ellipse cx="70" cy="44" rx="9" ry="5" transform="rotate(30 70 44)" ${at(a, b, m, 1)} /><ellipse cx="50" cy="72" rx="11" ry="9" fill="#FFFFFF" opacity=".9" /><ellipse cx="50" cy="68" rx="5" ry="3.5" fill="${b}" /><circle cx="42" cy="54" r="3.5" fill="#FFFFFF" /><circle cx="58" cy="54" r="3.5" fill="#FFFFFF" />`) },
  { id: 'ladybug', label: 'Ladybug', render: mk((a, b, m) => `<circle cx="50" cy="58" r="31" ${at(a, b, m)} /><path d="M50 27 L50 89" stroke="${b}" stroke-width="5" /><circle cx="36" cy="50" r="5.5" fill="${b}" /><circle cx="64" cy="50" r="5.5" fill="${b}" /><circle cx="40" cy="70" r="4.5" fill="${b}" /><circle cx="60" cy="70" r="4.5" fill="${b}" /><circle cx="50" cy="28" r="13" fill="${a}" /><path d="M42 18 C38 12 34 10 30 10 M58 18 C62 12 66 10 70 10" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'dragonfly', label: 'Dragonfly', render: mk((a, b, m) => `<ellipse cx="27" cy="40" rx="22" ry="8" transform="rotate(-16 27 40)" fill="${b}" opacity=".65" /><ellipse cx="73" cy="40" rx="22" ry="8" transform="rotate(16 73 40)" fill="${b}" opacity=".65" /><ellipse cx="31" cy="56" rx="18" ry="7" transform="rotate(14 31 56)" fill="${b}" opacity=".45" /><ellipse cx="69" cy="56" rx="18" ry="7" transform="rotate(-14 69 56)" fill="${b}" opacity=".45" /><ellipse cx="50" cy="60" rx="7" ry="27" ${at(a, b, m)} /><circle cx="50" cy="31" r="9" ${at(a, b, m, 1)} /><path d="M43 52 L57 52 M43 64 L57 64 M44 76 L56 76" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />`) },
  { id: 'shield', label: 'Shield', render: mk((a, b, m) => `<path d="M50 8 L84 18 L84 48 C84 70 68 84 50 94 C32 84 16 70 16 48 L16 18 Z" ${at(a, b, m)} /><polyline points="34,52 46,64 68,36" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />`) },
  { id: 'flag', label: 'Flag', render: mk((a, b, m) => `<rect x="25" y="12" width="6" height="78" rx="3" ${at(a, b, m)} /><path d="M31 14 C48 8 64 20 84 14 L84 46 C64 52 48 40 31 46 Z" ${at(a, b, m, 1)} />`) },
  { id: 'medal', label: 'Medal', render: mk((a, b, m) => `<polygon points="36,8 49,8 44,36 31,30" ${at(a, b, m, 1)} /><polygon points="51,8 64,8 69,30 56,36" ${at(a, b, m, 1)} /><circle cx="50" cy="62" r="24" ${at(a, b, m)} /><circle cx="50" cy="62" r="16" fill="none" stroke="${b}" stroke-width="4" /><polygon points="${poly(starPts(50, 62, 11, 5))}" fill="${b}" />`) },
  { id: 'calendar', label: 'Calendar', render: mk((a, b, m) => `<rect x="16" y="22" width="68" height="62" rx="6" ${at(a, b, m)} /><path d="M16 30 L16 22 L84 22 L84 30 L84 38 L16 38 Z" fill="${b}" /><path d="M32 14 L32 28 M68 14 L68 28" stroke="${a}" stroke-width="5" stroke-linecap="round" /><circle cx="30" cy="52" r="4" fill="#FFFFFF" /><circle cx="50" cy="52" r="4" fill="#FFFFFF" /><circle cx="70" cy="52" r="4" fill="#FFFFFF" /><circle cx="30" cy="68" r="4" fill="#FFFFFF" /><circle cx="50" cy="68" r="4" fill="#FFFFFF" /><circle cx="70" cy="68" r="4" fill="${b}" />`) },
  { id: 'globe', label: 'Globe', render: mk((a, b, m) => `<circle cx="50" cy="50" r="39" ${at(a, b, m)} /><ellipse cx="50" cy="50" rx="17" ry="39" fill="none" stroke="${b}" stroke-width="4" /><path d="M14 38 L86 38 M14 62 L86 62" stroke="${b}" stroke-width="4" fill="none" />`) },
  { id: 'telescope', label: 'Telescope', render: mk((a, b, m) => `<g transform="rotate(-22 48 46)"><rect x="16" y="38" width="52" height="16" rx="8" ${at(a, b, m)} /><rect x="8" y="42" width="10" height="8" fill="${b}" /><circle cx="64" cy="46" r="5" fill="${b}" /></g><path d="M48 54 L34 88 M48 54 L62 88 M48 54 L48 88" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'raincloud', label: 'Rain Cloud', render: mk((a, b, m) => `<circle cx="34" cy="46" r="17" ${at(a, b, m)} /><circle cx="56" cy="38" r="21" ${at(a, b, m, 1)} /><rect x="34" y="42" width="44" height="20" rx="10" ${at(a, b, m)} /><path d="M30 68 L26 80 M48 70 L44 82 M66 68 L62 80 M84 68 L80 80" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'thermometer', label: 'Thermometer', render: mk((a, b, m) => `<rect x="42" y="12" width="16" height="46" rx="8" ${at(a, b, m)} /><circle cx="50" cy="72" r="16" ${at(a, b, m, 1)} /><rect x="47" y="34" width="6" height="34" fill="${b}" /><circle cx="50" cy="72" r="8" fill="${b}" /><path d="M64 28 L72 28 M64 40 L72 40 M64 52 L72 52" stroke="${a}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'capsule', label: 'Capsule', render: mk((a, b, m) => `<g transform="rotate(35 50 50)"><rect x="18" y="38" width="64" height="24" rx="12" ${at(a, b, m)} /><path d="M50 38 L70 38 A12 12 0 0 1 82 50 A12 12 0 0 1 70 62 L50 62 Z" fill="${b}" /><line x1="50" y1="38" x2="50" y2="62" stroke="#FFFFFF" stroke-width="4" /></g>`) },
  { id: 'tooth', label: 'Tooth', render: mk((a, b, m) => `<path d="M34 16 C25 16 19 25 21 37 C23 48 27 54 29 66 C30 77 33 88 40 88 C46 88 46 72 50 63 C54 72 54 88 60 88 C67 88 70 77 71 66 C73 54 77 48 79 37 C81 25 75 16 66 16 C58 16 54 21 50 21 C46 21 42 16 34 16 Z" ${at(a, b, m)} /><circle cx="36" cy="34" r="5" fill="#FFFFFF" opacity=".8" />`) },
  { id: 'medical', label: 'Medical Cross', render: mk((a, b, m) => `<circle cx="50" cy="50" r="40" fill="none" stroke="${a}" stroke-width="7" /><rect x="42" y="26" width="16" height="48" fill="${m === 'outline' ? a : b}" /><rect x="26" y="42" width="48" height="16" fill="${m === 'outline' ? a : b}" />`) },
  { id: 'building', label: 'Building', render: mk((a, b, m) => `<rect x="28" y="20" width="44" height="70" ${at(a, b, m)} /><polygon points="20,22 50,6 80,22" ${at(a, b, m, 1)} /><rect x="44" y="68" width="12" height="22" fill="${b}" /><rect x="35" y="32" width="9" height="10" fill="${b}" /><rect x="56" y="32" width="9" height="10" fill="${b}" /><rect x="35" y="48" width="9" height="10" fill="${b}" /><rect x="56" y="48" width="9" height="10" fill="${b}" />`) },
  { id: 'gradcap', label: 'Graduation Cap', render: mk((a, b, m) => `<polygon points="50,16 94,38 50,60 6,38" ${at(a, b, m)} /><path d="M28 47 L28 68 C28 79 72 79 72 68 L72 47 C60 55 40 55 28 47 Z" ${at(a, b, m, 1)} /><path d="M92 38 L92 64" stroke="${b}" stroke-width="5" stroke-linecap="round" /><circle cx="92" cy="69" r="5" fill="${b}" />`) },
  { id: 'backpack', label: 'Backpack', render: mk((a, b, m) => `<rect x="28" y="24" width="44" height="64" rx="14" ${at(a, b, m)} /><rect x="38" y="58" width="24" height="22" rx="6" fill="${b}" /><path d="M40 24 C40 12 60 12 60 24" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><path d="M28 44 C18 48 18 62 28 66 M72 44 C82 48 82 62 72 66" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" /><line x1="38" y1="44" x2="62" y2="44" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'sunglasses', label: 'Sunglasses', render: mk((a, b, m) => `<rect x="12" y="36" width="31" height="24" rx="9" ${at(a, b, m)} /><rect x="57" y="36" width="31" height="24" rx="9" ${at(a, b, m, 1)} /><path d="M43 44 L57 44 M12 40 L4 32 M88 40 L96 32" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" />`) },
  { id: 'caphat', label: 'Cap', render: mk((a, b, m) => `<path d="M22 62 A28 24 0 0 1 78 62 Z" ${at(a, b, m)} /><ellipse cx="62" cy="66" rx="28" ry="7" transform="rotate(-8 62 66)" fill="${b}" /><circle cx="50" cy="38" r="5" fill="${b}" />`) },
  { id: 'sneaker', label: 'Sneaker', render: mk((a, b, m) => `<path d="M14 68 L14 54 C14 45 23 43 31 48 L47 59 C59 66 75 68 87 70 L87 78 L14 78 Z" ${at(a, b, m)} /><rect x="12" y="78" width="77" height="9" rx="4" fill="${b}" /><path d="M34 52 L42 58 M40 58 L48 64 M46 64 L54 69" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none" />`) },
  { id: 'drum', label: 'Drum', render: mk((a, b, m) => `<path d="M22 40 L78 40 L74 78 L26 78 Z" ${at(a, b, m)} /><ellipse cx="50" cy="40" rx="28" ry="8" fill="${b}" /><path d="M34 46 L33 74 M50 48 L50 76 M66 46 L67 74" stroke="${b}" stroke-width="4" fill="none" /><path d="M30 14 L50 36 M70 14 L50 36" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="28" cy="12" r="5" fill="${a}" /><circle cx="72" cy="12" r="5" fill="${a}" />`) },
  { id: 'map', label: 'Map', render: mk((a, b, m) => `<path d="M16 26 L38 18 L62 26 L84 18 L84 72 L62 80 L38 72 L16 80 Z" ${at(a, b, m)} /><path d="M38 18 L38 72 M62 26 L62 80" stroke="${b}" stroke-width="4" fill="none" /><circle cx="50" cy="42" r="9" fill="${b}" /><polygon points="44,48 56,48 50,62" fill="${b}" /><circle cx="50" cy="42" r="3.5" fill="#FFFFFF" />`) },
  { id: 'balance', label: 'Scales', render: mk((a, b, m) => `<line x1="50" y1="18" x2="50" y2="80" stroke="${a}" stroke-width="6" stroke-linecap="round" /><line x1="16" y1="26" x2="84" y2="26" stroke="${a}" stroke-width="6" stroke-linecap="round" /><circle cx="50" cy="14" r="6" fill="${b}" /><path d="M20 26 L8 50 M20 26 L32 50 M80 26 L68 50 M80 26 L92 50" stroke="${a}" stroke-width="4" fill="none" /><polygon points="5,50 35,50 28,63 12,63" ${at(a, b, m, 1)} /><polygon points="65,50 95,50 88,63 72,63" ${at(a, b, m, 1)} /><rect x="36" y="80" width="28" height="7" rx="3" fill="${b}" />`) },
  { id: 'tulip', label: 'Tulip', render: mk((a, b, m) => `<path d="M28 10c0 26 8 42 22 42s22-16 22-42c-8 10-14 13-22 13s-14-3-22-13z" ${at(a, b, m)} /><path d="M50 52v38" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M50 74c10-2 18-9 20-19-11 1-18 8-20 19zM50 84c-10-2-18-9-20-19 11 1 18 8 20 19z" ${at(a, b, m, 1)} />`) },
  { id: 'donut', label: 'Donut', render: mk((a, b, m) => `<circle cx="50" cy="50" r="34" fill="none" stroke="${a}" stroke-width="17" /><rect x="30" y="28" width="11" height="4" rx="2" transform="rotate(24 36 30)" fill="${b}" /><rect x="60" y="34" width="11" height="4" rx="2" transform="rotate(-30 66 36)" fill="${b}" /><rect x="40" y="66" width="11" height="4" rx="2" transform="rotate(50 46 68)" fill="${b}" /><rect x="64" y="58" width="11" height="4" rx="2" transform="rotate(10 70 60)" fill="${b}" />`) },
  { id: 'seal', label: 'Badge Seal', render: mk((a, b, m) => `<polygon points="${poly(starPts(50, 50, 42, 35, 12))}" ${at(a, b, m)} /><circle cx="50" cy="50" r="24" fill="none" stroke="${b}" stroke-width="5" /><polygon points="${poly(starPts(50, 50, 13, 6))}" fill="${b}" />`) },
  { id: 'semicircle', label: 'Half Circle', render: mk((a, b, m) => `<path d="M14 80 A36 36 0 0 1 86 80 Z" ${at(a, b, m)} /><circle cx="50" cy="80" r="6" fill="${b}" />`) },
  { id: 'quarterdisc', label: 'Quarter Circle', render: mk((a, b, m) => `<path d="M16 84 L16 16 A68 68 0 0 1 84 84 Z" ${at(a, b, m)} /><circle cx="34" cy="66" r="8" fill="${b}" />`) },
  { id: 'archwindow', label: 'Arch Window', render: mk((a, b, m) => `<path d="M24 90 L24 44 A26 26 0 0 1 76 44 L76 90 Z" ${at(a, b, m)} /><path d="M36 90 L36 50 A14 14 0 0 1 64 50 L64 90 Z" fill="${b}" opacity=".85" />`) },
  { id: 'yinyang', label: 'Yin Yang', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" ${at(a, b, m)} /><path d="M50 12 A38 38 0 0 1 50 88 A19 19 0 0 1 50 50 A19 19 0 0 0 50 12 Z" fill="${b}" /><circle cx="50" cy="31" r="6" fill="${b}" /><circle cx="50" cy="69" r="6" fill="${a}" />`) },
  { id: 'infinity', label: 'Infinity Loop', render: mk((a, b, m) => `<circle cx="35" cy="50" r="17" fill="none" stroke="${a}" stroke-width="9" /><circle cx="65" cy="50" r="17" fill="none" stroke="${b}" stroke-width="9" /><circle cx="50" cy="50" r="5" fill="${a}" />`) },
  { id: 'dotring', label: 'Dot Ring', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 12; i++) { const t = (i / 12) * Math.PI * 2; s += `<circle cx="${(50 + 31 * Math.cos(t)).toFixed(1)}" cy="${(50 + 31 * Math.sin(t)).toFixed(1)}" r="5.5" ${at(a, b, m, i)} />`; } return s + `<circle cx="50" cy="50" r="9" fill="${b}" />`; }) },
  { id: 'burst8', label: 'Star Burst', render: mk((a, b, m) => `<polygon points="${poly(starPts(50, 50, 42, 15, 8))}" ${at(a, b, m)} /><circle cx="50" cy="50" r="8" fill="${b}" />`) },
  { id: 'arcsegment', label: 'Arc Segment', render: mk((a, b, m) => `<path d="M24 68 A32 32 0 0 1 76 68" fill="none" stroke="${a}" stroke-width="15" stroke-linecap="round" /><circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'sunflower', label: 'Sunflower', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 12; i++) { const t = (i / 12) * 360; s += `<ellipse cx="50" cy="22" rx="8" ry="17" transform="rotate(${t} 50 50)" ${at(a, b, m, i)} />`; } return s + `<circle cx="50" cy="50" r="14" ${at(a, b, m, 1)} /><circle cx="45" cy="46" r="2.4" fill="#FFFFFF" /><circle cx="55" cy="46" r="2.4" fill="#FFFFFF" /><circle cx="50" cy="55" r="2.4" fill="#FFFFFF" />`; }) },
  { id: 'daisy', label: 'Daisy', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 8; i++) { const t = (i / 8) * 360; s += `<ellipse cx="50" cy="20" rx="7" ry="19" transform="rotate(${t} 50 50)" ${at(a, b, m, i)} />`; } return s + `<circle cx="50" cy="50" r="11" fill="${b}" /><path d="M50 61 L50 90" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M50 80 C60 78 66 72 68 64 C58 66 52 72 50 80 Z" ${at(a, b, m, 1)} />`; }) },
  { id: 'lotus', label: 'Lotus', render: mk((a, b, m) => `<path d="M50 18c8 12 11 25 0 36-11-11-8-24 0-36z" ${at(a, b, m)} /><path d="M50 22c6 10 8 20 0 30-8-10-6-20 0-30z" transform="rotate(-26 50 64)" ${at(a, b, m, 1)} /><path d="M50 22c6 10 8 20 0 30-8-10-6-20 0-30z" transform="rotate(26 50 64)" ${at(a, b, m, 1)} /><path d="M50 30c5 8 6 16 0 24-6-8-5-16 0-24z" transform="rotate(-50 50 68)" ${at(a, b, m, 2)} /><path d="M50 30c5 8 6 16 0 24-6-8-5-16 0-24z" transform="rotate(50 50 68)" ${at(a, b, m, 2)} /><path d="M20 70c10 6 20 8 30 8s20-2 30-8" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'lavender', label: 'Lavender', render: mk((a, b, m) => `<path d="M50 92 C50 64 50 44 50 26" ${lineAt(a, b, m)} />${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${i % 2 ? 60 : 40}" cy="${18 + i * 8}" rx="6" ry="9" transform="rotate(${i % 2 ? 28 : -28} ${i % 2 ? 60 : 40} ${18 + i * 8})" ${at(a, b, m, i)} />`).join('')}<ellipse cx="50" cy="12" rx="6" ry="10" ${at(a, b, m, 1)} />`) },
  { id: 'bamboo', label: 'Bamboo', render: mk((a, b, m) => `<rect x="32" y="26" width="15" height="64" rx="7" ${at(a, b, m)} /><rect x="56" y="18" width="15" height="72" rx="7" ${at(a, b, m, 1)} /><path d="M33 48 L46 48 M33 68 L46 68 M57 40 L70 40 M57 62 L70 62" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none" /><path d="M40 26 C30 14 20 10 10 12 M63 18 C58 6 48 2 38 6" ${lineAt(a, b, m)} />`) },
  { id: 'eucalyptus', label: 'Eucalyptus', render: mk((a, b, m) => { let s = '<path d="M34 90 C40 64 48 40 62 16" fill="none" stroke="' + a + '" stroke-width="5" stroke-linecap="round" />'; const pts: [number, number][] = [[36, 78], [52, 72], [42, 60], [58, 54], [48, 42], [64, 36], [54, 26], [68, 20]]; pts.forEach((p, i) => { s += `<circle cx="${p[0]}" cy="${p[1]}" r="${7 + (i % 3)}" ${at(a, b, m, i)} />`; }); return s; }) },
  { id: 'pinecone', label: 'Pinecone', render: mk((a, b, m) => `<rect x="45" y="10" width="10" height="12" rx="4" fill="${b}" /><ellipse cx="50" cy="58" rx="25" ry="33" ${at(a, b, m)} /><path d="M32 44 A22 22 0 0 0 68 44 M30 58 A24 24 0 0 0 70 58 M34 72 A20 20 0 0 0 66 72" fill="none" stroke="${b}" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'coral', label: 'Coral', render: mk((a, b, m) => `<path d="M50 90 C50 70 50 58 50 44 M50 58 C40 52 32 46 28 36 M50 52 C60 46 68 40 72 30 M50 68 C40 64 32 58 28 50 M50 62 C60 58 68 54 74 46" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><circle cx="28" cy="34" r="5" fill="${b}" /><circle cx="72" cy="28" r="5" fill="${b}" /><circle cx="50" cy="40" r="5" fill="${b}" /><circle cx="27" cy="48" r="4" fill="${b}" /><circle cx="75" cy="44" r="4" fill="${b}" />`) },
  { id: 'seaweed', label: 'Seaweed', render: mk((a, b, m) => `<path d="M38 90 C28 70 48 58 38 40 C30 26 40 16 36 8" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" /><path d="M62 90 C72 72 54 62 64 44 C72 30 62 20 66 10" fill="none" stroke="${b}" stroke-width="8" stroke-linecap="round" /><circle cx="74" cy="30" r="4" fill="${b}" /><circle cx="82" cy="44" r="3" fill="${a}" /><circle cx="26" cy="34" r="3" fill="${a}" />`) },
  { id: 'koala', label: 'Koala', render: mk((a, b, m) => `<circle cx="24" cy="44" r="15" ${at(a, b, m)} /><circle cx="76" cy="44" r="15" ${at(a, b, m)} /><circle cx="24" cy="44" r="7" fill="${b}" /><circle cx="76" cy="44" r="7" fill="${b}" /><circle cx="50" cy="54" r="28" ${at(a, b, m, 1)} /><ellipse cx="50" cy="58" rx="8" ry="11" fill="${b}" /><circle cx="39" cy="50" r="4" fill="#FFFFFF" /><circle cx="61" cy="50" r="4" fill="#FFFFFF" /><path d="M42 72 A10 10 0 0 0 58 72" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'hedgehog', label: 'Hedgehog', render: mk((a, b, m) => `<polygon points="16,76 22,48 30,64 36,36 44,58 50,28 58,54 66,32 72,56 80,42 84,66 86,76" ${at(a, b, m)} /><circle cx="78" cy="62" r="14" fill="${b}" /><circle cx="82" cy="59" r="3" fill="${a}" /><polygon points="88,64 96,67 88,70" fill="${a}" /><rect x="34" y="76" width="8" height="12" rx="3" ${at(a, b, m, 1)} /><rect x="60" y="76" width="8" height="12" rx="3" ${at(a, b, m, 1)} />`) },
  { id: 'koi', label: 'Koi Fish', render: mk((a, b, m) => `<path d="M16 52 C30 34 58 32 76 46 C82 51 82 57 76 62 C58 76 30 72 16 52 Z" ${at(a, b, m)} /><polygon points="76,44 94,30 90,54 94,74 76,62" ${at(a, b, m, 1)} /><circle cx="40" cy="48" r="7" fill="${b}" /><circle cx="58" cy="60" r="5" fill="${b}" /><circle cx="30" cy="52" r="3.5" fill="#FFFFFF" /><path d="M44 36 C48 44 48 54 44 62" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'tropicalfish', label: 'Tropical Fish', render: mk((a, b, m) => `<ellipse cx="44" cy="54" rx="27" ry="20" ${at(a, b, m)} /><polygon points="68,54 92,34 92,74" ${at(a, b, m, 1)} /><path d="M36 38 C32 48 32 60 36 70" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" /><path d="M52 36 C48 48 48 62 52 72" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" /><ellipse cx="52" cy="34" rx="9" ry="5" transform="rotate(-18 52 34)" fill="${b}" /><circle cx="30" cy="50" r="4" fill="#FFFFFF" /><circle cx="30" cy="50" r="1.8" fill="${a}" />`) },
  { id: 'sharkfin', label: 'Shark Fin', render: mk((a, b, m) => `<path d="M26 80 C32 44 52 22 80 14 C70 42 70 62 78 80 Z" ${at(a, b, m)} /><path d="M10 88 C22 82 34 88 46 85 C58 82 70 88 82 84" ${lineAt(b, a, m)} />`) },
  { id: 'crab', label: 'Crab', render: mk((a, b, m) => `<circle cx="14" cy="40" r="11" ${at(a, b, m, 1)} /><circle cx="86" cy="40" r="11" ${at(a, b, m, 1)} /><ellipse cx="50" cy="56" rx="27" ry="17" ${at(a, b, m)} /><path d="M26 62 L10 74 M74 62 L90 74 M30 68 L16 82 M70 68 L84 82" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M42 42 L40 32 M58 42 L60 32" stroke="${a}" stroke-width="4" stroke-linecap="round" fill="none" /><circle cx="40" cy="29" r="5" fill="${b}" /><circle cx="60" cy="29" r="5" fill="${b}" /><path d="M42 60 A9 9 0 0 0 58 60" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'seahorse', label: 'Seahorse', render: mk((a, b, m) => `<path d="M56 26 C72 36 66 52 54 60 C42 68 46 82 60 84 C68 85 74 79 72 72" fill="none" stroke="${a}" stroke-width="13" stroke-linecap="round" /><circle cx="56" cy="22" r="11" ${at(a, b, m)} /><rect x="64" y="18" width="16" height="8" rx="4" ${at(a, b, m, 1)} /><ellipse cx="42" cy="46" rx="9" ry="6" transform="rotate(-36 42 46)" fill="${b}" /><path d="M58 48 A10 10 0 0 0 68 58 M54 60 A10 10 0 0 0 64 70" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" /><circle cx="59" cy="20" r="2.6" fill="#FFFFFF" />`) },
  { id: 'flamingo', label: 'Flamingo', render: mk((a, b, m) => `<ellipse cx="42" cy="60" rx="25" ry="17" ${at(a, b, m)} /><path d="M62 54 C80 46 80 28 66 20" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round" /><circle cx="64" cy="19" r="9" ${at(a, b, m, 1)} /><polygon points="71,15 90,23 71,28" fill="${b}" /><ellipse cx="40" cy="58" rx="13" ry="9" transform="rotate(-14 40 58)" fill="${b}" opacity=".85" /><path d="M40 74 L38 94 M56 74 L64 84 L56 94" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" /><circle cx="66" cy="17" r="2.4" fill="#FFFFFF" />`) },
  { id: 'parrot', label: 'Parrot', render: mk((a, b, m) => `<polygon points="32,80 42,80 38,96 26,96" fill="${b}" /><polygon points="43,80 53,80 52,96 42,96" fill="${a}" /><ellipse cx="46" cy="58" rx="20" ry="27" transform="rotate(-12 46 58)" ${at(a, b, m)} /><circle cx="58" cy="30" r="14" ${at(a, b, m, 1)} /><polygon points="68,25 85,34 68,43" fill="${b}" /><ellipse cx="40" cy="58" rx="9" ry="20" transform="rotate(-14 40 58)" fill="${b}" opacity=".9" /><circle cx="60" cy="28" r="3" fill="#FFFFFF" />`) },
  { id: 'hummingbird', label: 'Hummingbird', render: mk((a, b, m) => `<path d="M30 68 L13 80 M35 72 L20 84" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><ellipse cx="42" cy="58" rx="21" ry="13" transform="rotate(-18 42 58)" ${at(a, b, m)} /><circle cx="64" cy="46" r="10" ${at(a, b, m, 1)} /><path d="M72 42 L94 35" stroke="${a}" stroke-width="4" stroke-linecap="round" fill="none" /><ellipse cx="42" cy="34" rx="21" ry="7.5" transform="rotate(-38 42 34)" fill="${b}" opacity=".7" /><ellipse cx="52" cy="42" rx="15" ry="6" transform="rotate(-24 52 42)" fill="${b}" opacity=".5" /><circle cx="67" cy="44" r="2.6" fill="#FFFFFF" />`) },
  { id: 'monarch', label: 'Monarch Butterfly', render: mk((a, b, m) => `<path d="M48 42 C30 18 10 24 18 40 C23 51 38 52 48 48 Z" ${at(a, b, m)} /><path d="M52 42 C70 18 90 24 82 40 C77 51 62 52 52 48 Z" ${at(a, b, m, 1)} /><path d="M48 52 C34 52 24 62 30 72 C35 80 46 72 48 62 Z" ${at(a, b, m, 1)} /><path d="M52 52 C66 52 76 62 70 72 C65 80 54 72 52 62 Z" ${at(a, b, m)} /><rect x="46" y="36" width="8" height="40" rx="4" fill="${b}" /><path d="M48 36 C42 26 36 22 30 20 M52 36 C58 26 64 22 70 20" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" /><circle cx="30" cy="36" r="3.5" fill="#FFFFFF" /><circle cx="70" cy="36" r="3.5" fill="#FFFFFF" />`) },
  { id: 'puffin', label: 'Puffin', render: mk((a, b, m) => `<path d="M50 12c-16 0-27 12-27 30 0 24 10 44 27 44s27-20 27-44c0-18-11-30-27-30z" ${at(a, b, m)} /><ellipse cx="50" cy="64" rx="17" ry="21" fill="#FFFFFF" /><ellipse cx="50" cy="35" rx="16" ry="15" fill="#FFFFFF" /><polygon points="64,32 88,40 64,48" fill="${b}" /><circle cx="45" cy="32" r="2.8" fill="${a}" /><circle cx="57" cy="32" r="2.8" fill="${a}" /><path d="M34 88l-6 8h12zM66 88l6 8H60z" fill="${b}" />`) },
  { id: 'alarmclock', label: 'Alarm Clock', render: mk((a, b, m) => `<circle cx="28" cy="22" r="10" fill="${b}" /><circle cx="72" cy="22" r="10" fill="${b}" /><circle cx="50" cy="56" r="29" ${at(a, b, m)} /><circle cx="50" cy="56" r="21" fill="#FFFFFF" /><path d="M50 56 L50 42 M50 56 L61 62" stroke="${a}" stroke-width="4.5" stroke-linecap="round" fill="none" /><path d="M32 80 L26 92 M68 80 L74 92" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="50" cy="39" r="2.6" fill="${a}" /><circle cx="50" cy="73" r="2.6" fill="${a}" /><circle cx="33" cy="56" r="2.6" fill="${a}" /><circle cx="67" cy="56" r="2.6" fill="${a}" />`) },
  { id: 'hourglass', label: 'Hourglass', render: mk((a, b, m) => `<rect x="29" y="10" width="42" height="8" rx="3" fill="${b}" /><rect x="29" y="82" width="42" height="8" rx="3" fill="${b}" /><path d="M36 18 L64 18 L54 50 L64 82 L36 82 L46 50 Z" fill="none" stroke="${a}" stroke-width="5" stroke-linejoin="round" /><polygon points="45,32 55,32 50,47" fill="${b}" /><polygon points="41,76 59,76 50,62" fill="${b}" />`) },
  { id: 'kettle', label: 'Kettle', render: mk((a, b, m) => `<polygon points="28,52 9,39 15,61 29,65" ${at(a, b, m, 1)} /><path d="M27 46 L73 46 L79 85 L21 85 Z" ${at(a, b, m)} /><rect x="40" y="36" width="20" height="9" rx="4" fill="${b}" /><path d="M34 36 C40 19 60 19 66 36" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><circle cx="50" cy="32" r="4" fill="${b}" />`) },
  { id: 'wateringcan', label: 'Watering Can', render: mk((a, b, m) => `<polygon points="35,56 12,71 19,81 37,68" ${at(a, b, m, 1)} /><ellipse cx="14" cy="75" rx="7" ry="10" transform="rotate(32 14 75)" fill="${b}" /><rect x="34" y="44" width="45" height="39" rx="8" ${at(a, b, m)} /><path d="M45 44 C49 29 67 29 71 44" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><path d="M79 54 C90 58 90 70 79 74" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><circle cx="24" cy="88" r="3" fill="${b}" /><circle cx="33" cy="92" r="2.4" fill="${b}" />`) },
  { id: 'suitcase', label: 'Suitcase', render: mk((a, b, m) => `<path d="M38 30 L38 17 L62 17 L62 30" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><rect x="19" y="29" width="62" height="54" rx="10" ${at(a, b, m)} /><rect x="33" y="29" width="7" height="54" fill="${b}" /><rect x="60" y="29" width="7" height="54" fill="${b}" /><circle cx="46" cy="52" r="6" fill="#FFFFFF" /><circle cx="64" cy="68" r="5" fill="${b}" />`) },
  { id: 'ticket', label: 'Ticket', render: mk((a, b, m) => `<rect x="11" y="31" width="78" height="38" rx="8" ${at(a, b, m)} /><line x1="64" y1="34" x2="64" y2="66" stroke="#FFFFFF" stroke-width="3" stroke-dasharray="5 4" /><polygon points="${poly(starPts(77, 50, 10, 4.5))}" fill="#FFFFFF" /><rect x="20" y="42" width="30" height="5" rx="2.5" fill="#FFFFFF" /><rect x="20" y="53" width="20" height="5" rx="2.5" fill="#FFFFFF" opacity=".75" />`) },
  { id: 'desklamp', label: 'Desk Lamp', render: mk((a, b, m) => `<ellipse cx="34" cy="85" rx="17" ry="5" ${at(a, b, m)} /><path d="M36 82 L52 44 L69 33" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><polygon points="55,18 86,33 73,54 46,41" ${at(a, b, m, 1)} /><circle cx="66" cy="40" r="8" fill="${b}" opacity=".9" />`) },
  { id: 'pinata', label: 'Pinata', render: mk((a, b, m) => `<polygon points="32,34 28,16 42,28" ${at(a, b, m, 1)} /><polygon points="68,34 72,16 58,28" ${at(a, b, m, 1)} /><ellipse cx="50" cy="58" rx="27" ry="23" ${at(a, b, m)} /><polygon points="30,74 38,84 44,74" fill="${b}" /><polygon points="44,78 50,88 56,78" fill="${b}" /><polygon points="56,74 62,84 70,74" fill="${b}" /><circle cx="41" cy="54" r="3.5" fill="#FFFFFF" /><circle cx="59" cy="54" r="3.5" fill="#FFFFFF" /><path d="M43 65 A8 8 0 0 0 57 65" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" />`) },
  { id: 'toaster', label: 'Toaster', render: mk((a, b, m) => `<path d="M38 46 L38 30 C38 20 62 20 62 30 L62 46 Z" fill="${b}" /><rect x="23" y="44" width="54" height="40" rx="9" ${at(a, b, m)} /><rect x="76" y="54" width="11" height="6" rx="3" fill="${b}" /><line x1="74" y1="57" x2="80" y2="57" stroke="${b}" stroke-width="4" /><circle cx="50" cy="66" r="6.5" fill="#FFFFFF" stroke="${b}" stroke-width="3.5" />`) },
  { id: 'rainboots', label: 'Rain Boots', render: mk((a, b, m) => `<path d="M24 14 L39 14 L40 56 L59 71 L59 84 L24 84 Z" ${at(a, b, m)} /><rect x="23" y="83" width="37" height="8" rx="3" fill="${b}" /><g transform="translate(21,3)"><path d="M24 14 L39 14 L40 56 L59 71 L59 84 L24 84 Z" ${at(a, b, m, 1)} /><rect x="23" y="83" width="37" height="8" rx="3" fill="${b}" /></g>`) },
  { id: 'plantpot', label: 'Potted Plant', render: mk((a, b, m) => `<rect x="24" y="48" width="52" height="11" rx="4" ${at(a, b, m)} /><polygon points="28,59 72,59 66,91 34,91" ${at(a, b, m, 1)} /><ellipse cx="50" cy="32" rx="7.5" ry="17" ${at(a, b, m, 2)} /><ellipse cx="36" cy="38" rx="6.5" ry="14" transform="rotate(-26 36 38)" ${at(a, b, m, 1)} /><ellipse cx="64" cy="38" rx="6.5" ry="14" transform="rotate(26 64 38)" ${at(a, b, m, 1)} />`) },
  { id: 'hotairballoon', label: 'Hot Air Balloon', render: mk((a, b, m) => `<ellipse cx="50" cy="37" rx="28" ry="32" ${at(a, b, m)} /><path d="M38 11 C30 29 30 47 38 63 M62 11 C70 29 70 47 62 63 M50 5 L50 69" fill="none" stroke="${b}" stroke-width="4" /><path d="M37 65 L42 77 M63 65 L58 77" stroke="${a}" stroke-width="4" fill="none" /><rect x="40" y="76" width="20" height="14" rx="3" fill="${b}" /><line x1="41" y1="82" x2="59" y2="82" stroke="#FFFFFF" stroke-width="3.5" />`) },
  { id: 'cupcake', label: 'Cupcake', render: mk((a, b, m) => `<polygon points="30,54 70,54 64,89 36,89" ${at(a, b, m, 1)} /><path d="M40 58 L42 85 M50 58 L50 87 M60 58 L58 85" stroke="${b}" stroke-width="3.5" fill="none" /><circle cx="36" cy="46" r="10" ${at(a, b, m)} /><circle cx="50" cy="42" r="11" ${at(a, b, m, 2)} /><circle cx="64" cy="46" r="10" ${at(a, b, m)} /><circle cx="50" cy="31" r="11" ${at(a, b, m, 1)} /><circle cx="50" cy="17" r="6" fill="${b}" /><circle cx="42" cy="42" r="2" fill="#FFFFFF" /><circle cx="58" cy="38" r="2" fill="#FFFFFF" />`) },
  { id: 'popsicle', label: 'Popsicle', render: mk((a, b, m) => `<rect x="45" y="66" width="10" height="24" rx="4" fill="${b}" /><rect x="31" y="14" width="38" height="58" rx="18" ${at(a, b, m)} /><circle cx="65" cy="20" r="10" fill="#FFFFFF" /><ellipse cx="42" cy="34" rx="5" ry="10" transform="rotate(-10 42 34)" fill="#FFFFFF" opacity=".45" />`) },
  { id: 'watermelon', label: 'Watermelon Slice', render: mk((a, b, m) => `<path d="M14 36 A36 36 0 0 1 86 36 Z" ${at(a, b, m)} /><path d="M22 36 A28 28 0 0 1 78 36" fill="none" stroke="${b}" stroke-width="6" /><ellipse cx="38" cy="28" rx="3" ry="4.5" fill="#FFFFFF" /><ellipse cx="50" cy="21" rx="3" ry="4.5" fill="#FFFFFF" /><ellipse cx="62" cy="28" rx="3" ry="4.5" fill="#FFFFFF" /><ellipse cx="44" cy="34" rx="3" ry="4.5" fill="#FFFFFF" /><ellipse cx="56" cy="34" rx="3" ry="4.5" fill="#FFFFFF" />`) },
  { id: 'lemon', label: 'Lemon', render: mk((a, b, m) => `<path d="M60 30 C68 17 81 14 90 20 C85 31 72 36 60 30 Z" ${at(a, b, m, 1)} /><ellipse cx="46" cy="56" rx="31" ry="21" transform="rotate(-24 46 56)" ${at(a, b, m)} /><circle cx="21" cy="65" r="4" fill="${a}" /><circle cx="71" cy="47" r="4" fill="${a}" />`) },
  { id: 'avocado', label: 'Avocado', render: mk((a, b, m) => `<path d="M50 12 C62 25 71 43 71 62 C71 80 61 91 50 91 C39 91 29 80 29 62 C29 43 38 25 50 12 Z" ${at(a, b, m)} /><ellipse cx="50" cy="64" rx="16" ry="19" fill="${b}" /><circle cx="50" cy="69" r="8.5" fill="${a}" />`) },
  { id: 'cherries', label: 'Cherries', render: mk((a, b, m) => `<path d="M36 38 C44 22 58 14 74 15 M62 48 C66 32 70 22 74 15" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" /><ellipse cx="76" cy="17" rx="12" ry="6" transform="rotate(22 76 17)" ${at(a, b, m, 1)} /><circle cx="34" cy="62" r="18" fill="${b}" /><circle cx="63" cy="68" r="19" ${at(a, b, m, 1)} /><circle cx="28" cy="56" r="4.5" fill="#FFFFFF" /><circle cx="56" cy="61" r="4.5" fill="#FFFFFF" />`) },
  { id: 'grapes', label: 'Grapes', render: mk((a, b, m) => `<path d="M50 22 C46 14 48 8 54 4" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" /><path d="M52 16 C62 6 76 8 82 16 C74 26 60 26 52 16 Z" ${at(a, b, m, 1)} /><circle cx="43" cy="36" r="10" ${at(a, b, m)} /><circle cx="59" cy="36" r="10" ${at(a, b, m, 2)} /><circle cx="37" cy="52" r="10" ${at(a, b, m, 2)} /><circle cx="52" cy="52" r="10" ${at(a, b, m)} /><circle cx="66" cy="52" r="10" ${at(a, b, m, 2)} /><circle cx="44" cy="67" r="10" ${at(a, b, m)} /><circle cx="60" cy="67" r="10" ${at(a, b, m, 2)} /><circle cx="52" cy="81" r="9" ${at(a, b, m)} />`) },
  { id: 'strawberry', label: 'Strawberry', render: mk((a, b, m) => `<path d="M50 90 C34 74 24 59 26 43 C28 31 40 27 50 31 C60 27 72 31 74 43 C76 59 66 74 50 90 Z" ${at(a, b, m, 1)} /><polygon points="29,32 39,18 50,28 61,18 71,32 58,36 42,36" fill="${a}" /><path d="M50 28 C52 20 58 15 65 14" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" /><ellipse cx="40" cy="48" rx="2.4" ry="3.6" fill="#FFFFFF" /><ellipse cx="54" cy="44" rx="2.4" ry="3.6" fill="#FFFFFF" /><ellipse cx="64" cy="52" rx="2.4" ry="3.6" fill="#FFFFFF" /><ellipse cx="46" cy="62" rx="2.4" ry="3.6" fill="#FFFFFF" /><ellipse cx="58" cy="66" rx="2.4" ry="3.6" fill="#FFFFFF" /><ellipse cx="50" cy="76" rx="2.4" ry="3.6" fill="#FFFFFF" />`) },
  { id: 'pumpkin', label: 'Pumpkin', render: mk((a, b, m) => `<rect x="46" y="12" width="9" height="14" rx="4" transform="rotate(12 50 19)" fill="${b}" /><ellipse cx="36" cy="58" rx="19" ry="26" ${at(a, b, m, 1)} /><ellipse cx="64" cy="58" rx="19" ry="26" ${at(a, b, m, 1)} /><ellipse cx="50" cy="58" rx="20" ry="27" ${at(a, b, m)} /><path d="M62 16 C70 12 78 16 78 24 C78 30 72 32 68 28" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'cheese', label: 'Cheese Wedge', render: mk((a, b, m) => `<polygon points="12,72 88,34 88,72" ${at(a, b, m)} /><path d="M16 68 L84 36" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" /><circle cx="50" cy="58" r="7" fill="${b}" /><circle cx="68" cy="63" r="5" fill="${b}" /><circle cx="34" cy="65" r="4.5" fill="${b}" />`) },
  { id: 'bread', label: 'Bread Loaf', render: mk((a, b, m) => `<path d="M17 63 C17 39 31 26 50 26 C69 26 83 39 83 63 L83 79 L17 79 Z" ${at(a, b, m)} /><path d="M34 40 L42 50 M48 36 L56 46 M62 40 L70 50" stroke="${b}" stroke-width="4.5" stroke-linecap="round" fill="none" />`) },
  { id: 'pretzel', label: 'Pretzel', render: mk((a, b, m) => `<path d="M26 40c0 26 11 42 24 42s24-16 24-42" fill="none" stroke="${a}" stroke-width="12" stroke-linecap="round" /><path d="M26 40c2-16 14-22 24-6 10-16 22-10 24 6" fill="none" stroke="${a}" stroke-width="12" stroke-linecap="round" /><circle cx="36" cy="30" r="3" fill="${b}" /><circle cx="64" cy="30" r="3" fill="${b}" /><circle cx="50" cy="52" r="3" fill="${b}" />`) },
  { id: 'campfire', label: 'Campfire', render: mk((a, b, m) => `<ellipse cx="30" cy="86" rx="11" ry="6" fill="${b}" /><ellipse cx="50" cy="89" rx="11" ry="6" fill="${b}" /><ellipse cx="70" cy="86" rx="11" ry="6" fill="${b}" /><rect x="26" y="72" width="48" height="10" rx="5" transform="rotate(18 50 77)" ${at(a, b, m, 1)} /><rect x="26" y="72" width="48" height="10" rx="5" transform="rotate(-18 50 77)" ${at(a, b, m, 1)} /><path d="M50 14 C61 31 67 43 63 58 C60 69 40 69 37 58 C33 43 39 31 50 14 Z" fill="${b}" /><path d="M50 14 C61 31 67 43 63 58 C60 69 40 69 37 58 C33 43 39 31 50 14 Z" transform="translate(50,60) scale(.55) translate(-50,-60)" fill="${a}" />`) },
  { id: 'tent', label: 'Tent', render: mk((a, b, m) => `<line x1="50" y1="22" x2="50" y2="9" stroke="${a}" stroke-width="4" stroke-linecap="round" /><polygon points="50,9 66,14 50,20" fill="${b}" /><polygon points="14,86 50,24 86,86" ${at(a, b, m)} /><polygon points="50,86 50,52 68,86" fill="${b}" /><line x1="8" y1="88" x2="92" y2="88" stroke="${a}" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'fishing', label: 'Fishing', render: mk((a, b, m) => `<path d="M16 86 L64 20" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M64 20 C74 34 76 46 74 58" fill="none" stroke="${b}" stroke-width="3.5" /><circle cx="74" cy="62" r="6" fill="${b}" /><circle cx="74" cy="59" r="3" fill="#FFFFFF" /><ellipse cx="44" cy="78" rx="13" ry="8" ${at(a, b, m, 1)} /><polygon points="56,78 68,70 68,86" ${at(a, b, m, 1)} /><circle cx="38" cy="76" r="2.4" fill="#FFFFFF" /><path d="M20 90 C28 85 36 90 44 87 C52 84 60 90 68 86" ${lineAt(b, a, m)} />`) },
  { id: 'wavesun', label: 'Sun Over Waves', render: mk((a, b, m) => `<path d="M27 52 A23 23 0 0 1 73 52 Z" fill="${b}" /><circle cx="50" cy="52" r="11" fill="${a}" opacity=".35" /><path d="M10 66 C22 58 34 66 46 62 C58 58 70 66 82 61 C86 60 89 61 92 63" ${lineAt(a, b, m)} /><path d="M14 80 C26 72 38 80 50 76 C62 72 74 80 86 75" ${lineAt(b, a, m)} />`) },
  { id: 'mountainsun', label: 'Mountain Sun', render: mk((a, b, m) => `<circle cx="68" cy="29" r="13" fill="${b}" /><polygon points="8,88 38,38 56,64 71,42 92,88" ${at(a, b, m)} /><polygon points="31,50 38,38 45,50 40,47 38,52 35,47" fill="#FFFFFF" /><polygon points="65,53 71,42 77,53 73,50 71,55 69,50" fill="#FFFFFF" opacity=".9" />`) },
  { id: 'peace', label: 'Peace Sign', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" fill="none" stroke="${a}" stroke-width="8" /><path d="M50 12 L50 88 M50 50 L25 75 M50 50 L75 75" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none" /><circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'bauhaus1', label: 'Bauhaus Tile Circle', render: mk((a, b, m) => `<circle cx="34" cy="34" r="22" ${at(a, b, m)} /><path d="M54 54 L92 54 A38 38 0 0 1 54 92 Z" fill="${b}" /><rect x="12" y="75" width="34" height="10" fill="${b}" />`) },
  { id: 'bauhaus2', label: 'Bauhaus Arch Tile', render: mk((a, b, m) => `<path d="M10 90 A40 40 0 0 1 90 90 Z" ${at(a, b, m)} /><circle cx="72" cy="25" r="13" fill="${b}" /><rect x="12" y="10" width="26" height="10" fill="${b}" />`) },
  { id: 'bauhaus3', label: 'Checker Tile', render: mk((a, b, m) => `<rect x="14" y="14" width="36" height="36" ${at(a, b, m)} /><rect x="50" y="50" width="36" height="36" ${at(a, b, m, 1)} /><rect x="50" y="14" width="36" height="36" fill="${b}" /><rect x="14" y="50" width="36" height="36" fill="${b}" />`) },
  { id: 'bauhaus4', label: 'Ring and Half', render: mk((a, b, m) => `<path d="M16 50 A34 34 0 0 1 84 50 Z" fill="${b}" /><circle cx="50" cy="50" r="34" fill="none" stroke="${a}" stroke-width="9" /><circle cx="50" cy="50" r="7" fill="${a}" />`) },
  { id: 'concentric', label: 'Concentric Rings', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" fill="none" stroke="${a}" stroke-width="6" /><circle cx="50" cy="50" r="27" fill="none" stroke="${b}" stroke-width="6" /><circle cx="50" cy="50" r="16" fill="none" stroke="${a}" stroke-width="6" /><circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'wavelines', label: 'Wave Lines', render: mk((a, b, m) => `<path d="M8 34 C24 20 38 48 54 34 C70 20 82 42 92 33" ${lineAt(a, b, m)} /><path d="M8 52 C24 38 38 66 54 52 C70 38 82 60 92 51" ${lineAt(b, a, m)} /><path d="M8 70 C24 56 38 84 54 70 C70 56 82 78 92 69" ${lineAt(a, b, m, 1)} />`) },
  { id: 'hammer', label: 'Hammer', render: mk((a, b, m) => `<g transform="rotate(28 50 50)"><rect x="44" y="34" width="12" height="54" rx="5" ${at(a, b, m, 1)} /><path d="M26 38 L74 38 L74 20 C58 12 40 15 26 27 Z" ${at(a, b, m)} /></g>`) },
  { id: 'wrench', label: 'Wrench', render: mk((a, b, m) => `<path d="M64 20 A19 19 0 1 0 64 52" fill="none" stroke="${a}" stroke-width="11" stroke-linecap="round" /><path d="M46 52 L24 82" stroke="${a}" stroke-width="13" stroke-linecap="round" fill="none" /><circle cx="27" cy="80" r="8" fill="${b}" />`) },
  { id: 'screwdriver', label: 'Screwdriver', render: mk((a, b, m) => `<g transform="rotate(35 50 50)"><rect x="42" y="13" width="16" height="35" rx="7" ${at(a, b, m)} /><rect x="47" y="48" width="6" height="29" fill="${b}" /><polygon points="45,77 55,77 50,92" fill="${b}" /></g>`) },
  { id: 'paintbrush', label: 'Paintbrush', render: mk((a, b, m) => `<g transform="rotate(-24 50 50)"><rect x="43" y="9" width="14" height="41" rx="6" ${at(a, b, m, 1)} /><rect x="41" y="48" width="18" height="12" fill="${b}" /><path d="M41 60 L59 60 L55 88 C52 95 48 95 45 88 Z" ${at(a, b, m)} /></g>`) },
  { id: 'paintroller', label: 'Paint Roller', render: mk((a, b, m) => `<path d="M36 34 L36 60 L54 60 L54 72" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><rect x="16" y="15" width="54" height="19" rx="9" ${at(a, b, m)} /><rect x="49" y="72" width="10" height="19" rx="4" ${at(a, b, m, 1)} />`) },
  { id: 'hardhat', label: 'Hard Hat', render: mk((a, b, m) => `<path d="M24 62 A26 22 0 0 1 76 62 Z" ${at(a, b, m)} /><rect x="42" y="33" width="16" height="13" rx="5" ${at(a, b, m, 1)} /><rect x="13" y="60" width="74" height="10" rx="5" fill="${b}" />`) },
  { id: 'trafficcone', label: 'Traffic Cone', render: mk((a, b, m) => `<polygon points="50,11 68,76 32,76" ${at(a, b, m, 1)} /><polygon points="41,44 59,44 63,61 37,61" fill="#FFFFFF" /><rect x="17" y="74" width="66" height="11" rx="4" ${at(a, b, m)} />`) },
  { id: 'bicycle', label: 'Bicycle', render: mk((a, b, m) => `<circle cx="27" cy="68" r="17" fill="none" stroke="${a}" stroke-width="7" /><circle cx="73" cy="68" r="17" fill="none" stroke="${a}" stroke-width="7" /><path d="M27 68 L44 44 L67 46 L73 68 M44 44 L50 66 L73 68 M50 66 L27 68 M67 46 L50 66" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><path d="M37 42 L51 42 M61 40 L70 40" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><circle cx="50" cy="66" r="5" fill="${a}" />`) },
  { id: 'traincar', label: 'Train Front', render: mk((a, b, m) => `<rect x="25" y="15" width="50" height="55" rx="10" ${at(a, b, m)} /><rect x="33" y="25" width="34" height="17" rx="5" fill="#FFFFFF" /><circle cx="50" cy="58" r="6.5" fill="${b}" /><rect x="25" y="64" width="50" height="7" fill="${b}" /><path d="M28 82 L20 92 M72 82 L80 92 M23 90 L77 90" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'helicopter', label: 'Helicopter', render: mk((a, b, m) => `<line x1="13" y1="21" x2="79" y2="21" stroke="${a}" stroke-width="8" stroke-linecap="round" /><line x1="46" y1="21" x2="46" y2="34" stroke="${a}" stroke-width="7" stroke-linecap="round" /><ellipse cx="42" cy="52" rx="25" ry="17" ${at(a, b, m)} /><ellipse cx="34" cy="49" rx="10" ry="7" fill="#FFFFFF" /><polygon points="64,46 88,40 88,54 66,58" ${at(a, b, m, 1)} /><path d="M86 40 L86 60" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M28 72 L70 72 M34 68 L32 74 M62 68 L64 74" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'submarine', label: 'Submarine', render: mk((a, b, m) => `<polygon points="20,58 6,46 8,61 6,76 20,65" fill="${b}" /><rect x="20" y="48" width="58" height="26" rx="13" ${at(a, b, m)} /><rect x="42" y="33" width="19" height="16" rx="6" ${at(a, b, m, 1)} /><path d="M52 33 L52 25 L62 25" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" /><circle cx="36" cy="61" r="4.5" fill="#FFFFFF" /><circle cx="50" cy="61" r="4.5" fill="#FFFFFF" /><circle cx="64" cy="61" r="4.5" fill="#FFFFFF" />`) },
  { id: 'banana', label: 'Banana', render: mk((a, b, m) => `<path d="M28 12c-3 32 12 58 40 68 8 3 14-3 11-10-2-5-8-6-14-9-18-10-26-28-25-49z" ${at(a, b, m)} /><path d="M33 22c3 26 15 42 34 52" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" /><path d="M27 12h6" stroke="${b}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'pineapple', label: 'Pineapple', render: mk((a, b, m) => `<path d="M50 34 42 12l8 6 4-10 4 10 8-6-8 22z" fill="${a}" /><path d="M34 32 26 16l10 4 2-10 4 12zM66 32l8-16-10 4-2-10-4 12z" ${at(a, b, m, 1)} /><rect x="26" y="32" width="48" height="58" rx="20" ${at(a, b, m, 2)} /><path d="M32 44 68 62M68 44 32 62M32 62 68 80M68 62 32 80M50 34v56" stroke="${b}" stroke-width="3.2" fill="none" opacity=".8" />`) },
  { id: 'friedegg', label: 'Fried Egg', render: mk((a, b, m) => `<path d="M22 52 C22 36 36 28 48 34 C54 24 72 26 78 38 C88 42 86 58 78 62 C76 74 60 80 50 74 C38 80 22 68 22 52 Z" fill="#FFFFFF" stroke="${a}" stroke-width="4.5" stroke-linejoin="round" /><circle cx="52" cy="52" r="12" fill="${b}" />`) },
  { id: 'popcorn', label: 'Popcorn', render: mk((a, b, m) => `<path d="M28 44 L72 44 L66 88 L34 88 Z" ${at(a, b, m, 1)} /><path d="M40 47 L43 85 M50 47 L50 87 M60 47 L57 85" stroke="${b}" stroke-width="4" fill="none" /><circle cx="34" cy="38" r="10" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="50" cy="32" r="11" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="66" cy="38" r="10" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" />`) },
  { id: 'teacup', label: 'Tea Cup', render: mk((a, b, m) => `<path d="M20 38 L72 38 C72 60 62 72 46 72 C30 72 20 60 20 38 Z" ${at(a, b, m)} /><path d="M72 44 C84 44 86 62 70 64" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><ellipse cx="46" cy="82" rx="30" ry="6" fill="${b}" /><path d="M38 28 C34 22 40 18 37 12 M52 28 C48 22 54 18 51 12" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'wineglass', label: 'Wine Glass', render: mk((a, b, m) => `<path d="M30 12 L70 12 C70 36 62 52 50 54 C38 52 30 36 30 12 Z" fill="none" stroke="${a}" stroke-width="6" stroke-linejoin="round" /><path d="M34 30 L66 30 C64 42 58 49 50 50 C42 49 36 42 34 30 Z" fill="${b}" /><path d="M50 54 L50 78" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><line x1="30" y1="82" x2="70" y2="82" stroke="${a}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'beermug', label: 'Beer Mug', render: mk((a, b, m) => `<rect x="28" y="31" width="36" height="52" rx="7" ${at(a, b, m)} /><path d="M64 41 C80 41 82 65 64 67" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><circle cx="36" cy="27" r="9" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="50" cy="22" r="10" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="64" cy="28" r="8" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><rect x="28" y="80" width="36" height="6" fill="${b}" />`) },
  { id: 'cocktailglass', label: 'Cocktail Glass', render: mk((a, b, m) => `<polygon points="20,20 80,20 50,58" fill="none" stroke="${a}" stroke-width="6" stroke-linejoin="round" /><polygon points="28,29 72,29 50,53" fill="${b}" /><path d="M50 58 L50 80" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><line x1="30" y1="84" x2="70" y2="84" stroke="${a}" stroke-width="6" stroke-linecap="round" /><path d="M60 22 L74 6" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="76" cy="24" r="6" fill="${a}" />`) },
  { id: 'panda', label: 'Panda', render: mk((a, b, m) => `<circle cx="26" cy="28" r="12" ${at(a, b, m)} /><circle cx="74" cy="28" r="12" ${at(a, b, m)} /><circle cx="50" cy="54" r="31" fill="#FFFFFF" stroke="${a}" stroke-width="5" /><ellipse cx="37" cy="50" rx="8" ry="11" transform="rotate(-18 37 50)" fill="${a}" /><ellipse cx="63" cy="50" rx="8" ry="11" transform="rotate(18 63 50)" fill="${a}" /><circle cx="38" cy="49" r="3.4" fill="#FFFFFF" /><circle cx="62" cy="49" r="3.4" fill="#FFFFFF" /><ellipse cx="50" cy="63" rx="6" ry="4.5" fill="${a}" /><path d="M44 73 A8 8 0 0 0 56 73" fill="none" stroke="${a}" stroke-width="3.5" stroke-linecap="round" />`) },
  { id: 'frog', label: 'Frog', render: mk((a, b, m) => `<circle cx="32" cy="34" r="11" ${at(a, b, m)} /><circle cx="68" cy="34" r="11" ${at(a, b, m)} /><circle cx="32" cy="33" r="6" fill="#FFFFFF" /><circle cx="68" cy="33" r="6" fill="#FFFFFF" /><circle cx="32" cy="34" r="3" fill="${a}" /><circle cx="68" cy="34" r="3" fill="${a}" /><ellipse cx="50" cy="60" rx="32" ry="24" ${at(a, b, m, 1)} /><path d="M34 62 A18 18 0 0 0 66 62" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" /><circle cx="28" cy="58" r="5" fill="${b}" opacity=".8" /><circle cx="72" cy="58" r="5" fill="${b}" opacity=".8" />`) },
  { id: 'duck', label: 'Duck', render: mk((a, b, m) => `<ellipse cx="46" cy="62" rx="27" ry="20" ${at(a, b, m)} /><circle cx="66" cy="40" r="15" ${at(a, b, m, 1)} /><polygon points="78,36 94,43 78,50" fill="${b}" /><ellipse cx="40" cy="60" rx="14" ry="10" transform="rotate(-16 40 60)" fill="${b}" opacity=".9" /><circle cx="68" cy="37" r="3" fill="#FFFFFF" /><path d="M20 86 C30 80 40 86 50 83 C60 80 70 86 80 83" ${lineAt(b, a, m)} />`) },
  { id: 'rooster', label: 'Rooster', render: mk((a, b, m) => `<path d="M36 60 C24 54 16 40 20 26 M34 52 C22 50 12 58 10 70" fill="none" stroke="${b}" stroke-width="7" stroke-linecap="round" /><ellipse cx="48" cy="60" rx="24" ry="19" ${at(a, b, m)} /><circle cx="66" cy="38" r="13" ${at(a, b, m, 1)} /><polygon points="77,35 90,40 77,45" fill="${b}" /><circle cx="58" cy="24" r="6" fill="${b}" /><circle cx="68" cy="21" r="6.5" fill="${b}" /><circle cx="78" cy="25" r="5.5" fill="${b}" /><ellipse cx="70" cy="52" rx="4.5" ry="7" fill="${b}" /><path d="M44 78 L42 92 M58 78 L60 92" stroke="${b}" stroke-width="4.5" stroke-linecap="round" fill="none" /><circle cx="68" cy="36" r="2.8" fill="#FFFFFF" />`) },
  { id: 'pig', label: 'Pig', render: mk((a, b, m) => `<polygon points="28,36 22,18 40,26" ${at(a, b, m)} /><polygon points="72,36 78,18 60,26" ${at(a, b, m)} /><circle cx="50" cy="56" r="30" ${at(a, b, m, 1)} /><ellipse cx="50" cy="62" rx="13" ry="10" fill="${b}" /><circle cx="45" cy="62" r="2.6" fill="${a}" /><circle cx="55" cy="62" r="2.6" fill="${a}" /><circle cx="38" cy="48" r="3.4" fill="#FFFFFF" /><circle cx="62" cy="48" r="3.4" fill="#FFFFFF" /><circle cx="38" cy="48" r="1.7" fill="${a}" /><circle cx="62" cy="48" r="1.7" fill="${a}" />`) },
  { id: 'dolphin', label: 'Dolphin', render: mk((a, b, m) => `<path d="M14 62 C26 36 56 26 78 38 C82 40 84 44 82 48 L92 34 L90 58 L96 66 L80 60 C58 76 26 78 14 62 Z" ${at(a, b, m)} /><polygon points="48,30 60,16 64,34" ${at(a, b, m, 1)} /><circle cx="30" cy="54" r="3.6" fill="#FFFFFF" /><path d="M24 68 C38 74 58 72 72 62" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'basketball', label: 'Basketball', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" ${at(a, b, m)} /><path d="M12 50 L88 50 M50 12 L50 88 M24 24 C40 40 40 60 24 76 M76 24 C60 40 60 60 76 76" fill="none" stroke="${b}" stroke-width="5" />`) },
  { id: 'soccerball', label: 'Soccer Ball', render: mk((a, b, m) => `<circle cx="50" cy="50" r="38" ${at(a, b, m)} /><polygon points="${poly(starPts(50, 50, 17, 17, 5))}" fill="${b}" /><path d="M50 33 L50 16 M66 44 L82 38 M60 64 L70 79 M40 64 L30 79 M34 44 L18 38" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'tennisracket', label: 'Tennis Racket', render: mk((a, b, m) => `<ellipse cx="50" cy="40" rx="25" ry="31" fill="none" stroke="${a}" stroke-width="7" /><path d="M38 17 L38 63 M50 10 L50 70 M62 17 L62 63 M28 28 L72 28 M25 40 L75 40 M28 52 L72 52" stroke="${b}" stroke-width="3" fill="none" /><rect x="45" y="71" width="10" height="20" rx="4" ${at(a, b, m, 1)} />`) },
  { id: 'skateboard', label: 'Skateboard', render: mk((a, b, m) => `<g transform="rotate(-14 50 62)"><rect x="12" y="56" width="76" height="11" rx="5.5" ${at(a, b, m)} /><circle cx="30" cy="74" r="7" ${at(a, b, m, 1)} /><circle cx="70" cy="74" r="7" ${at(a, b, m, 1)} /></g>`) },
  { id: 'dumbbell', label: 'Dumbbell', render: mk((a, b, m) => `<rect x="14" y="46" width="72" height="9" rx="4.5" fill="${a}" /><rect x="18" y="28" width="11" height="44" rx="4" ${at(a, b, m)} /><rect x="32" y="36" width="9" height="28" rx="4" ${at(a, b, m, 1)} /><rect x="59" y="36" width="9" height="28" rx="4" ${at(a, b, m, 1)} /><rect x="71" y="28" width="11" height="44" rx="4" ${at(a, b, m)} />`) },
  { id: 'smartphone', label: 'Smartphone', render: mk((a, b, m) => `<rect x="31" y="10" width="38" height="80" rx="10" ${at(a, b, m)} /><rect x="37" y="20" width="26" height="52" rx="4" fill="${b}" /><circle cx="50" cy="81" r="3.4" fill="#FFFFFF" /><line x1="44" y1="15" x2="56" y2="15" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />`) },
  { id: 'laptop', label: 'Laptop', render: mk((a, b, m) => `<rect x="22" y="22" width="56" height="40" rx="5" ${at(a, b, m)} /><rect x="28" y="28" width="44" height="28" rx="3" fill="#FFFFFF" /><polygon points="16,62 84,62 90,74 10,74" ${at(a, b, m, 1)} /><line x1="42" y1="68" x2="58" y2="68" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'keyboard', label: 'Keyboard', render: mk((a, b, m) => `<rect x="10" y="32" width="80" height="38" rx="8" ${at(a, b, m)} />${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<circle cx="${22 + c * 18}" cy="${42 + r * 10}" r="3" fill="#FFFFFF" />`).join('')).join('')}`) },
  { id: 'computermouse', label: 'Computer Mouse', render: mk((a, b, m) => `<ellipse cx="50" cy="56" rx="21" ry="28" ${at(a, b, m)} /><path d="M50 30 L50 48 M38 40 L62 40" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none" /><path d="M50 28 C50 16 60 12 70 14" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'speaker', label: 'Speaker', render: mk((a, b, m) => `<rect x="28" y="16" width="44" height="68" rx="7" ${at(a, b, m)} /><circle cx="50" cy="60" r="15" fill="#FFFFFF" /><circle cx="50" cy="60" r="7" fill="${b}" /><circle cx="50" cy="32" r="8" fill="#FFFFFF" /><rect x="42" y="76" width="16" height="4" rx="2" fill="${b}" />`) },
  { id: 'drone', label: 'Drone', render: mk((a, b, m) => `<path d="M38 42 L24 28 M62 42 L76 28 M38 62 L24 76 M62 62 L76 76" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><ellipse cx="20" cy="25" rx="11" ry="5" fill="none" stroke="${b}" stroke-width="4.5" /><ellipse cx="80" cy="25" rx="11" ry="5" fill="none" stroke="${b}" stroke-width="4.5" /><ellipse cx="20" cy="79" rx="11" ry="5" fill="none" stroke="${b}" stroke-width="4.5" /><ellipse cx="80" cy="79" rx="11" ry="5" fill="none" stroke="${b}" stroke-width="4.5" /><rect x="36" y="42" width="28" height="20" rx="8" ${at(a, b, m)} /><circle cx="50" cy="64" r="5" fill="${b}" />`) },
  { id: 'robot', label: 'Robot', render: mk((a, b, m) => `<line x1="50" y1="22" x2="50" y2="12" stroke="${a}" stroke-width="5" stroke-linecap="round" /><circle cx="50" cy="9" r="5" fill="${b}" /><rect x="28" y="22" width="44" height="34" rx="10" ${at(a, b, m)} /><circle cx="41" cy="37" r="4.5" fill="#FFFFFF" /><circle cx="59" cy="37" r="4.5" fill="#FFFFFF" /><line x1="41" y1="48" x2="59" y2="48" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" /><rect x="34" y="60" width="32" height="24" rx="7" ${at(a, b, m, 1)} /><circle cx="50" cy="72" r="5" fill="${b}" /><rect x="18" y="62" width="10" height="20" rx="5" ${at(a, b, m)} /><rect x="72" y="62" width="10" height="20" rx="5" ${at(a, b, m)} /><rect x="38" y="84" width="9" height="10" rx="3" fill="${a}" /><rect x="53" y="84" width="9" height="10" rx="3" fill="${a}" />`) },
  { id: 'microphone', label: 'Microphone', render: mk((a, b, m) => `<rect x="38" y="10" width="24" height="38" rx="12" ${at(a, b, m)} /><path d="M42 24 L58 24 M41 33 L59 33 M44 42 L56 42" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" /><path d="M50 48 L50 66" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M28 58 A24 24 0 0 0 72 58" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><line x1="24" y1="86" x2="76" y2="86" stroke="${a}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'filmstrip', label: 'Film Strip', render: mk((a, b, m) => `<rect x="29" y="10" width="42" height="80" rx="5" ${at(a, b, m)} /><rect x="37" y="17" width="26" height="17" fill="${b}" /><rect x="37" y="41" width="26" height="17" fill="${b}" /><rect x="37" y="65" width="26" height="17" fill="${b}" />${[21, 34, 47, 60, 73, 86].map((y) => `<circle cx="33" cy="${y}" r="2.6" fill="#FFFFFF" /><circle cx="67" cy="${y}" r="2.6" fill="#FFFFFF" />`).join('')}`) },
  { id: 'microscope', label: 'Microscope', render: mk((a, b, m) => `<path d="M62 14 L50 44" stroke="${a}" stroke-width="13" stroke-linecap="round" fill="none" /><path d="M68 12 L57 10" stroke="${b}" stroke-width="9" stroke-linecap="round" fill="none" /><path d="M46 48 L30 62" stroke="${a}" stroke-width="9" stroke-linecap="round" fill="none" /><rect x="22" y="60" width="36" height="7" rx="3" fill="${b}" /><path d="M42 67 L42 78" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><rect x="24" y="78" width="44" height="9" rx="4" fill="${a}" /><circle cx="56" cy="52" r="5" fill="${b}" />`) },
  { id: 'flask', label: 'Lab Flask', render: mk((a, b, m) => `<path d="M43 12 L57 12 L57 34 L76 72 C79 79 74 86 66 86 L34 86 C26 86 21 79 24 72 L43 34 Z" ${at(a, b, m)} /><path d="M36 58 L64 58 L72 76 C73 80 70 83 66 83 L34 83 C30 83 27 80 28 76 Z" fill="${b}" /><circle cx="46" cy="68" r="3.4" fill="#FFFFFF" /><circle cx="56" cy="62" r="2.6" fill="#FFFFFF" /><rect x="38" y="8" width="24" height="7" rx="3" fill="${b}" />`) },
  { id: 'bandage', label: 'Bandage', render: mk((a, b, m) => `<g transform="rotate(-22 50 50)"><rect x="14" y="37" width="72" height="26" rx="13" ${at(a, b, m)} /><rect x="40" y="44" width="20" height="12" rx="5" fill="#FFFFFF" /><circle cx="26" cy="50" r="2.6" fill="#FFFFFF" /><circle cx="74" cy="50" r="2.6" fill="#FFFFFF" /><circle cx="33" cy="50" r="2.2" fill="#FFFFFF" /><circle cx="67" cy="50" r="2.2" fill="#FFFFFF" /></g>`) },
  { id: 'pillbottle', label: 'Pill Bottle', render: mk((a, b, m) => `<rect x="31" y="27" width="38" height="60" rx="10" ${at(a, b, m)} /><rect x="36" y="11" width="28" height="14" rx="4" ${at(a, b, m, 1)} /><path d="M43 14 L43 22 M50 14 L50 22 M57 14 L57 22" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" /><rect x="38" y="44" width="24" height="26" rx="4" fill="#FFFFFF" /><path d="M50 52 L50 62 M45 57 L55 57" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none" />`) },
  { id: 'bonsai', label: 'Bonsai Tree', render: mk((a, b, m) => `<circle cx="34" cy="24" r="13" ${at(a, b, m, 2)} /><circle cx="54" cy="18" r="15" ${at(a, b, m)} /><circle cx="70" cy="30" r="11" ${at(a, b, m, 2)} /><circle cx="46" cy="32" r="10" ${at(a, b, m, 1)} /><path d="M50 59 C48 48 52 40 58 32 M52 44 C44 40 38 34 36 26" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><polygon points="28,66 72,66 66,90 34,90" ${at(a, b, m, 1)} /><rect x="24" y="59" width="52" height="9" rx="4" ${at(a, b, m)} />`) },
  { id: 'aloeplant', label: 'Aloe Plant', render: mk((a, b, m) => `<ellipse cx="50" cy="30" rx="7" ry="24" ${at(a, b, m)} /><ellipse cx="36" cy="36" rx="6" ry="19" transform="rotate(-28 36 36)" ${at(a, b, m, 2)} /><ellipse cx="64" cy="36" rx="6" ry="19" transform="rotate(28 64 36)" ${at(a, b, m, 2)} /><ellipse cx="28" cy="46" rx="5" ry="14" transform="rotate(-52 28 46)" ${at(a, b, m)} /><ellipse cx="72" cy="46" rx="5" ry="14" transform="rotate(52 72 46)" ${at(a, b, m)} /><polygon points="28,62 72,62 66,90 34,90" ${at(a, b, m, 1)} /><rect x="24" y="55" width="52" height="9" rx="4" fill="${b}" />`) },
  { id: 'islandscene', label: 'Island Scene', render: mk((a, b, m) => `<circle cx="24" cy="24" r="10" fill="${b}" /><ellipse cx="52" cy="85" rx="37" ry="9" fill="${b}" /><path d="M46 81 C48 62 52 48 60 36" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><path d="M60 36 C48 24 34 22 24 28 M60 36 C58 20 48 12 36 12 M60 36 C72 22 86 20 94 28" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'cityskyline', label: 'City Skyline', render: mk((a, b, m) => `<circle cx="79" cy="21" r="10" fill="${b}" /><rect x="10" y="46" width="16" height="40" ${at(a, b, m)} /><rect x="29" y="30" width="18" height="56" ${at(a, b, m, 1)} /><rect x="50" y="52" width="15" height="34" ${at(a, b, m, 2)} /><rect x="68" y="38" width="17" height="48" ${at(a, b, m, 1)} /><rect x="88" y="56" width="9" height="30" ${at(a, b, m)} /><rect x="2" y="84" width="96" height="6" fill="${a}" /><circle cx="18" cy="56" r="2.4" fill="#FFFFFF" /><circle cx="38" cy="42" r="2.4" fill="#FFFFFF" /><circle cx="38" cy="56" r="2.4" fill="#FFFFFF" /><circle cx="76" cy="50" r="2.4" fill="#FFFFFF" /><circle cx="76" cy="64" r="2.4" fill="#FFFFFF" />`) },
  { id: 'lighthouse', label: 'Lighthouse', render: mk((a, b, m) => `<polygon points="24,27 40,30 24,37" fill="${b}" opacity=".45" /><polygon points="76,27 60,30 76,37" fill="${b}" opacity=".45" /><polygon points="38,88 42,34 58,34 62,88" ${at(a, b, m)} /><polygon points="40,72 60,72 61,82 39,82" fill="${b}" /><polygon points="41,54 59,54 60,64 40,64" fill="${b}" /><rect x="40" y="22" width="20" height="13" fill="${b}" /><rect x="46" y="25" width="8" height="7" fill="#FFFFFF" /><polygon points="36,22 50,10 64,22" ${at(a, b, m, 1)} /><ellipse cx="50" cy="90" rx="32" ry="6" fill="${b}" />`) },
  { id: 'windmill', label: 'Windmill', render: mk((a, b, m) => `<polygon points="38,90 44,44 56,44 62,90" ${at(a, b, m)} /><polygon points="50,42 44,10 54,8" ${at(a, b, m, 1)} /><polygon points="50,42 44,10 54,8" transform="rotate(90 50 42)" ${at(a, b, m, 1)} /><polygon points="50,42 44,10 54,8" transform="rotate(180 50 42)" ${at(a, b, m, 1)} /><polygon points="50,42 44,10 54,8" transform="rotate(270 50 42)" ${at(a, b, m, 1)} /><circle cx="50" cy="42" r="6" fill="${a}" /><rect x="45" y="74" width="10" height="16" fill="${b}" />`) },
  { id: 'barn', label: 'Barn', render: mk((a, b, m) => `<polygon points="14,88 14,46 32,24 68,24 86,46 86,88" ${at(a, b, m)} /><polygon points="14,46 32,24 68,24 86,46" fill="none" stroke="${b}" stroke-width="6" stroke-linejoin="round" /><rect x="40" y="58" width="20" height="30" fill="#FFFFFF" /><path d="M40 58 L60 88 M60 58 L40 88" stroke="${b}" stroke-width="4.5" fill="none" /><rect x="44" y="36" width="12" height="11" fill="${b}" />`) },
  { id: 'castle', label: 'Castle', render: mk((a, b, m) => `<rect x="14" y="48" width="72" height="40" ${at(a, b, m)} /><rect x="10" y="30" width="18" height="58" ${at(a, b, m, 1)} /><rect x="72" y="30" width="18" height="58" ${at(a, b, m, 1)} /><rect x="10" y="22" width="8" height="10" ${at(a, b, m, 1)} /><rect x="20" y="22" width="8" height="10" ${at(a, b, m, 1)} /><rect x="72" y="22" width="8" height="10" ${at(a, b, m, 1)} /><rect x="82" y="22" width="8" height="10" ${at(a, b, m, 1)} /><rect x="42" y="40" width="16" height="10" ${at(a, b, m)} /><path d="M42 88 L42 66 A8 8 0 0 1 58 66 L58 88 Z" fill="${b}" /><polygon points="19,22 19,10 31,15" fill="${b}" /><polygon points="81,22 81,10 69,15" fill="${b}" /><circle cx="19" cy="46" r="3.4" fill="#FFFFFF" /><circle cx="81" cy="46" r="3.4" fill="#FFFFFF" />`) },
  { id: 'bridge', label: 'Bridge', render: mk((a, b, m) => `<rect x="28" y="30" width="9" height="34" ${at(a, b, m, 1)} /><rect x="63" y="30" width="9" height="34" ${at(a, b, m, 1)} /><path d="M32 32 L8 58 M32 32 L50 58 M68 32 L92 58 M68 32 L50 58" stroke="${b}" stroke-width="4" fill="none" /><rect x="6" y="56" width="88" height="8" rx="3" ${at(a, b, m)} /><path d="M16 64 A34 34 0 0 0 84 64" fill="none" stroke="${b}" stroke-width="6" /><path d="M10 82 C20 76 30 82 40 79 C50 76 60 82 70 79 C78 77 84 80 90 79" ${lineAt(a, b, m)} />`) },
  { id: 'piano', label: 'Piano Keys', render: mk((a, b, m) => `<rect x="14" y="26" width="72" height="48" rx="5" ${at(a, b, m)} /><rect x="18" y="30" width="10" height="40" fill="#FFFFFF" /><rect x="30" y="30" width="10" height="40" fill="#FFFFFF" /><rect x="42" y="30" width="10" height="40" fill="#FFFFFF" /><rect x="54" y="30" width="10" height="40" fill="#FFFFFF" /><rect x="66" y="30" width="10" height="40" fill="#FFFFFF" /><rect x="26" y="30" width="7" height="24" fill="${b}" /><rect x="38" y="30" width="7" height="24" fill="${b}" /><rect x="56" y="30" width="7" height="24" fill="${b}" /><rect x="68" y="30" width="7" height="24" fill="${b}" />`) },
  { id: 'trumpet', label: 'Trumpet', render: mk((a, b, m) => `<polygon points="58,34 92,22 92,52 58,44" ${at(a, b, m)} /><rect x="18" y="32" width="42" height="13" rx="6" ${at(a, b, m, 1)} /><line x1="38" y1="32" x2="38" y2="22" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><line x1="50" y1="32" x2="50" y2="22" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><circle cx="38" cy="19" r="4.5" fill="${b}" /><circle cx="50" cy="19" r="4.5" fill="${b}" />`) },
  { id: 'radio', label: 'Radio', render: mk((a, b, m) => `<line x1="62" y1="24" x2="86" y2="6" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><rect x="16" y="28" width="68" height="48" rx="9" ${at(a, b, m)} /><circle cx="38" cy="54" r="13" fill="#FFFFFF" /><circle cx="38" cy="54" r="6" fill="${b}" /><rect x="58" y="38" width="18" height="10" rx="3" fill="#FFFFFF" /><circle cx="67" cy="62" r="5.5" fill="#FFFFFF" />`) },
  { id: 'recordplayer', label: 'Record Player', render: mk((a, b, m) => `<rect x="14" y="30" width="72" height="52" rx="7" ${at(a, b, m)} /><circle cx="42" cy="56" r="20" fill="${b}" /><circle cx="42" cy="56" r="7" fill="#FFFFFF" /><rect x="66" y="36" width="14" height="10" rx="3" fill="#FFFFFF" /><path d="M72 42 L52 58" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none" />`) },
  { id: 'cassette', label: 'Cassette Tape', render: mk((a, b, m) => `<rect x="13" y="26" width="74" height="48" rx="7" ${at(a, b, m)} /><rect x="21" y="34" width="58" height="20" rx="4" fill="#FFFFFF" /><circle cx="36" cy="44" r="6" fill="${b}" /><circle cx="64" cy="44" r="6" fill="${b}" /><polygon points="30,74 70,74 64,62 36,62" fill="#FFFFFF" /><circle cx="40" cy="68" r="2.6" fill="${a}" /><circle cx="60" cy="68" r="2.6" fill="${a}" />`) },
  { id: 'tornado', label: 'Tornado', render: mk((a, b, m) => `<path d="M22 18 L80 18 L68 30 L34 30 Z" ${at(a, b, m)} /><path d="M32 36 L70 36 L60 48 L42 48 Z" ${at(a, b, m, 1)} /><path d="M42 54 L62 54 L55 68 L49 68 Z" ${at(a, b, m, 2)} /><path d="M46 74 L58 74 L52 88 Z" fill="${b}" /><path d="M14 26 C24 22 34 26 42 24 M58 40 C68 36 78 40 86 37" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'windswirl', label: 'Wind Swirl', render: mk((a, b, m) => `<path d="M14 34 C34 22 58 30 66 44 M20 52 C38 42 60 48 70 60 M28 70 C42 62 58 66 68 74" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><path d="M66 44 L58 42 M70 60 L62 60 M68 74 L60 76" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'satellite', label: 'Satellite', render: mk((a, b, m) => `<rect x="38" y="36" width="24" height="28" rx="5" ${at(a, b, m)} /><rect x="6" y="42" width="28" height="16" rx="3" ${at(a, b, m, 1)} /><rect x="66" y="42" width="28" height="16" rx="3" ${at(a, b, m, 1)} /><path d="M20 44 L20 56 M28 44 L28 56 M72 44 L72 56 M80 44 L80 56" stroke="#FFFFFF" stroke-width="3" fill="none" /><path d="M50 36 L50 24" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="50" cy="20" r="5" fill="${b}" />`) },
  { id: 'comet', label: 'Comet', render: mk((a, b, m) => `<polygon points="34,44 8,18 40,26" fill="${b}" opacity=".8" /><polygon points="38,52 10,44 36,34" fill="${b}" opacity=".55" /><polygon points="40,38 18,8 46,22" fill="${b}" opacity=".65" /><circle cx="56" cy="56" r="20" ${at(a, b, m)} /><circle cx="50" cy="50" r="6" fill="#FFFFFF" />`) },
  { id: 'lifebuoy', label: 'Lifebuoy', render: mk((a, b, m) => `<circle cx="50" cy="50" r="34" fill="none" stroke="${a}" stroke-width="15" /><rect x="41" y="9" width="18" height="15" rx="3" fill="${b}" /><rect x="41" y="76" width="18" height="15" rx="3" fill="${b}" /><rect x="9" y="41" width="15" height="18" rx="3" fill="${b}" /><rect x="76" y="41" width="15" height="18" rx="3" fill="${b}" />`) },
  { id: 'buoy', label: 'Buoy', render: mk((a, b, m) => `<polygon points="50,12 66,44 34,44" ${at(a, b, m, 1)} /><rect x="30" y="44" width="40" height="13" fill="${b}" /><path d="M34 57 L66 57 L60 76 L40 76 Z" ${at(a, b, m)} /><circle cx="50" cy="10" r="5" fill="${a}" /><path d="M12 84 C22 78 32 84 42 81 C52 78 62 84 72 81 C78 79 84 81 88 83" ${lineAt(b, a, m)} />`) },
  { id: 'binoculars', label: 'Binoculars', render: mk((a, b, m) => `<rect x="22" y="30" width="20" height="44" rx="8" ${at(a, b, m)} /><rect x="58" y="30" width="20" height="44" rx="8" ${at(a, b, m, 1)} /><rect x="40" y="42" width="20" height="10" fill="${b}" /><ellipse cx="32" cy="32" rx="9" ry="5" fill="#FFFFFF" /><ellipse cx="68" cy="32" rx="9" ry="5" fill="#FFFFFF" />`) },
  { id: 'flashlight', label: 'Flashlight', render: mk((a, b, m) => `<g transform="rotate(-24 50 50)"><rect x="42" y="34" width="16" height="44" rx="6" ${at(a, b, m, 1)} /><polygon points="38,34 62,34 58,16 42,16" ${at(a, b, m)} /><circle cx="50" cy="24" r="5" fill="#FFFFFF" /></g><polygon points="62,14 86,6 80,24" fill="${b}" opacity=".5" /><polygon points="64,26 90,26 78,36" fill="${b}" opacity=".35" />`) },
  { id: 'canoe', label: 'Canoe', render: mk((a, b, m) => `<path d="M10 58 C26 76 74 76 90 58 L82 52 C64 64 36 64 18 52 Z" ${at(a, b, m)} /><path d="M28 56 L72 56" stroke="${b}" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M44 52 L58 30 M58 30 L66 26 M58 30 L52 22" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M12 84 C24 78 36 84 48 81 C60 78 72 84 84 80" ${lineAt(b, a, m)} />`) },
  { id: 'blender', label: 'Blender', render: mk((a, b, m) => `<path d="M34 14 L66 14 L60 52 L40 52 Z" ${at(a, b, m)} /><rect x="38" y="8" width="24" height="8" rx="3" fill="${b}" /><rect x="36" y="54" width="28" height="26" rx="5" ${at(a, b, m, 1)} /><circle cx="50" cy="66" r="5" fill="#FFFFFF" /><rect x="40" y="74" width="20" height="4" rx="2" fill="#FFFFFF" />`) },
  { id: 'fryingpan', label: 'Frying Pan', render: mk((a, b, m) => `<circle cx="42" cy="54" r="26" ${at(a, b, m)} /><circle cx="42" cy="54" r="17" fill="${b}" opacity=".9" /><circle cx="50" cy="50" r="8" fill="#FFFFFF" opacity=".85" /><rect x="62" y="46" width="30" height="11" rx="5.5" transform="rotate(24 77 51)" ${at(a, b, m, 1)} />`) },
  { id: 'whisk', label: 'Whisk', render: mk((a, b, m) => `<rect x="45" y="8" width="10" height="26" rx="5" ${at(a, b, m, 1)} /><path d="M50 34 C34 44 32 66 46 88 M50 34 C66 44 68 66 54 88 M50 34 L50 90 M50 34 C42 48 42 70 50 90 M50 34 C58 48 58 70 50 90" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'shovel', label: 'Shovel', render: mk((a, b, m) => `<path d="M38 14 A9 9 0 0 1 56 14 L54 26 L40 26 Z" fill="none" stroke="${a}" stroke-width="6" stroke-linejoin="round" /><line x1="47" y1="26" x2="47" y2="58" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><polygon points="36,58 58,58 54,84 C52 90 42 90 40,84 Z" ${at(a, b, m, 1)} />`) },
  { id: 'rake', label: 'Rake', render: mk((a, b, m) => `<line x1="50" y1="10" x2="50" y2="58" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M22 58 L50 70 L78 58" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><path d="M28 60 L26 74 M39 64 L38 79 M50 66 L50 82 M61 64 L62 79 M72 60 L74 74" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'wheelbarrow', label: 'Wheelbarrow', render: mk((a, b, m) => `<path d="M18 44 L66 44 L60 68 L26 68 Z" ${at(a, b, m)} /><path d="M24 44 C30 34 44 32 52 38" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" /><circle cx="36" cy="78" r="10" fill="none" stroke="${a}" stroke-width="6" /><path d="M58 62 L76 54 M62 68 L80 68" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" />`) },
  { id: 'greenhouse', label: 'Greenhouse', render: mk((a, b, m) => `<path d="M20 86 L20 48 A30 30 0 0 1 80 48 L80 86 Z" fill="none" stroke="${a}" stroke-width="6" stroke-linejoin="round" /><path d="M20 62 L80 62 M50 18 L50 86 M35 30 L35 86 M65 30 L65 86" stroke="${a}" stroke-width="4" fill="none" opacity=".7" /><ellipse cx="38" cy="76" rx="8" ry="10" ${at(a, b, m, 1)} /><ellipse cx="62" cy="76" rx="8" ry="10" ${at(a, b, m, 1)} /><rect x="45" y="68" width="10" height="18" fill="${b}" />`) },
  { id: 'raccoon', label: 'Raccoon', render: mk((a, b, m) => `<polygon points="26,34 32,14 46,26" ${at(a, b, m)} /><polygon points="74,34 68,14 54,26" ${at(a, b, m, 1)} /><circle cx="50" cy="56" r="29" ${at(a, b, m, 2)} /><ellipse cx="50" cy="52" rx="24" ry="13" fill="${b}" /><circle cx="38" cy="50" r="4.5" fill="#FFFFFF" /><circle cx="62" cy="50" r="4.5" fill="#FFFFFF" /><ellipse cx="50" cy="64" rx="10" ry="7" fill="#FFFFFF" /><ellipse cx="50" cy="61" rx="5" ry="3.5" fill="${a}" /><path d="M78 74 C90 78 92 88 84 92 C78 95 72 90 74 84" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'skunk', label: 'Skunk', render: mk((a, b, m) => `<path d="M62 70 C84 66 92 44 82 28 C76 18 62 16 56 26 C50 36 54 48 48 56" fill="none" stroke="${a}" stroke-width="13" stroke-linecap="round" /><path d="M64 58 C76 54 82 44 80 34" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" /><ellipse cx="42" cy="62" rx="24" ry="18" ${at(a, b, m, 1)} /><circle cx="34" cy="54" r="12" ${at(a, b, m, 1)} /><polygon points="28,44 30,32 40,40" ${at(a, b, m, 1)} /><ellipse cx="26" cy="58" rx="7" ry="5" fill="#FFFFFF" /><circle cx="32" cy="52" r="2.8" fill="#FFFFFF" /><rect x="32" y="78" width="8" height="12" rx="3" ${at(a, b, m, 1)} /><rect x="54" y="78" width="8" height="12" rx="3" ${at(a, b, m, 1)} />`) },
  { id: 'ant', label: 'Ant', render: mk((a, b, m) => `<ellipse cx="66" cy="56" rx="15" ry="11" ${at(a, b, m)} /><ellipse cx="46" cy="52" rx="10" ry="8" ${at(a, b, m, 1)} /><circle cx="32" cy="48" r="9" ${at(a, b, m, 2)} /><path d="M26 42 C20 32 14 28 8 28 M36 40 C34 29 29 24 24 21" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" /><path d="M42 60 L34 74 M50 62 L48 78 M58 60 L64 74 M70 50 L80 38 M74 58 L88 54" stroke="${a}" stroke-width="4.5" stroke-linecap="round" fill="none" />`) },
  { id: 'spider', label: 'Spider', render: mk((a, b, m) => `<ellipse cx="50" cy="58" rx="17" ry="21" ${at(a, b, m)} /><circle cx="50" cy="34" r="11" ${at(a, b, m, 1)} /><path d="M40 36 L22 24 M38 46 L16 42 M39 58 L18 64 M42 70 L26 84 M60 36 L78 24 M62 46 L84 42 M61 58 L82 64 M58 70 L74 84" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="46" cy="32" r="3" fill="#FFFFFF" /><circle cx="54" cy="32" r="3" fill="#FFFFFF" />`) },
  { id: 'caterpillar', label: 'Caterpillar', render: mk((a, b, m) => `<circle cx="72" cy="58" r="13" ${at(a, b, m)} /><circle cx="54" cy="62" r="11" ${at(a, b, m, 1)} /><circle cx="38" cy="64" r="10" ${at(a, b, m, 2)} /><circle cx="24" cy="65" r="9" ${at(a, b, m, 1)} /><circle cx="75" cy="55" r="3" fill="#FFFFFF" /><path d="M68 47 C64 38 60 34 54 32 M76 47 C76 37 79 31 84 27" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" /><circle cx="53" cy="30" r="4" fill="${b}" /><circle cx="85" cy="25" r="4" fill="${b}" /><path d="M14 78 C26 70 44 76 58 71 C70 67 82 72 90 68" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'monstera', label: 'Monstera Leaf', render: mk((a, b, m) => `<path d="M50 10 C72 18 84 40 82 62 C80 80 66 90 50 90 C34 90 20 80 18 62 C16 40 28 18 50 10 Z" ${at(a, b, m)} /><path d="M50 16 L50 88 M50 34 L70 26 M50 34 L30 26 M50 52 L74 44 M50 52 L26 44 M50 70 L70 64 M50 70 L30 64" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none" />`) },
  { id: 'fern', label: 'Fern', render: mk((a, b, m) => `<path d="M50 92 C50 64 50 40 52 14" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" />${[0, 1, 2, 3, 4, 5, 6].map((i) => { const y = 78 - i * 10, len = 20 - i * 2; return `<path d="M50 ${y} C ${50 - len * 0.5} ${y - 4} ${50 - len} ${y - 7} ${50 - len - 4} ${y - 12} M50 ${y} C ${50 + len * 0.5} ${y - 4} ${50 + len} ${y - 7} ${50 + len + 4} ${y - 12}" fill="none" stroke="${i % 2 ? b : a}" stroke-width="4.5" stroke-linecap="round" />`; }).join('')}`) },
  { id: 'rose', label: 'Rose', render: mk((a, b, m) => `<path d="M50 92 L50 62" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M50 78 C62 76 70 68 72 58 C62 60 54 68 50 78 Z" ${at(a, b, m, 1)} /><path d="M50 30 C62 30 70 40 68 50 C66 60 58 66 50 66 C42 66 34 60 32 50 C30 40 38 30 50 30 Z" ${at(a, b, m)} /><path d="M50 38 C58 38 62 44 60 50 C58 56 54 59 50 59 C46 59 42 56 41 51 C40 45 44 38 50 38 Z" fill="none" stroke="${b}" stroke-width="4.5" /><path d="M50 44 C54 44 56 48 54 51 C52 54 48 54 47 50 C46 47 48 44 50 44 Z" fill="${b}" />`) },
  { id: 'succulent', label: 'Succulent', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 8; i++) s += `<ellipse cx="50" cy="30" rx="8" ry="17" transform="rotate(${(i * 45).toFixed(1)} 50 50)" ${at(a, b, m, i)} />`; return s + `<circle cx="50" cy="50" r="10" ${at(a, b, m, 1)} /><circle cx="50" cy="50" r="4.5" fill="${a}" />`; }) },
  { id: 'waffle', label: 'Waffle', render: mk((a, b, m) => `<rect x="22" y="22" width="56" height="56" rx="12" ${at(a, b, m)} /><path d="M36 24 L36 76 M50 22 L50 78 M64 24 L64 76 M24 36 L76 36 M22 50 L78 50 M24 64 L76 64" stroke="${b}" stroke-width="4" fill="none" /><rect x="42" y="34" width="16" height="13" rx="3" transform="rotate(14 50 40)" fill="${b}" />`) },
  { id: 'pancakes', label: 'Pancakes', render: mk((a, b, m) => `<ellipse cx="46" cy="76" rx="34" ry="11" ${at(a, b, m, 1)} /><ellipse cx="48" cy="62" rx="32" ry="11" ${at(a, b, m)} /><ellipse cx="46" cy="48" rx="30" ry="11" ${at(a, b, m, 2)} /><path d="M38 40 C40 50 44 54 50 54 C58 54 62 50 64 42 C56 46 44 46 38 40 Z" fill="${b}" /><rect x="42" y="26" width="16" height="12" rx="3" transform="rotate(-8 50 32)" fill="${b}" />`) },
  { id: 'ramen', label: 'Ramen Bowl', render: mk((a, b, m) => `<path d="M16 44 L84 44 C82 68 68 84 50 84 C32 84 18 68 16 44 Z" ${at(a, b, m)} /><path d="M24 44 C30 34 40 36 44 42 M44 44 C50 33 62 34 67 42 M62 43 C68 35 76 37 79 44" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" /><path d="M62 30 L82 12 M70 34 L88 20" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><rect x="38" y="84" width="24" height="7" rx="3" fill="${b}" />`) },
  { id: 'taco', label: 'Taco', render: mk((a, b, m) => `<path d="M14 66 A36 36 0 0 1 86 66 Z" ${at(a, b, m, 1)} /><path d="M18 62 A32 32 0 0 1 82 62" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" /><circle cx="32" cy="44" r="7" fill="${a}" /><circle cx="46" cy="38" r="7" fill="${b}" /><circle cx="60" cy="38" r="7" fill="${a}" /><circle cx="71" cy="46" r="6" fill="${b}" /><line x1="14" y1="70" x2="86" y2="70" stroke="${a}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'sushiroll', label: 'Sushi Roll', render: mk((a, b, m) => `<circle cx="50" cy="50" r="36" ${at(a, b, m, 1)} /><circle cx="50" cy="50" r="26" fill="#FFFFFF" /><circle cx="50" cy="50" r="15" ${at(a, b, m)} /><circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'dumpling', label: 'Dumpling', render: mk((a, b, m) => `<path d="M14 68 C14 44 30 30 50 30 C70 30 86 44 86 68 C72 60 62 68 50 62 C38 68 28 60 14 68 Z" ${at(a, b, m)} /><path d="M34 38 C38 44 38 48 34 52 M50 34 L50 46 M66 38 C62 44 62 48 66 52" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" /><line x1="16" y1="74" x2="84" y2="74" stroke="${a}" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'croissant', label: 'Croissant', render: mk((a, b, m) => `<path d="M16 62 C22 38 46 26 68 34 C80 38 86 50 84 62 C74 52 62 48 50 52 C38 56 24 66 16 62 Z" ${at(a, b, m)} /><path d="M34 40 C30 50 30 58 34 66 M50 36 C46 48 46 58 50 68 M66 40 C62 50 62 58 66 64" fill="none" stroke="${b}" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'bus', label: 'Bus', render: mk((a, b, m) => `<rect x="12" y="24" width="76" height="46" rx="9" ${at(a, b, m)} /><rect x="18" y="31" width="64" height="16" rx="4" fill="#FFFFFF" /><line x1="32" y1="31" x2="32" y2="47" stroke="${a}" stroke-width="4" fill="none" /><line x1="50" y1="31" x2="50" y2="47" stroke="${a}" stroke-width="4" fill="none" /><line x1="68" y1="31" x2="68" y2="47" stroke="${a}" stroke-width="4" fill="none" /><circle cx="32" cy="72" r="10" fill="${b}" /><circle cx="68" cy="72" r="10" fill="${b}" /><circle cx="32" cy="72" r="4" fill="#FFFFFF" /><circle cx="68" cy="72" r="4" fill="#FFFFFF" /><rect x="12" y="56" width="76" height="6" fill="${b}" />`) },
  { id: 'truck', label: 'Truck', render: mk((a, b, m) => `<rect x="10" y="26" width="46" height="40" rx="4" ${at(a, b, m)} /><polygon points="56,38 72,38 82,52 82,66 56,66" ${at(a, b, m, 1)} /><rect x="62" y="42" width="13" height="11" rx="2" fill="#FFFFFF" /><circle cx="28" cy="70" r="10" fill="${b}" /><circle cx="68" cy="70" r="10" fill="${b}" /><circle cx="28" cy="70" r="4" fill="#FFFFFF" /><circle cx="68" cy="70" r="4" fill="#FFFFFF" /><line x1="10" y1="66" x2="82" y2="66" stroke="${b}" stroke-width="5" fill="none" />`) },
  { id: 'motorcycle', label: 'Motorcycle', render: mk((a, b, m) => `<circle cx="26" cy="70" r="15" fill="none" stroke="${a}" stroke-width="7" /><circle cx="74" cy="70" r="15" fill="none" stroke="${a}" stroke-width="7" /><path d="M26 70 L46 48 L64 52 L74 70 M46 48 L58 70 M58 70 L40 70 M26 70 L38 56" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><path d="M64 52 L70 38 M62 36 L74 36" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M36 46 L50 44" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><circle cx="50" cy="66" r="6" fill="${a}" />`) },
  { id: 'jet', label: 'Jet Plane', render: mk((a, b, m) => `<path d="M6 56 C30 40 62 34 92 38 C94 44 90 48 82 50 L40 60 C24 62 12 60 6 56 Z" ${at(a, b, m)} /><polygon points="44,48 26,28 40,26 54,44" ${at(a, b, m, 1)} /><polygon points="16,52 8,36 20,38 26,50" ${at(a, b, m, 1)} /><circle cx="74" cy="44" r="4" fill="#FFFFFF" /><circle cx="60" cy="47" r="3.4" fill="#FFFFFF" />`) },
  { id: 'gamepad', label: 'Game Controller', render: mk((a, b, m) => `<path d="M28 34 L72 34 C84 34 90 46 86 60 L82 72 C80 78 72 78 68 72 L62 64 L38 64 L32 72 C28 78 20 78 18 72 L14 60 C10 46 16 34 28 34 Z" ${at(a, b, m)} /><path d="M30 48 L38 48 M34 44 L34 52" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" fill="none" /><circle cx="64" cy="45" r="4" fill="${b}" /><circle cx="73" cy="53" r="4" fill="${b}" /><circle cx="55" cy="53" r="4" fill="#FFFFFF" />`) },
  { id: 'vrheadset', label: 'VR Headset', render: mk((a, b, m) => `<path d="M20 36 L80 36 C88 36 90 44 88 56 L84 68 C83 73 78 74 72 72 L60 68 L40 68 L28 72 C22 74 17 73 16 68 L12 56 C10 44 12 36 20 36 Z" ${at(a, b, m)} /><rect x="36" y="48" width="28" height="12" rx="5" fill="#FFFFFF" /><path d="M12 44 C4 48 4 60 12 64 M88 44 C96 48 96 60 88 64" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'projector', label: 'Projector', render: mk((a, b, m) => `<rect x="18" y="38" width="52" height="34" rx="7" ${at(a, b, m)} /><circle cx="62" cy="55" r="10" fill="#FFFFFF" /><circle cx="62" cy="55" r="5" fill="${b}" /><rect x="26" y="46" width="16" height="6" rx="3" fill="#FFFFFF" /><polygon points="72,48 94,38 94,70 72,62" fill="${b}" opacity=".45" /><path d="M28 72 L22 84 M60 72 L66 84" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" />`) },
  { id: 'printer', label: 'Printer', render: mk((a, b, m) => `<rect x="28" y="18" width="44" height="26" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><rect x="16" y="40" width="68" height="26" rx="6" ${at(a, b, m)} /><rect x="23" y="63" width="54" height="24" rx="3" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><path d="M32 72 L68 72 M32 79 L56 79" stroke="${b}" stroke-width="3.5" stroke-linecap="round" fill="none" /><circle cx="74" cy="48" r="3.4" fill="${b}" />`) },
  { id: 'handbag', label: 'Handbag', render: mk((a, b, m) => `<path d="M24 40 L76 40 L82 84 C82 88 78 90 74 90 L26 90 C22 90 18 88 18 84 Z" ${at(a, b, m)} /><path d="M36 40 C36 22 64 22 64 40" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><rect x="42" y="52" width="16" height="10" rx="3" fill="${b}" />`) },
  { id: 'highheel', label: 'High Heel', render: mk((a, b, m) => `<path d="M16 22 C26 40 38 52 54 58 L82 64 C86 65 86 72 81 73 L34 76 C28 76 24 72 24 66 L24 34 C24 28 14 26 16 22 Z" ${at(a, b, m)} /><rect x="26" y="66" width="9" height="22" transform="rotate(8 30 77)" fill="${b}" /><path d="M30 34 C38 44 48 50 60 54" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'necktie', label: 'Neck Tie', render: mk((a, b, m) => `<polygon points="42,14 58,14 54,30 46,30" ${at(a, b, m, 1)} /><polygon points="46,30 54,30 60,64 50,84 40,64" ${at(a, b, m)} />`) },
  { id: 'bowtie', label: 'Bow Tie', render: mk((a, b, m) => `<polygon points="46,38 14,24 14,76 46,62" ${at(a, b, m)} /><polygon points="54,38 86,24 86,76 54,62" ${at(a, b, m, 1)} /><rect x="42" y="40" width="16" height="20" rx="4" fill="${b}" />`) },
  { id: 'tophat', label: 'Top Hat', render: mk((a, b, m) => `<rect x="30" y="18" width="40" height="46" rx="4" ${at(a, b, m)} /><rect x="30" y="52" width="40" height="9" fill="${b}" /><ellipse cx="50" cy="68" rx="38" ry="9" ${at(a, b, m, 1)} />`) },
  { id: 'christmastree', label: 'Christmas Tree', render: mk((a, b, m) => `<polygon points="50,4 54,14 64,14 56,20 59,30 50,24 41,30 44,20 36,14 46,14" fill="${b}" /><polygon points="50,26 72,52 28,52" ${at(a, b, m)} /><polygon points="50,44 78,72 22,72" ${at(a, b, m, 1)} /><rect x="44" y="72" width="12" height="14" fill="${b}" /><circle cx="42" cy="44" r="3.6" fill="${b}" /><circle cx="58" cy="52" r="3.6" fill="#FFFFFF" /><circle cx="36" cy="62" r="3.6" fill="${b}" /><circle cx="64" cy="64" r="3.6" fill="${b}" />`) },
  { id: 'easteregg', label: 'Easter Egg', render: mk((a, b, m) => `<ellipse cx="50" cy="52" rx="27" ry="36" ${at(a, b, m)} /><path d="M26 44 L34 36 L42 44 L50 36 L58 44 L66 36 L74 44" fill="none" stroke="${b}" stroke-width="4.5" stroke-linejoin="round" /><circle cx="40" cy="62" r="4" fill="${b}" /><circle cx="56" cy="68" r="4" fill="${b}" /><circle cx="62" cy="56" r="3.4" fill="${b}" /><path d="M24 76 C36 84 64 84 76 76" fill="none" stroke="${b}" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'firework', label: 'Firework', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 10; i++) { const t = (i / 10) * Math.PI * 2; const x1 = 50 + 14 * Math.cos(t), y1 = 42 + 14 * Math.sin(t), x2 = 50 + 32 * Math.cos(t), y2 = 42 + 32 * Math.sin(t); s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${i % 2 ? b : a}" stroke-width="5" stroke-linecap="round" /><circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="3.6" fill="${i % 2 ? a : b}" />`; } return s + `<circle cx="50" cy="42" r="7" ${at(a, b, m, 1)} /><path d="M50 76 C56 70 62 72 68 76 M50 76 C44 70 38 72 32 76" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`; }) },
  { id: 'gear', label: 'Gear', render: mk((a, b, m) => { let s = `<circle cx="50" cy="50" r="24" ${at(a, b, m)} />`; for (let i = 0; i < 8; i++) s += `<rect x="44" y="6" width="12" height="16" rx="3" transform="rotate(${(i * 45).toFixed(1)} 50 50)" ${at(a, b, m)} />`; return s + `<circle cx="50" cy="50" r="11" fill="#FFFFFF" />`; }) },
  { id: 'squarespiral', label: 'Square Spiral', render: mk((a, b, m) => `<path d="M50 50 L72 50 L72 72 L28 72 L28 28 L84 28 L84 84 L16 84 L16 16 L92 16" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" /><circle cx="50" cy="50" r="6" fill="${b}" />`) },
  { id: 'harmonica', label: 'Harmonica', render: mk((a, b, m) => `<rect x="14" y="36" width="72" height="28" rx="7" ${at(a, b, m)} /><path d="M22 50 L78 50" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" fill="none" /><circle cx="30" cy="50" r="3" fill="#FFFFFF" /><circle cx="42" cy="50" r="3" fill="#FFFFFF" /><circle cx="54" cy="50" r="3" fill="#FFFFFF" /><circle cx="66" cy="50" r="3" fill="#FFFFFF" /><rect x="14" y="42" width="72" height="5" fill="${b}" />`) },
  { id: 'accordion', label: 'Accordion', render: mk((a, b, m) => `<rect x="60" y="26" width="20" height="48" rx="4" ${at(a, b, m, 1)} /><path d="M28 32 L60 38 L60 66 L28 72 Z" ${at(a, b, m)} /><path d="M36 36 L36 68 M44 38 L44 66 M52 40 L52 64" stroke="${b}" stroke-width="4" fill="none" /><circle cx="70" cy="36" r="3.4" fill="#FFFFFF" /><circle cx="70" cy="50" r="3.4" fill="#FFFFFF" /><circle cx="70" cy="64" r="3.4" fill="#FFFFFF" />`) },
  { id: 'flute', label: 'Flute', render: mk((a, b, m) => `<g transform="rotate(32 50 50)"><rect x="12" y="44" width="76" height="11" rx="5.5" ${at(a, b, m)} /><circle cx="30" cy="49.5" r="3" fill="#FFFFFF" /><circle cx="44" cy="49.5" r="3" fill="#FFFFFF" /><circle cx="58" cy="49.5" r="3" fill="#FFFFFF" /><circle cx="72" cy="49.5" r="3" fill="#FFFFFF" /><rect x="12" y="44" width="16" height="11" fill="${b}" /></g>`) },
  { id: 'stethoscope', label: 'Stethoscope', render: mk((a, b, m) => `<path d="M28 14 L28 44 C28 62 44 70 54 62 C62 56 62 46 56 42" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><circle cx="28" cy="12" r="6" fill="${b}" /><circle cx="56" cy="40" r="11" ${at(a, b, m, 1)} /><circle cx="56" cy="40" r="5.5" fill="#FFFFFF" />`) },
  { id: 'saw', label: 'Hand Saw', render: mk((a, b, m) => `<polygon points="8,34 58,26 58,52 12,58" ${at(a, b, m)} /><path d="M14 57 L20 50 L28 55 L36 50 L44 55 L52 51 L58 53" fill="none" stroke="${b}" stroke-width="4" stroke-linejoin="round" /><rect x="58" y="24" width="26" height="30" rx="8" ${at(a, b, m, 1)} /><rect x="66" y="32" width="11" height="14" rx="5" fill="#FFFFFF" />`) },
  { id: 'drill', label: 'Drill', render: mk((a, b, m) => `<rect x="14" y="24" width="38" height="22" rx="6" ${at(a, b, m)} /><polygon points="52,30 66,35 52,40" fill="${b}" /><line x1="66" y1="35" x2="82" y2="35" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><rect x="24" y="44" width="12" height="26" rx="4" transform="rotate(10 30 57)" ${at(a, b, m, 1)} /><rect x="18" y="70" width="22" height="9" rx="4" fill="${b}" /><circle cx="30" cy="35" r="4" fill="#FFFFFF" />`) },
  { id: 'ladder', label: 'Ladder', render: mk((a, b, m) => `<path d="M34 10 L34 90 M66 10 L66 90" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M34 28 L66 28 M34 46 L66 46 M34 64 L66 64 M34 82 L66 82" stroke="${b}" stroke-width="6" stroke-linecap="round" fill="none" />`) },
  { id: 'pliers', label: 'Pliers', render: mk((a, b, m) => `<path d="M38 12 L50 34 L44 40 L28 24 Z" ${at(a, b, m)} /><path d="M62 12 L50 34 L56 40 L72 24 Z" ${at(a, b, m, 1)} /><path d="M44 42 L30 84 M56 42 L70 84" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none" /><circle cx="50" cy="42" r="5.5" fill="${b}" />`) },
  { id: 'tape-measure', label: 'Tape Measure', render: mk((a, b, m) => `<rect x="16" y="30" width="38" height="38" rx="11" ${at(a, b, m)} /><circle cx="35" cy="49" r="10" fill="#FFFFFF" /><circle cx="35" cy="49" r="4.5" fill="${a}" /><rect x="52" y="52" width="34" height="12" rx="3" fill="${b}" /><path d="M86 52 L86 66" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'spatula', label: 'Spatula', render: mk((a, b, m) => `<rect x="44" y="46" width="12" height="40" rx="5" ${at(a, b, m, 1)} /><path d="M32 14 L68 14 L64 46 L36 46 Z" ${at(a, b, m)} /><rect x="38" y="20" width="24" height="5" rx="2.5" fill="#FFFFFF" />`) },
  { id: 'ladle', label: 'Ladle', render: mk((a, b, m) => `<line x1="62" y1="12" x2="38" y2="52" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><circle cx="34" cy="64" r="5" fill="${b}" /><path d="M14 62 A21 21 0 0 0 54 62 Z" ${at(a, b, m)} />`) },
  { id: 'grater', label: 'Grater', render: mk((a, b, m) => `<path d="M32 12 L68 12 L62 84 L38 84 Z" ${at(a, b, m)} /><circle cx="44" cy="32" r="3.2" fill="#FFFFFF" /><circle cx="56" cy="32" r="3.2" fill="#FFFFFF" /><circle cx="44" cy="47" r="3.2" fill="#FFFFFF" /><circle cx="56" cy="47" r="3.2" fill="#FFFFFF" /><circle cx="44" cy="62" r="3.2" fill="#FFFFFF" /><circle cx="56" cy="62" r="3.2" fill="#FFFFFF" /><rect x="40" y="6" width="20" height="8" rx="3" fill="${b}" />`) },
  { id: 'cuttingboard', label: 'Cutting Board', render: mk((a, b, m) => `<rect x="18" y="26" width="58" height="52" rx="10" ${at(a, b, m)} /><circle cx="66" cy="38" r="5" fill="#FFFFFF" /><circle cx="40" cy="56" r="12" fill="${b}" /><path d="M36 52 C38 46 44 46 45 52 M40 62 C44 58 48 62 50 58" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" />`) },
  { id: 'bathtub', label: 'Bathtub', render: mk((a, b, m) => `<path d="M14 44 L86 44 C84 66 72 78 50 78 C28 78 16 66 14 44 Z" ${at(a, b, m)} /><rect x="14" y="40" width="72" height="8" rx="4" fill="${b}" /><path d="M28 78 L24 88 M72 78 L76 88" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M74 44 C78 32 74 24 66 22" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><circle cx="38" cy="34" r="6" fill="#FFFFFF" opacity=".9" /><circle cx="52" cy="30" r="5" fill="#FFFFFF" opacity=".9" />`) },
  { id: 'showerhead', label: 'Shower Head', render: mk((a, b, m) => `<path d="M24 14 L50 14 L62 28" fill="none" stroke="${a}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" /><path d="M48 24 L82 24 C86 24 88 30 85 34 L60 42 C52 44 46 36 48 24 Z" ${at(a, b, m, 1)} /><path d="M54 50 L50 62 M66 48 L64 60 M76 44 L76 56" stroke="${b}" stroke-width="4.5" stroke-linecap="round" fill="none" />`) },
  { id: 'toothbrush', label: 'Toothbrush', render: mk((a, b, m) => `<g transform="rotate(-28 50 50)"><rect x="42" y="30" width="13" height="54" rx="6" ${at(a, b, m)} /><rect x="40" y="12" width="17" height="20" rx="4" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><path d="M43 16 L43 28 M48.5 16 L48.5 28 M54 16 L54 28" stroke="${b}" stroke-width="3" fill="none" /></g>`) },
  { id: 'mirror', label: 'Mirror', render: mk((a, b, m) => `<ellipse cx="50" cy="46" rx="24" ry="32" ${at(a, b, m)} /><ellipse cx="50" cy="46" rx="17" ry="24" fill="#FFFFFF" opacity=".85" /><path d="M42 34 L52 58 M50 30 L58 46" stroke="${a}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".55" /><path d="M50 78 L50 86" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><rect x="34" y="85" width="32" height="6" rx="3" fill="${b}" />`) },
  { id: 'floorlamp', label: 'Floor Lamp', render: mk((a, b, m) => `<polygon points="36,12 64,12 70,38 30,38" ${at(a, b, m, 1)} /><circle cx="50" cy="42" r="5" fill="#FFFFFF" /><line x1="50" y1="38" x2="50" y2="80" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><ellipse cx="50" cy="84" rx="18" ry="5" ${at(a, b, m)} />`) },
  { id: 'sofa', label: 'Sofa', render: mk((a, b, m) => `<rect x="22" y="34" width="56" height="26" rx="10" ${at(a, b, m)} /><rect x="12" y="48" width="16" height="26" rx="7" ${at(a, b, m, 1)} /><rect x="72" y="48" width="16" height="26" rx="7" ${at(a, b, m, 1)} /><rect x="28" y="58" width="44" height="16" rx="6" ${at(a, b, m, 2)} /><rect x="24" y="74" width="8" height="12" fill="${b}" /><rect x="68" y="74" width="8" height="12" fill="${b}" /><rect x="36" y="42" width="12" height="12" rx="3" fill="#FFFFFF" opacity=".8" />`) },
  { id: 'bookshelf', label: 'Bookshelf', render: mk((a, b, m) => `<rect x="20" y="14" width="60" height="72" fill="none" stroke="${a}" stroke-width="6" /><path d="M20 38 L80 38 M20 62 L80 62" stroke="${a}" stroke-width="5" fill="none" /><rect x="26" y="21" width="8" height="16" fill="${b}" /><rect x="37" y="23" width="7" height="14" fill="${a}" /><rect x="28" y="45" width="9" height="16" fill="${a}" /><rect x="40" y="45" width="8" height="16" fill="${b}" /><rect x="54" y="69" width="16" height="11" fill="${b}" />`) },
  { id: 'bed', label: 'Bed', render: mk((a, b, m) => `<rect x="16" y="30" width="10" height="44" rx="4" ${at(a, b, m, 1)} /><rect x="24" y="54" width="62" height="16" rx="6" ${at(a, b, m)} /><rect x="28" y="44" width="22" height="13" rx="5" fill="#FFFFFF" /><path d="M54 58 L86 58 L86 70 L54 70 Z" fill="${b}" /><rect x="24" y="70" width="8" height="12" fill="${a}" /><rect x="78" y="70" width="8" height="12" fill="${a}" />`) },
  { id: 'shipwheel', label: 'Ship Wheel', render: mk((a, b, m) => `<circle cx="50" cy="50" r="26" fill="none" stroke="${a}" stroke-width="8" /><circle cx="50" cy="50" r="9" ${at(a, b, m, 1)} /><path d="M50 14 L50 30 M50 70 L50 86 M14 50 L30 50 M70 50 L86 50 M25 25 L36 36 M64 64 L75 75 M75 25 L64 36 M36 64 L25 75" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" />`) },
  { id: 'cablecar', label: 'Cable Car', render: mk((a, b, m) => `<line x1="4" y1="20" x2="96" y2="20" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><line x1="50" y1="20" x2="50" y2="34" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><rect x="28" y="34" width="44" height="38" rx="8" ${at(a, b, m)} /><rect x="34" y="41" width="32" height="15" rx="4" fill="#FFFFFF" /><line x1="50" y1="41" x2="50" y2="56" stroke="${a}" stroke-width="4" fill="none" /><rect x="28" y="62" width="44" height="7" fill="${b}" />`) },
  { id: 'ferriswheel', label: 'Ferris Wheel', render: mk((a, b, m) => { let s = `<circle cx="50" cy="44" r="34" fill="none" stroke="${a}" stroke-width="6" />`; for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2; const x = 50 + 34 * Math.cos(t), y = 44 + 34 * Math.sin(t); s += `<line x1="50" y1="44" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${b}" stroke-width="4" /><rect x="${(x - 6).toFixed(1)}" y="${y.toFixed(1)}" width="12" height="10" rx="3" fill="${i % 2 ? a : b}" />`; } return s + `<circle cx="50" cy="44" r="7" ${at(a, b, m, 1)} /><path d="M50 44 L34 88 M50 44 L66 88" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" />`; }) },
  { id: 'waterfall', label: 'Waterfall', render: mk((a, b, m) => `<rect x="14" y="18" width="18" height="52" ${at(a, b, m, 1)} /><rect x="68" y="18" width="18" height="52" ${at(a, b, m, 1)} /><path d="M32 20 L68 20 L64 70 L36 70 Z" fill="none" stroke="${b}" stroke-width="6" stroke-linejoin="round" /><path d="M42 24 L40 66 M50 24 L50 68 M58 24 L60 66" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none" opacity=".8" /><ellipse cx="50" cy="80" rx="34" ry="8" ${at(a, b, m)} />`) },
  { id: 'volcano', label: 'Volcano', render: mk((a, b, m) => `<path d="M14 86 L38 32 L62 32 L86 86 Z" ${at(a, b, m)} /><ellipse cx="50" cy="32" rx="13" ry="5" fill="${b}" /><path d="M46 36 C44 46 48 52 44 60 M56 38 C58 48 54 54 58 62" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" /><circle cx="38" cy="20" r="6" fill="${a}" opacity=".7" /><circle cx="52" cy="13" r="8" fill="${a}" opacity=".55" /><circle cx="65" cy="21" r="5" fill="${a}" opacity=".75" />`) },
  { id: 'aurora', label: 'Aurora', render: mk((a, b, m) => `<path d="M8 30 C28 14 48 38 66 24 C78 15 88 20 94 26" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round" opacity=".85" /><path d="M10 46 C30 30 50 54 68 40 C80 31 88 36 92 42" fill="none" stroke="${b}" stroke-width="9" stroke-linecap="round" opacity=".7" /><path d="M14 62 C32 48 52 68 70 56 C80 50 86 54 90 58" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" opacity=".5" /><circle cx="20" cy="18" r="3" fill="${b}" /><circle cx="80" cy="14" r="2.6" fill="${a}" /><circle cx="62" cy="10" r="2.2" fill="${b}" />`) },
  { id: 'bat', label: 'Bat', render: mk((a, b, m) => `<path d="M44 44 C34 28 18 24 8 34 C14 40 12 46 18 50 C24 54 30 48 34 54 C38 60 42 56 44 52 Z" ${at(a, b, m)} /><path d="M56 44 C66 28 82 24 92 34 C86 40 88 46 82 50 C76 54 70 48 66 54 C62 60 58 56 56 52 Z" ${at(a, b, m, 1)} /><ellipse cx="50" cy="56" rx="11" ry="15" ${at(a, b, m, 2)} /><polygon points="42,42 44,32 48,40" ${at(a, b, m, 2)} /><polygon points="58,42 56,32 52,40" ${at(a, b, m, 2)} /><circle cx="46" cy="50" r="2.4" fill="#FFFFFF" /><circle cx="54" cy="50" r="2.4" fill="#FFFFFF" /><path d="M47 59 L53 59 L50 63 Z" fill="#FFFFFF" />`) },
  { id: 'otter', label: 'Otter', render: mk((a, b, m) => `<path d="M18 62 C30 48 56 46 72 56 C80 61 78 72 66 74 L30 76 C18 76 12 70 18 62 Z" ${at(a, b, m)} /><circle cx="28" cy="50" r="13" ${at(a, b, m, 1)} /><ellipse cx="24" cy="54" rx="7" ry="5" fill="#FFFFFF" /><circle cx="26" cy="47" r="2.6" fill="#FFFFFF" /><path d="M72 62 C84 64 90 72 88 80" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round" /><path d="M14 84 C26 78 38 84 50 81 C62 78 74 84 86 80" ${lineAt(b, a, m)} />`) },
  { id: 'seal', label: 'Seal', render: mk((a, b, m) => `<path d="M16 64 C30 50 58 44 76 52 C84 56 82 66 72 68 L28 72 C16 72 10 70 16 64 Z" ${at(a, b, m)} /><circle cx="28" cy="56" r="12" ${at(a, b, m, 1)} /><ellipse cx="24" cy="59" rx="6" ry="4.5" fill="#FFFFFF" /><circle cx="26" cy="53" r="2.4" fill="#FFFFFF" /><polygon points="74,54 90,46 88,62 78,64" ${at(a, b, m, 1)} /><polygon points="40,72 50,72 46,82 36,82" fill="${b}" />`) },
  { id: 'dinosaur', label: 'Dinosaur', render: mk((a, b, m) => `<path d="M30 30 L42 26 L46 40 L58 46 L62 66 L54 66 L52 56 L38 58 L36 70 L28 70 L28 54 C24 46 25 36 30 30 Z" ${at(a, b, m)} /><path d="M60 48 L84 38 L86 50 L64 60 Z" ${at(a, b, m, 1)} /><circle cx="38" cy="34" r="3" fill="#FFFFFF" /><circle cx="44" cy="48" r="4" fill="${b}" /><circle cx="36" cy="52" r="3.4" fill="${b}" /><path d="M14 80 C30 74 52 80 68 75 C78 72 86 76 90 74" ${lineAt(b, a, m)} />`) },
  { id: 'burrito', label: 'Burrito', render: mk((a, b, m) => `<g transform="rotate(-18 50 56)"><rect x="18" y="42" width="64" height="27" rx="13" ${at(a, b, m)} /><circle cx="78" cy="55" r="10" fill="${b}" /><path d="M30 48 L46 48 M34 56 L52 56 M42 64 L58 64" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none" /></g>`) },
  { id: 'sandwich', label: 'Sandwich', render: mk((a, b, m) => `<polygon points="18,66 50,30 82,66" ${at(a, b, m)} /><path d="M18 60 C28 52 38 62 50 56 C62 50 72 60 82 60 L82 68 L18 68 Z" fill="${b}" /><line x1="14" y1="72" x2="86" y2="72" stroke="${a}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'hotdog', label: 'Hot Dog', render: mk((a, b, m) => `<rect x="12" y="42" width="76" height="30" rx="15" ${at(a, b, m, 1)} /><ellipse cx="50" cy="52" rx="34" ry="13" ${at(a, b, m)} /><path d="M26 50 L34 56 L42 50 L50 56 L58 50 L66 56 L74 50" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />`) },
  { id: 'bento', label: 'Bento Box', render: mk((a, b, m) => `<rect x="14" y="28" width="72" height="48" rx="8" ${at(a, b, m)} /><rect x="20" y="34" width="30" height="36" rx="5" fill="#FFFFFF" /><circle cx="29" cy="46" r="6" fill="${b}" /><circle cx="41" cy="60" r="5" fill="${b}" /><rect x="54" y="34" width="26" height="16" rx="4" fill="${b}" /><rect x="54" y="54" width="26" height="16" rx="4" fill="${b}" opacity=".7" />`) },
  { id: 'candy', label: 'Candy', render: mk((a, b, m) => `<polygon points="36,50 12,34 16,50 12,66" ${at(a, b, m, 1)} /><polygon points="64,50 88,34 84,50 88,66" ${at(a, b, m, 1)} /><circle cx="50" cy="50" r="17" ${at(a, b, m)} /><path d="M42 42 C46 48 54 52 58 58" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'lollipop', label: 'Lollipop', render: mk((a, b, m) => `<rect x="46" y="56" width="8" height="36" rx="4" transform="rotate(14 50 74)" fill="${b}" /><circle cx="46" cy="38" r="24" ${at(a, b, m)} /><path d="M46 38 m-14 0 a14 14 0 1 1 14 14 a8 8 0 1 0 -8 -8" fill="none" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'milkshake', label: 'Milkshake', render: mk((a, b, m) => `<path d="M32 36 L68 36 L63 88 L37 88 Z" ${at(a, b, m)} /><path d="M56 36 L70 12" stroke="${b}" stroke-width="6" stroke-linecap="round" fill="none" /><circle cx="38" cy="30" r="10" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="52" cy="24" r="11" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="64" cy="31" r="8" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="52" cy="13" r="5" fill="${b}" />`) },
  { id: 'bubbletea', label: 'Bubble Tea', render: mk((a, b, m) => `<path d="M28 30 L72 30 L67 88 L33 88 Z" ${at(a, b, m)} /><rect x="26" y="24" width="48" height="9" rx="4" fill="${b}" /><path d="M56 24 L68 4" stroke="${b}" stroke-width="8" stroke-linecap="round" fill="none" /><circle cx="40" cy="78" r="5" fill="${b}" /><circle cx="52" cy="82" r="5" fill="${b}" /><circle cx="62" cy="76" r="5" fill="${b}" /><circle cx="46" cy="68" r="4.4" fill="${b}" />`) },
  { id: 'watch', label: 'Wristwatch', render: mk((a, b, m) => `<rect x="39" y="6" width="22" height="24" rx="5" ${at(a, b, m, 1)} /><rect x="39" y="70" width="22" height="24" rx="5" ${at(a, b, m, 1)} /><circle cx="50" cy="50" r="24" ${at(a, b, m)} /><circle cx="50" cy="50" r="17" fill="#FFFFFF" /><path d="M50 50 L50 39 M50 50 L59 55" stroke="${a}" stroke-width="4" stroke-linecap="round" fill="none" /><circle cx="50" cy="50" r="2.8" fill="${b}" />`) },
  { id: 'necklace', label: 'Necklace', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 11; i++) { const t = Math.PI * (0.12 + (i / 10) * 0.76); s += `<circle cx="${(50 + 30 * Math.cos(t)).toFixed(1)}" cy="${(24 + 34 * Math.sin(t)).toFixed(1)}" r="3.4" fill="${i % 2 ? b : a}" />`; } return s + `<polygon points="50,66 61,78 50,94 39,78" ${at(a, b, m, 1)} />`; }) },
  { id: 'ring', label: 'Ring', render: mk((a, b, m) => `<circle cx="50" cy="60" r="24" fill="none" stroke="${a}" stroke-width="8" /><polygon points="50,14 62,28 50,42 38,28" ${at(a, b, m, 1)} /><polygon points="50,14 56,22 50,30 44,22" fill="#FFFFFF" opacity=".8" />`) },
  { id: 'joystick', label: 'Joystick', render: mk((a, b, m) => `<path d="M28 86 L38 60 L62 60 L72 86 Z" ${at(a, b, m, 1)} /><line x1="50" y1="62" x2="62" y2="32" stroke="${a}" stroke-width="8" stroke-linecap="round" fill="none" /><circle cx="64" cy="27" r="11" fill="${b}" /><rect x="18" y="84" width="64" height="8" rx="4" fill="${a}" />`) },
  { id: 'usbdrive', label: 'USB Drive', render: mk((a, b, m) => `<g transform="rotate(-20 50 50)"><rect x="42" y="46" width="18" height="36" rx="6" ${at(a, b, m)} /><rect x="45" y="20" width="12" height="26" fill="${b}" /><rect x="48" y="24" width="6" height="8" fill="#FFFFFF" /><circle cx="51" cy="68" r="3.4" fill="#FFFFFF" /></g>`) },
  { id: 'battery', label: 'Battery', render: mk((a, b, m) => `<rect x="14" y="34" width="64" height="32" rx="7" ${at(a, b, m)} /><rect x="78" y="43" width="9" height="14" rx="3" fill="${b}" /><rect x="20" y="40" width="13" height="20" rx="3" fill="#FFFFFF" /><rect x="36" y="40" width="13" height="20" rx="3" fill="#FFFFFF" opacity=".75" /><rect x="52" y="40" width="13" height="20" rx="3" fill="#FFFFFF" opacity=".5" />`) },
  { id: 'ruler', label: 'Ruler', render: mk((a, b, m) => `<g transform="rotate(-24 50 50)"><rect x="12" y="40" width="76" height="20" rx="3" ${at(a, b, m)} /><path d="M22 40 L22 50 M34 40 L34 53 M46 40 L46 50 M58 40 L58 53 M70 40 L70 50 M82 40 L82 53" stroke="#FFFFFF" stroke-width="3.5" fill="none" /></g>`) },
  { id: 'calculator', label: 'Calculator', render: mk((a, b, m) => `<rect x="30" y="12" width="40" height="76" rx="8" ${at(a, b, m)} /><rect x="37" y="20" width="26" height="14" rx="3" fill="#FFFFFF" />${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<circle cx="${39 + c * 11}" cy="${47 + r * 12}" r="3.4" fill="${r === 2 && c === 2 ? b : '#FFFFFF'}" />`).join('')).join('')}`) },
  { id: 'ghost', label: 'Ghost', render: mk((a, b, m) => `<path d="M28 84 L28 44 C28 26 38 16 50 16 C62 16 72 26 72 44 L72 84 L62 74 L54 84 L46 74 L38 84 Z" ${at(a, b, m)} /><circle cx="41" cy="44" r="4.5" fill="#FFFFFF" /><circle cx="59" cy="44" r="4.5" fill="#FFFFFF" /><circle cx="41" cy="44" r="2.2" fill="${a}" /><circle cx="59" cy="44" r="2.2" fill="${a}" /><ellipse cx="50" cy="58" rx="5" ry="6.5" fill="${a}" />`) },
  { id: 'skull', label: 'Skull', render: mk((a, b, m) => `<path d="M50 12 C68 12 78 26 78 44 C78 56 72 62 68 66 L68 82 L32 82 L32 66 C28 62 22 56 22 44 C22 26 32 12 50 12 Z" ${at(a, b, m)} /><ellipse cx="38" cy="48" rx="8" ry="10" fill="${b}" /><ellipse cx="62" cy="48" rx="8" ry="10" fill="${b}" /><polygon points="50,58 55,68 45,68" fill="${b}" /><path d="M40 82 L40 74 M47 82 L47 74 M54 82 L54 74 M61 82 L61 74" stroke="${a}" stroke-width="3.5" fill="none" />`) },
  { id: 'witchhat', label: 'Witch Hat', render: mk((a, b, m) => `<path d="M36 62 C40 40 52 24 70 14 C72 26 68 36 62 44 C70 38 78 38 84 44 C76 56 60 64 44 64 Z" ${at(a, b, m)} /><ellipse cx="50" cy="68" rx="38" ry="10" ${at(a, b, m, 1)} /><rect x="38" y="56" width="32" height="8" rx="3" fill="${b}" transform="rotate(-6 54 60)" />`) },
  { id: 'snowman', label: 'Snowman', render: mk((a, b, m) => `<circle cx="50" cy="66" r="24" fill="#FFFFFF" stroke="${a}" stroke-width="4.5" /><circle cx="50" cy="34" r="17" fill="#FFFFFF" stroke="${a}" stroke-width="4.5" /><polygon points="50,36 63,39 50,42" fill="${b}" /><circle cx="44" cy="31" r="2.2" fill="${a}" /><circle cx="56" cy="31" r="2.2" fill="${a}" /><circle cx="50" cy="62" r="2.8" fill="${a}" /><circle cx="50" cy="73" r="2.8" fill="${a}" /><path d="M34 44 L16 34 M66 44 L84 34" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><rect x="38" y="10" width="24" height="14" fill="${a}" /><rect x="32" y="22" width="36" height="5" rx="2" fill="${a}" />`) },
  { id: 'santahat', label: 'Santa Hat', render: mk((a, b, m) => `<path d="M24 66 C26 38 44 20 68 16 C62 28 64 36 70 42 C60 44 48 46 40 52 C32 58 28 64 24 66 Z" ${at(a, b, m)} /><rect x="20" y="62" width="62" height="13" rx="6" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><circle cx="70" cy="18" r="9" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" />`) },
  { id: 'weddingrings', label: 'Wedding Rings', render: mk((a, b, m) => `<circle cx="40" cy="58" r="24" fill="none" stroke="${a}" stroke-width="8" /><circle cx="62" cy="58" r="24" fill="none" stroke="${b}" stroke-width="8" /><polygon points="62,16 72,28 62,40 52,28" ${at(a, b, m, 1)} />`) },
  { id: 'babybottle', label: 'Baby Bottle', render: mk((a, b, m) => `<path d="M42 34 L58 34 L62 44 L62 84 C62 88 58 90 54 90 L46 90 C42 90 38 88 38 84 L38 44 Z" ${at(a, b, m)} /><path d="M44 34 C44 24 47 16 50 12 C53 16 56 24 56 34 Z" ${at(a, b, m, 1)} /><rect x="41" y="34" width="18" height="6" fill="${b}" /><path d="M44 54 L52 54 M44 64 L52 64 M44 74 L52 74" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" />`) },
  { id: 'teddybear', label: 'Teddy Bear', render: mk((a, b, m) => `<circle cx="30" cy="24" r="10" ${at(a, b, m)} /><circle cx="70" cy="24" r="10" ${at(a, b, m)} /><circle cx="30" cy="24" r="4.5" fill="${b}" /><circle cx="70" cy="24" r="4.5" fill="${b}" /><ellipse cx="50" cy="68" rx="22" ry="24" ${at(a, b, m, 1)} /><ellipse cx="50" cy="72" rx="12" ry="13" fill="${b}" opacity=".85" /><circle cx="50" cy="36" r="20" ${at(a, b, m, 1)} /><ellipse cx="50" cy="42" rx="10" ry="7.5" fill="${b}" /><ellipse cx="50" cy="39" rx="4.4" ry="3.2" fill="${a}" /><circle cx="43" cy="33" r="2.8" fill="#FFFFFF" /><circle cx="57" cy="33" r="2.8" fill="#FFFFFF" /><ellipse cx="28" cy="62" rx="8" ry="13" transform="rotate(18 28 62)" ${at(a, b, m, 1)} /><ellipse cx="72" cy="62" rx="8" ry="13" transform="rotate(-18 72 62)" ${at(a, b, m, 1)} /><ellipse cx="38" cy="90" rx="9" ry="5.5" ${at(a, b, m, 1)} /><ellipse cx="62" cy="90" rx="9" ry="5.5" ${at(a, b, m, 1)} />`) },
  { id: 'appletree', label: 'Apple Tree', render: mk((a, b, m) => `<rect x="45" y="58" width="10" height="30" rx="3" fill="${b}" /><circle cx="32" cy="44" r="17" ${at(a, b, m)} /><circle cx="52" cy="32" r="19" ${at(a, b, m, 1)} /><circle cx="70" cy="46" r="16" ${at(a, b, m)} /><circle cx="36" cy="52" r="4" fill="${b}" /><circle cx="56" cy="42" r="4.4" fill="${b}" /><circle cx="68" cy="54" r="4" fill="${b}" /><circle cx="48" cy="58" r="3.6" fill="${b}" />`) },
  { id: 'circustent', label: 'Circus Tent', render: mk((a, b, m) => `<polygon points="50,10 64,24 36,24" fill="${b}" /><path d="M38 24 L62 24 L84 68 L16 68 Z" ${at(a, b, m)} /><path d="M44 26 L34 68 M56 26 L66 68 M50 24 L50 68" stroke="${b}" stroke-width="5" fill="none" opacity=".8" /><path d="M42 68 L42 52 A8 8 0 0 1 58 52 L58 68 Z" fill="#FFFFFF" /><rect x="10" y="68" width="80" height="7" rx="3" fill="${a}" /><line x1="50" y1="10" x2="50" y2="3" stroke="${a}" stroke-width="4" stroke-linecap="round" fill="none" /><polygon points="50,3 64,7 50,12" fill="${b}" />`) },
  { id: 'mask', label: 'Masquerade Mask', render: mk((a, b, m) => `<path d="M16 42 C28 28 42 26 50 34 C58 26 72 28 84 42 C80 58 66 66 50 62 C34 66 20 58 16 42 Z" ${at(a, b, m)} /><ellipse cx="36" cy="44" rx="8" ry="5.5" fill="#FFFFFF" /><ellipse cx="64" cy="44" rx="8" ry="5.5" fill="#FFFFFF" /><path d="M24 30 C16 20 18 10 26 6 M76 30 C84 20 82 10 74 6" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" /><circle cx="50" cy="58" r="4" fill="${b}" />`) },
  { id: 'halloween-pumpkin', label: 'Pumpkin', render: mk((a, b, m) => `<rect x="45" y="13" width="10" height="15" rx="4" transform="rotate(14 50 20)" fill="${b}" /><ellipse cx="50" cy="59" rx="35" ry="29" ${at(a, b, m)} /><ellipse cx="50" cy="59" rx="20" ry="29" fill="none" stroke="${b}" stroke-width="4" /><ellipse cx="50" cy="59" rx="8" ry="29" fill="none" stroke="${b}" stroke-width="4" />`) },
  { id: 'halloween-jack-grin', label: 'Jack O Lantern Grin', render: mk((a, b, m) => `<rect x="45" y="13" width="10" height="15" rx="4" transform="rotate(14 50 20)" fill="${b}" /><ellipse cx="50" cy="59" rx="35" ry="29" ${at(a, b, m)} /><ellipse cx="50" cy="59" rx="20" ry="29" fill="none" stroke="${b}" stroke-width="3.5" opacity=".65" /><polygon points="35,42 45,52 28,52" fill="#17101F" /><polygon points="65,42 55,52 72,52" fill="#17101F" /><polygon points="50,56 56,64 44,64" fill="#17101F" /><polygon points="27,66 35,74 43,65 50,74 58,65 66,74 73,66 69,79 31,79" fill="#17101F" />`) },
  { id: 'halloween-jack-round', label: 'Jack O Lantern Round', render: mk((a, b, m) => `<rect x="45" y="13" width="10" height="15" rx="4" transform="rotate(-10 50 20)" fill="${b}" /><ellipse cx="50" cy="59" rx="35" ry="29" ${at(a, b, m)} /><ellipse cx="50" cy="59" rx="20" ry="29" fill="none" stroke="${b}" stroke-width="3.5" opacity=".65" /><circle cx="37" cy="49" r="6.5" fill="#17101F" /><circle cx="63" cy="49" r="6.5" fill="#17101F" /><ellipse cx="50" cy="70" rx="9" ry="11" fill="#17101F" />`) },
  { id: 'halloween-jack-sleepy', label: 'Sleepy Pumpkin', render: mk((a, b, m) => `<rect x="45" y="13" width="10" height="15" rx="4" transform="rotate(20 50 20)" fill="${b}" /><ellipse cx="50" cy="59" rx="35" ry="29" ${at(a, b, m)} /><path d="M28 48 A10 7 0 0 0 46 48 M54 48 A10 7 0 0 0 72 48" fill="none" stroke="#17101F" stroke-width="5" stroke-linecap="round" /><path d="M40 68 A12 9 0 0 0 60 68" fill="none" stroke="#17101F" stroke-width="5" stroke-linecap="round" /><circle cx="29" cy="60" r="5" fill="${b}" opacity=".8" /><circle cx="71" cy="60" r="5" fill="${b}" opacity=".8" />`) },
  { id: 'halloween-pumpkin-witch', label: 'Pumpkin In Witch Hat', render: mk((a, b, m) => `<path d="M38 34 C42 18 52 10 66 6 C66 16 62 24 56 30 C64 26 72 28 76 34 C66 42 50 44 38 34 Z" ${at(a, b, m, 1)} /><ellipse cx="52" cy="36" rx="24" ry="6" ${at(a, b, m, 1)} /><ellipse cx="50" cy="63" rx="31" ry="26" ${at(a, b, m)} /><ellipse cx="50" cy="63" rx="18" ry="26" fill="none" stroke="${b}" stroke-width="3.5" opacity=".7" /><circle cx="41" cy="59" r="4" fill="#17101F" /><circle cx="59" cy="59" r="4" fill="#17101F" /><path d="M42 72 A10 8 0 0 0 58 72" fill="none" stroke="#17101F" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-ghost-wave', label: 'Waving Ghost', render: mk((a, b, m) => `<path d="M28 86 L28 44 C28 27 39 17 52 17 C55 9 66 7 72 13 L88 29 C90 33 86 37 82 35 L72 29 L72 86 Q64 76 56 86 Q48 76 40 86 Q32 76 28 86 Z" ${at(a, b, m)} /><circle cx="42" cy="44" r="4" fill="#17101F" /><circle cx="60" cy="44" r="4" fill="#17101F" /><ellipse cx="51" cy="56" rx="4.5" ry="6" fill="#17101F" /><circle cx="35" cy="54" r="4" fill="${b}" opacity=".85" /><circle cx="67" cy="54" r="4" fill="${b}" opacity=".85" />`) },
  { id: 'halloween-zombie-hand', label: 'Zombie Hand', render: mk((a, b, m) => `<ellipse cx="50" cy="84" rx="34" ry="10" fill="${b}" /><rect x="44" y="52" width="13" height="30" rx="5" ${at(a, b, m)} /><rect x="39" y="30" width="22" height="24" rx="9" ${at(a, b, m)} /><rect x="39" y="14" width="6" height="19" rx="3" ${at(a, b, m, 1)} /><rect x="47" y="10" width="6" height="23" rx="3" ${at(a, b, m, 1)} /><rect x="55" y="13" width="6" height="20" rx="3" ${at(a, b, m, 1)} /><rect x="58" y="28" width="14" height="6" rx="3" transform="rotate(38 65 31)" ${at(a, b, m, 1)} />`) },
  { id: 'halloween-haunted-house', label: 'Haunted House', render: mk((a, b, m) => `<circle cx="18" cy="16" r="9" fill="${b}" /><polygon points="24,84 28,40 74,36 70,84" ${at(a, b, m)} /><polygon points="20,42 52,16 82,38" ${at(a, b, m, 1)} /><rect x="62" y="30" width="13" height="22" ${at(a, b, m, 1)} /><polygon points="62,30 68,18 76,30" ${at(a, b, m, 1)} /><rect x="34" y="52" width="9" height="12" fill="${b}" /><rect x="52" y="64" width="8" height="20" fill="#17101F" /><rect x="65" y="58" width="7" height="9" fill="${b}" /><path d="M8 86 L96 86" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-black-cat', label: 'Black Cat', render: mk((a, b, m) => `<path d="M72 62 C86 60 92 46 86 34" fill="none" stroke="#17101F" stroke-width="9" stroke-linecap="round" /><ellipse cx="46" cy="66" rx="25" ry="21" fill="#17101F" /><circle cx="38" cy="36" r="16" fill="#17101F" /><polygon points="26,28 28,12 40,22" fill="#17101F" /><polygon points="50,28 48,12 36,22" fill="#17101F" /><circle cx="33" cy="35" r="3.2" fill="${b}" /><circle cx="44" cy="35" r="3.2" fill="${b}" /><path d="M36 46 L30 48 M41 48 L35 52 M40 46 L34 44 M52 46 L58 48 M47 48 L53 52" stroke="${b}" stroke-width="2.4" stroke-linecap="round" fill="none" /><rect x="26" y="80" width="7" height="12" rx="3" fill="#17101F" /><rect x="38" y="81" width="7" height="11" rx="3" fill="#17101F" />`) },
  { id: 'halloween-witch-broom', label: 'Witch On Broom', render: mk((a, b, m) => `<path d="M58 30 L26 72" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><polygon points="26,72 8,84 22,64" fill="${b}" /><path d="M52 58 L34 66 L44 44 L60 40 L58 52 Z" fill="#17101F" /><circle cx="58" cy="34" r="9" fill="#17101F" /><path d="M50 28 C54 16 62 9 72 6 C71 14 68 19 64 23 C70 21 75 23 78 27 C70 32 58 33 50 28 Z" fill="#17101F" /><ellipse cx="62" cy="29" rx="13" ry="3.5" transform="rotate(-18 62 29)" fill="#17101F" /><path d="M56 52 L66 60 L60 68" fill="none" stroke="#17101F" stroke-width="5" stroke-linecap="round" />`) },
  { id: 'halloween-broomstick', label: 'Broomstick', render: mk((a, b, m) => `<g transform="rotate(-32 50 50)"><rect x="45" y="30" width="10" height="44" rx="4" ${at(a, b, m)} /><polygon points="38,72 62,72 56,92 44,92" fill="${b}" /><path d="M44 76 L56 76 M43 84 L57 84" stroke="${a}" stroke-width="3.5" fill="none" /><rect x="41" y="68" width="18" height="7" rx="3" fill="${a}" /></g>`) },
  { id: 'halloween-cauldron', label: 'Cauldron', render: mk((a, b, m) => `<path d="M26 44 C26 68 36 82 50 82 C64 82 74 68 74 44 Z" ${at(a, b, m)} /><rect x="20" y="38" width="60" height="10" rx="5" ${at(a, b, m, 1)} /><ellipse cx="50" cy="40" rx="24" ry="6" fill="${b}" /><path d="M32 80 L28 90 M68 80 L72 90" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M58 38 L74 20" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="38" cy="30" r="5" fill="${b}" opacity=".85" /><circle cx="52" cy="24" r="7" fill="${b}" opacity=".7" /><circle cx="63" cy="32" r="4" fill="${b}" opacity=".9" /><polygon points="38,90 50,78 62,90" fill="${b}" opacity=".8" />`) },
  { id: 'halloween-potion', label: 'Potion Bottle', render: mk((a, b, m) => `<rect x="44" y="8" width="12" height="12" rx="2" fill="${b}" /><rect x="43" y="20" width="14" height="10" ${at(a, b, m, 1)} /><circle cx="50" cy="58" r="27" ${at(a, b, m)} /><path d="M32 62 A20 20 0 0 0 68 62 A20 20 0 0 0 32 62 Z" fill="${b}" opacity=".85" /><circle cx="43" cy="54" r="3.4" fill="#FFFFFF" /><circle cx="56" cy="63" r="2.6" fill="#FFFFFF" /><circle cx="50" cy="46" r="2.2" fill="#FFFFFF" />`) },
  { id: 'halloween-crystalball', label: 'Crystal Ball', render: mk((a, b, m) => `<circle cx="50" cy="42" r="27" fill="${b}" opacity=".45" /><circle cx="50" cy="42" r="27" fill="none" stroke="${a}" stroke-width="4.5" /><path d="M36 36 C42 28 54 28 60 34 M34 50 C42 56 54 56 62 48" fill="none" stroke="${a}" stroke-width="3.5" stroke-linecap="round" opacity=".8" /><circle cx="43" cy="38" r="2.4" fill="#FFFFFF" /><circle cx="58" cy="44" r="1.8" fill="#FFFFFF" /><polygon points="34,72 66,72 60,88 40,88" ${at(a, b, m, 1)} />`) },
  { id: 'halloween-spellbook', label: 'Spell Book', render: mk((a, b, m) => `<rect x="24" y="18" width="52" height="66" rx="5" transform="rotate(-4 50 51)" ${at(a, b, m)} /><rect x="30" y="24" width="40" height="54" rx="3" fill="#FFFFFF" opacity=".92" /><path d="M50 34 A12 12 0 1 0 50 58 A9 9 0 1 1 50 34 Z" fill="${b}" /><polygon points="${poly(starPts(50, 66, 7, 3, 4))}" fill="${b}" /><rect x="70" y="44" width="10" height="16" rx="3" fill="${b}" />`) },
  { id: 'halloween-candlecluster', label: 'Candle Cluster', render: mk((a, b, m) => `<ellipse cx="50" cy="86" rx="32" ry="6" ${at(a, b, m, 1)} /><rect x="24" y="50" width="14" height="36" rx="4" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><rect x="43" y="36" width="15" height="50" rx="4" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><rect x="62" y="56" width="13" height="30" rx="4" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><path d="M31 34 C35 28 35 22 31 16 C27 22 27 28 31 34 Z" fill="${b}" /><path d="M50 20 C55 13 55 6 50 0 C45 6 45 13 50 20 Z" fill="${b}" transform="translate(0,4)" /><path d="M68 42 C72 36 72 30 68 24 C64 30 64 36 68 42 Z" fill="${b}" /><path d="M27 58 C29 63 27 66 29 70 M47 46 C49 52 47 55 49 60" fill="none" stroke="${b}" stroke-width="3" stroke-linecap="round" />`) },
  { id: 'halloween-sugarskull', label: 'Sugar Skull', render: mk((a, b, m) => { let s = `<path d="M50 10 C68 10 78 25 78 44 C78 56 73 62 68 66 L68 84 L32 84 L32 66 C27 62 22 56 22 44 C22 25 32 10 50 10 Z" fill="#FFFFFF" stroke="${a}" stroke-width="4" stroke-linejoin="round" />`; [38, 62].forEach((cx) => { for (let i = 0; i < 6; i++) { const t = (i / 6) * Math.PI * 2; s += `<circle cx="${(cx + 12 * Math.cos(t)).toFixed(1)}" cy="${(48 + 12 * Math.sin(t)).toFixed(1)}" r="3.4" fill="${b}" />`; } s += `<circle cx="${cx}" cy="48" r="6.5" fill="#17101F" />`; }); return s + `<polygon points="50,58 55,67 45,67" fill="${b}" /><path d="M38 84 L38 74 M46 84 L46 74 M54 84 L54 74 M62 84 L62 74" stroke="${a}" stroke-width="3.5" fill="none" /><circle cx="50" cy="24" r="5" fill="${b}" /><circle cx="50" cy="24" r="2.2" fill="#FFFFFF" />`; }) },
  { id: 'halloween-frankenstein', label: 'Frankenstein', render: mk((a, b, m) => `<rect x="30" y="14" width="40" height="14" rx="3" fill="#17101F" /><rect x="28" y="24" width="44" height="44" rx="12" ${at(a, b, m)} /><rect x="28" y="68" width="44" height="10" ${at(a, b, m, 1)} /><rect x="14" y="58" width="14" height="7" rx="3" fill="${b}" /><rect x="72" y="58" width="14" height="7" rx="3" fill="${b}" /><rect x="32" y="40" width="36" height="6" rx="3" fill="#17101F" /><circle cx="40" cy="54" r="4" fill="#FFFFFF" /><circle cx="60" cy="54" r="4" fill="#FFFFFF" /><circle cx="40" cy="54" r="2" fill="#17101F" /><circle cx="60" cy="54" r="2" fill="#17101F" /><path d="M42 70 L58 70 M48 66 L48 72 M54 66 L54 72" stroke="#17101F" stroke-width="3.5" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-mummy', label: 'Mummy', render: mk((a, b, m) => `<rect x="28" y="16" width="44" height="64" rx="18" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><path d="M28 32 C40 38 60 30 72 36 M28 50 C42 44 58 56 72 48 M28 68 C40 74 60 62 72 70" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" /><rect x="34" y="42" width="32" height="11" rx="5" fill="#17101F" /><circle cx="43" cy="47.5" r="3" fill="${b}" /><circle cx="57" cy="47.5" r="3" fill="${b}" />`) },
  { id: 'halloween-fangs', label: 'Vampire Fangs', render: mk((a, b, m) => `<path d="M14 36 C28 64 72 64 86 36 C72 50 28 50 14 36 Z" fill="#17101F" /><polygon points="30,44 40,44 35,62" fill="#FFFFFF" /><polygon points="60,44 70,44 65,62" fill="#FFFFFF" /><path d="M38 56 C44 62 56 62 62 56 L62 62 C56 66 44 66 38 62 Z" fill="${b}" opacity=".9" />`) },
  { id: 'halloween-scarecrow', label: 'Scarecrow', render: mk((a, b, m) => `<path d="M50 62 L30 40 M50 62 L70 40" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M22 34 L28 44 M78 34 L72 44 M24 40 L16 44 M76 40 L84 44" stroke="${b}" stroke-width="4" stroke-linecap="round" fill="none" /><rect x="38" y="58" width="24" height="28" ${at(a, b, m, 1)} /><circle cx="50" cy="44" r="16" fill="${b}" /><path d="M36 34 L50 18 L64 34 Z" ${at(a, b, m)} /><ellipse cx="50" cy="35" rx="20" ry="4.5" ${at(a, b, m)} /><polygon points="43,42 47,42 45,47" fill="#17101F" /><polygon points="57,42 53,42 55,47" fill="#17101F" /><path d="M42 52 L58 52 M46 50 L46 55 M52 50 L52 55" stroke="#17101F" stroke-width="3" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-tombstone', label: 'Tombstone', render: mk((a, b, m) => `<path d="M30 84 L30 36 C30 22 40 14 50 14 C60 14 70 22 70 36 L70 84 Z" ${at(a, b, m)} /><path d="M52 20 L48 30 L54 36 L50 46" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M38 56 L62 56 M38 66 L56 66" stroke="${b}" stroke-width="4.5" stroke-linecap="round" fill="none" /><path d="M18 86 C24 78 30 78 34 84 M66 86 C72 78 78 78 82 84" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" /><line x1="8" y1="88" x2="92" y2="88" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-gravecross', label: 'Grave Cross', render: mk((a, b, m) => `<path d="M44 84 L44 58 L34 58 L34 44 L44 44 L44 14 L56 14 L56 44 L66 44 L66 58 L56 58 L56 84 Z" ${at(a, b, m)} /><path d="M48 24 L52 32 L49 40" fill="none" stroke="${b}" stroke-width="3.5" stroke-linejoin="round" /><ellipse cx="50" cy="88" rx="24" ry="5" fill="${b}" />`) },
  { id: 'halloween-hauntedtree', label: 'Haunted Tree', render: mk((a, b, m) => `<circle cx="76" cy="18" r="11" fill="${b}" /><path d="M42 90 C46 70 44 52 48 38 C36 44 28 40 22 30 M48 36 C58 28 68 30 76 22 M50 44 C60 40 70 42 78 36" fill="none" stroke="#17101F" stroke-width="8" stroke-linecap="round" /><path d="M36 90 C40 74 42 60 48 44 C54 60 58 74 62 90 Z" fill="#17101F" /><ellipse cx="49" cy="64" rx="6" ry="9" fill="${b}" /><circle cx="47" cy="62" r="1.8" fill="#17101F" /><circle cx="52" cy="62" r="1.8" fill="#17101F" /><path d="M24 88 C30 81 36 83 40 88 M58 90 C64 83 70 84 74 89" fill="none" stroke="${b}" stroke-width="3.5" stroke-linecap="round" />`) },
  { id: 'halloween-moonbats', label: 'Moon And Bats', render: mk((a, b, m) => `<circle cx="50" cy="48" r="32" fill="${b}" /><circle cx="38" cy="38" r="6" fill="${a}" opacity=".35" /><circle cx="60" cy="58" r="4.5" fill="${a}" opacity=".35" /><g transform="translate(24,26) scale(.55)"><path d="M0 0 C-9 -11 -22 -13 -30 -6 C-25 -2 -25 3 -19 5 C-13 7 -9 3 -5 7 C-2 9 2 9 5 7 C9 3 13 7 19 5 C25 3 25 -2 30 -6 C22 -13 9 -11 0 0 Z" fill="#17101F" /></g><g transform="translate(72,34) scale(.42) rotate(12)"><path d="M0 0 C-9 -11 -22 -13 -30 -6 C-25 -2 -25 3 -19 5 C-13 7 -9 3 -5 7 C-2 9 2 9 5 7 C9 3 13 7 19 5 C25 3 25 -2 30 -6 C22 -13 9 -11 0 0 Z" fill="#17101F" /></g><g transform="translate(58,70) scale(.34) rotate(-14)"><path d="M0 0 C-9 -11 -22 -13 -30 -6 C-25 -2 -25 3 -19 5 C-13 7 -9 3 -5 7 C-2 9 2 9 5 7 C9 3 13 7 19 5 C25 3 25 -2 30 -6 C22 -13 9 -11 0 0 Z" fill="#17101F" /></g>`) },
  { id: 'halloween-candycorn', label: 'Candy Corn', render: mk((a, b, m) => `<polygon points="50,12 40,36 60,36" fill="#FFFFFF" stroke="${a}" stroke-width="3" stroke-linejoin="round" /><polygon points="40,36 60,36 68,58 32,58" fill="${b}" stroke="${a}" stroke-width="3" stroke-linejoin="round" /><polygon points="32,58 68,58 79,84 21,84" ${at(a, b, m, 2)} />`) },
  { id: 'halloween-wrappedcandy', label: 'Wrapped Candy', render: mk((a, b, m) => `<polygon points="34,50 12,34 18,50 12,66" ${at(a, b, m, 1)} /><polygon points="66,50 88,34 82,50 88,66" ${at(a, b, m, 1)} /><ellipse cx="50" cy="50" rx="17" ry="13" ${at(a, b, m)} /><path d="M44 42 C48 48 52 52 56 58" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-eyeball', label: 'Eyeball', render: mk((a, b, m) => `<circle cx="50" cy="50" r="30" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><circle cx="50" cy="50" r="14" ${at(a, b, m)} /><circle cx="50" cy="50" r="6.5" fill="#17101F" /><circle cx="55" cy="44" r="3" fill="#FFFFFF" /><path d="M28 36 C34 42 38 46 40 50 M72 38 C66 44 62 48 60 52 M30 66 C36 60 40 56 43 54" fill="none" stroke="${b}" stroke-width="3" stroke-linecap="round" opacity=".8" />`) },
  { id: 'halloween-brain', label: 'Brain', render: mk((a, b, m) => `<path d="M50 20 C58 12 72 16 74 26 C84 28 88 40 82 48 C88 56 82 68 72 68 C70 78 58 82 50 76 C42 82 30 78 28 68 C18 68 12 56 18 48 C12 40 16 28 26 26 C28 16 42 12 50 20 Z" ${at(a, b, m)} /><path d="M32 36 C38 32 44 38 42 44 M58 32 C64 36 62 44 56 46 M36 56 C42 60 48 54 54 58 M50 24 L50 36" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-spiderweb', label: 'Spider Web', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2 + 0.39; s += `<line x1="50" y1="44" x2="${(50 + 38 * Math.cos(t)).toFixed(1)}" y2="${(44 + 38 * Math.sin(t)).toFixed(1)}" stroke="${b}" stroke-width="3.5" stroke-linecap="round" />`; } [13, 22, 31, 38].forEach((r) => { const pts = Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * Math.PI * 2 + 0.39; return `${(50 + r * Math.cos(t)).toFixed(1)},${(44 + r * Math.sin(t)).toFixed(1)}`; }).join(' '); s += `<polygon points="${pts}" fill="none" stroke="${b}" stroke-width="3.5" stroke-linejoin="round" />`; }); return s + `<line x1="74" y1="66" x2="74" y2="78" stroke="${a}" stroke-width="3" fill="none" /><ellipse cx="74" cy="84" rx="6" ry="7.5" fill="#17101F" /><path d="M68 80 L62 76 M68 84 L61 84 M80 80 L86 76 M80 84 L87 84" stroke="#17101F" stroke-width="3" stroke-linecap="round" fill="none" />`; }) },
  { id: 'halloween-raven', label: 'Raven', render: mk((a, b, m) => `<path d="M14 82 C34 74 62 74 88 80" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><path d="M38 78 C34 58 44 40 60 34 L78 36 L66 46 C72 58 68 72 56 78 Z" fill="#17101F" /><circle cx="62" cy="38" r="12" fill="#17101F" /><polygon points="72,34 88,40 72,46" fill="${b}" /><circle cx="64" cy="36" r="3" fill="${b}" /><path d="M46 52 C54 52 60 58 62 66" fill="none" stroke="${b}" stroke-width="3.5" stroke-linecap="round" /><path d="M40 78 L34 90 L46 84 L50 92 L56 82" fill="none" stroke="#17101F" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />`) },
  { id: 'halloween-planchette', label: 'Planchette', render: mk((a, b, m) => `<path d="M50 14 C66 28 78 42 76 60 C74 76 62 86 50 86 C38 86 26 76 24 60 C22 42 34 28 50 14 Z" ${at(a, b, m, 1)} /><circle cx="50" cy="48" r="13" fill="#FFFFFF" /><circle cx="50" cy="48" r="7" fill="${b}" /><circle cx="38" cy="66" r="3" fill="${b}" /><circle cx="62" cy="66" r="3" fill="${b}" /><circle cx="50" cy="76" r="3.4" fill="${b}" />`) },
  { id: 'halloween-tarotcard', label: 'Tarot Card', render: mk((a, b, m) => `<rect x="28" y="12" width="44" height="72" rx="6" ${at(a, b, m)} /><rect x="35" y="19" width="30" height="58" rx="4" fill="none" stroke="#FFFFFF" stroke-width="3" /><path d="M57 30 A11 11 0 1 0 57 52 A8.5 8.5 0 1 1 57 30 Z" fill="#FFFFFF" /><polygon points="${poly(starPts(50, 62, 8, 3.5, 4))}" fill="#FFFFFF" /><path d="M40 72 L60 72" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-crystalcluster', label: 'Crystal Cluster', render: mk((a, b, m) => `<polygon points="50,8 62,34 58,72 42,72 38,34" ${at(a, b, m)} /><polygon points="32,30 44,48 42,74 28,74 24,44" ${at(a, b, m, 1)} /><polygon points="68,34 78,48 76,74 62,74 60,46" ${at(a, b, m, 2)} /><path d="M50 16 L50 68 M44 30 L56 30" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".8" /><ellipse cx="50" cy="80" rx="28" ry="7" fill="#17101F" />`) },
  { id: 'halloween-ouija', label: 'Ouija Board', render: mk((a, b, m) => `<rect x="13" y="22" width="74" height="56" rx="8" ${at(a, b, m)} /><rect x="19" y="28" width="62" height="44" rx="5" fill="none" stroke="#FFFFFF" stroke-width="3" /><circle cx="28" cy="37" r="5" fill="#FFFFFF" /><path d="M74 33 A6 6 0 1 0 74 45 A4.5 4.5 0 1 1 74 33 Z" fill="#FFFFFF" />${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${25 + i * 7}" cy="52" r="2.2" fill="#FFFFFF" />`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${25 + i * 7}" cy="61" r="2.2" fill="#FFFFFF" />`).join('')}<path d="M50 66 C56 60 64 62 66 68 C67 73 62 76 58 74 L50 72 Z" fill="${b}" />`) },
  { id: 'halloween-irongate', label: 'Iron Gate', render: mk((a, b, m) => `<circle cx="50" cy="24" r="10" fill="${b}" /><path d="M20 44 A32 26 0 0 1 82 44" fill="none" stroke="#17101F" stroke-width="6" stroke-linecap="round" /><path d="M24 42 L24 86 M38 36 L38 86 M50 34 L50 86 M62 36 L62 86 M76 42 L76 86" stroke="#17101F" stroke-width="5" stroke-linecap="round" fill="none" /><line x1="16" y1="62" x2="84" y2="62" stroke="#17101F" stroke-width="5" stroke-linecap="round" /><polygon points="24,34 28,24 32,34" fill="#17101F" /><polygon points="50,26 54,16 58,26" fill="#17101F" /><polygon points="76,34 72,24 68,34" fill="#17101F" /><circle cx="50" cy="52" r="5" fill="${b}" />`) },
  { id: 'halloween-candybucket', label: 'Candy Bucket', render: mk((a, b, m) => `<path d="M42 30 C44 16 56 16 58 30" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" /><path d="M26 34 L74 34 L68 84 L32 84 Z" ${at(a, b, m, 1)} /><rect x="24" y="30" width="52" height="9" rx="4" fill="${b}" /><circle cx="36" cy="27" r="7" fill="${a}" /><circle cx="50" cy="24" r="8" fill="#FFFFFF" /><circle cx="64" cy="27" r="7" fill="${b}" /><polygon points="40,54 46,62 36,62" fill="#17101F" /><polygon points="60,54 54,62 64,62" fill="#17101F" /><path d="M40 70 A12 9 0 0 0 60 70" fill="none" stroke="#17101F" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-hangingspider', label: 'Hanging Spider', render: mk((a, b, m) => `<line x1="50" y1="4" x2="50" y2="52" stroke="${b}" stroke-width="3" fill="none" /><ellipse cx="50" cy="66" rx="11" ry="14" fill="#17101F" /><circle cx="50" cy="52" r="7.5" fill="#17101F" /><path d="M42 54 L28 46 M41 62 L24 60 M41 70 L26 78 M58 54 L72 46 M59 62 L76 60 M59 70 L74 78" stroke="#17101F" stroke-width="4.5" stroke-linecap="round" fill="none" /><circle cx="47" cy="50" r="2.2" fill="${b}" /><circle cx="53" cy="50" r="2.2" fill="${b}" />`) },
  { id: 'halloween-wolf', label: 'Howling Wolf', render: mk((a, b, m) => `<circle cx="62" cy="30" r="19" fill="${b}" /><polygon points="34,82 38,54 30,36 46,28 56,10 63,22 78,16 73,31 86,39 71,47 67,66 58,84" ${at(a, b, m)} /><polygon points="56,10 62,24 52,26" fill="${b}" /><circle cx="64" cy="30" r="3" fill="#FFFFFF" /><polygon points="78,16 88,21 76,24" fill="#17101F" /><path d="M46 44 L58 52 M40 62 L56 66" stroke="${b}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".8" />`) },
  { id: 'halloween-poisonapple', label: 'Poison Apple', render: mk((a, b, m) => `<rect x="46" y="10" width="7" height="14" rx="3" transform="rotate(14 50 17)" fill="${b}" /><path d="M66 16 C74 10 84 12 88 20 C80 26 70 25 64 20 Z" ${at(a, b, m, 1)} /><path d="M50 26 C64 18 84 26 84 46 C84 66 66 86 50 86 C34 86 16 66 16 46 C16 26 36 18 50 26 Z" ${at(a, b, m)} /><ellipse cx="50" cy="54" rx="17" ry="20" fill="#FFFFFF" /><ellipse cx="43" cy="50" rx="4.5" ry="6" fill="#17101F" /><ellipse cx="57" cy="50" rx="4.5" ry="6" fill="#17101F" /><polygon points="50,58 54,65 46,65" fill="#17101F" /><path d="M40 72 L60 72 M44 68 L44 75 M50 69 L50 76 M56 68 L56 75" stroke="#17101F" stroke-width="3" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-magicianhat', label: 'Magician Hat', render: mk((a, b, m) => `<ellipse cx="42" cy="18" rx="6" ry="13" transform="rotate(-16 42 18)" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><ellipse cx="58" cy="18" rx="6" ry="13" transform="rotate(16 58 18)" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><ellipse cx="42" cy="18" rx="2.8" ry="8" transform="rotate(-16 42 18)" fill="${b}" /><ellipse cx="58" cy="18" rx="2.8" ry="8" transform="rotate(16 58 18)" fill="${b}" /><rect x="32" y="30" width="36" height="38" rx="4" ${at(a, b, m)} /><rect x="32" y="56" width="36" height="8" fill="${b}" /><rect x="18" y="66" width="64" height="9" rx="4.5" ${at(a, b, m, 1)} />`) },
  { id: 'halloween-crystalskull', label: 'Crystal Skull', render: mk((a, b, m) => `<path d="M50 10 C68 10 78 25 78 44 C78 56 73 62 68 66 L68 84 L32 84 L32 66 C27 62 22 56 22 44 C22 25 32 10 50 10 Z" fill="${b}" opacity=".85" /><path d="M50 10 L50 34 M32 30 L68 30 M38 66 L38 84 M50 66 L50 84 M62 66 L62 84" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" fill="none" opacity=".75" /><ellipse cx="39" cy="48" rx="7.5" ry="9.5" fill="#17101F" /><ellipse cx="61" cy="48" rx="7.5" ry="9.5" fill="#17101F" /><polygon points="50,56 54,65 46,65" fill="#17101F" />`) },
  { id: 'halloween-blackcandle', label: 'Black Candle', render: mk((a, b, m) => `<ellipse cx="50" cy="86" rx="24" ry="6" ${at(a, b, m, 1)} /><rect x="38" y="38" width="24" height="48" rx="5" fill="#17101F" /><path d="M38 46 C44 50 44 54 48 58 M62 44 C58 50 60 54 62 58" fill="none" stroke="${b}" stroke-width="3.5" stroke-linecap="round" /><path d="M50 8 C58 18 58 28 50 34 C42 28 42 18 50 8 Z" fill="${b}" /><rect x="47" y="34" width="6" height="6" fill="#17101F" />`) },
  { id: 'halloween-bride', label: 'Bride Of Frankenstein', render: mk((a, b, m) => `<path d="M33 46 C30 22 38 6 50 6 C62 6 70 22 67 46 C62 34 38 34 33 46 Z" fill="#17101F" /><path d="M46 42 C45 28 47 16 52 9 C54 20 54 32 53 42 Z" fill="#FFFFFF" /><rect x="30" y="40" width="40" height="34" rx="12" ${at(a, b, m)} /><circle cx="42" cy="54" r="3.2" fill="#17101F" /><circle cx="58" cy="54" r="3.2" fill="#17101F" /><path d="M42 66 L48 62 M52 62 L58 66" stroke="#17101F" stroke-width="3.5" stroke-linecap="round" fill="none" /><rect x="44" y="74" width="12" height="8" ${at(a, b, m, 1)} /><polygon points="28,82 72,82 80,94 20,94" ${at(a, b, m, 1)} />`) },
  { id: 'halloween-pumpkinstack', label: 'Pumpkin Stack', render: mk((a, b, m) => `<rect x="47" y="4" width="6" height="8" rx="2" transform="rotate(16 50 8)" fill="${b}" /><ellipse cx="50" cy="22" rx="15" ry="12" ${at(a, b, m, 2)} /><ellipse cx="50" cy="46" rx="21" ry="16" ${at(a, b, m, 1)} /><ellipse cx="50" cy="72" rx="28" ry="20" ${at(a, b, m)} /><ellipse cx="50" cy="72" rx="15" ry="20" fill="none" stroke="${b}" stroke-width="3.5" /><ellipse cx="50" cy="46" rx="11" ry="16" fill="none" stroke="${b}" stroke-width="3.5" />`) },
  { id: 'halloween-vinecorner', label: 'Vine Corner', render: mk((a, b, m) => `<path d="M12 88 C12 52 28 30 54 26 C70 24 80 34 76 46 C73 55 62 56 57 49 C53 43 59 36 66 39" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><ellipse cx="30" cy="52" rx="10" ry="5" transform="rotate(-42 30 52)" ${at(a, b, m, 1)} /><ellipse cx="48" cy="34" rx="9" ry="4.5" transform="rotate(-18 48 34)" ${at(a, b, m, 1)} /><ellipse cx="24" cy="68" rx="9" ry="4.5" transform="rotate(-64 24 68)" ${at(a, b, m)} /><circle cx="82" cy="30" r="4.5" fill="${b}" /><circle cx="88" cy="44" r="3.4" fill="${b}" />`) },
  { id: 'halloween-batborder', label: 'Bat Border', render: mk((a, b, m) => { let s = ''; [18, 38, 58, 78].forEach((cx, i) => { s += `<g transform="translate(${cx},34) scale(${i % 2 ? 0.42 : 0.55})"><path d="M0 0 C-9 -11 -22 -13 -30 -6 C-25 -2 -25 3 -19 5 C-13 7 -9 3 -5 7 C-2 9 2 9 5 7 C9 3 13 7 19 5 C25 3 25 -2 30 -6 C22 -13 9 -11 0 0 Z" fill="#17101F" /></g>`; }); return s + `<circle cx="28" cy="62" r="3" fill="${b}" /><circle cx="48" cy="68" r="2.4" fill="${b}" /><circle cx="68" cy="62" r="3" fill="${b}" /><line x1="8" y1="78" x2="92" y2="78" stroke="${a}" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" fill="none" />`; }) },
  { id: 'halloween-pumpkinborder', label: 'Pumpkin Border', render: mk((a, b, m) => { let s = ''; [16, 38, 60, 82].forEach((cx, i) => { s += `<ellipse cx="${cx}" cy="66" rx="11" ry="9" ${at(a, b, m, i)} /><rect x="${cx - 1.5}" y="54" width="3" height="5" rx="1.5" fill="${b}" />`; }); return s + `<line x1="6" y1="80" x2="94" y2="80" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><circle cx="27" cy="40" r="2.6" fill="${b}" /><circle cx="49" cy="34" r="2.2" fill="${b}" /><circle cx="71" cy="40" r="2.6" fill="${b}" />`; }) },
  { id: 'halloween-skullkey', label: 'Skull Key', render: mk((a, b, m) => `<circle cx="50" cy="30" r="17" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><circle cx="44" cy="28" r="3.6" fill="#17101F" /><circle cx="56" cy="28" r="3.6" fill="#17101F" /><polygon points="50,34 53,39 47,39" fill="#17101F" /><path d="M43 42 L43 46 M47 43 L47 47 M53 43 L53 47 M57 42 L57 46" stroke="${a}" stroke-width="2.6" stroke-linecap="round" fill="none" /><rect x="46" y="47" width="8" height="32" rx="3" ${at(a, b, m, 1)} /><rect x="54" y="68" width="11" height="7" rx="2" ${at(a, b, m, 1)} /><rect x="54" y="79" width="9" height="7" rx="2" ${at(a, b, m, 1)} />`) },
  { id: 'halloween-stitchedskull', label: 'Stitched Skull', render: mk((a, b, m) => `<path d="M50 10 C68 10 78 25 78 44 C78 56 73 62 68 66 L68 84 L32 84 L32 66 C27 62 22 56 22 44 C22 25 32 10 50 10 Z" fill="#FFFFFF" stroke="${a}" stroke-width="4" stroke-linejoin="round" /><ellipse cx="38" cy="48" rx="8" ry="10" fill="#17101F" /><ellipse cx="62" cy="48" rx="8" ry="10" fill="#17101F" /><polygon points="50,56 55,66 45,66" fill="#17101F" /><path d="M34 74 L66 74" stroke="#17101F" stroke-width="4" stroke-linecap="round" fill="none" /><path d="M40 69 L40 79 M47 70 L47 80 M54 70 L54 80 M61 69 L61 79" stroke="#17101F" stroke-width="3.5" stroke-linecap="round" fill="none" /><path d="M58 18 L54 28 L60 34" fill="none" stroke="${b}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />`) },
  { id: 'halloween-hauntedmirror', label: 'Haunted Mirror', render: mk((a, b, m) => `<ellipse cx="50" cy="46" rx="25" ry="34" ${at(a, b, m)} /><ellipse cx="50" cy="46" rx="18" ry="27" fill="${b}" opacity=".35" /><path d="M42 58 C42 46 46 40 50 40 C54 40 58 46 58 58 L58 66 Q54 62 50 66 Q46 62 42 66 Z" fill="#FFFFFF" /><circle cx="46" cy="52" r="2.4" fill="#17101F" /><circle cx="54" cy="52" r="2.4" fill="#17101F" /><ellipse cx="50" cy="60" rx="2.6" ry="3.6" fill="#17101F" /><path d="M36 62 L32 88 M64 62 L68 88" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><polygon points="34,88 66,88 62,96 38,96" ${at(a, b, m, 1)} />`) },
  { id: 'halloween-treatbag', label: 'Treat Bag', render: mk((a, b, m) => `<path d="M38 36 C40 22 60 22 62 36" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" /><path d="M26 38 L74 38 L70 88 L30 88 Z" ${at(a, b, m)} /><circle cx="40" cy="32" r="7" fill="${b}" /><circle cx="52" cy="28" r="8" fill="#FFFFFF" /><circle cx="63" cy="33" r="6" fill="${a}" /><polygon points="40,56 46,63 37,63" fill="#17101F" /><polygon points="60,56 54,63 63,63" fill="#17101F" /><path d="M42 72 L48 78 L54 71 L60 78" fill="none" stroke="#17101F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />`) },
  { id: 'halloween-pumpkinwreath', label: 'Pumpkin Wreath', render: mk((a, b, m) => { let s = ''; for (let i = 0; i < 14; i++) { const t = (i / 14) * Math.PI * 2; const cx = 50 + 30 * Math.cos(t), cy = 50 + 30 * Math.sin(t); s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="10" ry="5" transform="rotate(${((t * 180) / Math.PI + 65).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" ${at(a, b, m, i)} />`; } [0.4, 1.8, 3.4, 5.0].forEach((t) => { s += `<circle cx="${(50 + 30 * Math.cos(t)).toFixed(1)}" cy="${(50 + 30 * Math.sin(t)).toFixed(1)}" r="7.5" fill="${b}" />`; }); return s + `<polygon points="50,86 36,76 42,92" fill="${b}" /><polygon points="50,86 64,76 58,92" fill="${b}" /><rect x="45" y="82" width="10" height="8" rx="2" fill="${a}" />`; }) },
  { id: 'halloween-webcorner', label: 'Corner Web', render: mk((a, b, m) => { let s = ''; for (let i = 0; i <= 6; i++) { const t = (i / 6) * (Math.PI / 2); s += `<line x1="8" y1="8" x2="${(8 + 44 * Math.cos(t)).toFixed(1)}" y2="${(8 + 44 * Math.sin(t)).toFixed(1)}" stroke="${b}" stroke-width="3.5" stroke-linecap="round" />`; } [14, 24, 34, 44].forEach((r) => { const pts = Array.from({ length: 7 }, (_, i) => { const t = (i / 6) * (Math.PI / 2); return `${(8 + r * Math.cos(t)).toFixed(1)},${(8 + r * Math.sin(t)).toFixed(1)}`; }).join(' '); s += `<polyline points="${pts}" fill="none" stroke="${b}" stroke-width="3.5" stroke-linejoin="round" />`; }); return s + `<line x1="38" y1="30" x2="38" y2="44" stroke="${a}" stroke-width="2.5" fill="none" /><ellipse cx="38" cy="50" rx="5" ry="6.5" fill="#17101F" /><path d="M33 47 L27 43 M33 51 L26 51 M43 47 L49 43 M43 51 L50 51" stroke="#17101F" stroke-width="2.6" stroke-linecap="round" fill="none" />`; }) },
  { id: 'halloween-seance', label: 'Seance Table', render: mk((a, b, m) => `<ellipse cx="50" cy="52" rx="34" ry="16" ${at(a, b, m, 1)} /><rect x="45" y="62" width="10" height="26" ${at(a, b, m, 1)} /><circle cx="50" cy="44" r="13" fill="${b}" opacity=".5" /><circle cx="50" cy="44" r="13" fill="none" stroke="${a}" stroke-width="3.5" /><circle cx="46" cy="40" r="2.4" fill="#FFFFFF" /><rect x="28" y="38" width="6" height="14" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" /><rect x="66" y="38" width="6" height="14" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" /><path d="M31 32 C34 28 34 24 31 20 M69 32 C72 28 72 24 69 20" fill="${b}" /><rect x="34" y="52" width="12" height="9" rx="2" transform="rotate(-14 40 56)" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" /><path d="M58 54 C62 50 68 52 68 58 C68 62 62 64 58 61 Z" fill="${b}" />`) },
  { id: 'halloween-uprightpiano', label: 'Upright Piano', render: mk((a, b, m) => `<rect x="26" y="16" width="48" height="58" rx="4" ${at(a, b, m)} /><rect x="30" y="20" width="40" height="16" fill="${b}" opacity=".55" /><rect x="34" y="40" width="32" height="13" rx="2" fill="#FFFFFF" /><rect x="24" y="54" width="52" height="9" ${at(a, b, m, 1)} /><rect x="28" y="56" width="44" height="5" fill="#FFFFFF" /><rect x="30" y="63" width="6" height="21" ${at(a, b, m, 1)} /><rect x="64" y="63" width="6" height="21" ${at(a, b, m, 1)} /><circle cx="44" cy="76" r="2.6" fill="${b}" /><circle cx="56" cy="76" r="2.6" fill="${b}" />`) },
  { id: 'halloween-organpipes', label: 'Organ Pipes', render: mk((a, b, m) => `<path d="M44 78 L44 22 A6 6 0 0 1 56 22 L56 78 Z" ${at(a, b, m, 1)} /><path d="M30 78 L30 36 A6 6 0 0 1 42 36 L42 78 Z" ${at(a, b, m)} /><path d="M58 78 L58 36 A6 6 0 0 1 70 36 L70 78 Z" ${at(a, b, m)} /><path d="M16 78 L16 50 A6 6 0 0 1 28 50 L28 78 Z" ${at(a, b, m, 1)} /><path d="M72 78 L72 50 A6 6 0 0 1 84 50 L84 78 Z" ${at(a, b, m, 1)} /><rect x="12" y="78" width="76" height="10" rx="3" ${at(a, b, m, 1)} /><rect x="36" y="68" width="28" height="7" fill="#FFFFFF" />`) },
  { id: 'halloween-gargoyle', label: 'Gargoyle', render: mk((a, b, m) => `<rect x="26" y="80" width="48" height="10" rx="3" fill="${b}" /><path d="M52 38 C40 20 24 16 13 25 C19 31 17 37 23 39 C27 43 24 49 31 49 C38 49 44 44 52 38 Z" fill="#17101F" /><ellipse cx="50" cy="62" rx="17" ry="18" fill="#17101F" /><circle cx="50" cy="40" r="11" fill="#17101F" /><polygon points="41,34 39,22 47,30" fill="#17101F" /><polygon points="59,34 61,22 53,30" fill="#17101F" /><circle cx="46" cy="39" r="2.4" fill="${b}" /><circle cx="54" cy="39" r="2.4" fill="${b}" /><path d="M44 48 L56 48 L53 54 L47 54 Z" fill="#FFFFFF" /><path d="M34 66 L26 80 M66 66 L74 80" stroke="#17101F" stroke-width="7" stroke-linecap="round" fill="none" /><path d="M64 74 C76 78 82 72 80 64" fill="none" stroke="#17101F" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'halloween-pumpkinking', label: 'Pumpkin King', render: mk((a, b, m) => `<polygon points="28,28 34,8 44,20 50,4 57,20 67,8 72,28" fill="${b}" /><circle cx="50" cy="22" r="3.4" fill="${a}" /><ellipse cx="50" cy="60" rx="31" ry="26" ${at(a, b, m)} /><ellipse cx="50" cy="60" rx="18" ry="26" fill="none" stroke="${b}" stroke-width="3.5" opacity=".7" /><polygon points="37,52 44,60 33,60" fill="#17101F" /><polygon points="63,52 56,60 67,60" fill="#17101F" /><path d="M40 70 A12 9 0 0 0 60 70" fill="none" stroke="#17101F" stroke-width="4.5" stroke-linecap="round" />`) },
  { id: 'halloween-signpost', label: 'Spooky Signpost', render: mk((a, b, m) => `<rect x="46" y="18" width="8" height="68" rx="3" fill="${b}" /><polygon points="18,28 60,28 72,36 60,44 18,44" ${at(a, b, m)} /><polygon points="82,52 40,52 28,60 40,68 82,68" ${at(a, b, m, 1)} /><circle cx="38" cy="36" r="4" fill="#FFFFFF" /><circle cx="62" cy="60" r="4" fill="#FFFFFF" /><circle cx="50" cy="14" r="7" fill="${b}" /><path d="M28 88 C34 82 42 86 48 83 C56 80 64 85 72 82" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-cloudymoon', label: 'Cloudy Moon', render: mk((a, b, m) => `<circle cx="50" cy="44" r="28" fill="${b}" /><circle cx="41" cy="36" r="5" fill="${a}" opacity=".35" /><ellipse cx="38" cy="60" rx="26" ry="11" fill="#FFFFFF" /><ellipse cx="58" cy="54" rx="22" ry="10" fill="#FFFFFF" opacity=".92" /><circle cx="22" cy="24" r="2.4" fill="${a}" /><circle cx="80" cy="20" r="2" fill="${a}" /><polygon points="70,34 74,42 70,50 66,42" fill="${a}" />`) },
  { id: 'halloween-grandfatherclock', label: 'Grandfather Clock', render: mk((a, b, m) => `<rect x="32" y="10" width="36" height="82" rx="4" ${at(a, b, m)} /><circle cx="50" cy="28" r="12" fill="#FFFFFF" /><path d="M50 28 L50 20 M50 28 L57 32" stroke="${a}" stroke-width="3.5" stroke-linecap="round" fill="none" /><circle cx="50" cy="28" r="2.4" fill="${b}" /><rect x="40" y="46" width="20" height="34" rx="3" fill="${b}" opacity=".75" /><line x1="50" y1="50" x2="50" y2="68" stroke="#FFFFFF" stroke-width="3.5" fill="none" /><circle cx="50" cy="71" r="5" fill="#FFFFFF" /><rect x="28" y="88" width="44" height="6" rx="2" fill="${b}" />`) },
  { id: 'halloween-rockingchair', label: 'Rocking Chair', render: mk((a, b, m) => `<path d="M34 14 L34 52 M50 12 L50 52 M66 14 L66 52" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M30 18 C44 10 58 12 70 20" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" /><rect x="28" y="52" width="48" height="9" rx="4" ${at(a, b, m, 1)} /><path d="M34 61 L30 80 M66 61 L70 80" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><path d="M16 84 C34 74 66 74 84 84" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" />`) },
  { id: 'halloween-chandelier', label: 'Chandelier', render: mk((a, b, m) => `<line x1="50" y1="4" x2="50" y2="30" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M50 66 C50 48 34 44 24 50 M50 66 C50 48 66 44 76 50 M50 66 C50 52 42 46 34 48 M50 66 C50 52 58 46 66 48" fill="none" stroke="${a}" stroke-width="5" stroke-linecap="round" /><rect x="20" y="38" width="8" height="14" rx="3" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" /><rect x="72" y="38" width="8" height="14" rx="3" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" /><rect x="46" y="34" width="8" height="14" rx="3" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" /><path d="M24 32 C27 28 27 24 24 20 C21 24 21 28 24 32 Z" fill="${b}" /><path d="M76 32 C79 28 79 24 76 20 C73 24 73 28 76 32 Z" fill="${b}" /><path d="M50 28 C53 24 53 20 50 16 C47 20 47 24 50 28 Z" fill="${b}" /><circle cx="34" cy="60" r="3.4" fill="${b}" /><circle cx="66" cy="60" r="3.4" fill="${b}" /><polygon points="50,70 56,80 50,92 44,80" fill="${b}" />`) },
  { id: 'halloween-pumpkinballoons', label: 'Pumpkin Balloons', render: mk((a, b, m) => `<path d="M38 44 C42 58 46 68 50 78 M54 42 C54 56 52 68 50 78 M68 46 C64 58 56 68 50 78" fill="none" stroke="${a}" stroke-width="3" stroke-linecap="round" /><ellipse cx="36" cy="32" rx="13" ry="11" ${at(a, b, m)} /><ellipse cx="56" cy="24" rx="15" ry="12" ${at(a, b, m, 1)} /><ellipse cx="70" cy="36" rx="12" ry="10" ${at(a, b, m, 2)} /><rect x="48" y="8" width="4" height="6" rx="2" fill="${b}" transform="rotate(12 50 11)" /><polygon points="45,78 55,78 50,88" fill="${b}" />`) },
  { id: 'halloween-skeletonhand', label: 'Skeleton Hand', render: mk((a, b, m) => `<rect x="42" y="56" width="16" height="34" rx="7" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><rect x="36" y="36" width="28" height="24" rx="10" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><rect x="36" y="14" width="7" height="24" rx="3.5" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><rect x="45" y="9" width="7" height="29" rx="3.5" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><rect x="54" y="13" width="7" height="25" rx="3.5" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><rect x="62" y="24" width="16" height="7" rx="3.5" transform="rotate(24 70 27)" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><circle cx="39.5" cy="26" r="3" fill="${b}" /><circle cx="48.5" cy="23" r="3" fill="${b}" /><circle cx="57.5" cy="25" r="3" fill="${b}" />`) },
  { id: 'halloween-witchboots', label: 'Witch Boots', render: mk((a, b, m) => `<g transform="rotate(10 38 50)"><rect x="32" y="18" width="13" height="44" rx="5" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><path d="M32 28 L45 28 M32 40 L45 40 M32 52 L45 52" stroke="${b}" stroke-width="4" fill="none" /><path d="M32 62 L45 62 L58 76 L58 86 L32 86 Z" fill="#17101F" /></g><g transform="rotate(-10 62 50)"><rect x="55" y="18" width="13" height="44" rx="5" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" /><path d="M55 28 L68 28 M55 40 L68 40 M55 52 L68 52" stroke="${b}" stroke-width="4" fill="none" /><path d="M55 62 L68 62 L81 76 L81 86 L55 86 Z" fill="#17101F" /></g>`) },
  { id: 'halloween-pumpkinpie', label: 'Pumpkin Pie', render: mk((a, b, m) => `<ellipse cx="50" cy="58" rx="36" ry="22" ${at(a, b, m, 1)} /><ellipse cx="50" cy="54" rx="29" ry="16" fill="${b}" /><path d="M50 46 L50 66 M32 50 L68 50" stroke="${a}" stroke-width="3.5" stroke-linecap="round" fill="none" opacity=".7" /><circle cx="50" cy="42" r="8" fill="#FFFFFF" /><circle cx="44" cy="38" r="5" fill="#FFFFFF" /><circle cx="56" cy="38" r="5" fill="#FFFFFF" /><rect x="62" y="24" width="5" height="16" rx="2" transform="rotate(28 64 32)" fill="${a}" />`) },
  { id: 'halloween-candiedapple', label: 'Candied Apple', render: mk((a, b, m) => `<rect x="46" y="12" width="8" height="22" rx="3" transform="rotate(10 50 23)" fill="${b}" /><path d="M50 32 C64 24 84 32 84 52 C84 72 66 88 50 88 C34 88 16 72 16 52 C16 32 36 24 50 32 Z" ${at(a, b, m)} /><path d="M22 44 C30 36 42 38 48 34 L52 44 C44 48 34 46 28 52 C24 50 21 47 22 44 Z" fill="${b}" opacity=".9" /><circle cx="36" cy="60" r="2.6" fill="#FFFFFF" /><circle cx="58" cy="66" r="2.6" fill="#FFFFFF" /><circle cx="48" cy="74" r="2.2" fill="#FFFFFF" />`) },
  { id: 'halloween-cupcake2', label: 'Halloween Cupcake', render: mk((a, b, m) => `<polygon points="30,52 70,52 64,88 36,88" ${at(a, b, m, 1)} /><path d="M40 56 L42 84 M50 56 L50 86 M60 56 L58 84" stroke="${b}" stroke-width="3.5" fill="none" /><circle cx="36" cy="46" r="11" fill="${b}" /><circle cx="50" cy="42" r="12" fill="${b}" /><circle cx="64" cy="46" r="11" fill="${b}" /><path d="M40 38 C44 26 56 20 62 28 C56 34 44 36 40 38 Z" fill="${b}" /><polygon points="50,6 54,16 50,26 46,16" fill="#FFFFFF" stroke="${a}" stroke-width="2.5" stroke-linejoin="round" />`) },
  { id: 'halloween-ironfence', label: 'Iron Fence', render: mk((a, b, m) => `<circle cx="82" cy="16" r="9" fill="${b}" /><path d="M10 52 L90 52 M10 40 L90 40" stroke="#17101F" stroke-width="5" stroke-linecap="round" fill="none" />${[14, 26, 38, 50, 62, 74, 86].map((x) => `<line x1="${x}" y1="28" x2="${x}" y2="84" stroke="#17101F" stroke-width="5" stroke-linecap="round" fill="none" /><polygon points="${x - 5},30 ${x},18 ${x + 5},30" fill="#17101F" />`).join('')}<rect x="8" y="82" width="84" height="6" rx="3" fill="#17101F" />`) },
  { id: 'halloween-wormjar', label: 'Worm Jar', render: mk((a, b, m) => `<rect x="30" y="26" width="40" height="60" rx="9" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><rect x="27" y="16" width="46" height="13" rx="5" ${at(a, b, m, 1)} /><path d="M38 66 C44 58 50 66 44 72 C38 78 44 84 50 80 M56 60 C62 54 58 48 52 52 M48 76 C54 72 60 76 58 82" fill="none" stroke="${b}" stroke-width="5" stroke-linecap="round" /><circle cx="40" cy="82" r="2.6" fill="${a}" /><circle cx="62" cy="80" r="2.2" fill="${a}" />`) },
  { id: 'halloween-catcostume', label: 'Cat In Pumpkin', render: mk((a, b, m) => `<path d="M20 60 A30 26 0 0 0 80 60 C70 76 30 76 20 60 Z" ${at(a, b, m)} /><ellipse cx="50" cy="62" rx="17" ry="24" fill="none" stroke="${b}" stroke-width="3.5" opacity=".7" /><circle cx="50" cy="38" r="17" fill="#17101F" /><polygon points="37,28 39,15 48,23" fill="#17101F" /><polygon points="63,28 61,15 52,23" fill="#17101F" /><circle cx="44" cy="37" r="3" fill="${b}" /><circle cx="56" cy="37" r="3" fill="${b}" /><polygon points="47,43 53,43 50,48" fill="${b}" /><path d="M36 50 L28 52 M40 53 L33 57 M64 50 L72 52 M60 53 L67 57" stroke="${b}" stroke-width="2.4" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-pumpkinlatte', label: 'Pumpkin Latte', render: mk((a, b, m) => `<path d="M34 34 L66 34 C66 56 60 70 50 70 C40 70 34 56 34 34 Z" ${at(a, b, m)} /><rect x="32" y="48" width="36" height="13" rx="4" fill="${b}" /><path d="M66 40 C78 40 80 58 64 60" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" /><circle cx="42" cy="28" r="8" fill="#FFFFFF" /><circle cx="54" cy="24" r="9" fill="#FFFFFF" /><circle cx="62" cy="30" r="6" fill="#FFFFFF" /><path d="M56 22 L68 10" stroke="${b}" stroke-width="5" stroke-linecap="round" fill="none" /><ellipse cx="50" cy="78" rx="26" ry="5" fill="${b}" />`) },
  { id: 'halloween-clown', label: 'Creepy Clown', render: mk((a, b, m) => `<circle cx="50" cy="52" r="30" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><circle cx="26" cy="36" r="9" fill="${b}" /><circle cx="74" cy="36" r="9" fill="${b}" /><circle cx="24" cy="52" r="8" fill="${b}" /><circle cx="76" cy="52" r="8" fill="${b}" /><circle cx="50" cy="54" r="7" fill="${b}" /><path d="M34 40 A7 7 0 0 0 44 44 M66 40 A7 7 0 0 1 56 44" fill="none" stroke="#17101F" stroke-width="4" stroke-linecap="round" /><path d="M36 66 A16 12 0 0 0 64 66" fill="none" stroke="#17101F" stroke-width="4.5" stroke-linecap="round" /><polygon points="42,42 46,49 39,49" fill="#17101F" /><polygon points="58,42 54,49 61,49" fill="#17101F" />`) },
  { id: 'halloween-pirateghost', label: 'Pirate Ghost', render: mk((a, b, m) => `<path d="M30 84 L30 44 C30 28 40 20 52 20 C58 12 68 12 72 20 L72 84 Q64 75 57 84 Q50 75 43 84 Q36 75 30 84 Z" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" stroke-linejoin="round" /><path d="M32 24 C40 12 60 10 70 20 C60 26 40 28 32 24 Z" fill="#17101F" /><circle cx="50" cy="17" r="4.5" fill="#FFFFFF" /><circle cx="48" cy="16" r="1.8" fill="#17101F" /><circle cx="53" cy="16" r="1.8" fill="#17101F" /><rect x="34" y="36" width="13" height="10" rx="4" fill="#17101F" /><circle cx="60" cy="41" r="3.4" fill="#17101F" /><ellipse cx="51" cy="56" rx="4" ry="5.5" fill="#17101F" /><path d="M42 66 L48 63 M48 66 L54 63 M54 66 L60 63" stroke="#17101F" stroke-width="3" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-cornmaze', label: 'Corn Maze', render: mk((a, b, m) => `<rect x="12" y="12" width="76" height="76" fill="none" stroke="${a}" stroke-width="6" /><path d="M24 88 L24 30 L58 30 L58 58 L38 58 L38 44" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><path d="M88 62 L66 62 L66 76 L52 76" fill="none" stroke="${a}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" /><circle cx="50" cy="24" r="5" fill="${b}" /><path d="M20 82 C26 76 34 80 40 77 M62 84 C68 78 76 82 82 79" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-haybale', label: 'Hay Bale Jack', render: mk((a, b, m) => `<circle cx="50" cy="54" r="32" ${at(a, b, m)} /><circle cx="50" cy="54" r="21" fill="none" stroke="${b}" stroke-width="4" /><circle cx="50" cy="54" r="11" fill="none" stroke="${b}" stroke-width="4" /><polygon points="38,46 44,53 35,53" fill="#17101F" /><polygon points="62,46 56,53 65,53" fill="#17101F" /><path d="M38 66 L44 71 L50 65 L56 71 L62 66" fill="none" stroke="#17101F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" /><path d="M24 88 C36 82 52 88 66 84 M34 92 C46 87 60 91 72 88" fill="none" stroke="${b}" stroke-width="4" stroke-linecap="round" />`) },
  { id: 'halloween-batpumpkin', label: 'Bat Pumpkin', render: mk((a, b, m) => `<path d="M30 44 C18 32 8 34 4 44 C10 46 10 52 16 52 C22 52 26 48 30 52 Z" fill="#17101F" /><path d="M70 44 C82 32 92 34 96 44 C90 46 90 52 84 52 C78 52 74 48 70 52 Z" fill="#17101F" /><ellipse cx="50" cy="58" rx="26" ry="22" ${at(a, b, m)} /><ellipse cx="50" cy="58" rx="14" ry="22" fill="none" stroke="${b}" stroke-width="3.5" opacity=".8" /><rect x="46" y="28" width="8" height="10" rx="3" fill="${b}" transform="rotate(12 50 33)" /><polygon points="40,54 46,61 37,61" fill="#17101F" /><polygon points="60,54 54,61 63,61" fill="#17101F" /><polygon points="42,70 47,77 53,70 58,77 63,70 60,80 40,80" fill="#17101F" />`) },
  { id: 'halloween-ghostpumpkin', label: 'Ghost Holding Pumpkin', render: mk((a, b, m) => `<path d="M28 86 L28 42 C28 26 38 16 52 16 C66 16 74 28 74 42 L74 86 Q66 77 58 86 Q51 77 44 86 Q36 77 28 86 Z" fill="#FFFFFF" stroke="${a}" stroke-width="3.5" stroke-linejoin="round" /><circle cx="43" cy="38" r="3.6" fill="#17101F" /><circle cx="60" cy="38" r="3.6" fill="#17101F" /><ellipse cx="51" cy="49" rx="3.6" ry="5" fill="#17101F" /><ellipse cx="51" cy="68" rx="14" ry="11" ${at(a, b, m, 1)} /><rect x="48" y="54" width="6" height="7" rx="2" fill="${b}" transform="rotate(12 51 57)" /><path d="M38 64 C42 60 46 64 51 60 M51 60 C56 64 60 60 64 64" fill="none" stroke="#17101F" stroke-width="2.6" stroke-linecap="round" />`) },
  { id: 'halloween-pumpkinlights', label: 'Pumpkin String Lights', render: mk((a, b, m) => `<path d="M6 22 C26 38 46 38 62 26 C74 18 86 20 94 28" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" /><line x1="20" y1="30" x2="20" y2="40" stroke="${a}" stroke-width="3.5" fill="none" /><ellipse cx="20" cy="50" rx="11" ry="10" ${at(a, b, m)} /><line x1="50" y1="34" x2="50" y2="44" stroke="${a}" stroke-width="3.5" fill="none" /><ellipse cx="50" cy="54" rx="13" ry="11" ${at(a, b, m, 1)} /><line x1="80" y1="28" x2="80" y2="38" stroke="${a}" stroke-width="3.5" fill="none" /><ellipse cx="80" cy="48" rx="11" ry="10" ${at(a, b, m, 2)} /><circle cx="35" cy="42" r="2.2" fill="${b}" /><circle cx="65" cy="40" r="2.2" fill="${b}" />`) },
  { id: 'halloween-atticwindow', label: 'Haunted Attic Window', render: mk((a, b, m) => `<path d="M26 88 L26 40 A24 24 0 0 1 74 40 L74 88 Z" fill="none" stroke="${a}" stroke-width="6" stroke-linejoin="round" /><path d="M50 16 L50 88 M26 52 L74 52" stroke="${a}" stroke-width="4.5" fill="none" /><path d="M54 62 C54 50 60 44 66 44 C72 44 76 50 74 58 C73 63 68 64 65 61 L62 72 L58 63 C55 64 54 64 54 62 Z" fill="#FFFFFF" opacity=".92" /><circle cx="63" cy="52" r="1.8" fill="#17101F" /><circle cx="69" cy="52" r="1.8" fill="#17101F" /><path d="M34 30 L42 42 L37 52 L44 64" fill="none" stroke="${b}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`) },
  { id: 'halloween-crossedkeys', label: 'Crossed Keys', render: mk((a, b, m) => `<g transform="rotate(24 50 52)"><rect x="45" y="36" width="10" height="42" rx="4" ${at(a, b, m)} /><circle cx="50" cy="26" r="13" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><circle cx="46" cy="24" r="2.4" fill="#17101F" /><circle cx="54" cy="24" r="2.4" fill="#17101F" /><rect x="55" y="64" width="14" height="7" rx="2" ${at(a, b, m, 1)} /><rect x="55" y="76" width="11" height="7" rx="2" ${at(a, b, m, 1)} /></g><g transform="rotate(-24 50 52)"><rect x="45" y="36" width="10" height="42" rx="4" ${at(a, b, m, 1)} /><circle cx="50" cy="26" r="13" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><circle cx="46" cy="24" r="2.4" fill="#17101F" /><circle cx="54" cy="24" r="2.4" fill="#17101F" /><rect x="31" y="64" width="14" height="7" rx="2" ${at(a, b, m)} /><rect x="34" y="76" width="11" height="7" rx="2" ${at(a, b, m)} /></g>`) },
  { id: 'halloween-ghosttrain', label: 'Ghost Train', render: mk((a, b, m) => `<path d="M14 30 C24 36 26 48 20 58 M22 22 C30 30 30 44 24 52" fill="none" stroke="${a}" stroke-width="4" stroke-linecap="round" opacity=".7" /><rect x="34" y="34" width="46" height="30" rx="6" fill="#17101F" /><rect x="72" y="42" width="16" height="22" rx="4" fill="#17101F" /><rect x="38" y="40" width="12" height="11" fill="${b}" /><rect x="54" y="40" width="12" height="11" fill="${b}" /><circle cx="82" cy="50" r="5" fill="${b}" /><polygon points="88,44 98,50 88,56" fill="${b}" opacity=".55" /><rect x="40" y="24" width="9" height="11" rx="2" fill="#17101F" /><circle cx="48" cy="70" r="8" fill="#17101F" /><circle cx="72" cy="70" r="8" fill="#17101F" /><circle cx="48" cy="70" r="3" fill="${b}" /><circle cx="72" cy="70" r="3" fill="${b}" /><line x1="10" y1="82" x2="94" y2="82" stroke="${a}" stroke-width="4" stroke-linecap="round" fill="none" />`) },
  { id: 'halloween-eyeballjar', label: 'Eyeball Jar', render: mk((a, b, m) => `<ellipse cx="50" cy="54" rx="27" ry="30" fill="#FFFFFF" stroke="${a}" stroke-width="4" /><rect x="36" y="16" width="28" height="11" rx="4" ${at(a, b, m, 1)} /><circle cx="42" cy="52" r="10" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><circle cx="42" cy="52" r="5" fill="${b}" /><circle cx="42" cy="52" r="2.2" fill="#17101F" /><circle cx="61" cy="64" r="9" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><circle cx="61" cy="64" r="4.4" fill="${b}" /><circle cx="61" cy="64" r="2" fill="#17101F" /><circle cx="52" cy="38" r="7" fill="#FFFFFF" stroke="${a}" stroke-width="3" /><circle cx="52" cy="38" r="3.4" fill="${b}" /><circle cx="52" cy="38" r="1.6" fill="#17101F" />`) },
  { id: 'halloween-hauntedcarousel', label: 'Haunted Carousel', render: mk((a, b, m) => `<path d="M18 38 A32 20 0 0 1 82 38 Z" ${at(a, b, m, 1)} /><path d="M26 38 L74 38" stroke="${a}" stroke-width="5" stroke-linecap="round" fill="none" /><line x1="50" y1="38" x2="50" y2="84" stroke="${a}" stroke-width="6" stroke-linecap="round" fill="none" /><line x1="30" y1="38" x2="30" y2="66" stroke="${b}" stroke-width="4" fill="none" /><line x1="70" y1="38" x2="70" y2="66" stroke="${b}" stroke-width="4" fill="none" /><ellipse cx="30" cy="72" rx="10" ry="8" ${at(a, b, m)} /><ellipse cx="70" cy="72" rx="10" ry="8" ${at(a, b, m)} /><polygon points="46,12 50,2 54,12" fill="${b}" /><rect x="48" y="0" width="4" height="12" fill="${a}" /><ellipse cx="50" cy="88" rx="30" ry="5" ${at(a, b, m, 1)} />`) },
];
// Pruned from the library: crude overlaps, scratchy line work and malformed shapes
// that read as amateur or AI generated at design sizes.
const PRUNED_MOTIF_IDS = new Set(['butterfly', 'bird', 'apple', 'anchor', 'car', 'snail', 'bee', 'octopus', 'seahorse', 'crab', 'hedgehog', 'elephant', 'giraffe', 'hummingbird', 'pinecone', 'coral', 'telescope', 'balance', 'halloween-chandelier']);
export const MOTIFS: Motif[] = MOTIFS_RAW.filter((m) => !PRUNED_MOTIF_IDS.has(m.id));
export const MOTIF_LABELS: Record<string, string> = Object.fromEntries(MOTIFS.map((m) => [m.id, m.label.toLowerCase()]));
export const motifById = (id: string) => MOTIFS.find((m) => m.id === id) ?? MOTIFS[0];

/* ---------------- Halloween collection ----------------
   Hand-built spooky motifs and disciplined parametric families on curated
   Halloween palettes. Every design is seeded so the space holds millions of
   distinct, reproducible variations from a small set of quality base designs. */
export const HALLOWEEN_MOTIF_POOL: string[] = [
  'halloween-pumpkin', 'halloween-jack-grin', 'halloween-jack-round', 'halloween-jack-sleepy', 'halloween-pumpkin-witch',
  'halloween-ghost-wave', 'halloween-zombie-hand', 'halloween-haunted-house', 'halloween-black-cat', 'halloween-witch-broom',
  'halloween-broomstick', 'halloween-cauldron', 'halloween-potion', 'halloween-crystalball', 'halloween-spellbook',
  'halloween-candlecluster', 'halloween-sugarskull', 'halloween-frankenstein', 'halloween-mummy', 'halloween-fangs',
  'halloween-scarecrow', 'halloween-tombstone', 'halloween-gravecross', 'halloween-hauntedtree', 'halloween-moonbats',
  'halloween-candycorn', 'halloween-wrappedcandy', 'halloween-eyeball', 'halloween-brain', 'halloween-spiderweb',
  'halloween-raven', 'halloween-planchette', 'halloween-tarotcard', 'halloween-crystalcluster',
  'halloween-ouija', 'halloween-irongate', 'halloween-candybucket', 'halloween-hangingspider', 'halloween-wolf',
  'halloween-poisonapple', 'halloween-magicianhat', 'halloween-crystalskull', 'halloween-blackcandle', 'halloween-bride',
  'halloween-pumpkinstack', 'halloween-vinecorner', 'halloween-batborder', 'halloween-pumpkinborder', 'halloween-skullkey',
  'halloween-stitchedskull', 'halloween-hauntedmirror', 'halloween-treatbag', 'halloween-pumpkinwreath', 'halloween-webcorner',
  'halloween-seance', 'halloween-uprightpiano', 'halloween-organpipes', 'halloween-gargoyle', 'halloween-pumpkinking',
  'halloween-signpost', 'halloween-cloudymoon', 'halloween-grandfatherclock', 'halloween-rockingchair',
  'halloween-pumpkinballoons', 'halloween-skeletonhand', 'halloween-witchboots', 'halloween-pumpkinpie', 'halloween-candiedapple',
  'halloween-cupcake2', 'halloween-ironfence', 'halloween-wormjar', 'halloween-catcostume', 'halloween-pumpkinlatte',
  'halloween-clown', 'halloween-pirateghost', 'halloween-cornmaze', 'halloween-haybale', 'halloween-batpumpkin',
  'halloween-ghostpumpkin', 'halloween-pumpkinlights', 'halloween-atticwindow', 'halloween-crossedkeys', 'halloween-ghosttrain',
  'halloween-eyeballjar', 'halloween-hauntedcarousel',
  'ghost', 'skull', 'witchhat', 'bat', 'spider', 'candle', 'book', 'moon', 'star', 'owl', 'cat',
];
export const HALLOWEEN_FAMILIES = ['PumpkinPatch', 'GhostParade', 'HauntedSkyline', 'SpiderWebRing', 'CandyScatter', 'MoonBats', 'CauldronBubbles', 'TombstoneRow', 'PotionShelves', 'JackFacesGrid', 'PumpkinBorders', 'WebCorners', 'GhostWreath', 'CemeteryMoon', 'StarryNight', 'PumpkinRows', 'GhostGrid', 'SkullGrid', 'FoggyGraveyard', 'PumpkinLanterns', 'WebMedallion', 'CandyPumpkins'] as const;
function renderHalloweenFamily(family: string, rng: () => number, pal: Palette, mode: MotifMode): string {
  const A = pal.colors[0]; const B = pal.colors[1]; const C = pal.colors[2];
  const F = (i = 0) => mode === 'outline' ? 'none' : mode === 'duotone' ? (i % 2 ? B : i % 3 === 2 ? C : A) : A;
  const SIL = '#17101F';
  switch (family) {
    case 'PumpkinPatch': {
      let s = `<line x1="4" y1="86" x2="96" y2="86" stroke="${A}" stroke-width="5" stroke-linecap="round" />`;
      let x = 16;
      while (x < 88) {
        const r = 11 + rng() * 10, cy = 86 - r * 0.78;
        s += `<ellipse cx="${x}" cy="${cy.toFixed(1)}" rx="${r.toFixed(1)}" ry="${(r * 0.82).toFixed(1)}" fill="${F(Math.floor(x))}" /><ellipse cx="${x}" cy="${cy.toFixed(1)}" rx="${(r * 0.55).toFixed(1)}" ry="${(r * 0.82).toFixed(1)}" fill="none" stroke="${B}" stroke-width="3" /><rect x="${(x - 2.5).toFixed(1)}" y="${(cy - r * 0.82 - 7).toFixed(1)}" width="5" height="9" rx="2" transform="rotate(12 ${x} ${(cy - r * 0.82).toFixed(1)})" fill="${B}" />`;
        x += r * 2 + 4 + rng() * 6;
      }
      return s;
    }
    case 'GhostParade': {
      let s = `<circle cx="80" cy="18" r="10" fill="${B}" />`;
      let x = 18;
      while (x < 86) {
        const hw = 10 + rng() * 5, hh = 30 + rng() * 20, base = 84;
        let d = `M ${(x - hw).toFixed(1)} ${base} L ${(x - hw).toFixed(1)} ${(base - hh + hw).toFixed(1)} A ${hw} ${hw} 0 0 1 ${(x + hw).toFixed(1)} ${(base - hh + hw).toFixed(1)} L ${(x + hw).toFixed(1)} ${base}`;
        const seg = (hw * 2) / 4;
        for (let k = 0; k < 4; k++) d += ` Q ${(x + hw - seg * (k + 0.5)).toFixed(1)} ${base - 7} ${(x + hw - seg * (k + 1)).toFixed(1)} ${base}`;
        s += `<path d="${d} Z" fill="#FFFFFF" stroke="${A}" stroke-width="3.5" stroke-linejoin="round" /><circle cx="${(x - hw * 0.35).toFixed(1)}" cy="${(base - hh + 8).toFixed(1)}" r="2.6" fill="${SIL}" /><circle cx="${(x + hw * 0.35).toFixed(1)}" cy="${(base - hh + 8).toFixed(1)}" r="2.6" fill="${SIL}" /><ellipse cx="${x}" cy="${(base - hh + 18).toFixed(1)}" rx="3" ry="4.2" fill="${SIL}" />`;
        x += hw * 2 + 7 + rng() * 5;
      }
      return s;
    }
    case 'HauntedSkyline': {
      let s = `<circle cx="20" cy="18" r="11" fill="${B}" /><circle cx="16" cy="15" r="2.4" fill="${A}" opacity=".5" />`;
      let x = 6;
      while (x < 92) {
        const bw = 13 + rng() * 9, bh = 24 + rng() * 30, y0 = 86 - bh;
        const lean = (rng() - 0.5) * 4;
        s += `<polygon points="${x},86 ${x + lean},${y0.toFixed(1)} ${(x + bw + lean).toFixed(1)},${y0.toFixed(1)} ${(x + bw).toFixed(1)},86" fill="${SIL}" />`;
        s += `<polygon points="${(x - 2).toFixed(1)},${y0.toFixed(1)} ${(x + bw / 2 + lean).toFixed(1)},${(y0 - 9 - rng() * 6).toFixed(1)} ${(x + bw + 2).toFixed(1)},${y0.toFixed(1)}" fill="${SIL}" />`;
        const wins = Math.floor(bh / 15);
        for (let wI = 0; wI < wins; wI++) if (rng() > 0.35) s += `<rect x="${(x + 3 + rng() * (bw - 8)).toFixed(1)}" y="${(y0 + 6 + wI * 14).toFixed(1)}" width="5" height="7" fill="${F(wI)}" />`;
        x += bw + 3 + rng() * 4;
      }
      return s + `<line x1="3" y1="87" x2="97" y2="87" stroke="${SIL}" stroke-width="5" stroke-linecap="round" />`;
    }
    case 'SpiderWebRing': {
      let s = '';
      for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2 + 0.39; s += `<line x1="50" y1="42" x2="${(50 + 40 * Math.cos(t)).toFixed(1)}" y2="${(42 + 40 * Math.sin(t)).toFixed(1)}" stroke="${B}" stroke-width="3.5" stroke-linecap="round" />`; }
      [13, 22, 31, 40].forEach((r) => { const pts = Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * Math.PI * 2 + 0.39; return `${(50 + r * Math.cos(t)).toFixed(1)},${(42 + r * Math.sin(t)).toFixed(1)}`; }).join(' '); s += `<polygon points="${pts}" fill="none" stroke="${B}" stroke-width="3.5" stroke-linejoin="round" />`; });
      return s + `<line x1="78" y1="68" x2="78" y2="80" stroke="${SIL}" stroke-width="3" fill="none" /><ellipse cx="78" cy="86" rx="6" ry="7.5" fill="${SIL}" /><path d="M72 82 L66 78 M72 86 L65 86 M84 82 L90 78 M84 86 L91 86" stroke="${SIL}" stroke-width="3" stroke-linecap="round" fill="none" />`;
    }
    case 'CandyScatter': {
      let s = '';
      for (let i = 0; i < 8; i++) {
        const cx = 16 + (i % 4) * 23 + rng() * 6, cy = 26 + Math.floor(i / 4) * 34 + rng() * 8, rot = Math.floor(rng() * 8) * 45;
        s += `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${rot})"><polygon points="-22,0 -12,-9 -12,9" fill="${F(i + 1)}" /><polygon points="22,0 12,-9 12,9" fill="${F(i + 1)}" /><ellipse cx="0" cy="0" rx="13" ry="10" fill="${F(i)}" /><path d="M-6 -6 C-2 -1 2 1 6 6" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round" /></g>`;
      }
      return s;
    }
    case 'MoonBats': {
      let s = `<circle cx="42" cy="46" r="32" fill="${B}" /><circle cx="32" cy="36" r="6" fill="${A}" opacity=".35" /><circle cx="52" cy="56" r="4.5" fill="${A}" opacity=".35" />`;
      const bat = (cx: number, cy: number, sc: number, rot: number) => `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${sc})"><path d="M0 0 C-9 -11 -22 -13 -30 -6 C-25 -2 -25 3 -19 5 C-13 7 -9 3 -5 7 C-2 9 2 9 5 7 C9 3 13 7 19 5 C25 3 25 -2 30 -6 C22 -13 9 -11 0 0 Z" fill="${SIL}" /></g>`;
      return s + bat(70, 24, 0.8, -8) + bat(82, 44, 0.55, 10) + bat(64, 62, 0.45, 4) + bat(24, 72, 0.5, -12);
    }
    case 'CauldronBubbles': {
      let s = '';
      for (let i = 0; i < 7; i++) s += `<circle cx="${(30 + rng() * 40).toFixed(1)}" cy="${(26 + rng() * 12).toFixed(1)}" r="${(3 + rng() * 5).toFixed(1)}" fill="${B}" opacity="${(0.55 + rng() * 0.4).toFixed(2)}" />`;
      s += `<path d="M34 24 C30 16 36 12 34 5 M54 22 C50 14 56 10 54 3" fill="none" stroke="${B}" stroke-width="4" stroke-linecap="round" opacity=".8" />`;
      s += `<path d="M24 46 C24 72 34 86 50 86 C66 86 76 72 76 46 Z" fill="${SIL}" /><rect x="18" y="40" width="64" height="10" rx="5" fill="${SIL}" /><ellipse cx="50" cy="42" rx="25" ry="6" fill="${B}" /><path d="M62 40 L76 22" stroke="${B}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M32 84 L28 93 M68 84 L72 93" stroke="${SIL}" stroke-width="6" stroke-linecap="round" fill="none" /><polygon points="36,94 50,82 64,94" fill="${F(0)}" opacity=".9" />`;
      return s;
    }
    case 'TombstoneRow': {
      let s = `<circle cx="82" cy="16" r="10" fill="${B}" />`;
      let x = 10;
      while (x < 88) {
        const wdt = 13 + rng() * 5, hgt = 22 + rng() * 12, y0 = 84 - hgt, shape = Math.floor(rng() * 3);
        if (shape === 0) s += `<path d="M ${x} 84 L ${x} ${(y0 + wdt / 2).toFixed(1)} A ${(wdt / 2).toFixed(1)} ${(wdt / 2).toFixed(1)} 0 0 1 ${(x + wdt).toFixed(1)} ${(y0 + wdt / 2).toFixed(1)} L ${(x + wdt).toFixed(1)} 84 Z" fill="${SIL}" />`;
        else if (shape === 1) s += `<rect x="${x.toFixed(1)}" y="${y0.toFixed(1)}" width="${wdt.toFixed(1)}" height="${hgt.toFixed(1)}" fill="${SIL}" />`;
        else s += `<path d="M ${x} 84 L ${x} ${(y0 + 6).toFixed(1)} L ${(x + wdt / 2).toFixed(1)} ${y0.toFixed(1)} L ${(x + wdt).toFixed(1)} ${(y0 + 6).toFixed(1)} L ${(x + wdt).toFixed(1)} 84 Z" fill="${SIL}" />`;
        s += `<path d="M ${(x + 3).toFixed(1)} ${(y0 + hgt * 0.45).toFixed(1)} L ${(x + wdt - 3).toFixed(1)} ${(y0 + hgt * 0.45).toFixed(1)}" stroke="${B}" stroke-width="3" stroke-linecap="round" fill="none" />`;
        x += wdt + 6 + rng() * 5;
      }
      return s + `<ellipse cx="34" cy="86" rx="20" ry="5" fill="#FFFFFF" opacity=".3" /><ellipse cx="66" cy="88" rx="24" ry="5" fill="#FFFFFF" opacity=".22" /><line x1="4" y1="88" x2="96" y2="88" stroke="${SIL}" stroke-width="5" stroke-linecap="round" />`;
    }
    case 'PotionShelves': {
      let s = '';
      [44, 74].forEach((sy, row) => {
        s += `<rect x="8" y="${sy}" width="84" height="6" rx="3" fill="${B}" />`;
        let x = 12;
        while (x < 82) {
          const kind = Math.floor(rng() * 3), col = F(Math.floor(x) + row);
          if (kind === 0) s += `<circle cx="${(x + 7).toFixed(1)}" cy="${(sy - 8).toFixed(1)}" r="8" fill="${col}" /><rect x="${(x + 4.5).toFixed(1)}" y="${(sy - 20).toFixed(1)}" width="5" height="8" fill="${col}" />`;
          else if (kind === 1) s += `<rect x="${x.toFixed(1)}" y="${(sy - 19).toFixed(1)}" width="12" height="19" rx="3" fill="${col}" /><rect x="${(x + 3).toFixed(1)}" y="${(sy - 24).toFixed(1)}" width="6" height="6" fill="${B}" />`;
          else s += `<polygon points="${(x + 7).toFixed(1)},${(sy - 21).toFixed(1)} ${(x + 13).toFixed(1)},${(sy - 8).toFixed(1)} ${(x + 7).toFixed(1)},${sy} ${x.toFixed(1)},${(sy - 8).toFixed(1)}" fill="${col}" />`;
          x += 17 + rng() * 5;
        }
      });
      return s;
    }
    case 'PumpkinBorders': {
      let s = '';
      [20, 80].forEach((y, row) => {
        let x = 14;
        while (x < 90) {
          const r = 8 + rng() * 4;
          s += `<ellipse cx="${x}" cy="${y}" rx="${r.toFixed(1)}" ry="${(r * 0.82).toFixed(1)}" fill="${F(Math.floor(x) + row)}" /><rect x="${(x - 1.5).toFixed(1)}" y="${(y - r * 0.82 - 5).toFixed(1)}" width="3" height="6" rx="1.5" fill="${B}" />`;
          x += r * 2 + 5 + rng() * 4;
        }
      });
      return s + `<line x1="6" y1="50" x2="94" y2="50" stroke="${B}" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round" fill="none" />`;
    }
    case 'WebCorners': {
      let corner = '';
      for (let i = 0; i <= 6; i++) { const t = (i / 6) * (Math.PI / 2); corner += `<line x1="6" y1="6" x2="${(6 + 42 * Math.cos(t)).toFixed(1)}" y2="${(6 + 42 * Math.sin(t)).toFixed(1)}" stroke="${B}" stroke-width="3.5" stroke-linecap="round" />`; }
      [14, 23, 32, 42].forEach((r) => { const pts = Array.from({ length: 7 }, (_, i) => { const t = (i / 6) * (Math.PI / 2); return `${(6 + r * Math.cos(t)).toFixed(1)},${(6 + r * Math.sin(t)).toFixed(1)}`; }).join(' '); corner += `<polyline points="${pts}" fill="none" stroke="${B}" stroke-width="3.5" stroke-linejoin="round" />`; });
      let s = '';
      [0, 90, 180, 270].forEach((rot) => { s += `<g transform="rotate(${rot} 50 50)">${corner}</g>`; });
      return s;
    }
    case 'GhostWreath': {
      let s = '';
      for (let i = 0; i < 8; i++) {
        const t = (i / 8) * Math.PI * 2, cx = 50 + 32 * Math.cos(t), cy = 50 + 32 * Math.sin(t);
        const deg = (t * 180) / Math.PI + 90;
        s += `<g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${deg.toFixed(1)})"><path d="M-9 14 L-9 -4 A9 9 0 0 1 9 -4 L9 14 Q4.5 9 0 14 Q-4.5 9 -9 14 Z" fill="#FFFFFF" stroke="${A}" stroke-width="2.5" stroke-linejoin="round" /><circle cx="-3.5" cy="-2" r="1.7" fill="${SIL}" /><circle cx="3.5" cy="-2" r="1.7" fill="${SIL}" /></g>`;
      }
      return s + `<circle cx="50" cy="50" r="7" fill="${F(0)}" />`;
    }
    case 'CemeteryMoon': {
      let s = `<circle cx="50" cy="30" r="22" fill="${B}" /><circle cx="42" cy="24" r="4" fill="${A}" opacity=".4" /><circle cx="58" cy="38" r="3" fill="${A}" opacity=".4" />`;
      s += `<path d="M2 94 L2 66 C22 54 42 62 58 56 C74 50 88 58 98 64 L98 94 Z" fill="${SIL}" />`;
      let x = 12;
      while (x < 88) {
        const wdt = 8 + rng() * 5, hgt = 12 + rng() * 9, y0 = 88 - hgt - rng() * 5;
        s += `<path d="M ${x} 88 L ${x} ${(y0 + wdt / 2).toFixed(1)} A ${(wdt / 2).toFixed(1)} ${(wdt / 2).toFixed(1)} 0 0 1 ${(x + wdt).toFixed(1)} ${(y0 + wdt / 2).toFixed(1)} L ${(x + wdt).toFixed(1)} 88 Z" fill="${SIL}" stroke="${B}" stroke-width="1.6" />`;
        x += wdt + 7 + rng() * 5;
      }
      s += `<ellipse cx="30" cy="84" rx="18" ry="4" fill="#FFFFFF" opacity=".28" /><ellipse cx="68" cy="88" rx="22" ry="4" fill="#FFFFFF" opacity=".2" />`;
      s += `<g transform="translate(74,20) scale(.5)"><path d="M0 0 C-9 -11 -22 -13 -30 -6 C-25 -2 -25 3 -19 5 C-13 7 -9 3 -5 7 C-2 9 2 9 5 7 C9 3 13 7 19 5 C25 3 25 -2 30 -6 C22 -13 9 -11 0 0 Z" fill="${SIL}" /></g>`;
      return s;
    }
    case 'StarryNight': {
      let s = `<path d="M78 14 A17 17 0 1 0 78 48 A13 13 0 1 1 78 14 Z" fill="${B}" />`;
      for (let i = 0; i < 14; i++) {
        const cx = 8 + rng() * 84, cy = 8 + rng() * 84, r = 4 + rng() * 6;
        s += `<polygon points="${poly(starPts(cx, cy, r, r * 0.22, 4))}" fill="${F(i)}" />`;
      }
      for (let i = 0; i < 18; i++) s += `<circle cx="${(8 + rng() * 84).toFixed(1)}" cy="${(8 + rng() * 84).toFixed(1)}" r="${(1.4 + rng() * 1.6).toFixed(1)}" fill="${B}" />`;
      return s;
    }
    case 'PumpkinRows': {
      let s = '';
      [26, 52, 78].forEach((y, row) => {
        let x = 14;
        while (x < 90) {
          const r = 9 + rng() * 5;
          s += `<ellipse cx="${x.toFixed(1)}" cy="${y}" rx="${r.toFixed(1)}" ry="${(r * 0.82).toFixed(1)}" fill="${F(Math.floor(x) + row)}" /><rect x="${(x - 1.5).toFixed(1)}" y="${(y - r * 0.82 - 5).toFixed(1)}" width="3" height="6" rx="1.5" fill="${B}" />`;
          x += r * 2 + 4 + rng() * 5;
        }
        if (row < 2) s += `<path d="M 4 ${y + 13} C 28 ${y + 5} 52 ${y + 21} 76 ${y + 13} C 84 ${y + 10} 90 ${y + 13} 96 ${y + 12}" fill="none" stroke="${B}" stroke-width="3.5" stroke-linecap="round" />`;
      });
      return s;
    }
    case 'GhostGrid': {
      let s = '';
      for (let r = 0; r < 2; r++) for (let cIdx = 0; cIdx < 3; cIdx++) {
        const cx = 20 + cIdx * 30, base = 44 + r * 46, hw = 11 + rng() * 3, hh = 30 + rng() * 8;
        let d = `M ${(cx - hw).toFixed(1)} ${base} L ${(cx - hw).toFixed(1)} ${(base - hh + hw).toFixed(1)} A ${hw.toFixed(1)} ${hw.toFixed(1)} 0 0 1 ${(cx + hw).toFixed(1)} ${(base - hh + hw).toFixed(1)} L ${(cx + hw).toFixed(1)} ${base}`;
        const seg = (hw * 2) / 3;
        for (let k = 0; k < 3; k++) d += ` Q ${(cx + hw - seg * (k + 0.5)).toFixed(1)} ${base - 6} ${(cx + hw - seg * (k + 1)).toFixed(1)} ${base}`;
        s += `<path d="${d} Z" fill="#FFFFFF" stroke="${A}" stroke-width="3" stroke-linejoin="round" /><circle cx="${(cx - hw * 0.35).toFixed(1)}" cy="${(base - hh + 10).toFixed(1)}" r="2.4" fill="${SIL}" /><circle cx="${(cx + hw * 0.35).toFixed(1)}" cy="${(base - hh + 10).toFixed(1)}" r="2.4" fill="${SIL}" />`;
      }
      return s;
    }
    case 'SkullGrid': {
      let s = '';
      for (let r = 0; r < 3; r++) for (let cIdx = 0; cIdx < 3; cIdx++) {
        const cx = 20 + cIdx * 30, cy = 24 + r * 28;
        s += `<path d="M ${cx} ${cy - 11} C ${cx + 10} ${cy - 11} ${cx + 14} ${cy - 4} ${cx + 14} ${cy + 3} C ${cx + 14} ${cy + 7} ${cx + 12} ${cy + 9} ${cx + 10} ${cy + 10} L ${cx + 10} ${cy + 15} L ${cx - 10} ${cy + 15} L ${cx - 10} ${cy + 10} C ${cx - 12} ${cy + 9} ${cx - 14} ${cy + 7} ${cx - 14} ${cy + 3} C ${cx - 14} ${cy - 4} ${cx - 10} ${cy - 11} ${cx} ${cy - 11} Z" fill="#FFFFFF" stroke="${A}" stroke-width="2.5" stroke-linejoin="round" /><ellipse cx="${cx - 5}" cy="${cy + 1}" rx="3.4" ry="4.4" fill="${SIL}" /><ellipse cx="${cx + 5}" cy="${cy + 1}" rx="3.4" ry="4.4" fill="${SIL}" /><path d="M ${cx - 5} ${cy + 12} L ${cx - 5} ${cy + 15} M ${cx} ${cy + 12} L ${cx} ${cy + 15} M ${cx + 5} ${cy + 12} L ${cx + 5} ${cy + 15}" stroke="${SIL}" stroke-width="2" fill="none" />`;
      }
      return s;
    }
    case 'FoggyGraveyard': {
      let s = `<circle cx="50" cy="24" r="17" fill="${B}" />`;
      [66, 76, 86].forEach((base, row) => {
        let x = 10 + row * 6;
        while (x < 88) {
          const wdt = (7 + rng() * 4) * (1 - row * 0.18), hgt = (16 + rng() * 9) * (1 - row * 0.15), y0 = base - hgt;
          s += `<path d="M ${x.toFixed(1)} ${base} L ${x.toFixed(1)} ${(y0 + wdt / 2).toFixed(1)} A ${(wdt / 2).toFixed(1)} ${(wdt / 2).toFixed(1)} 0 0 1 ${(x + wdt).toFixed(1)} ${(y0 + wdt / 2).toFixed(1)} L ${(x + wdt).toFixed(1)} ${base} Z" fill="${SIL}" opacity="${(0.55 + row * 0.22).toFixed(2)}" />`;
          x += wdt + 6 + rng() * 5;
        }
        s += `<ellipse cx="${34 + row * 14}" cy="${base + 2}" rx="26" ry="5" fill="#FFFFFF" opacity="${(0.32 - row * 0.07).toFixed(2)}" />`;
      });
      return s;
    }
    case 'PumpkinLanterns': {
      let s = `<path d="M4 24 C28 40 52 40 72 28 C82 22 90 24 96 30" fill="none" stroke="${A}" stroke-width="4" stroke-linecap="round" />`;
      [18, 38, 58, 78].forEach((x, i) => {
        const y = 34 + (i % 2) * 10, r = 10 + rng() * 3;
        s += `<line x1="${x}" y1="${y - 12}" x2="${x}" y2="${(y - r).toFixed(1)}" stroke="${A}" stroke-width="3" fill="none" /><ellipse cx="${x}" cy="${y}" rx="${r.toFixed(1)}" ry="${(r * 0.85).toFixed(1)}" fill="${F(i)}" /><polygon points="${x - 4},${y - 3} ${x - 2},${y + 2} ${x - 6},${y + 2}" fill="${SIL}" /><polygon points="${x + 4},${y - 3} ${x + 2},${y + 2} ${x + 6},${y + 2}" fill="${SIL}" />`;
      });
      return s;
    }
    case 'WebMedallion': {
      let s = '';
      for (let i = 0; i < 8; i++) { const t = (i / 8) * Math.PI * 2 + 0.39; s += `<line x1="50" y1="50" x2="${(50 + 42 * Math.cos(t)).toFixed(1)}" y2="${(50 + 42 * Math.sin(t)).toFixed(1)}" stroke="${B}" stroke-width="3.5" stroke-linecap="round" />`; }
      [14, 24, 34, 42].forEach((r) => { const pts = Array.from({ length: 8 }, (_, i) => { const t = (i / 8) * Math.PI * 2 + 0.39; return `${(50 + r * Math.cos(t)).toFixed(1)},${(50 + r * Math.sin(t)).toFixed(1)}`; }).join(' '); s += `<polygon points="${pts}" fill="none" stroke="${B}" stroke-width="3.5" stroke-linejoin="round" />`; });
      s += `<ellipse cx="50" cy="54" rx="9" ry="11" fill="${SIL}" /><circle cx="50" cy="42" r="6" fill="${SIL}" /><path d="M42 46 L32 40 M41 52 L30 52 M42 58 L32 64 M58 46 L68 40 M59 52 L70 52 M58 58 L68 64" stroke="${SIL}" stroke-width="3.5" stroke-linecap="round" fill="none" /><circle cx="48" cy="41" r="1.7" fill="${B}" /><circle cx="53" cy="41" r="1.7" fill="${B}" />`;
      return s;
    }
    case 'CandyPumpkins': {
      let s = '';
      for (let r = 0; r < 3; r++) for (let cIdx = 0; cIdx < 4; cIdx++) {
        const cx = 15 + cIdx * 24 + (r % 2 ? 6 : 0), cy = 24 + r * 26;
        if ((r + cIdx) % 2 === 0) {
          s += `<polygon points="${cx},${cy - 11} ${cx - 5},${cy - 1} ${cx + 5},${cy - 1}" fill="#FFFFFF" /><polygon points="${cx - 5},${cy - 1} ${cx + 5},${cy - 1} ${cx + 10},${cy + 10} ${cx - 10},${cy + 10}" fill="${F(r + cIdx)}" />`;
        } else {
          s += `<ellipse cx="${cx}" cy="${cy}" rx="11" ry="9" fill="${F(r + cIdx)}" /><rect x="${cx - 1.5}" y="${cy - 13}" width="3" height="6" rx="1.5" fill="${B}" />`;
        }
      }
      return s;
    }
    default: { // JackFacesGrid
      let s = '';
      for (let r = 0; r < 3; r++) for (let cIdx = 0; cIdx < 3; cIdx++) {
        const cx = 22 + cIdx * 28, cy = 26 + r * 27, face = (r * 3 + cIdx) % 3;
        s += `<ellipse cx="${cx}" cy="${cy}" rx="12" ry="10" fill="${F(r * 3 + cIdx)}" /><rect x="${cx - 1.5}" y="${cy - 13}" width="3" height="5" rx="1.5" fill="${B}" />`;
        if (face === 0) s += `<polygon points="${cx - 6},${cy - 3} ${cx - 3},${cy + 1} ${cx - 8},${cy + 1}" fill="${SIL}" /><polygon points="${cx + 6},${cy - 3} ${cx + 3},${cy + 1} ${cx + 8},${cy + 1}" fill="${SIL}" /><polygon points="${(cx - 6)},${(cy + 4)} ${(cx - 3)},${(cy + 7)} ${cx},${(cy + 4)} ${(cx + 3)},${(cy + 7)} ${(cx + 6)},${(cy + 4)} ${(cx + 4)},${(cy + 8)} ${(cx - 4)},${(cy + 8)}" fill="${SIL}" />`;
        else if (face === 1) s += `<circle cx="${cx - 4}" cy="${cy - 1}" r="2.6" fill="${SIL}" /><circle cx="${cx + 4}" cy="${cy - 1}" r="2.6" fill="${SIL}" /><ellipse cx="${cx}" cy="${cy + 5}" rx="3" ry="3.8" fill="${SIL}" />`;
        else s += `<path d="M ${cx - 6} ${cy - 2} A 4 3 0 0 0 ${cx + 1} ${cy - 2} M ${cx + 1} ${cy - 2} A 4 3 0 0 0 ${cx + 7} ${cy - 2}" fill="none" stroke="${SIL}" stroke-width="2.4" stroke-linecap="round" /><path d="M ${cx - 4} ${cy + 5} A 5 4 0 0 0 ${cx + 4} ${cy + 5}" fill="none" stroke="${SIL}" stroke-width="2.4" stroke-linecap="round" />`;
      }
      return s;
    }
  }
}
export const HALLOWEEN_HEADS = ['Happy Halloween', 'Trick Or Treat Tonight', 'Spooky Season Is Here', 'Creep It Real', 'Eat Drink And Be Scary', 'Boo To You', 'Fangtastic Night', 'Ghouls Just Wanna Have Fun', 'Something Spooky This Way Comes', 'Enter If You Dare', 'A Hauntingly Good Time', 'Creepy Cocktails And Costumes', 'Midnight Masquerade Ball', 'The Haunted House Party', 'Pumpkin Carving Night', 'Costume Contest Tonight', 'Best Costume Wins', 'Spooktacular Savings', 'Haunted Sale Up To Half Off', 'Frightfully Fun For Everyone', 'Monsters Welcome', 'Bring Your Littlest Goblins', 'Haunted Trail Opens Friday', 'Ghost Tours After Dark', 'Witching Hour Market', 'Monster Mash Dance Party', 'Vampire Ball', 'Zombie Fun Run', 'Pumpkin Patch Festival', 'Hayrides And Hot Cider', 'Bonfire And Ghost Stories', 'Scary Movie Marathon', 'Horror Classics All Night', 'Costume Parade At Noon', 'Pet Costume Contest', 'Haunted Carnival', 'Carnival Of Frights', 'Dark Circus Tonight', 'Seance And Spirits Evening', 'Witches Market Night', 'Cauldron Cocktails', 'Potion Making Workshop', 'Tarot And Tea Evening', 'Psychic Fair This Weekend', 'Spooky Storytelling For Kids', 'Not So Scary For Little Ones', 'Halloween Bake Sale', 'Pumpkin Spice Everything', 'This Is Halloween', 'Witchful Thinking', 'Boo Crew Gathering', 'Ghoulfriends Night Out', 'Resting Witch Face Party', 'Trick Or Treat Street Party', 'Haunted Hayride Tonight', 'Pumpkin Patch Picnic', 'Spiderweb Soiree', 'Moonlit Monster Mash', 'Vampire Wine Night', 'Ghostly Gala Dinner', 'Spooky Karaoke Night', 'Creepy Craft Night', 'Haunted Carnival Games', 'Fright Night Market', 'It Is Fright Night', 'Ghouls Night Out', 'Boo Crew Party', 'Frightfully Delightful', 'Creepy Carnival Night', 'Midnight Pumpkin Party', 'Haunted Harvest Festival', 'Spooky Movie Under Stars', 'Ghostly Garden Party', 'Monster Movie Marathon', 'Wicked Costume Party', 'Haunted Orchard Night', 'Boo At The Zoo', 'Wicked Woods Walk', 'Midnight At The Museum', 'Haunted Library Night', 'Frightful Film Festival', 'Carnival Of Creepy Games', 'Scarecrow Festival Days', 'Harvest Moon Haunt', 'Witchy Market Evening', 'Ghoulish Garden Gala', 'Pumpkin Parade Day', 'Spooky Skeleton Ball', 'Monster March Parade'];
export const HALLOWEEN_SUBS = ['Costumes encouraged, prizes for the best dressed', 'Doors creak open at seven', 'Free candy for every little goblin', 'Live DJ, haunted house maze and themed drinks', 'Pumpkins provided while supplies last', 'Face painting and pumpkin carving stations', 'Best costume wins a gift card', 'Entry includes a complimentary potion cocktail', 'Ghost tours depart every thirty minutes', 'Family friendly before nine, frights after', 'Bring a flashlight and your bravest friends', 'Limited tickets at the door tonight', 'Spooky treats and themed menus all evening', 'Pumpkin carving contest judged at midnight', 'Costume parade starts at eight sharp', 'Pet costumes welcome in the garden area', 'Hot cider and bonfire from five', 'Live horror score performed on strings', 'Tarot readings by candlelight', 'Market stalls, potions and curious curiosities', 'Story circle under the oaks at dusk', 'Kids activities till seven, then the haunting begins', 'Two for one spooky specials all night', 'Creepy cocktails crafted by our head bartender', 'Haunted hayride every twenty minutes', 'Win a weekend in the haunted manor', 'Costumes required after dark', 'Pumpkin spice menu now serving', 'Face painters and balloon monsters till nine', 'Enter the maze if you dare', 'Spooky savings storewide this weekend', 'Trick or treat trail through the orchard', 'Witches brew cocktails and pumpkin soup served', 'Costume judging at nine with prizes galore', 'Spiderweb decorating station for little hands', 'Moonlit hayride departs at dusk', 'Live owls on display till eight', 'Pumpkin painting for every age', 'Spooky karaoke sign ups at the bar', 'Market stalls open till the witching hour', 'Lantern lit trails through the haunted woods', 'Costume parade led by the scarecrow king', 'Storytellers by the library fire after dark', 'Classic horror films under the stars', 'Skeleton dance lessons at the pavilion', 'Pumpkin parade entries judged at noon'];
export const HALLOWEEN_CTAS = ['Get Tickets', 'Book Now', 'Join The Party', 'Grab Your Ticket', 'Enter At Your Own Risk', 'Reserve Your Spot', 'Come In Costume', 'Claim Your Treats', 'Book The Haunted Tour', 'Join The Fright', 'Save Your Spot', 'Tickets At The Gate', 'Dress To Fright', 'Join Us After Dark', 'Book Your Night', 'Claim Spooky Savings', 'Enter The Maze', 'Join The Parade', 'Book A Reading', 'Grab A Broom', 'Join The Mash', 'See You At Midnight', 'Book Your Haunting', 'Trick Or Treat Here', 'Join The Boo Crew', 'Book The Hayride', 'Grab A Spell Book', 'Join The Witches Market', 'Book Your Broom Ride', 'Join The Gala', 'Sing If You Dare', 'Craft Your Creepy Creation', 'Join The Boo Crew', 'Book The Hayride', 'Join The Gala', 'Book Your Broom Ride', 'Grab A Spell Book', 'Join The Witches Market', 'Join The Haunt', 'Walk The Woods', 'Visit After Dark', 'Join The Parade', 'Book The Ball', 'Enter The Woods'];
export const HALLOWEEN_FONT_PAIRINGS: { headline: string; body: string }[] = [
  { headline: 'Creepster', body: 'Inter' }, { headline: 'Nosifer', body: 'Inter' }, { headline: 'Eater', body: 'Roboto' },
  { headline: 'Butcherman', body: 'Lato' }, { headline: 'Ribeye', body: 'Jost' }, { headline: 'Frijole', body: 'Rubik' },
  { headline: 'Playfair Display', body: 'Inter' }, { headline: 'Cinzel', body: 'Jost' },
];
export const HALLOWEEN_KINDS = ['Halloween Party Invite', 'Trick Or Treat Poster', 'Haunted House Flyer', 'Pumpkin Festival Poster', 'Spooky Sale Banner', 'Halloween Menu', 'Costume Contest Poster', 'Halloween Story', 'Horror Movie Night', 'Ghost Tour Ticket'] as const;
export const HALLOWEEN_LAYOUT_NAMES = ['Midnight Split', 'Haunted Frame', 'Pumpkin Badge', 'Diagonal Graveyard Split', 'Wave Crypt', 'Zigzag Fence', 'Circle Moon Frame', 'Overlay Crypt'] as const;
export const HALLOWEEN_ELEMENT_COUNT = HALLOWEEN_MOTIF_POOL.length * HALLOWEEN_PALETTE_COUNT * 3 * 8
  + HALLOWEEN_FAMILIES.length * HALLOWEEN_PALETTE_COUNT * 3 * 1024;
export const HALLOWEEN_TEMPLATE_COUNT = HALLOWEEN_KINDS.length * HALLOWEEN_LAYOUT_NAMES.length * HALLOWEEN_PALETTE_COUNT
  * HALLOWEEN_MOTIF_POOL.length * HALLOWEEN_HEADS.length * HALLOWEEN_SUBS.length * HALLOWEEN_CTAS.length * HALLOWEEN_FONT_PAIRINGS.length;
export function getHalloweenFamilyElement(family: string, seed: number): { id: string; label: string; svg: string; family: string } {
  const rng = rngFor(`hfam-${family}-${seed}`);
  const pal = getHalloweenPalette(Math.floor(rng() * HALLOWEEN_PALETTE_COUNT));
  const mode = pick(rng, MODES);
  const rot = (Math.floor(rng() * 5) - 2) * 6;
  const body = renderHalloweenFamily(family, rng, pal, mode);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="rotate(${rot} 50 50)">${body}</g></svg>`;
  return { id: `hfam-${family}-${seed}`, label: family, svg, family };
}
export function getHalloweenElement(index: number): { id: string; label: string; svg: string; family: string } {
  const rng = rngFor(`hel-${index}`);
  const pal = getHalloweenPalette(Math.floor(rng() * HALLOWEEN_PALETTE_COUNT));
  const mode = pick(rng, MODES);
  if (rng() > 0.62) {
    const family = pick(rng, HALLOWEEN_FAMILIES);
    const body = renderHalloweenFamily(family, rng, pal, mode);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="rotate(${(Math.floor(rng() * 5) - 2) * 6} 50 50)">${body}</g></svg>`;
    return { id: `hel-${index}`, label: family, svg, family };
  }
  const motif = motifById(pick(rng, HALLOWEEN_MOTIF_POOL));
  const inner = motif.render(pal.colors[0], pal.colors[1], mode);
  const rot = (Math.floor(rng() * 9) - 4) * 8;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="rotate(${rot} 50 50)">${inner}</g></svg>`;
  return { id: `hel-${index}`, label: motif.label, svg, family: motif.label };
}

/* ---------------- Generated assets ---------------- */
export interface AssetSpec { id: string; categoryIndex: number; motifId: string; label: string; paletteIndex: number; mode: MotifMode; rotation: number; cluster: boolean }
const MODES: MotifMode[] = ['filled', 'outline', 'duotone'];
export function getAsset(categoryIndex: number, variantIndex: number): AssetSpec {
  const rng = rngFor(`asset-${categoryIndex}-${variantIndex}`);
  const motif = pick(rng, MOTIFS);
  return {
    id: `c${categoryIndex}-v${variantIndex}`,
    categoryIndex, motifId: motif.id, label: motif.label,
    paletteIndex: Math.floor(rng() * PALETTE_COUNT),
    mode: pick(rng, MODES), rotation: [0, 0, 0, 0, 8, -8][Math.floor(rng() * 6)],
    cluster: rng() > 0.84,
  };
}
export function assetSvg(spec: AssetSpec): string {
  const pal = getPalette(spec.paletteIndex);
  const inner = motifById(spec.motifId).render(pal.colors[0], pal.colors[1], spec.mode);
  const body = spec.cluster
    ? `<g transform="translate(2,16) scale(0.44)">${inner}</g><g transform="translate(54,16) scale(0.44)">${motifById(MOTIFS[(spec.paletteIndex + 7) % MOTIFS.length].id).render(pal.colors[2], pal.colors[0], spec.mode)}</g>`
    : inner;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="rotate(${spec.rotation} 50 50)">${body}</g></svg>`;
}
/** Render a motif with explicit colours, used by the template composition engine. */
export function motifSvg(motifId: string, a: string, b: string, mode: MotifMode = 'duotone'): string {
  const motif = motifById(motifId);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">${motif.render(a, b, mode)}</svg>`;
}

// Combinatorial space: motifs x palettes x styles x modes x rotations x compositions
export const VARIATION_LABEL = (() => {
  // motifs x palettes x styles x modes x rotations x cluster x category seeds
  const v = BigInt(MOTIFS.length) * BigInt(PALETTE_COUNT) * BigInt(STYLES.length) * 3n * 6n * 2n * BigInt(CATEGORY_COUNT);
  return v.toLocaleString('en-US') + '+';
})();

/* ---------------- Parametric generated elements ----------------
   Original shapes generated from seeds: blobs, bursts, spirals, waves,
   mosaics and more. The index space holds 100,000,000,000 generated elements. */
export const GENERATED_ELEMENT_COUNT = 100000000000;
export interface GeneratedElement { id: string; label: string; svg: string; family: string }
type Rng = () => number;
function smoothClosed(pts: [number, number][]): string {
  const mid = (a: [number, number], b: [number, number]): [number, number] => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  let d = `M ${mid(pts[pts.length - 1], pts[0]).join(' ')}`;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i]; const n = mid(p, pts[(i + 1) % pts.length]);
    d += ` Q ${p[0].toFixed(1)} ${p[1].toFixed(1)} ${n[0].toFixed(1)} ${n[1].toFixed(1)}`;
  }
  return d + ' Z';
}
function smoothOpen(pts: [number, number][]): string {
  if (pts.length < 2) return '';
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i][0] + pts[i + 1][0]) / 2; const my = (pts[i][1] + pts[i + 1][1]) / 2;
    d += ` Q ${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
  return d;
}
// Families kept after quality review: clean closed geometry and disciplined patterns only.
// Removed as low quality or chaotic: Arcs, Arch, Squiggle, Mosaic, Confetti, Ribbon,
// Lattice, Memphis, Barcode, MazeFrames, Bubbles, Contour, RippleRings, CheckerWave.
const GEN_FAMILIES = ['Blob', 'Burst', 'Polygon', 'Petals', 'Spiral', 'Waves', 'Rings', 'Sparkle', 'Grid', 'Flower', 'Halftone', 'Sunburst', 'Bauhaus', 'Laurel', 'Eclipse', 'Scallop', 'Orbitals', 'Chevron', 'Medallion', 'Hexgrid', 'Kaleido', 'Pinwheel', 'RainbowBands', 'CirclePack', 'TriangleWeave', 'DiamondGrid', 'PetalRing', 'SunHalf', 'CityBars', 'MountainRange', 'OceanWaves', 'BauhausGrid', 'PlaidPattern', 'TerrazzoChips', 'CircuitLines', 'Vines', 'SunMoon', 'KnotGrid', 'ArrowRows', 'IsometricCubes', 'HexMosaic', 'SunsetStripes', 'BrickPattern', 'ScaleCircles', 'ZigzagBands', 'NestedFrames', 'PetalLattice', 'TriangleGrid', 'ArchRows', 'PlusGrid', 'BasketWeave', 'ArgylePattern', 'Herringbone', 'SquircleRings', 'LeafLattice', 'StainedGlass', 'RainbowArches'] as const;
export const GENERATED_FAMILIES: readonly string[] = GEN_FAMILIES;
function renderFamily(family: string, rng: Rng, pal: Palette, mode: MotifMode): string {
  const A = pal.colors[0]; const B = pal.colors[1]; const C = pal.colors[2];
  const F = (i = 0) => mode === 'outline' ? 'none' : mode === 'duotone' ? (i % 2 ? B : i % 3 === 2 ? C : A) : A;
  const S = `stroke="${mode === 'outline' ? A : 'none'}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const L = (i = 0) => `fill="none" stroke="${mode === 'duotone' && i % 2 ? B : A}" stroke-width="7" stroke-linecap="round"`;
  switch (family) {
    case 'Blob': {
      const n = 8 + Math.floor(rng() * 5);
      const base = 33 + rng() * 7;
      const radii: number[] = [];
      for (let i = 0; i < n; i++) radii.push(base * (0.84 + rng() * 0.32));
      const smooth = radii.map((r, i) => (radii[(i + n - 1) % n] + 2 * r + radii[(i + 1) % n]) / 4);
      const pts: [number, number][] = smooth.map((r, i) => { const a = (2 * Math.PI * i) / n; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; });
      return `<path d="${smoothClosed(pts)}" fill="${F()}" ${S} />`;
    }
    case 'Burst': {
      const n = 6 + Math.floor(rng() * 14); const inner = 0.35 + rng() * 0.4;
      return `<polygon points="${poly(starPts(50, 50, 44, 44 * inner, n))}" fill="${F()}" ${S} />`;
    }
    case 'Polygon': {
      const n = 3 + Math.floor(rng() * 14); const rot = rng() * Math.PI;
      const pts = regPts(50, 50, 30 + rng() * 14, n, rot);
      const hole = n >= 7 && rng() > 0.6 ? `<circle cx="50" cy="50" r="${6 + rng() * 8}" fill="${pal.colors[4]}" stroke="${A}" stroke-width="4" />` : '';
      return `<polygon points="${poly(pts)}" fill="${F()}" ${S} />${hole}`;
    }
    case 'Petals': {
      const n = 3 + Math.floor(rng() * 9); const len = 20 + rng() * 14;
      let s = '';
      for (let i = 0; i < n; i++) s += `<ellipse cx="50" cy="${50 - len}" rx="${8 + rng() * 7}" ry="${len}" transform="rotate(${(360 * i) / n} 50 50)" fill="${F(i)}" ${S} />`;
      return s + `<circle cx="50" cy="50" r="${6 + rng() * 7}" fill="${mode === 'outline' ? 'none' : B}" stroke="${A}" stroke-width="5" />`;
    }
    case 'Arcs': {
      let s = ''; const count = 3 + Math.floor(rng() * 4);
      const a0 = rng() * Math.PI * 2, sweep = 3.4 + rng() * 1.8;
      for (let i = 1; i <= count; i++) {
        const r = 8 + (i * 36) / count;
        const x1 = 50 + r * Math.cos(a0), y1 = 50 + r * Math.sin(a0);
        const x2 = 50 + r * Math.cos(a0 + sweep), y2 = 50 + r * Math.sin(a0 + sweep);
        s += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${sweep > Math.PI ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" ${L(i)} />`;
      }
      return s;
    }
    case 'Spiral': {
      const pts: [number, number][] = []; const turns = 2 + rng() * 3;
      for (let i = 0; i <= 60; i++) { const t = i / 60; const a = t * turns * Math.PI * 2; const r = 3 + t * 40; pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]); }
      return `<path d="${smoothOpen(pts)}" ${L()} />`;
    }
    case 'Waves': {
      let s = ''; const rows = 3 + Math.floor(rng() * 4);
      for (let r = 0; r < rows; r++) {
        const y = 24 + r * (52 / Math.max(1, rows - 1)); const amp = 4 + rng() * 8; const pts: [number, number][] = [];
        for (let x = 8; x <= 92; x += 7) pts.push([x, y + Math.sin((x / 92) * Math.PI * 2 * (1 + rng() * 0.4) + r) * amp]);
        s += `<path d="${smoothOpen(pts)}" ${L(r)} />`;
      }
      return s;
    }
    case 'Squiggle': {
      const y0 = 36 + rng() * 10, amp = 7 + rng() * 6, waves = 1.4 + rng() * 1.2;
      const mk = (dy: number): [number, number][] => {
        const pts: [number, number][] = [];
        for (let x = 10; x <= 90; x += 5) pts.push([x, y0 + dy + Math.sin(((x - 10) / 80) * Math.PI * 2 * waves) * amp]);
        return pts;
      };
      return `<path d="${smoothOpen(mk(0))}" ${L()} /><path d="${smoothOpen(mk(24))}" ${L(1)} />`;
    }
    case 'Mosaic': {
      const n = rng() > 0.5 ? 3 : 4; const cell = 84 / n; let s = '';
      for (let ry = 0; ry < n; ry++) for (let cx = 0; cx < n; cx++) {
        if (rng() < 0.08) continue;
        const x = 8 + cx * cell, y = 8 + ry * cell;
        s += rng() > 0.45
          ? `<rect x="${x + 2}" y="${y + 2}" width="${cell - 4}" height="${cell - 4}" rx="${rng() * 8}" fill="${F(cx + ry)}" ${S} />`
          : `<circle cx="${x + cell / 2}" cy="${y + cell / 2}" r="${cell * 0.32}" fill="${F(cx + ry)}" ${S} />`;
      }
      return s;
    }
    case 'Rings': {
      let s = ''; const count = 3 + Math.floor(rng() * 3);
      for (let i = count; i >= 1; i--) {
        const r = 9 + ((i - 1) * 33) / Math.max(1, count - 1) * (count > 1 ? 1 : 0);
        s += `<circle cx="50" cy="50" r="${r.toFixed(1)}" fill="${i === 1 && rng() > 0.5 ? F(1) : 'none'}" stroke="${i % 2 ? A : B}" stroke-width="5" />`;
      }
      return s;
    }
    case 'Arch': {
      const w = 26 + rng() * 22;
      return `<path d="M ${50 - w} 88 L ${50 - w} 50 A ${w} ${w} 0 0 1 ${50 + w} 50 L ${50 + w} 88 Z" fill="${F()}" ${S} /><circle cx="50" cy="38" r="${5 + rng() * 6}" fill="${mode === 'outline' ? 'none' : pal.colors[4]}" />`;
    }
    case 'Confetti': {
      let s = '';
      for (let i = 0; i < 12; i++) {
        const x = 12 + rng() * 76, y = 12 + rng() * 76, r = 3.5 + rng() * 4.5;
        const rot = rng() * 90;
        s += rng() > 0.5
          ? `<rect x="${(x - r).toFixed(1)}" y="${(y - r / 2).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${r.toFixed(1)}" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${F(i)}" />`
          : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${F(i)}" />`;
      }
      return s;
    }
    case 'Grid': {
      const n = 3 + Math.floor(rng() * 3); const gap = 84 / n; let s = '';
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const x = 8 + cIdx * gap, y = 8 + r * gap;
        if (rng() < 0.18) continue;
        s += rng() > 0.5
          ? `<rect x="${(x + gap * 0.08).toFixed(1)}" y="${(y + gap * 0.08).toFixed(1)}" width="${(gap * 0.84).toFixed(1)}" height="${(gap * 0.84).toFixed(1)}" fill="${F(r + cIdx)}" ${S} />`
          : `<circle cx="${(x + gap / 2).toFixed(1)}" cy="${(y + gap / 2).toFixed(1)}" r="${(gap * 0.36).toFixed(1)}" fill="${F(r + cIdx)}" ${S} />`;
      }
      return s;
    }
    case 'Flower': {
      const n = 5 + Math.floor(rng() * 6); const petal = 12 + rng() * 8; let s = '';
      for (let i = 0; i < n; i++) s += `<circle cx="50" cy="${(50 - 22).toFixed(1)}" r="${petal.toFixed(1)}" transform="rotate(${((360 * i) / n).toFixed(1)} 50 50)" fill="${F(i)}" ${S} />`;
      return s + `<circle cx="50" cy="50" r="${(7 + rng() * 6).toFixed(1)}" fill="${pal.colors[4]}" ${S} />`;
    }
    case 'Ribbon': {
      let s = '';
      const rows = 3 + Math.floor(rng() * 3);
      for (let r = 0; r < rows; r++) {
        const y = 24 + r * ((52 - 24) / Math.max(1, rows - 1)); const amp = 6 + rng() * 7; const ph = rng() * Math.PI;
        const pts: [number, number][] = [];
        for (let x = 12; x <= 88; x += 6) pts.push([x, y + Math.sin(((x - 12) / 76) * Math.PI * 2 + ph) * amp]);
        s += `<path d="${smoothOpen(pts)}" ${L(r)} />`;
      }
      return s;
    }
    case 'CheckerWave': {
      let s = ''; const rows = 5, cols = 6, cw = 88 / cols, ch = 80 / rows;
      for (let r = 0; r < rows; r++) for (let cIdx = 0; cIdx < cols; cIdx++) {
        if ((r + cIdx) % 2) continue;
        const x = 6 + cIdx * cw + Math.sin(r * 1.3) * 3, y = 10 + r * ch + Math.cos(cIdx * 0.7) * 2;
        s += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${F(r + cIdx)}" />`;
      }
      return s;
    }
    case 'Hexgrid': {
      let s = ''; const hs = 11, w = Math.sqrt(3) * hs;
      for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
        const cx = 14 + col * w + (row % 2 ? w / 2 : 0), cy = 14 + row * 1.5 * hs * 0.95;
        if (cx > 92) continue;
        const pts = Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 6; return `${(cx + hs * Math.cos(a)).toFixed(1)},${(cy + hs * Math.sin(a)).toFixed(1)}`; }).join(' ');
        s += `<polygon points="${pts}" fill="${(row + col) % 3 ? F(row + col) : 'none'}" stroke="${A}" stroke-width="3.5" stroke-linejoin="round" />`;
      }
      return s;
    }
    case 'Barcode': {
      let s = ''; let x = 10; let i = 0;
      while (x < 88) {
        const bw = 2 + rng() * 6, y0 = 16 + rng() * 16, y1 = 84 - rng() * 16;
        if (rng() > 0.22) s += `<rect x="${x.toFixed(1)}" y="${y0.toFixed(1)}" width="${bw.toFixed(1)}" height="${(y1 - y0).toFixed(1)}" fill="${i % 4 === 3 ? B : A}" />`;
        x += bw + 2.5 + rng() * 4; i++;
      }
      return s;
    }
    case 'Kaleido': {
      const segs = 8; let s = '';
      for (let i = 0; i < segs; i++) {
        const a1 = (2 * Math.PI * i) / segs, a2 = (2 * Math.PI * (i + 1)) / segs;
        s += `<polygon points="50,50 ${(50 + 43 * Math.cos(a1)).toFixed(1)},${(50 + 43 * Math.sin(a1)).toFixed(1)} ${(50 + 43 * Math.cos(a2)).toFixed(1)},${(50 + 43 * Math.sin(a2)).toFixed(1)}" fill="${F(i)}" />`;
        const b1 = a1 + 0.2, b2 = a2 - 0.2;
        if (i % 2 === 0) s += `<polygon points="50,50 ${(50 + 24 * Math.cos(b1)).toFixed(1)},${(50 + 24 * Math.sin(b1)).toFixed(1)} ${(50 + 24 * Math.cos(b2)).toFixed(1)},${(50 + 24 * Math.sin(b2)).toFixed(1)}" fill="${pal.colors[4]}" opacity=".85" />`;
      }
      return s + `<circle cx="50" cy="50" r="10" fill="${F(1)}" stroke="${A}" stroke-width="3.5" />`;
    }
    case 'MazeFrames': {
      let s = '';
      for (let lvl = 0; lvl < 4; lvl++) {
        const d = 8 + lvl * 11, x0 = d, y0 = d, x1 = 100 - d, y1 = 100 - d;
        const sx = x0 + ((lvl * 0.31 + 0.12) % 0.8) * (x1 - x0);
        s += `<path d="M ${sx.toFixed(1)} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} L ${x0} ${y0} L ${(sx - 15).toFixed(1)} ${y0}" fill="none" stroke="${lvl % 2 ? B : A}" stroke-width="6" stroke-linejoin="round" />`;
      }
      return s;
    }
    case 'Pinwheel': {
      const blades = 6 + Math.floor(rng() * 5) * 2; let s = ''; const ph = rng() * Math.PI;
      for (let i = 0; i < blades; i++) {
        const a = ph + (2 * Math.PI * i) / blades, a2 = a + (Math.PI * 1.35) / blades;
        const x1 = 50 + 44 * Math.cos(a), y1 = 50 + 44 * Math.sin(a);
        const x2 = 50 + 44 * Math.cos(a2), y2 = 50 + 44 * Math.sin(a2);
        const cxp = 50 + 30 * Math.cos(a + 0.5), cyp = 50 + 30 * Math.sin(a + 0.5);
        s += `<path d="M50 50 L ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cxp.toFixed(1)} ${cyp.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${F(i)}" />`;
      }
      return s + `<circle cx="50" cy="50" r="7" fill="${pal.colors[4]}" stroke="${A}" stroke-width="3.5" />`;
    }
    case 'Bubbles': {
      let s = '';
      for (let i = 0; i < 9; i++) {
        const cx = 16 + rng() * 68, cy = 16 + rng() * 68, r = 6 + rng() * 15;
        s += rng() > 0.55
          ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${F(i)}" opacity=".88" />`
          : `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${i % 2 ? A : B}" stroke-width="4.5" />`;
      }
      return s;
    }
    case 'RainbowBands': {
      let s = ''; const bands = 5 + Math.floor(rng() * 3);
      for (let i = bands - 1; i >= 1; i--) {
        const r = 12 + i * ((68 - 12) / Math.max(1, bands - 1)) * (bands > 1 ? 1 : 0);
        s += `<path d="M ${(50 - r).toFixed(1)} 84 A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(50 + r).toFixed(1)} 84 Z" fill="${F(i)}" />`;
      }
      return s + `<circle cx="50" cy="84" r="11" fill="${F(0)}" />`;
    }
    case 'CirclePack': {
      let s = ''; const n = 4, cell = 86 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const cx = 7 + cIdx * cell + cell / 2 + (rng() - 0.5) * 5, cy = 7 + r * cell + cell / 2 + (rng() - 0.5) * 5;
        const rad = cell * 0.33 * (0.65 + rng() * 0.55);
        s += rng() > 0.4
          ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="${F(r * n + cIdx)}" />`
          : `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${rad.toFixed(1)}" fill="none" stroke="${A}" stroke-width="4" />`;
      }
      return s;
    }
    case 'TriangleWeave': {
      let s = ''; const n = 3, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const x = 8 + cIdx * cell, y = 8 + r * cell, x2 = x + cell, y2 = y + cell;
        const diag = (r + cIdx) % 2 === 0;
        const p1 = diag ? `${x},${y} ${x2},${y} ${x},${y2}` : `${x},${y} ${x2},${y} ${x2},${y2}`;
        const p2 = diag ? `${x2},${y} ${x2},${y2} ${x},${y2}` : `${x},${y} ${x2},${y2} ${x},${y2}`;
        s += `<polygon points="${p1}" fill="${F(r + cIdx)}" /><polygon points="${p2}" fill="${(r + cIdx) % 2 ? F(1) : pal.colors[4]}" stroke="${A}" stroke-width="2.5" stroke-linejoin="round" />`;
      }
      return s;
    }
    case 'RippleRings': {
      const cx0 = 38 + rng() * 24, cy0 = 38 + rng() * 24, ph = rng() * 6;
      let s = '';
      for (let i = 0; i < 6; i++) {
        const r0 = 6 + i * 7, cx = cx0 + i * 1.6, cy = cy0 + i * 1.2;
        const pts: [number, number][] = [];
        for (let k = 0; k < 26; k++) { const a = (2 * Math.PI * k) / 26; const r = r0 + Math.sin(3 * a + ph + i) * 2.2; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
        s += `<path d="${smoothClosed(pts)}" ${L(i)} />`;
      }
      return s;
    }
    case 'DiamondGrid': {
      let s = ''; const n = 4, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const cx = 8 + cIdx * cell + cell / 2, cy = 8 + r * cell + cell / 2, d = cell * 0.46;
        s += `<polygon points="${cx.toFixed(1)},${(cy - d).toFixed(1)} ${(cx + d).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + d).toFixed(1)} ${(cx - d).toFixed(1)},${cy.toFixed(1)}" fill="${(r + cIdx) % 2 ? F(r + cIdx) : 'none'}" stroke="${A}" stroke-width="4" stroke-linejoin="round" />`;
      }
      return s;
    }
    case 'PetalRing': {
      const n = 8 + Math.floor(rng() * 4); let s = '';
      for (let i = 0; i < n; i++) {
        const rot = (360 * i) / n;
        s += `<path d="M50 12 C59 25 59 39 50 48 C41 39 41 25 50 12 Z" transform="rotate(${rot.toFixed(1)} 50 50)" fill="${F(i)}" />`;
      }
      return s + `<circle cx="50" cy="50" r="${7 + rng() * 4}" fill="${pal.colors[4]}" stroke="${A}" stroke-width="3.5" />`;
    }
    case 'SunHalf': {
      const rays = 9 + Math.floor(rng() * 6) * 2; let s = '';
      for (let i = 0; i < rays; i++) {
        const t1 = -Math.PI / 2 - 1.05 + (2.1 * i) / rays, t2 = -Math.PI / 2 - 1.05 + (2.1 * (i + 1)) / rays;
        s += `<polygon points="50,80 ${(50 + 54 * Math.cos(t1)).toFixed(1)},${(80 + 54 * Math.sin(t1)).toFixed(1)} ${(50 + 54 * Math.cos(t2)).toFixed(1)},${(80 + 54 * Math.sin(t2)).toFixed(1)}" fill="${i % 2 ? F(1) : F(0)}" />`;
      }
      return s + `<path d="M22 80 A28 28 0 0 1 78 80 Z" fill="${F(2)}" /><line x1="8" y1="84" x2="92" y2="84" stroke="${A}" stroke-width="5" stroke-linecap="round" />`;
    }
    case 'CityBars': {
      let s = `<circle cx="${68 + rng() * 14}" cy="20" r="9" fill="${B}" />`;
      let x = 6; let i = 0;
      while (x < 90) {
        const bw = 10 + rng() * 9, bh = 20 + rng() * 44, y0 = 86 - bh;
        s += `<rect x="${x.toFixed(1)}" y="${y0.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${F(i)}" />`;
        const wins = Math.floor(bh / 16);
        for (let wy = 0; wy < wins; wy++) s += `<circle cx="${(x + bw / 2).toFixed(1)}" cy="${(y0 + 8 + wy * 15).toFixed(1)}" r="2.2" fill="#FFFFFF" opacity=".85" />`;
        x += bw + 2.5; i++;
      }
      return s + `<rect x="4" y="84" width="92" height="5" fill="${A}" />`;
    }
    case 'MountainRange': {
      const ridge = (base: number, lo: number, hi: number, fill: string) => {
        let d = `M 2 92 L 2 ${(base - lo).toFixed(1)}`;
        for (let x = 2; x <= 98; x += 12) d += ` L ${x} ${(base - (lo + rng() * (hi - lo))).toFixed(1)}`;
        return `<path d="${d} L 98 92 Z" fill="${fill}" />`;
      };
      return `<circle cx="${(34 + rng() * 32).toFixed(1)}" cy="24" r="10" fill="${B}" />`
        + ridge(78, 14, 30, pal.colors[2]) + ridge(86, 18, 34, B) + ridge(94, 10, 24, A);
    }
    case 'OceanWaves': {
      let s = '';
      for (let i = 0; i < 4; i++) {
        const y0 = 26 + i * 17, amp = 5 + rng() * 4, ph = rng() * 6;
        let d = `M 2 94 L 2 ${y0}`;
        for (let x = 2; x < 98; x += 12) {
          const mx = x + 6, my = y0 + Math.sin(ph + x * 0.14 + i) * amp;
          d += ` Q ${mx} ${(my - amp * 1.6).toFixed(1)} ${x + 12} ${y0}`;
        }
        s += `<path d="${d} L 98 94 Z" fill="${F(i)}" />`;
      }
      return s + `<circle cx="76" cy="18" r="9" fill="${F(1)}" />`;
    }
    case 'BauhausGrid': {
      let s = ''; const n = 3, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const x = 8 + cIdx * cell, y = 8 + r * cell, cx = x + cell / 2, cy = y + cell / 2, kind = Math.floor(rng() * 6);
        const col = F(r * n + cIdx);
        if (kind === 0) s += `<circle cx="${cx}" cy="${cy}" r="${cell * 0.34}" fill="${col}" />`;
        else if (kind === 1) s += `<path d="M ${x + 3} ${y + cell - 3} A ${cell * 0.42} ${cell * 0.42} 0 0 1 ${x + cell - 3} ${y + cell - 3} Z" fill="${col}" />`;
        else if (kind === 2) s += `<path d="M ${x + 3} ${y + cell - 3} L ${x + 3} ${y + 3} A ${cell * 0.72} ${cell * 0.72} 0 0 1 ${x + cell - 3} ${y + cell - 3} Z" fill="${col}" />`;
        else if (kind === 3) s += `<rect x="${(cx - cell * 0.3).toFixed(1)}" y="${(cy - cell * 0.3).toFixed(1)}" width="${(cell * 0.6).toFixed(1)}" height="${(cell * 0.6).toFixed(1)}" fill="${col}" />`;
        else if (kind === 4) s += `<circle cx="${cx}" cy="${cy}" r="${cell * 0.36}" fill="none" stroke="${A}" stroke-width="6" />`;
        else s += `<polygon points="${x + 3},${y + cell - 3} ${x + cell - 3},${y + cell - 3} ${x + 3},${y + 3}" fill="${col}" />`;
      }
      return s;
    }
    case 'PlaidPattern': {
      let s = '';
      let x = 6;
      while (x < 92) { const w = 8 + rng() * 14; s += `<rect x="${x.toFixed(1)}" y="4" width="${w.toFixed(1)}" height="92" fill="${A}" opacity=".5" />`; x += w + 5 + rng() * 8; }
      let y = 6;
      while (y < 92) { const h = 7 + rng() * 12; s += `<rect x="4" y="${y.toFixed(1)}" width="92" height="${h.toFixed(1)}" fill="${B}" opacity=".5" />`; y += h + 6 + rng() * 9; }
      return s;
    }
    case 'TerrazzoChips': {
      let s = '';
      for (let i = 0; i < 24; i++) {
        const cx = 10 + rng() * 80, cy = 10 + rng() * 80, r = 4 + rng() * 8, sides = 5 + Math.floor(rng() * 3);
        const pts = Array.from({ length: sides }, (_, k) => { const a = (2 * Math.PI * k) / sides; const rr = r * (0.55 + rng() * 0.7); return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`; }).join(' ');
        s += `<polygon points="${pts}" fill="${F(i)}" />`;
      }
      return s;
    }
    case 'CircuitLines': {
      let s = ''; const rows = [18, 36, 54, 72, 86];
      rows.forEach((y0, ri) => {
        const x1 = 30 + rng() * 26, x2 = x1 + 14 + rng() * 20, y1 = y0 + (rng() > 0.5 ? 10 : -10);
        const col = ri % 2 ? B : A;
        s += `<path d="M 6 ${y0} L ${x1.toFixed(1)} ${y0} L ${x1.toFixed(1)} ${y1} L ${x2.toFixed(1)} ${y1} L ${x2.toFixed(1)} ${y0} L 94 ${y0}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round" />`;
        s += `<circle cx="${x1.toFixed(1)}" cy="${y1}" r="4" fill="${col}" /><circle cx="${x2.toFixed(1)}" cy="${y0}" r="4" fill="${F(ri)}" />`;
      });
      return s;
    }
    case 'Vines': {
      let s = '';
      [-1, 1].forEach((sign, si) => {
        const bx = 50 + sign * 20, ph = rng() * 6;
        const pts: [number, number][] = [];
        for (let y = 8; y <= 92; y += 12) pts.push([bx + Math.sin(ph + y * 0.09) * 7, y]);
        s += `<path d="${smoothOpen(pts)}" ${L(si)} />`;
        pts.forEach((p, i) => {
          if (i % 2) return;
          const dir = sign * (i % 4 === 0 ? 1 : -1);
          s += `<ellipse cx="${(p[0] + dir * 11).toFixed(1)}" cy="${p[1]}" rx="10" ry="4.5" transform="rotate(${dir * 38} ${(p[0] + dir * 11).toFixed(1)} ${p[1]})" fill="${F(i + si)}" />`;
        });
      });
      return s;
    }
    case 'SunMoon': {
      return `<path d="M50 12 A38 38 0 0 0 50 88 Z" fill="${F(0)}" /><path d="M50 12 A38 38 0 0 0 50 88 Z" transform="translate(100,0) scale(-1,1)" fill="${F(1)}" /><line x1="50" y1="12" x2="50" y2="88" stroke="${pal.colors[4]}" stroke-width="3.5" /><circle cx="68" cy="32" r="9" fill="${F(2)}" /><polygon points="${poly(starPts(30, 32, 9, 3.5, 4))}" fill="${F(1)}" />`;
    }
    case 'KnotGrid': {
      let s = '';
      [[34, 34], [66, 34], [34, 66], [66, 66]].forEach((c, i) => {
        s += `<circle cx="${c[0]}" cy="${c[1]}" r="24" fill="none" stroke="${i % 2 ? B : A}" stroke-width="6" />`;
      });
      return s + `<circle cx="50" cy="50" r="9" fill="${F(0)}" />`;
    }
    case 'ArrowRows': {
      let s = '';
      for (let r = 0; r < 3; r++) {
        const y = 26 + r * 24, right = r % 2 === 0;
        for (let cIdx = 0; cIdx < 3; cIdx++) {
          const x = 10 + cIdx * 30;
          const pts = right
            ? `${x},${y - 4} ${x + 15},${y - 4} ${x + 15},${y - 10} ${x + 27},${y} ${x + 15},${y + 10} ${x + 15},${y + 4} ${x},${y + 4}`
            : `${x + 27},${y - 4} ${x + 12},${y - 4} ${x + 12},${y - 10} ${x},${y} ${x + 12},${y + 10} ${x + 12},${y + 4} ${x + 27},${y + 4}`;
          s += `<polygon points="${pts}" fill="${F(r * 3 + cIdx)}" />`;
        }
      }
      return s;
    }
    case 'IsometricCubes': {
      let s = ''; const n = 3, cell = 84 / n, u = cell * 0.42;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        if ((r * n + cIdx) % 5 === 4) continue;
        const cx = 8 + cIdx * cell + cell / 2, cy = 12 + r * cell + cell / 2;
        const top = `${cx},${(cy - u).toFixed(1)} ${(cx + u).toFixed(1)},${(cy - u / 2).toFixed(1)} ${cx},${cy.toFixed(1)} ${(cx - u).toFixed(1)},${(cy - u / 2).toFixed(1)}`;
        const left = `${(cx - u).toFixed(1)},${(cy - u / 2).toFixed(1)} ${cx},${cy.toFixed(1)} ${cx},${(cy + u).toFixed(1)} ${(cx - u).toFixed(1)},${(cy + u / 2).toFixed(1)}`;
        const right = `${cx},${cy.toFixed(1)} ${(cx + u).toFixed(1)},${(cy - u / 2).toFixed(1)} ${(cx + u).toFixed(1)},${(cy + u / 2).toFixed(1)} ${cx},${(cy + u).toFixed(1)}`;
        s += `<polygon points="${top}" fill="${F(0)}" /><polygon points="${left}" fill="${F(1)}" /><polygon points="${right}" fill="${F(2)}" />`;
      }
      return s;
    }
    case 'HexMosaic': {
      let s = ''; const hs = 12, w = Math.sqrt(3) * hs;
      for (let row = 0; row < 5; row++) for (let col = 0; col < 5; col++) {
        const cx = 13 + col * w + (row % 2 ? w / 2 : 0), cy = 15 + row * 1.5 * hs * 0.95;
        if (cx > 93) continue;
        const pts = Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i - Math.PI / 6; return `${(cx + hs * Math.cos(a)).toFixed(1)},${(cy + hs * Math.sin(a)).toFixed(1)}`; }).join(' ');
        const filled = rng() > 0.28;
        s += `<polygon points="${pts}" fill="${filled ? F(row * 5 + col) : pal.colors[4]}" stroke="${A}" stroke-width="3" stroke-linejoin="round" />`;
      }
      return s;
    }
    case 'SunsetStripes': {
      let s = `<circle cx="50" cy="58" r="36" fill="${B}" />`;
      let y = 30;
      while (y < 92) {
        const dy = y - 58, half = Math.sqrt(Math.max(4, 36 * 36 - dy * dy));
        s += `<rect x="${(50 - half).toFixed(1)}" y="${y}" width="${(half * 2).toFixed(1)}" height="5" fill="${pal.colors[4]}" />`;
        y += 9 + rng() * 5;
      }
      return s + `<line x1="8" y1="94" x2="92" y2="94" stroke="${A}" stroke-width="4" stroke-linecap="round" />`;
    }
    case 'BrickPattern': {
      let s = ''; const bh = 16, bw = 30;
      for (let r = 0; r < 6; r++) {
        const off = r % 2 ? -bw / 2 : 0;
        for (let x = 4 + off; x < 96; x += bw) {
          if (x + bw < 6) continue;
          s += `<rect x="${x.toFixed(1)}" y="${(6 + r * bh).toFixed(1)}" width="${bw - 3}" height="${bh - 3}" rx="2" fill="${F(r + Math.round(x))}" />`;
        }
      }
      return s;
    }
    case 'ScaleCircles': {
      let s = ''; const r = 13;
      for (let row = 0; row < 4; row++) {
        const y = 18 + row * 20, off = row % 2 ? -r : 0;
        for (let x = 12 + off; x <= 92; x += r * 2) {
          s += `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${row % 2 ? B : A}" stroke-width="4.5" />`;
        }
      }
      return s;
    }
    case 'ZigzagBands': {
      let s = '';
      for (let band = 0; band < 3; band++) {
        const y0 = 22 + band * 26, amp = 10;
        let d = `M 4 ${y0 + amp}`;
        for (let x = 4; x < 96; x += 16) d += ` L ${x + 8} ${y0 - amp} L ${x + 16} ${y0 + amp}`;
        s += `<path d="${d} L 96 ${y0 + amp + 9} L 4 ${y0 + amp + 9} Z" fill="${F(band)}" />`;
      }
      return s;
    }
    case 'NestedFrames': {
      let s = '';
      for (let i = 0; i < 4; i++) {
        const d = 8 + i * 11;
        s += `<rect x="${d}" y="${d}" width="${100 - d * 2}" height="${100 - d * 2}" fill="none" stroke="${i % 2 ? B : A}" stroke-width="${7 - i}" />`;
      }
      return `<rect x="42" y="42" width="16" height="16" fill="${F(0)}" />` + s;
    }
    case 'PetalLattice': {
      let s = ''; const n = 3, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const cx = 8 + cIdx * cell + cell / 2, cy = 8 + r * cell + cell / 2, pr = cell * 0.3;
        for (let k = 0; k < 4; k++) {
          const rot = 45 + k * 90;
          s += `<ellipse cx="${cx}" cy="${(cy - pr).toFixed(1)}" rx="${(pr * 0.55).toFixed(1)}" ry="${pr.toFixed(1)}" transform="rotate(${rot} ${cx} ${cy})" fill="${F(r * n + cIdx + k)}" />`;
        }
        s += `<circle cx="${cx}" cy="${cy}" r="${(pr * 0.32).toFixed(1)}" fill="${pal.colors[4]}" />`;
      }
      return s;
    }
    case 'TriangleGrid': {
      let s = ''; const tw = 21, th = 18;
      for (let r = 0; r < 5; r++) {
        const y = 10 + r * th;
        for (let cIdx = 0; cIdx < 4; cIdx++) {
          const x = 8 + cIdx * tw + (r % 2 ? tw / 2 : 0);
          if (r % 2 === 0) s += `<polygon points="${x},${y + th} ${x + tw / 2},${y} ${x + tw},${y + th}" fill="${F(r + cIdx)}" />`;
          else s += `<polygon points="${x},${y} ${x + tw},${y} ${x + tw / 2},${y + th}" fill="${F(r + cIdx)}" />`;
        }
      }
      return s;
    }
    case 'ArchRows': {
      let s = '';
      for (let row = 0; row < 3; row++) {
        const y = 30 + row * 26, off = row % 2 ? -14 : 0;
        for (let x = 10 + off; x < 94; x += 28) {
          s += `<path d="M ${x} ${y + 14} L ${x} ${y} A 11 11 0 0 1 ${x + 22} ${y} L ${x + 22} ${y + 14}" fill="none" stroke="${row % 2 ? B : A}" stroke-width="5.5" stroke-linecap="round" />`;
        }
      }
      return s;
    }
    case 'PlusGrid': {
      let s = ''; const n = 4, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const cx = 8 + cIdx * cell + cell / 2, cy = 8 + r * cell + cell / 2, arm = cell * (0.22 + rng() * 0.12), t = cell * 0.13;
        s += `<polygon points="${(cx - t).toFixed(1)},${(cy - arm).toFixed(1)} ${(cx + t).toFixed(1)},${(cy - arm).toFixed(1)} ${(cx + t).toFixed(1)},${(cy - t).toFixed(1)} ${(cx + arm).toFixed(1)},${(cy - t).toFixed(1)} ${(cx + arm).toFixed(1)},${(cy + t).toFixed(1)} ${(cx + t).toFixed(1)},${(cy + t).toFixed(1)} ${(cx + t).toFixed(1)},${(cy + arm).toFixed(1)} ${(cx - t).toFixed(1)},${(cy + arm).toFixed(1)} ${(cx - t).toFixed(1)},${(cy + t).toFixed(1)} ${(cx - arm).toFixed(1)},${(cy + t).toFixed(1)} ${(cx - arm).toFixed(1)},${(cy - t).toFixed(1)} ${(cx - t).toFixed(1)},${(cy - t).toFixed(1)}" fill="${F(r * n + cIdx)}" />`;
      }
      return s;
    }
    case 'BasketWeave': {
      let s = ''; const n = 3, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const x = 8 + cIdx * cell, y = 8 + r * cell;
        if ((r + cIdx) % 2 === 0) s += `<rect x="${x.toFixed(1)}" y="${(y + cell * 0.18).toFixed(1)}" width="${cell.toFixed(1)}" height="${(cell * 0.64).toFixed(1)}" fill="${F(0)}" />`;
        else s += `<rect x="${(x + cell * 0.18).toFixed(1)}" y="${y.toFixed(1)}" width="${(cell * 0.64).toFixed(1)}" height="${cell.toFixed(1)}" fill="${F(1)}" />`;
      }
      return s;
    }
    case 'ArgylePattern': {
      let s = ''; const n = 4, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const cx = 8 + cIdx * cell + cell / 2, cy = 8 + r * cell + cell / 2;
        s += `<polygon points="${cx.toFixed(1)},${(cy - cell * 0.48).toFixed(1)} ${(cx + cell * 0.34).toFixed(1)},${cy.toFixed(1)} ${cx.toFixed(1)},${(cy + cell * 0.48).toFixed(1)} ${(cx - cell * 0.34).toFixed(1)},${cy.toFixed(1)}" fill="${F(r * n + cIdx)}" />`;
      }
      for (let i = 0; i <= 4; i++) {
        const y = 8 + i * (84 / 4);
        s += `<line x1="6" y1="${y}" x2="94" y2="${y}" stroke="${pal.colors[4]}" stroke-width="2.5" opacity=".75" />`;
      }
      return s;
    }
    case 'Herringbone': {
      let s = '';
      for (let r = 0; r < 5; r++) {
        const y = 16 + r * 17, dir = r % 2 ? 1 : -1;
        for (let cIdx = 0; cIdx < 6; cIdx++) {
          const x = 10 + cIdx * 15 + (dir > 0 ? 6 : 0);
          s += `<rect x="${x}" y="${y}" width="17" height="7" rx="3" transform="rotate(${dir * 32} ${x + 8} ${y + 3})" fill="${F(r + cIdx)}" />`;
        }
      }
      return s;
    }
    case 'SquircleRings': {
      let s = '';
      for (let i = 4; i >= 1; i--) {
        const d = 8 + (5 - i) * 10;
        s += `<rect x="${d}" y="${d}" width="${100 - d * 2}" height="${100 - d * 2}" rx="${10 + i * 5}" fill="none" stroke="${i % 2 ? B : A}" stroke-width="5.5" />`;
      }
      return `<g transform="rotate(${Math.floor(rng() * 24)} 50 50)">${s}</g><circle cx="50" cy="50" r="7" fill="${F(0)}" />`;
    }
    case 'LeafLattice': {
      let s = ''; const n = 3, cell = 84 / n;
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const cx = 8 + cIdx * cell + cell / 2, cy = 8 + r * cell + cell / 2, flip = (r + cIdx) % 2 ? 1 : -1;
        s += `<ellipse cx="${(cx - 8).toFixed(1)}" cy="${cy}" rx="${(cell * 0.3).toFixed(1)}" ry="${(cell * 0.15).toFixed(1)}" transform="rotate(${flip * -38} ${(cx - 8).toFixed(1)} ${cy})" fill="${F(0)}" />`;
        s += `<ellipse cx="${(cx + 8).toFixed(1)}" cy="${cy}" rx="${(cell * 0.3).toFixed(1)}" ry="${(cell * 0.15).toFixed(1)}" transform="rotate(${flip * 38} ${(cx + 8).toFixed(1)} ${cy})" fill="${F(1)}" />`;
      }
      return s;
    }
    case 'StainedGlass': {
      const n = 4, pts: [number, number][][] = [];
      for (let r = 0; r <= n; r++) {
        pts.push([]);
        for (let cIdx = 0; cIdx <= n; cIdx++) {
          const edge = cIdx === 0 || r === 0 || cIdx === n || r === n;
          const jx = edge ? 0 : (rng() - 0.5) * 9, jy = edge ? 0 : (rng() - 0.5) * 9;
          pts[r].push([8 + cIdx * (84 / n) + jx, 8 + r * (84 / n) + jy]);
        }
      }
      let s = '';
      for (let r = 0; r < n; r++) for (let cIdx = 0; cIdx < n; cIdx++) {
        const p = [pts[r][cIdx], pts[r][cIdx + 1], pts[r + 1][cIdx + 1], pts[r + 1][cIdx]].map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
        s += `<polygon points="${p}" fill="${F(r * n + cIdx)}" stroke="${pal.colors[4]}" stroke-width="2.5" stroke-linejoin="round" />`;
      }
      return s;
    }
    case 'RainbowArches': {
      let s = '';
      for (let i = 4; i >= 1; i--) {
        const r = 14 + i * 8;
        s += `<path d="M ${50 - r} 82 A ${r} ${r} 0 0 1 ${50 + r} 82" fill="none" stroke="${i % 2 ? B : A}" stroke-width="7" stroke-linecap="round" />`;
      }
      return s + `<circle cx="50" cy="82" r="8" fill="${F(0)}" />`;
    }
    case 'Halftone': {
      let s = ''; const n = 7, cell = 84 / n, ph = rng() * 6;
      for (let gy = 0; gy < n; gy++) for (let gx = 0; gx < n; gx++) {
        const cx = 8 + gx * cell + cell / 2, cy = 8 + gy * cell + cell / 2;
        const wv = (Math.sin(cx * 0.11 + ph) + Math.cos(cy * 0.09 + ph * 0.7)) / 2 + 1;
        const r = 1.4 + (wv / 2) * cell * 0.36;
        s += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${F(gx + gy)}" />`;
      }
      return s;
    }
    case 'Sunburst': {
      const rays = 12 + Math.floor(rng() * 12) * 2; let s = '';
      for (let i = 0; i < rays; i++) {
        const a1 = (2 * Math.PI * i) / rays, a2 = (2 * Math.PI * (i + 1)) / rays;
        s += `<polygon points="50,50 ${(50 + 45 * Math.cos(a1)).toFixed(1)},${(50 + 45 * Math.sin(a1)).toFixed(1)} ${(50 + 45 * Math.cos(a2)).toFixed(1)},${(50 + 45 * Math.sin(a2)).toFixed(1)}" fill="${i % 2 ? F(1) : F(0)}" />`;
      }
      return s + `<circle cx="50" cy="50" r="${8 + rng() * 5}" fill="${pal.colors[4]}" stroke="${A}" stroke-width="4" />`;
    }
    case 'Bauhaus': {
      const v = Math.floor(rng() * 3);
      if (v === 0) return `<circle cx="36" cy="36" r="24" fill="${F(0)}" /><path d="M56 56 L94 56 A38 38 0 0 1 56 94 Z" fill="${F(1)}" /><rect x="12" y="74" width="38" height="11" fill="${F(2)}" /><path d="M66 22 A13 13 0 0 1 92 22 Z" fill="${F(1)}" />`;
      if (v === 1) return `<path d="M8 90 A40 40 0 0 1 88 90 Z" fill="${F(0)}" /><circle cx="70" cy="28" r="14" fill="${F(1)}" /><rect x="12" y="8" width="30" height="11" fill="${F(2)}" /><circle cx="28" cy="28" r="7" fill="${F(1)}" />`;
      return `<rect x="10" y="10" width="38" height="38" fill="${F(0)}" /><rect x="52" y="52" width="38" height="38" fill="${F(0)}" /><rect x="52" y="10" width="38" height="38" fill="${F(1)}" /><rect x="10" y="52" width="38" height="38" fill="${F(1)}" /><circle cx="50" cy="50" r="15" fill="${pal.colors[4]}" stroke="${A}" stroke-width="4" />`;
    }
    case 'Laurel': {
      let s = ''; const n = 16 + Math.floor(rng() * 6), ph = rng() * Math.PI;
      for (let i = 0; i < n; i++) {
        const a = ph + (2 * Math.PI * i) / n;
        const cx = 50 + 35 * Math.cos(a), cy = 50 + 35 * Math.sin(a);
        s += `<ellipse cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" rx="13" ry="5" transform="rotate(${((a * 180) / Math.PI + 55).toFixed(1)} ${cx.toFixed(1)} ${cy.toFixed(1)})" fill="${F(i)}" />`;
      }
      return s + `<circle cx="50" cy="50" r="12" fill="none" stroke="${A}" stroke-width="5" />`;
    }
    case 'Contour': {
      let s = ''; const rings = 4 + Math.floor(rng() * 3), ph = rng() * 6;
      for (let i = 0; i < rings; i++) {
        const r0 = 8 + i * (34 / Math.max(1, rings - 1));
        const pts: [number, number][] = [];
        for (let k = 0; k < 24; k++) { const a = (2 * Math.PI * k) / 24; const r = r0 + Math.sin(3 * a + ph + i * 0.7) * 2.6; pts.push([50 + r * Math.cos(a), 50 + r * Math.sin(a)]); }
        s += `<path d="${smoothClosed(pts)}" ${L(i)} />`;
      }
      return s;
    }
    case 'Lattice': {
      let s = ''; const step = 12 + Math.floor(rng() * 4) * 2;
      for (let x = 8; x <= 92; x += step) s += `<line x1="${x}" y1="8" x2="${x}" y2="92" stroke="${A}" stroke-width="5" />`;
      for (let y = 8; y <= 92; y += step) s += `<line x1="8" y1="${y}" x2="92" y2="${y}" stroke="${B}" stroke-width="5" ${rng() > 0.5 ? 'opacity=".75"' : ''} />`;
      for (let i = 0; i < 7; i++) s += `<circle cx="${(14 + rng() * 72).toFixed(1)}" cy="${(14 + rng() * 72).toFixed(1)}" r="4.5" fill="${F(i)}" />`;
      return s;
    }
    case 'Eclipse': {
      const off = 12 + rng() * 6;
      return `<circle cx="${(50 - off).toFixed(1)}" cy="50" r="27" fill="none" stroke="${A}" stroke-width="6" /><circle cx="${(50 + off).toFixed(1)}" cy="50" r="27" fill="none" stroke="${B}" stroke-width="6" /><ellipse cx="50" cy="50" rx="7" ry="20" fill="${F(0)}" opacity=".9" /><circle cx="50" cy="16" r="5" fill="${F(1)}" />`;
    }
    case 'Scallop': {
      let s = ''; const rows = 4, r = 9.5;
      for (let row = 0; row < rows; row++) {
        const y = 20 + row * 19, off = row % 2 ? -r : 0;
        for (let x = 8 + off; x < 92; x += r * 2) {
          s += `<path d="M ${x.toFixed(1)} ${y} A ${r} ${r} 0 0 1 ${(x + r * 2).toFixed(1)} ${y} Z" fill="${F(row * 3 + Math.round(x))}" />`;
        }
      }
      return s;
    }
    case 'Memphis': {
      let s = '';
      for (let i = 0; i < 7; i++) {
        const x = 16 + rng() * 68, y = 16 + rng() * 68, sz = 7 + rng() * 8, kind = Math.floor(rng() * 5);
        if (kind === 0) s += `<polygon points="${x.toFixed(1)},${(y - sz).toFixed(1)} ${(x + sz).toFixed(1)},${(y + sz * 0.8).toFixed(1)} ${(x - sz).toFixed(1)},${(y + sz * 0.8).toFixed(1)}" fill="${F(i)}" />`;
        else if (kind === 1) s += `<path d="M ${(x - sz).toFixed(1)} ${y.toFixed(1)} L ${(x + sz).toFixed(1)} ${y.toFixed(1)}" stroke="${F(i) === 'none' ? A : F(i)}" stroke-width="5" stroke-linecap="round" fill="none" /><path d="M ${x.toFixed(1)} ${(y - sz).toFixed(1)} L ${x.toFixed(1)} ${(y + sz).toFixed(1)}" stroke="${F(i) === 'none' ? A : F(i)}" stroke-width="5" stroke-linecap="round" fill="none" />`;
        else if (kind === 2) s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${sz.toFixed(1)}" fill="none" stroke="${A}" stroke-width="5" />`;
        else if (kind === 3) s += `<path d="M ${(x - sz).toFixed(1)} ${y.toFixed(1)} A ${sz.toFixed(1)} ${sz.toFixed(1)} 0 0 1 ${(x + sz).toFixed(1)} ${y.toFixed(1)} Z" fill="${F(i)}" />`;
        else s += `<path d="M ${(x - sz).toFixed(1)} ${y.toFixed(1)} Q ${x.toFixed(1)} ${(y - sz).toFixed(1)} ${(x + sz).toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="${B}" stroke-width="5" stroke-linecap="round" />`;
      }
      return s;
    }
    case 'Orbitals': {
      let s = `<circle cx="50" cy="50" r="11" fill="${F(0)}" stroke="${A}" stroke-width="4" />`;
      [0, 60, 120].forEach((r, i) => { s += `<ellipse cx="50" cy="50" rx="42" ry="15" transform="rotate(${r + Math.floor(rng() * 10)} 50 50)" fill="none" stroke="${i % 2 ? B : A}" stroke-width="5" />`; });
      return s + `<circle cx="90" cy="56" r="5" fill="${F(1)}" />`;
    }
    case 'Chevron': {
      let s = ''; const rows = 3 + Math.floor(rng() * 2), ph = rng() * 6;
      for (let i = 0; i < rows; i++) {
        const y = 26 + i * ((52 - 26) / Math.max(1, rows - 1)) + Math.sin(ph + i) * 2;
        s += `<polyline points="12,${(y + 11).toFixed(1)} 50,${(y - 11).toFixed(1)} 88,${(y + 11).toFixed(1)}" ${L(i)} />`;
      }
      return s;
    }
    case 'Medallion': {
      return `<polygon points="${poly(starPts(50, 50, 42, 31, 12))}" fill="${F(0)}" /><circle cx="50" cy="50" r="25" fill="${pal.colors[4]}" stroke="${A}" stroke-width="4" /><polygon points="${poly(starPts(50, 50, 16, 8, 6))}" transform="rotate(15 50 50)" fill="${F(1)}" />`;
    }
    default: { // Sparkle
      const sparkle = (cx: number, cy: number, r: number, i: number) => `<polygon points="${poly(starPts(cx, cy, r, r * 0.18, 4))}" fill="${F(i)}" ${S} />`;
      return sparkle(46, 48, 36, 0) + sparkle(74, 28, 13, 1) + sparkle(24, 76, 10, 2);
    }
  }
}
export function getGeneratedElement(index: number): GeneratedElement {
  const i = ((index % GENERATED_ELEMENT_COUNT) + GENERATED_ELEMENT_COUNT) % GENERATED_ELEMENT_COUNT;
  const rng = rngFor(`gen-${i}`);
  const family = pick(rng, GEN_FAMILIES);
  const pal = getPalette(Math.floor(rng() * PALETTE_COUNT));
  const mode = pick(rng, MODES);
  const rot = (Math.floor(rng() * 9) - 4) * 8;
  const body = renderFamily(family, rng, pal, mode);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="rotate(${rot} 50 50)">${body}</g></svg>`;
  return { id: `gen-${i}`, label: `${family} ${i}`, svg, family };
}
/** Deterministic element for one named family (used by element search results). */
export function getFamilyElement(family: string, seed: number): GeneratedElement {
  const rng = rngFor(`genfam-${family}-${seed}`);
  const pal = getPalette(Math.floor(rng() * PALETTE_COUNT));
  const mode = pick(rng, MODES);
  const rot = (Math.floor(rng() * 9) - 4) * 8;
  const body = renderFamily(family, rng, pal, mode);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><g transform="rotate(${rot} 50 50)">${body}</g></svg>`;
  return { id: `genfam-${family}-${seed}`, label: `${family} ${seed}`, svg, family };
}

/* ---------------- Templates ---------------- */
export const TEMPLATE_KINDS = {
  Poster: { w: 800, h: 1100 }, Social: { w: 1080, h: 1080 }, Story: { w: 1080, h: 1350 },
  Banner: { w: 1600, h: 600 }, Card: { w: 900, h: 600 }, Logo: { w: 800, h: 800 },
  Presentation: { w: 1280, h: 720 }, Flyer: { w: 800, h: 1100 }, Menu: { w: 800, h: 1100 },
  Label: { w: 1000, h: 700 }, Cover: { w: 900, h: 1200 }, Invitation: { w: 900, h: 1200 },
  Certificate: { w: 1100, h: 800 }, Coupon: { w: 1000, h: 500 }, Ticket: { w: 1200, h: 500 },
  'Business Card': { w: 1050, h: 630 }, Letterhead: { w: 850, h: 1100 }, Thumbnail: { w: 1280, h: 720 },
  'T Shirt': { w: 1000, h: 1000 }, 'Email Header': { w: 1200, h: 500 },
  Wallpaper: { w: 1080, h: 1920 }, 'Desktop Wallpaper': { w: 1920, h: 1080 }, 'YouTube Banner': { w: 2560, h: 1440 },
  'Price Tag': { w: 600, h: 400 }, 'Gift Tag': { w: 600, h: 600 }, 'Wrapping Paper': { w: 1200, h: 1200 },
  'Fabric Pattern': { w: 1200, h: 1200 }, 'Menu Board': { w: 1000, h: 1400 }, 'Zoom Background': { w: 1920, h: 1080 },
  'Stream Overlay': { w: 1920, h: 1080 },
  'Rollup Banner': { w: 1000, h: 2000 }, 'Vinyl Sleeve': { w: 1200, h: 1200 }, 'App Screenshot': { w: 1280, h: 720 },
  'Window Poster': { w: 850, h: 1200 }, 'Hanging Sign': { w: 1200, h: 800 },
  'Gift Card': { w: 1000, h: 600 }, Postcard: { w: 1200, h: 800 }, 'Greeting Card': { w: 1000, h: 1000 },
  'Water Bottle Label': { w: 1000, h: 700 }, 'Shopping Bag': { w: 1200, h: 1000 }, 'Tote Bag': { w: 1000, h: 1000 },
  'Mug Wrap': { w: 1600, h: 700 }, 'Phone Case': { w: 700, h: 1400 }, 'Car Decal': { w: 1200, h: 600 },
  'Window Decal': { w: 1200, h: 800 },
  'Notebook Cover': { w: 1000, h: 1400 }, 'Desk Calendar': { w: 1200, h: 800 }, 'Puzzle Box': { w: 1000, h: 1000 },
  'Board Game Box': { w: 1100, h: 1100 }, 'Comic Cover': { w: 850, h: 1200 }, 'Magazine Cover': { w: 850, h: 1200 },
  'Newspaper Front': { w: 1100, h: 1400 }, 'Product Box': { w: 1200, h: 900 },
  'Halloween Party Invite': { w: 1000, h: 1400 }, 'Trick Or Treat Poster': { w: 800, h: 1100 },
  'Haunted House Flyer': { w: 1000, h: 1300 }, 'Pumpkin Festival Poster': { w: 1200, h: 1600 },
  'Spooky Sale Banner': { w: 1600, h: 700 }, 'Halloween Menu': { w: 900, h: 1300 },
  'Costume Contest Poster': { w: 800, h: 1100 }, 'Halloween Story': { w: 1080, h: 1350 },
  'Horror Movie Night': { w: 1280, h: 720 }, 'Ghost Tour Ticket': { w: 1200, h: 500 },
} as const;
export type TemplateKind = keyof typeof TEMPLATE_KINDS;
const LAYOUTS = ['Centered', 'Split', 'Bold Top', 'Bottom Bar', 'Circle Badge', 'Editorial Left', 'Minimal', 'Collage', 'Wave Footer', 'Side Panel', 'Top Band', 'Center Arch', 'Two Column', 'Stacked Type', 'Badge Corner', 'Wide Banner', 'Left Rail', 'Sunset Block', 'Mono Frame', 'Playful Scatter', 'Split Diagonal', 'Badge Center', 'Arch Top', 'Collage Grid', 'Scatter Frame', 'Rail Right', 'Center Stack', 'Diagonal Split', 'Editorial Side', 'Corner Badge', 'Frame Center', 'Stacked Editorial', 'Split Photo Right', 'Left Editorial Wide', 'Center Badge Arch', 'Collage Scatter Wide', 'Rail Left Minimal', 'Top Split Band', 'Bottom Split Bar', 'Editorial Stack Left', 'Scatter Collage Frame', 'Side Rail Arch', 'Center Arch Badge', 'Diagonal Split Wide', 'Left Rail Stack', 'Frame Split Center', 'Corner Arch Split', 'Stacked Left Type', 'Diagonal Split Panel', 'Frame Border', 'Wave Footer Band', 'Top Diagonal Split', 'Frame Center Border', 'Overlay Panel', 'Grid Tiles', 'Overlay Split', 'Grid Block Split', 'Zigzag Divider', 'Circle Frame Center', 'Zigzag Split', 'Midnight Split', 'Haunted Frame', 'Pumpkin Badge', 'Diagonal Graveyard Split', 'Wave Crypt', 'Zigzag Fence', 'Circle Moon Frame', 'Overlay Crypt'] as const;
const INDUSTRIES: { name: string; heads: string[]; subs: string[]; ctas: string[] }[] = [
  { name: 'Music Festival', heads: ['Summer Sound Festival', 'Loud Nights Live', 'Indie Waves 2026', 'Electric Garden Party'], subs: ['Three stages, 40 artists, One unforgettable weekend', 'Tickets on sale now, early birds get in free'], ctas: ['Get Tickets', 'Lineup Inside'] },
  { name: 'Coffee Shop', heads: ['Freshly Brewed Happiness', 'Your Morning, Upgraded', 'Small Batch. Big Flavor.', 'Now Pouring: Seasonal Roasts'], subs: ['Single origin beans roasted in house every week', 'Buy one get one free every Friday'], ctas: ['Order Ahead', 'See Menu'] },
  { name: 'Fitness', heads: ['Stronger Every Day', 'Train Hard. Stay Humble.', 'Your First Week Is Free', 'Move More, Live More'], subs: ['Certified coaches, Flexible plans, All levels welcome', 'No joining fee this month'], ctas: ['Start Free Trial', 'Join Now'] },
  { name: 'Bakery', heads: ['Baked Fresh This Morning', 'Sweeten Your Day', 'Warm Bread, Happy Hearts', 'Cakes For Every Celebration'], subs: ['Custom cakes in 48 hours', 'Croissants out of the oven at 7am daily'], ctas: ['Order Cakes', 'Today\u2019s Menu'] },
  { name: 'Tech Startup', heads: ['Build Faster With Less', 'Ship Products People Love', 'The Future Runs On Data', 'Scale Without The Chaos'], subs: ['One platform loved by 10,000 plus teams', 'Start free, no credit card required'], ctas: ['Start Free', 'Watch Demo'] },
  { name: 'Photography', heads: ['Moments That Last Forever', 'Stories Told In Light', 'Book Your 2026 Shoot', 'Portraits With Soul'], subs: ['Weddings, Portraits, Events', 'Limited dates left for summer'], ctas: ['Book a Session', 'View Gallery'] },
  { name: 'Real Estate', heads: ['Find Your Dream Home', 'New Listing Alert', 'Live Where You Love', 'Modern Living, Made Easy'], subs: ['Open house this Saturday 11am to 2pm', '3 bed, 2 bath, Rooftop terrace'], ctas: ['Book a Tour', 'See Details'] },
  { name: 'Fashion', heads: ['New Season Essentials', 'Style That Speaks First', 'The Autumn Drop Is Here', 'Wear Your Confidence'], subs: ['Up to 40% off the new collection', 'Free returns within 30 days'], ctas: ['Shop Now', 'Explore Lookbook'] },
  { name: 'Travel', heads: ['Your Next Adventure Awaits', 'Wander Often, Wonder Always', 'Escape To The Coast', 'Chase Sunsets Together'], subs: ['Packages from $499, Flights included', 'Hidden gems, local guides, zero stress'], ctas: ['Plan My Trip', 'Explore Deals'] },
  { name: 'Education', heads: ['Learn Something New Today', 'Skills For Tomorrow', 'Master Any Subject', 'Classes For Curious Minds'], subs: ['Live online classes, Ages 6 to 16, First class free', 'Small groups, expert teachers'], ctas: ['Join a Class', 'See Courses'] },
  { name: 'Restaurant', heads: ['Taste The Difference', 'Tonight\u2019s Special Menu', 'Fresh Ingredients, Bold Flavor', 'Dinner, Done Beautifully'], subs: ['Book a table, kitchen open till late', 'Chef\u2019s tasting menu every weekend'], ctas: ['Reserve a Table', 'View Menu'] },
  { name: 'Charity', heads: ['Together We Can Do More', 'Every Gift Changes A Life', 'Be The Reason Someone Smiles', 'Join Our Movement'], subs: ['100% of donations fund clean water projects', 'Volunteer with us this spring'], ctas: ['Donate Today', 'Volunteer'] },
  { name: 'Wedding', heads: ['A Day To Remember', 'Say Yes To Forever', 'Love Grows Here', 'Celebrate With Us'], subs: ['Full planning services for your perfect day', 'Now booking dates for next spring'], ctas: ['Check Your Date', 'View Packages'] },
  { name: 'Yoga Studio', heads: ['Breathe In. Begin Again.', 'Find Your Balance', 'Morning Flow Starts Here', 'Stretch Into Stillness'], subs: ['First class free for new members', 'Classes every day from 6am'], ctas: ['Book a Class', 'See Schedule'] },
  { name: 'Beauty Salon', heads: ['Leave Feeling Beautiful', 'Your Hair Deserves More', 'Book Your Glow Up', 'Style By Experts'], subs: ['Cut, color and care by senior stylists', '20 percent off first visits this month'], ctas: ['Book Appointment', 'See Services'] },
  { name: 'Dentist', heads: ['A Smile Worth Showing', 'Gentle Care For Every Age', 'Book Your Checkup Today', 'Healthy Teeth, Happy Life'], subs: ['Now accepting new patients', 'Evening appointments available'], ctas: ['Book Now', 'Call Us'] },
  { name: 'Pet Care', heads: ['Happy Pets Start Here', 'Grooming With Love', 'Trusted Care While You Travel', 'Spoil Your Best Friend'], subs: ['Daycare, grooming and boarding', 'First bath free for new clients'], ctas: ['Book Grooming', 'Meet The Team'] },
  { name: 'Automotive', heads: ['Drive With Confidence', 'Expert Service, Honest Prices', 'Your Car Deserves Us', 'Book Your Service Today'], subs: ['Free inspection with every full service', 'Loan cars available on request'], ctas: ['Book Service', 'Get a Quote'] },
  { name: 'Ecommerce', heads: ['Shop The New Collection', 'Deals You Cannot Miss', 'Free Shipping This Week', 'Quality Worth Every Cent'], subs: ['Free delivery on orders over $50', 'Easy 30 day returns'], ctas: ['Shop Now', 'View Deals'] },
  { name: 'Consulting', heads: ['Strategy That Delivers', 'Grow With Clear Direction', 'Experts On Your Side', 'Turn Goals Into Growth'], subs: ['Free discovery call this quarter', 'Trusted by growing companies'], ctas: ['Book a Call', 'Learn More'] },
  { name: 'Marketing Agency', heads: ['Brands People Remember', 'Marketing That Moves', 'Grow Faster Online', 'Your Story, Told Well'], subs: ['Social, search and creative under one roof', 'Free brand audit this month'], ctas: ['Start a Project', 'See Our Work'] },
  { name: 'Finance', heads: ['Plan For What Matters', 'Grow Your Money With Confidence', 'Advice You Can Trust', 'Your Future Starts Today'], subs: ['Free first consultation', 'Personal plans for every budget'], ctas: ['Book Consultation', 'Get Started'] },
  { name: 'Construction', heads: ['Built To Last', 'Your Vision, Built Right', 'Quality Builders You Can Trust', 'From Groundbreaking To Handover'], subs: ['Free site visit and estimate', 'Licensed and insured team'], ctas: ['Get an Estimate', 'View Projects'] },
  { name: 'Gardening', heads: ['Gardens You Will Love', 'We Bring Gardens To Life', 'Care For Every Season', 'Outdoor Living Made Easy'], subs: ['Design, planting and weekly care', 'Book your spring cleanup now'], ctas: ['Book a Visit', 'See Gardens'] },
  { name: 'Home Decor', heads: ['Rooms That Feel Like You', 'Style Every Corner', 'New Collection Has Landed', 'Make Home Beautiful'], subs: ['Free interior advice in store', 'Sale ends Sunday'], ctas: ['Shop Decor', 'Book Advice'] },
  { name: 'Jewelry', heads: ['Timeless Pieces For You', 'Crafted To Be Treasured', 'Sparkle For Every Day', 'Gifts They Will Keep Forever'], subs: ['Handmade in small batches', 'Free gift wrapping this week'], ctas: ['Shop Jewelry', 'Book Viewing'] },
  { name: 'Music Lessons', heads: ['Learn To Play What You Love', 'Lessons For Every Age', 'Find Your Sound', 'Start Your Music Journey'], subs: ['First lesson free', 'Online and in studio options'], ctas: ['Book Free Lesson', 'See Teachers'] },
  { name: 'Tutoring', heads: ['Confidence In Every Class', 'Grades Can Climb Fast', 'Learning That Clicks', 'Support For Every Student'], subs: ['Math, science and languages', 'Progress reports for parents'], ctas: ['Book Assessment', 'Meet Tutors'] },
  { name: 'Cleaning Service', heads: ['A Cleaner Home Starts Here', 'Spotless Without The Effort', 'Trusted Cleaning Pros', 'Come Home To Clean'], subs: ['Weekly, biweekly or one time cleans', 'Book in under two minutes'], ctas: ['Book a Clean', 'Get Pricing'] },
  { name: 'Bakery Wedding Cakes', heads: ['Cakes Worth Celebrating', 'Sweet Moments Guaranteed', 'Designed Around Your Day', 'Taste Before You Decide'], subs: ['Tastings every Saturday', 'Vegan options available'], ctas: ['Book Tasting', 'View Cakes'] },
  { name: 'Sports Club', heads: ['Train Like An Athlete', 'Your Team. Your Season.', 'Play Better Every Week', 'Join The Club'], subs: ['Trial sessions every Saturday', 'All ages welcome'], ctas: ['Join Now', 'See Fixtures'] },
  { name: 'Book Launch', heads: ['A New Story Begins', 'Meet The Author', 'Stories Worth Staying Up For', 'On Shelves This Friday'], subs: ['Signing event with readings and coffee', 'Preorder signed copies now'], ctas: ['Preorder', 'RSVP'] },
  { name: 'Vegan Restaurant', heads: ['Plant Based, Full Of Flavor', 'Fresh Food, Happy Planet', 'Eat Well, Live Bright', 'New Seasonal Menu'], subs: ['100 percent plant based kitchen', 'Lunch deals every weekday'], ctas: ['Reserve Table', 'See Menu'] },
  { name: 'Interior Design', heads: ['Spaces That Inspire', 'Design Around Your Life', 'From Room To Dream Room', 'Beautiful Starts At Home'], subs: ['Free home consultation', '3D previews of your new space'], ctas: ['Book Consultation', 'View Portfolio'] },
  { name: 'Logistics', heads: ['Delivered On Time, Every Time', 'Shipping Without Headaches', 'Your Cargo In Safe Hands', 'Fast Freight Nationwide'], subs: ['Live tracking on every shipment', 'Quotes within one hour'], ctas: ['Get a Quote', 'Track Shipment'] },
  { name: 'Legal Services', heads: ['Advice When It Matters Most', 'Protect What You Built', 'Clear Guidance, Fair Prices', 'Your Rights, Defended'], subs: ['Free initial consultation', 'Plain language contracts'], ctas: ['Book Consultation', 'Call Today'] },
  { name: 'Barber Shop', heads: ['Sharp Cuts, Cleaner Look', 'Walk Ins Welcome Daily', 'Your Chair Is Waiting', 'Fresh Fade Fridays'], subs: ['Hot towel shave and precision cut', 'First visit half price this month'], ctas: ['Book a Chair', 'See Services'] },
  { name: 'Nail Salon', heads: ['Nails Worth Showing Off', 'Pamper Your Hands Today', 'New Colors Every Season', 'Polished To Perfection'], subs: ['Gel, acrylic and natural nail care', 'Book online and skip the wait'], ctas: ['Book Now', 'View Gallery'] },
  { name: 'Day Spa', heads: ['Quiet Mind, Restored Body', 'Spa Days Done Right', 'Time To Unwind Fully', 'Glow From The Inside Out'], subs: ['Massage, facials and body rituals', 'Gift cards available all year'], ctas: ['Book a Ritual', 'See Treatments'] },
  { name: 'Tea House', heads: ['A Calmer Kind Of Cafe', 'Steeped Slowly, Served Warmly', 'Find Your Favorite Blend', 'Tea Time, Reimagined'], subs: ['Forty blends from gardens worldwide', 'Afternoon tea every weekend'], ctas: ['See Menu', 'Reserve a Table'] },
  { name: 'Sushi Restaurant', heads: ['Fresh Fish, Daily Cuts', 'Rolls Crafted By Masters', 'Taste Of The Ocean', 'Dinner At The Counter'], subs: ['Omakase nights every Friday', 'Lunch sets from noon daily'], ctas: ['Reserve a Seat', 'View Menu'] },
  { name: 'Pizza Place', heads: ['Wood Fired And Ready', 'Pizza Night Just Got Better', 'Hot From The Stone Oven', 'Slice Of Happiness'], subs: ['Two for one Tuesdays weekly', 'Delivery in thirty minutes or less'], ctas: ['Order Now', 'See Menu'] },
  { name: 'Burger Joint', heads: ['Smashed, Stacked, Legendary', 'Burgers Worth The Trip', 'Fries Included In Every Smile', 'Come Hungry, Leave Happy'], subs: ['Local beef ground fresh daily', 'Free fries with every large order'], ctas: ['Order Ahead', 'See Menu'] },
  { name: 'Florist', heads: ['Flowers For Every Feeling', 'Bouquets Made With Love', 'Fresh Stems Every Morning', 'Say It With Flowers'], subs: ['Same day delivery before noon', 'Wedding flowers by consultation'], ctas: ['Order Flowers', 'Book Consultation'] },
  { name: 'Dance Studio', heads: ['Find Your Rhythm', 'Classes For Every Level', 'Dance Like Nobody Is Watching', 'Your First Class Is Free'], subs: ['Ballet, hip hop and ballroom weekly', 'Kids and adults welcome'], ctas: ['Book Free Class', 'See Schedule'] },
  { name: 'Martial Arts', heads: ['Strong Body, Calm Mind', 'Discipline In Every Move', 'Train With Real Masters', 'Confidence Starts Here'], subs: ['Kids and adult programs year round', 'First week free for new students'], ctas: ['Start Free Week', 'See Programs'] },
  { name: 'Swim Lessons', heads: ['Confidence In The Water', 'Lessons For Every Age', 'Safe, Skilled, Splashy Fun', 'Learn To Swim This Summer'], subs: ['Certified instructors, small groups', 'Heated pool, flexible times'], ctas: ['Book Lessons', 'See Times'] },
  { name: 'Childcare Center', heads: ['Where Little Minds Grow', 'Safe Care, Happy Days', 'Learning Through Play', 'A Second Home For Your Child'], subs: ['Licensed teachers and secure facility', 'Tours every Friday morning'], ctas: ['Book a Tour', 'See Programs'] },
  { name: 'Moving Company', heads: ['Moving Made Simple', 'We Carry, You Relax', 'Safe Hands For Your Belongings', 'Your Move, On Schedule'], subs: ['Packing, moving and storage services', 'Free quotes within one hour'], ctas: ['Get a Quote', 'Book Your Move'] },
  { name: 'Plumbing Service', heads: ['Fast Fixes, Fair Prices', 'Leaks Stop Here', 'Plumbers You Can Trust', 'Open When Emergencies Happen'], subs: ['Same day service across the city', 'Free estimates on every job'], ctas: ['Call Now', 'Book a Visit'] },
  { name: 'Painting Service', heads: ['Color That Transforms Rooms', 'Painters Who Care About Details', 'Fresh Coats, Flawless Finish', 'Your Home, Beautifully Painted'], subs: ['Interior and exterior crews available', 'Free color consultation included'], ctas: ['Get a Quote', 'See Colors'] },
  { name: 'IT Support', heads: ['Tech Support That Answers', 'Downtime Ends Here', 'Your Systems, Always On', 'Experts On Call Around The Clock'], subs: ['Help desk for teams of every size', 'First audit free this month'], ctas: ['Get Support', 'Book Audit'] },
  { name: 'Web Design Studio', heads: ['Websites People Remember', 'Design That Converts', 'Your Brand, Beautifully Online', 'Launch Faster With Experts'], subs: ['Design, build and launch in weeks', 'Free homepage concept included'], ctas: ['Start a Project', 'See Work'] },
  { name: 'Podcast Studio', heads: ['Record Like A Pro', 'Your Voice, Studio Quality', 'Stories Worth Sharing', 'Book The Booth Today'], subs: ['Sound treated rooms and pro mics', 'Editing services available hourly'], ctas: ['Book Studio', 'Hear Samples'] },
  { name: 'Event Planning', heads: ['Events Everyone Remembers', 'Planned To Perfection', 'Celebrate Without The Stress', 'Your Vision, Our Craft'], subs: ['Weddings, galas and company parties', 'Free planning call this week'], ctas: ['Book a Call', 'See Portfolio'] },
  { name: 'Catering Company', heads: ['Food Guests Talk About', 'Menus For Every Occasion', 'Fresh, Elegant, On Time', 'Let Us Feed Your Event'], subs: ['Tastings for orders over fifty guests', 'Full service setup and cleanup'], ctas: ['Book Tasting', 'See Menus'] },
  { name: 'Food Truck', heads: ['Find Us Around Town', 'Street Food Done Right', 'Flavors On Wheels', 'New Spot Every Weekend'], subs: ['Follow our weekly schedule online', 'Late nights on Fridays'], ctas: ['See Schedule', 'View Menu'] },
  { name: 'Bookstore', heads: ['Stories Waiting For You', 'Your Next Favorite Book', 'Browse, Sip, Stay Awhile', 'Signed Copies And Staff Picks'], subs: ['Reading events every Thursday', 'Ten percent off with membership'], ctas: ['Browse New In', 'Join Book Club'] },
  { name: 'Pet Store', heads: ['Everything Your Pet Loves', 'Healthy Food, Happy Pets', 'New Toys Have Landed', 'Care For Every Creature'], subs: ['Grooming and nail trims daily', 'Loyalty treats with every visit'], ctas: ['Shop Now', 'Book Grooming'] },
  { name: 'Videography', heads: ['Stories Told On Screen', 'Weddings In Motion', 'Brands In Beautiful Film', 'Book Your 2026 Dates'], subs: ['Highlights within one week', 'Drone coverage included'], ctas: ['Book a Shoot', 'Watch Reels'] },
  { name: 'Pilates Studio', heads: ['Strong Core, Calm Mind', 'Pilates For Every Body', 'Move With Control And Grace', 'Your First Session Awaits'], subs: ['Reformer classes daily', 'Beginner friendly small groups'], ctas: ['Book a Class', 'See Schedule'] },
  { name: 'Personal Trainer', heads: ['Your Goals, Your Trainer', 'Start Strong This Week', 'Coaching That Gets Results', 'One On One, All In'], subs: ['Custom plans and nutrition guidance', 'Free fitness assessment included'], ctas: ['Book Assessment', 'See Plans'] },
  { name: 'Nutrition Coach', heads: ['Eat Well, Feel Your Best', 'Habits That Last', 'Fuel For Real Life', 'Simple Plans, Real Change'], subs: ['Pantry audits and meal frameworks', 'First consultation free'], ctas: ['Book Consultation', 'See Programs'] },
  { name: 'Hotel', heads: ['Rest In Beautiful Places', 'Your Stay, Elevated', 'Wake Up Somewhere Lovely', 'Book Direct And Save'], subs: ['Breakfast included every morning', 'Late checkout on weekends'], ctas: ['Book Your Stay', 'See Rooms'] },
  { name: 'Bed and Breakfast', heads: ['Home Baked Mornings', 'A Cozy Room Awaits', 'Sleep Well, Eat Well', 'Stay Local, Stay Longer'], subs: ['Farm fresh breakfast included', 'Garden terrace in summer'], ctas: ['Reserve a Room', 'See Dates'] },
  { name: 'Campground', heads: ['Sleep Under The Stars', 'Your Basecamp To Nature', 'Tent Nights, Fire Stories', 'Book Your Pitch Today'], subs: ['Shower blocks and camp store onsite', 'Weekend sites fill fast'], ctas: ['Book a Pitch', 'See Map'] },
  { name: 'Ski Resort', heads: ['Fresh Powder Awaits', 'Hit The Slopes This Winter', 'Mountain Days Done Right', 'Season Passes Now On Sale'], subs: ['Lessons for every level daily', 'Stay slopeside with lift perks'], ctas: ['Book Lessons', 'Get Passes'] },
  { name: 'Surf School', heads: ['Catch Your First Wave', 'Lessons With Local Pros', 'Saltwater And Smiles Daily', 'Ride More, Worry Less'], subs: ['Boards and wetsuits included', 'Small groups, all ages welcome'], ctas: ['Book Lessons', 'See Times'] },
  { name: 'Bridal Shop', heads: ['Say Yes To The Dress', 'Your Day Starts Here', 'Gowns For Every Love Story', 'Appointments Now Open'], subs: ['Private fittings with stylists', 'Alterations included with purchase'], ctas: ['Book Fitting', 'See Gowns'] },
  { name: 'Mortgage Broker', heads: ['Home Loans Made Clear', 'Rates Worth Comparing', 'Your Keys Are Closer Than You Think', 'Advice Without The Jargon'], subs: ['Preapproval within one business day', 'No fee for first time buyers'], ctas: ['Get Preapproved', 'Book a Call'] },
  { name: 'Insurance Agency', heads: ['Cover For What Matters', 'Policies Without The Fine Print', 'Protect Your People And Place', 'Quotes In Minutes'], subs: ['Home, auto and life bundles', 'Local agents who answer fast'], ctas: ['Get a Quote', 'Talk to an Agent'] },
  { name: 'Patisserie', heads: ['French Pastries, Fresh Daily', 'Delicate, Buttery, Beautiful', 'Macarons In Every Color', 'A Little Paris In Town'], subs: ['Baked at dawn every morning', 'Custom orders for events'], ctas: ['See Pastries', 'Order Ahead'] },
  { name: 'Brewery', heads: ['Crafted In Small Batches', 'Fresh Pour At The Taproom', 'Taste The Season', 'Brewed Slowly, Enjoyed Daily'], subs: ['New release every Friday', 'Tours every Saturday afternoon'], ctas: ['See Taps', 'Book a Tour'] },
  { name: 'Winery', heads: ['Vines, Sun And Great Wine', 'Taste At The Estate', 'From Our Grapes To Your Glass', 'Harvest Season Is Here'], subs: ['Guided tastings daily at noon', 'Bottle bundles for members'], ctas: ['Book a Tasting', 'Join Club'] },
  { name: 'Juice Bar', heads: ['Fresh Pressed Every Morning', 'Goodness In Every Sip', 'Your Daily Vitamin Boost', 'Cold Pressed, Never Concentrated'], subs: ['Detox bundles ready by noon', 'Smoothies blended to order'], ctas: ['See Menu', 'Order Ahead'] },
  { name: 'Dessert Shop', heads: ['Sweet Endings Daily', 'Cones, Cups And pure Joy', 'Made Fresh, Eaten Happy', 'Save Room For Dessert'], subs: ['New flavors every single week', 'Sundae nights on Fridays'], ctas: ['See Flavors', 'Visit Us'] },
  { name: 'Ice Cream Parlour', heads: ['Scoops Worth Smiling About', 'Churned Right Here', 'Summer Tastes Like This', 'A Cone For Every Craving'], subs: ['Dairy free options daily', 'Family tubs to take home'], ctas: ['See Flavors', 'Find Us'] },
  { name: 'Chocolate Shop', heads: ['Handcrafted Chocolate Gifts', 'Bars, Truffles And Bark', 'Small Batch, Big Flavor', 'Sweet Gifts For Everyone'], subs: ['Tasting boxes ready all week', 'Wrapped and ribboned free'], ctas: ['Shop Gifts', 'See Bars'] },
  { name: 'Farmers Market', heads: ['Fresh From Local Farms', 'Saturdays At The Market', 'Seasonal, Local, Delicious', 'Meet Your Growers'], subs: ['Open every Saturday sunrise', 'Card and cash welcome everywhere'], ctas: ['See Vendors', 'Get Directions'] },
  { name: 'Toy Store', heads: ['Play Starts Here', 'Gifts Kids Actually Love', 'New Toys Have Landed', 'Where Imaginations Work Overtime'], subs: ['Gift wrapping free all December', 'Birthday wish lists welcome'], ctas: ['Shop Toys', 'See Age Guide'] },
  { name: 'Gift Shop', heads: ['Gifts For Everyone On Your List', 'Cards, Candles And Curiosities', 'Wrap It Up Beautifully', 'Find Something They Will Keep'], subs: ['Free wrapping every day', 'Local makers corner upstairs'], ctas: ['Shop Gifts', 'Visit Store'] },
  { name: 'Shoe Store', heads: ['Steps Worth Taking', 'Fit First, Always', 'New Season Styles Arrived', 'Comfort You Can Feel'], subs: ['Free gait analysis in store', 'Student discount every Tuesday'], ctas: ['Shop Styles', 'Book Fitting'] },
  { name: 'Clothing Boutique', heads: ['Styled For Real Life', 'New Arrivals Weekly', 'Pieces You Will Live In', 'Wardrobe Refresh Season'], subs: ['Personal styling by appointment', 'New racks every Thursday'], ctas: ['Shop New In', 'Book Styling'] },
  { name: 'Thrift Store', heads: ['Treasure Hunting Daily', 'Pre Loved, Perfectly Priced', 'Vintage Finds Every Week', 'One Of A Kind, Every Time'], subs: ['Half price tags every Sunday', 'Donations welcome at the door'], ctas: ['Visit Us', 'See Donation Hours'] },
  { name: 'Art Gallery', heads: ['New Exhibition Now Open', 'Art Worth Lingering Over', 'Meet The Artists In Person', 'Fresh Work On The Walls'], subs: ['Opening night this Friday at six', 'Private viewings by appointment'], ctas: ['Book a Viewing', 'See Exhibition'] },
  { name: 'Theater', heads: ['Live Stories On Stage', 'Seats For Every Show', 'This Season Will Move You', 'Curtain Up At Eight'], subs: ['Student rush tickets nightly', 'Group bookings welcomed early'], ctas: ['Book Seats', 'See Shows'] },
  { name: 'Cinema', heads: ['Now Showing This Week', 'Big Screen, Bigger Feelings', 'Movie Nights Done Right', 'Popcorn Worth The Trip'], subs: ['Member Mondays half price', 'Late shows every weekend'], ctas: ['Book Tickets', 'See Listings'] },
  { name: 'Comedy Club', heads: ['Laughs Every Night', 'Stand Up Done Right', 'Two Drink Minimum, Endless Grins', 'New Lineups Every Weekend'], subs: ['Early show doors at seven', 'Group tables by reservation'], ctas: ['Book Seats', 'See Lineup'] },
  { name: 'Wine Bar', heads: ['Pours Worth Savouring', 'Natural Wines By The Glass', 'Small Plates, Big Flavor', 'Golden Hour At The Bar'], subs: ['Sommelier picks every evening', 'Flights available at the counter'], ctas: ['See Menu', 'Reserve a Table'] },
  { name: 'Cocktail Lounge', heads: ['Crafted Cocktails, Velvet Nights', 'Shaken, Stirred, Perfected', 'Golden Hour Cocktails Daily', 'Your Table Is Waiting'], subs: ['Signature menu changes weekly', 'Happy hour till seven nightly'], ctas: ['Book a Table', 'See Menu'] },
  { name: 'Escape Room', heads: ['Sixty Minutes To Freedom', 'Solve It Together', 'Mysteries Worth Escaping', 'Rooms For Teams Of Every Size'], subs: ['New themed rooms this month', 'Student rates every weekday'], ctas: ['Book a Room', 'See Themes'] },
  { name: 'Bowling Alley', heads: ['Strike Up Some Fun', 'League Nights Are Back', 'Groups, Parties And Pins', 'Glow Bowling Fridays'], subs: ['Shoe rental included with games', 'Party packages for birthdays'], ctas: ['Book a Lane', 'See Parties'] },
  { name: 'Arcade', heads: ['Insert Coin, Make Memories', 'Retro Games, Modern Fun', 'High Scores And Big Prizes', 'Open Late Every Weekend'], subs: ['Tokens half price on Tuesdays', 'Birthday parties upstairs'], ctas: ['Plan a Visit', 'See Games'] },
  { name: 'Mini Golf', heads: ['Eighteen Holes Of Fun', 'Putters Ready For Everyone', 'Date Night, Hole In One Style', 'Sunsets And Short Putts'], subs: ['Open till ten every evening', 'Group rounds by reservation'], ctas: ['Book a Round', 'See Prices'] },
  { name: 'Rock Climbing Gym', heads: ['Reach New Heights', 'Routes For Every Level', 'Climb Together, Cheer Louder', 'Bouldering Nights Weekly'], subs: ['Gear rental included first visit', 'Coaching clinics every Wednesday'], ctas: ['Book a Session', 'See Routes'] },
  { name: 'Skate Park', heads: ['Drop In And Roll', 'Lessons For New Riders', 'Community Jams Every Saturday', 'Skate Safe, Skate Often'], subs: ['Helmet hire at the desk', 'Beginner hour every Sunday'], ctas: ['See Events', 'Plan a Visit'] },
  { name: 'Astrology', heads: ['Written In The Stars', 'Your Chart, By The Moon', 'Cosmic Guidance For 2026', 'What The Planets Say'], subs: ['Personal readings by appointment', 'Monthly horoscopes free online'], ctas: ['Book a Reading', 'See Horoscopes'] },
  { name: 'Crystal Shop', heads: ['Crystals For Every Intention', 'Rare Stones, Honest Prices', 'Find Your Stone Today', 'Healing Energy, Beautifully Sourced'], subs: ['Workshops every full moon', 'Bracelet bar in store daily'], ctas: ['Shop Crystals', 'Book Workshop'] },
  { name: 'Candle Studio', heads: ['Hand Poured In Small Batches', 'Scents For Every Season', 'Candles Made To Be Gifted', 'Pour Your Own Candle'], subs: ['Make and take classes weekly', 'Refills half price in store'], ctas: ['Book a Class', 'Shop Candles'] },
  { name: 'Pottery Studio', heads: ['Hands In The Clay', 'Wheel Throwing For Beginners', 'Make Something That Lasts', 'Studio Nights Every Friday'], subs: ['All materials and firing included', 'Shelf space for members'], ctas: ['Book a Wheel', 'See Classes'] },
  { name: 'Woodworking', heads: ['Built By Hand, Built To Last', 'Custom Furniture From Local Timber', 'Joinery Worth Keeping', 'Commissions Now Open'], subs: ['Free design visits at home', 'Timber sourced within fifty miles'], ctas: ['Commission a Piece', 'See Work'] },
  { name: 'Tattoo Studio', heads: ['Ink By Resident Artists', 'Your Idea, Our Craft', 'Custom Work By Appointment', 'Fine Line And Traditional Styles'], subs: ['Free consultations every walk in day', 'Flash sheets updated weekly'], ctas: ['Book Consultation', 'See Artists'] },
  { name: 'Cheese Shop', heads: ['Cheeses From Small Farms', 'Boards Built While You Wait', 'Taste Before You Buy', 'Rind To Roquefort, We Stock It'], subs: ['Friday tastings from four', 'Gift hampers made to order'], ctas: ['See Selection', 'Order a Board'] },
  { name: 'Honey Farm', heads: ['Raw Honey From Our Hives', 'Taste The Wildflower Season', 'Straight From The Comb', 'Bees, Blossom And Gold'], subs: ['Farm shop open weekends', 'Hive tours every Saturday'], ctas: ['Visit the Farm', 'Shop Honey'] },
  { name: 'Mushroom Farm', heads: ['Fresh Grown, Never Flown', 'Specialty Mushrooms Daily', 'From Log To Pan In Days', 'Grown Indoors, Picked Daily'], subs: ['Farmers market stall Saturdays', 'Grow kits for home chefs'], ctas: ['See Varieties', 'Order Fresh'] },
  { name: 'Hydroponics', heads: ['Greens Grown With Light', 'Indoor Harvests All Year', 'Fresh Herbs, Zero Pesticides', 'Grown Locally, Picked Today'], subs: ['Supplying kitchens across town', 'Tours of the grow rooms weekly'], ctas: ['See Produce', 'Book a Tour'] },
  { name: 'Aquarium Shop', heads: ['Design Your Underwater World', 'Fish, Plants And Guidance', 'Healthy Stock, Honest Advice', 'Tanks For Every Space'], subs: ['Free water testing in store', 'Setup service at your home'], ctas: ['Visit Store', 'See Livestock'] },
  { name: 'Fishing Charter', heads: ['Cast Off At Sunrise', 'Catch Of The Day Awaits', 'Boats, Bait And Big Stories', 'Family Friendly Trips Daily'], subs: ['Gear and licenses included', 'Fish cleaned on board'], ctas: ['Book a Boat', 'See Trips'] },
  { name: 'Sailing School', heads: ['Learn To Sail This Summer', 'Lessons On Calm Waters', 'Your First Solo Sail Awaits', 'Skippers In Seven Days'], subs: ['Certified instructors onboard', 'Boats for every level included'], ctas: ['Book Lessons', 'See Courses'] },
  { name: 'Hot Air Balloon Rides', heads: ['Float Above The Valley', 'Sunrise Flights Weekly', 'The View From Up There', 'Gift Flights Now Available'], subs: ['Weather permitting, daily at dawn', 'Champagne landing tradition included'], ctas: ['Book a Flight', 'Gift a Ride'] },
  { name: 'Limousine Service', heads: ['Arrive In Style', 'Chauffeurs For Special Nights', 'Weddings, Galas And Airport Runs', 'Choose Your Car, We Drive'], subs: ['Hourly hire across the city', 'Packages for wedding parties'], ctas: ['Book a Car', 'See Fleet'] },
  { name: 'Self Storage', heads: ['Space For Everything', 'Secure Units, Flexible Terms', 'Store It Safely Near You', 'From Closet To Warehouse'], subs: ['First month half price now', 'Access seven days a week'], ctas: ['Check Sizes', 'Reserve a Unit'] },
  { name: 'Record Store', heads: ['Vinyl Worth Digging For', 'New Arrivals Every Friday', 'Used Classics, Fair Prices', 'Listening Stations In Store'], subs: ['Trade in your old records', 'Live in store sessions monthly'], ctas: ['Browse Crates', 'See New In'] },
  { name: 'Comic Book Store', heads: ['New Issues Every Wednesday', 'Pull Lists For Collectors', 'Rare Back Issues In Stock', 'Where Fans Belong'], subs: ['Reading corner in store', 'Variant covers while they last'], ctas: ['See New Issues', 'Start a Pull List'] },
  { name: 'Board Game Cafe', heads: ['Six Hundred Games To Play', 'Coffee And Strategy Nights', 'Learn As You Play', 'Leagues Every Tuesday'], subs: ['Game hosts explain the rules', 'Cover charge includes bottomless coffee'], ctas: ['Book a Table', 'Browse Games'] },
  { name: 'VR Arcade', heads: ['Step Into New Worlds', 'Multiplayer VR For Groups', 'Racing, Shooters And Adventures', 'Birthdays In Virtual Reality'], subs: ['Walk in sessions from ten minutes', 'Private rooms by reservation'], ctas: ['Book a Pod', 'See Worlds'] },
  { name: 'Laser Tag', heads: ['Glow, Run, Tag, Repeat', 'Battles For Birthdays And Teams', 'Two Floors Of Neon Action', 'Open Late Every Weekend'], subs: ['Group packages with pizza', 'Spectator lounge upstairs'], ctas: ['Book a Battle', 'See Parties'] },
  { name: 'Trampoline Park', heads: ['Bounce Higher Than Ever', 'Dodgeball With A Twist', 'Freestyle Courts Daily', 'Birthdays That Fly By'], subs: ['Grip socks required, sold in store', 'Toddler hour every weekday morning'], ctas: ['Book Jump Time', 'See Parties'] },
  { name: 'Archery Range', heads: ['Hit Your Mark', 'Lessons For Beginners', 'Traditional And Modern Bows', 'Tournaments Every Month'], subs: ['Equipment hire included', 'Family lanes available'], ctas: ['Book a Lane', 'See Lessons'] },
  { name: 'Horse Stables', heads: ['Trail Rides Through The Valley', 'Boarding With Daily Care', 'Lessons For Riders Of All Ages', 'Sunset Rides Weekly'], subs: ['Well schooled horses provided', 'Pony mornings for children'], ctas: ['Book a Ride', 'See Boarding'] },
  { name: 'Dog Training', heads: ['Well Mannered Dogs, Happier Homes', 'Puppy Classes Weekly', 'Recall, Leash And Life Skills', 'Trainers Who Speak Dog'], subs: ['Free assessment for new puppies', 'Small classes at the park'], ctas: ['Book Assessment', 'See Classes'] },
  { name: 'Cat Cafe', heads: ['Coffee With Company', 'Meet Our Resident Cats', 'Adopt, Do Not Shop', 'Cuddles And Catpurrccino'], subs: ['Adoption visits every weekend', 'Quiet room for study sessions'], ctas: ['Book a Visit', 'Meet the Cats'] },
  { name: 'Photo Booth Rental', heads: ['Party Photos, Instant Prints', 'Props, Backdrops And Fun', 'Weddings And Events Covered', 'Unlimited Prints All Night'], subs: ['Setup and attendant included', 'Digital gallery the next day'], ctas: ['Check Dates', 'See Backdrops'] },
  { name: 'DJ Services', heads: ['Nights People Dance About', 'Weddings, Parties And Venues', 'Your Playlist, Mixed Live', 'Book The Dancefloor'], subs: ['Full PA and lighting included', 'Requests taken in advance'], ctas: ['Check Availability', 'Hear Mixes'] },
  { name: 'Distillery', heads: ['Small Batch Spirits, Big Character', 'Distilled Slowly, Sipped Slowly', 'Grain To Glass In House', 'Tastings At The Still'], subs: ['Tours and tastings every Friday', 'Limited releases for members'], ctas: ['Book a Tour', 'See Spirits'] },
  { name: 'Perfumerie', heads: ['Scents Composed Like Music', 'Find Your Signature Fragrance', 'Blended By Hand In House', 'Notes That Linger Beautifully'], subs: ['Scent consultations by appointment', 'Custom blends for weddings'], ctas: ['Book Consultation', 'Shop Fragrance'] },
  { name: 'Soap Studio', heads: ['Soap Poured, Cut And Cured', 'Botanical Bars With Purpose', 'Cold Processed In Small Batches', 'Skin Food, Made Slowly'], subs: ['Pour your own bars weekly', 'Refill station in store'], ctas: ['Book a Pour', 'Shop Soaps'] },
  { name: 'Bonsai Nursery', heads: ['Trees Shaped Over Years', 'Find Your First Bonsai', 'Pruned, Wired And Thriving', 'Decades Of Patience, Potted'], subs: ['Workshops for beginners monthly', 'Repotting service in store'], ctas: ['Visit Nursery', 'Book Workshop'] },
  { name: 'Terrarium Studio', heads: ['Mini Worlds Under Glass', 'Build Your Own Terrarium', 'Plants In Perfect Balance', 'Create A Garden In A Jar'], subs: ['All materials included in class', 'Corporate terrarium parties'], ctas: ['Book a Class', 'See Kits'] },
  { name: 'Watch Repair', heads: ['Timepieces Restored Carefully', 'Batteries, Straps And Servicing', 'Heirlooms Brought Back To Life', 'Watchmakers On Site Daily'], subs: ['Free estimates in store', 'Most repairs within one week'], ctas: ['Book a Repair', 'Visit Shop'] },
  { name: 'Bookbinding', heads: ['Books Bound By Hand', 'Journals Made To Last', 'Restore Treasured Volumes', 'Cloth, Leather And Gold Leaf'], subs: ['Custom commissions welcome', 'Workshops throughout the year'], ctas: ['Commission a Book', 'See Workshops'] },
  { name: 'Letterpress', heads: ['Ink On Cotton Paper', 'Cards Printed The Slow Way', 'Type Set By Hand Daily', 'Wedding Suites In Letterpress'], subs: ['Studio tours every month', 'Custom stamps and cards'], ctas: ['Order Cards', 'Book a Tour'] },
  { name: 'Neon Signs', heads: ['Light Up Your Brand', 'Custom Neon, Cut To Order', 'Bars, Shops And Weddings', 'Designed, Bent And Installed'], subs: ['Free artwork within one day', 'Installation included locally'], ctas: ['Get a Quote', 'See Signs'] },
  { name: 'Glass Studio', heads: ['Blown, Cast And Fused Glass', 'Vessels Full Of Colour', 'Watch Glassbeing Demonstrations', 'Classes At The Furnace'], subs: ['Beginner sessions every weekend', 'Custom commissions welcome'], ctas: ['Book a Session', 'See Pieces'] },
  { name: 'Leather Goods', heads: ['Full Grain, Hand Stitched', 'Wallets And Bags That Age Well', 'Cut And Sewn In Our Workshop', 'Repair And Restitch Service'], subs: ['Monogramming while you wait', 'Lifetime stitching guarantee'], ctas: ['Shop Leather', 'Visit Workshop'] },
  { name: 'Weaving Studio', heads: ['Looms Warped And Ready', 'Wall Hangings Woven By Hand', 'Fibre Art For Modern Rooms', 'Learn To Weave In A Weekend'], subs: ['Materials and looms provided', 'Yarn library open to members'], ctas: ['Book a Loom', 'See Hangings'] },
  { name: 'Mosaic Studio', heads: ['Colour In Small Pieces', 'Mosaics For Walls And Tables', 'Create A Piece That Lasts Centuries', 'Tiles Cut By Hand Daily'], subs: ['Beginner classes every month', 'Commissioned murals welcome'], ctas: ['Book a Class', 'See Murals'] },
  { name: 'Stained Glass', heads: ['Light Through Colour', 'Windows, Panels And Lamps', 'Designed And Lead Came In House', 'Restoration Of Old Glass'], subs: ['Free home visits for quotes', 'Classes for hobby makers'], ctas: ['Get a Quote', 'See Windows'] },
  { name: 'Calligraphy', heads: ['Letters Worth Framing', 'Wedding Calligraphy Experts', 'Ink, Nib And Beautiful Flourish', 'Custom Scrolls And Signs'], subs: ['Envelope addressing for events', 'Beginner classes monthly'], ctas: ['Book a Class', 'Order Addressing'] },
  { name: 'Printmaking Studio', heads: ['Pulled By Hand, One At A Time', 'Linocut, Etching And Screen Prints', 'Editions From Local Artists', 'Print Your Own Poster'], subs: ['Open access studio days', 'Gift prints ready daily'], ctas: ['Book a Session', 'See Prints'] },
  { name: 'Science Museum', heads: ['Curiosity Lives Here', 'Hands On Science For All Ages', 'Exhibits That Wow And Teach', 'Plan Your Visit Today'], subs: ['Planetarium shows included with entry', 'Member mornings every Saturday'], ctas: ['Book Tickets', 'See Exhibits'] },
  { name: 'Planetarium', heads: ['Journeys Through The Cosmos', 'Tonight Under The Stars', 'Stories Written In Constellations', 'Shows For Every Age'], subs: ['Live guided night sky weekly', 'Telescope evenings on Fridays'], ctas: ['Book a Show', 'See Schedule'] },
  { name: 'Zoo', heads: ['Meet The Wild Neighbours', 'Stories From Every Continent', 'Feeding Times Daily', 'A Day Out With Giants'], subs: ['Keeper talks every hour', 'Family passes now available'], ctas: ['Book Tickets', 'See Animals'] },
  { name: 'Botanical Garden', heads: ['Blooms In Every Season', 'Wander Glasshouses And Paths', 'Nature, Curated Beautifully', 'Spring Collections Now Open'], subs: ['Guided walks on weekends', 'Picnic lawns by the lake'], ctas: ['Plan a Visit', 'See Gardens'] },
  { name: 'Observatory', heads: ['The Sky, Up Close', 'Telescope Nights Weekly', 'From Moon To Nebula', 'Astronomers Welcome You'], subs: ['Clear sky guarantee rescheduling', 'Astrophotography evenings monthly'], ctas: ['Book a Night', 'See Events'] },
  { name: 'Wedding Venue', heads: ['Say I Do In Style', 'A Venue Worth Remembering', 'Gardens, Halls And Golden Light', 'Dates For 2026 Now Booking'], subs: ['Bridal suite and gardens included', 'Tastings for booked couples'], ctas: ['Check Dates', 'Book a Tour'] },
  { name: 'Conference Center', heads: ['Rooms Ready For Big Ideas', 'Conferences Without Chaos', 'AV, Catering And Calm Spaces', 'Book Your Event Dates'], subs: ['Hybrid streaming included', 'Dedicated event coordinator'], ctas: ['Check Availability', 'See Rooms'] },
  { name: 'Coworking Space', heads: ['Desks, Focus And Good Coffee', 'Work Beside Great People', 'Hot Desks To Private Studios', 'Your Best Work Starts Here'], subs: ['First day free for new members', 'Meeting rooms by the hour'], ctas: ['Tour the Space', 'See Plans'] },
  { name: 'Recording Studio', heads: ['Records Made Like Classics', 'Engineers Who Hear Everything', 'Vocals, Bands And Voiceover', 'Book The Big Room'], subs: ['Steinway grand in the live room', 'Mixing included with sessions'], ctas: ['Book a Session', 'Hear Work'] },
  { name: 'Animation Studio', heads: ['Stories Drawn Frame By Frame', 'Characters With Personality', 'From Storyboard To Screen', 'We Animate Your Ideas'], subs: ['Shorts, ads and explainers made', 'Portfolio reviews monthly'], ctas: ['Start a Project', 'See Showreel'] },
  { name: 'Game Studio', heads: ['Games Players Remember', 'Indie Worlds, Built With Care', 'Now Hiring And Now Playing', 'Demo Our Latest Title'], subs: ['Playtest nights every Thursday', 'Devlogs published weekly'], ctas: ['Play the Demo', 'See Careers'] },
  { name: 'Art School', heads: ['Classes For Budding Artists', 'Draw, Paint And Sculpt Weekly', 'Tutors Who Are Working Artists', 'Your Portfolio Starts Here'], subs: ['Kids and adult classes weekly', 'First taster class free'], ctas: ['Book a Taster', 'See Courses'] },
  { name: 'Cooking School', heads: ['Cook With Real Chefs', 'Knife Skills To Kaiseki', 'Classes For Every Level', 'Taste What You Make'], subs: ['Aprons and ingredients provided', 'Evening classes twice weekly'], ctas: ['Book a Class', 'See Menu'] },
  { name: 'Film Studio', heads: ['Stories Told In Frames', 'Stage Hire And Production', 'Films, Ads And Music Videos', 'Book The Backlot'], subs: ['Full lighting grid included', 'Crew rates by the day'], ctas: ['Book the Studio', 'See Stage'] },
  { name: 'Photo Studio Rental', heads: ['Daylight Studios For Hire', 'Book The Perfect Backdrop', 'Portraits To Product Shots', 'Hourly Rates, Pro Lighting'], subs: ['Assistant available on request', 'Same day booking by phone'], ctas: ['Book the Studio', 'See Spaces'] },
  { name: 'Music Venue', heads: ['Live Music Every Night', 'Bands You Will Brag About', 'Intimate Room, Huge Sound', 'Doors Open At Seven'], subs: ['Early shows on Sundays', 'Local openers every week'], ctas: ['See Lineup', 'Book Tickets'] },
  { name: 'Halloween', heads: HALLOWEEN_HEADS, subs: HALLOWEEN_SUBS, ctas: HALLOWEEN_CTAS },
  { name: 'Diwali Celebration', heads: ['Festival of Lights', 'An Evening of Light', 'Glow With Us This Diwali', 'Sweets, Lamps and Song'], subs: ['Rangoli, diyas and a shared table at dusk', 'Family gathering, all welcome after seven'], ctas: ['Add Celebration Details', 'See the Programme'] },
  { name: 'Eid Gathering', heads: ['Eid Mubarak', 'A Table Under the Crescent', 'Celebrate With Us', 'Sweets After Sunset'], subs: ['Family, friends and a long shared table', 'Doors open after evening prayer'], ctas: ['Add Celebration Details', 'Reserve a Place'] },
  { name: 'Holi Festival', heads: ['Throw Colour, Share Joy', 'Colour Runs All Day', 'Spring Starts Here', 'Powder, Music, Street Food'], subs: ['Music, powder and street food from noon', 'White clothes encouraged, towels provided'], ctas: ['Get Festival Passes', 'Add Event Details'] },
  { name: 'Lunar New Year Market', heads: ['Welcome the New Year', 'Blossom and Lantern Night', 'Red Envelopes, Warm Wishes', 'Spring Market Weekend'], subs: ['Lanterns, tea stalls and blossom walks', 'Market opens at ten, parade at noon'], ctas: ['Add Market Details', 'See Stall List'] },
  { name: 'Day of the Dead', heads: ['Noche de los Muertos', 'Marigolds and Memory', 'A Night to Remember', 'Altars, Music, Procession'], subs: ['Procession, altars and marigold light', 'Community altar open to all families'], ctas: ['Add Procession Details', 'See the Route'] },
  { name: 'Oktoberfest', heads: ['Steins and Song', 'Two Weeks, One Long Table', 'Prost to the Season', 'Brezel, Brass and Bier'], subs: ['Two days, four brews and a brass band', 'Long tables, shared benches, no bookings'], ctas: ['Book a Table', 'See the Programme'] },
  { name: 'Thanksgiving Market', heads: ['The Long Table', 'Grateful Together', 'Pie Social Sunday', 'Harvest Supper'], subs: ['Roast, root vegetables and orchard cider', 'Potluck supper and live acoustic set'], ctas: ['Add Dinner Details', 'Bring a Dish'] },
  { name: 'Christmas Market', heads: ['The Winter Market', 'Mulled Wine and Late Nights', 'Shop Small This December', 'Twelve Days of Making'], subs: ['Thoughtful finds for the season ahead', 'Sixty makers, one heated hall'], ctas: ['Add Market Details', 'See Opening Times'] },
  { name: 'Valentine Dinner', heads: ['Keep It Close', 'Dinner for Two', 'Say It With a Table', 'Candlelight and Four Courses'], subs: ['A four-course dinner for two, candlelit', 'Limited tables, book ahead for the window seats'], ctas: ['Book for Two', 'See the Menu'] },
  { name: 'Easter Fair', heads: ['The Great Egg Hunt', 'Basket Blessing', 'Spring Fair Weekend', 'Two Hundred Eggs Hidden'], subs: ['Two hundred eggs hidden across the orchard', 'Egg hunt at ten, brunch on the terrace'], ctas: ['Book a Hunt Time', 'Reserve Brunch'] },
  { name: 'Pride Festival', heads: ['Here in Full Colour', 'Together We Can Do More', 'All Welcome, All Weekend', 'March With Us'], subs: ['A welcoming day of makers, music and community', 'Step-off at noon, fair until eight'], ctas: ['Add Your Details', 'See the Line-up'] },
  { name: 'New Year Party', heads: ['Countdown at Midnight', 'Last Table of the Year', 'Bubbles and Brass', 'Start the Year Loud'], subs: ['Live band, late kitchen and a midnight toast', 'Doors at eight, toast at midnight'], ctas: ['Get Tickets', 'Reserve a Table'] },
  { name: 'Summer Festival', heads: ['Salt and Sunset', 'Long Days, Late Sets', 'Summer Series Starts', 'Sun, Sand and Stages'], subs: ['Beach volleyball, tacos and a DJ at six', 'Free entry before noon, all ages until six'], ctas: ['Get Day Passes', 'See the Schedule'] },
  { name: 'Autumn Market', heads: ['Pressed and Picked', 'Orchard Weekend', 'Cider, Pies and Wool', 'Harvest Starts Here'], subs: ['Cider pressing, orchard tours, pie stall', 'Sixty stalls under the old barn'], ctas: ['Plan Your Visit', 'See Stall List'] }
];
export const FONT_PAIRINGS: { headline: string; body: string }[] = [
  { headline: 'Playfair Display', body: 'Inter' }, { headline: 'Montserrat', body: 'Inter' },
  { headline: 'Bebas Neue', body: 'Barlow' }, { headline: 'Fraunces', body: 'Lato' },
  { headline: 'DM Serif Display', body: 'DM Sans' }, { headline: 'Abril Fatface', body: 'Montserrat' },
  { headline: 'Cormorant Garamond', body: 'Jost' }, { headline: 'Alfa Slab One', body: 'Archivo' },
  { headline: 'Oswald', body: 'Source Sans 3' }, { headline: 'Libre Baskerville', body: 'Libre Franklin' },
  { headline: 'Caveat', body: 'Inter' }, { headline: 'Pacifico', body: 'Rubik' },
  { headline: 'Dancing Script', body: 'Quicksand' }, { headline: 'Merriweather', body: 'Open Sans' },
  { headline: 'Lora', body: 'Karla' }, { headline: 'Cinzel', body: 'Jost' },
  { headline: 'Bodoni Moda', body: 'Inter' }, { headline: 'Italiana', body: 'Montserrat' },
  { headline: 'Poppins', body: 'Inter' }, { headline: 'Anton', body: 'Barlow' },
  { headline: 'Archivo Black', body: 'Archivo' }, { headline: 'Great Vibes', body: 'Montserrat' },
  { headline: 'Righteous', body: 'Baloo 2' }, { headline: 'Lobster', body: 'Nunito' },
  { headline: 'Space Grotesk', body: 'Inter' }, { headline: 'Sora', body: 'Inter' },
  { headline: 'Bungee', body: 'Nunito' }, { headline: 'Titan One', body: 'Baloo 2' },
  { headline: 'Permanent Marker', body: 'Inter' }, { headline: 'Special Elite', body: 'IBM Plex Serif' },
  { headline: 'Rokkitt', body: 'Source Sans 3' }, { headline: 'Zilla Slab', body: 'Work Sans' },
  { headline: 'Bitter', body: 'Karla' }, { headline: 'Crimson Text', body: 'Jost' },
  { headline: 'EB Garamond', body: 'Mulish' }, { headline: 'Vollkorn', body: 'Lato' },
  { headline: 'Saira Condensed', body: 'Barlow' }, { headline: 'Khand', body: 'Barlow' },
  { headline: 'Yanone Kaffeesatz', body: 'Fira Sans' }, { headline: 'Alex Brush', body: 'Montserrat' },
  { headline: 'Allura', body: 'Jost' }, { headline: 'Sacramento', body: 'Quicksand' },
];
export interface TemplateSpec { index: number; kind: TemplateKind; w: number; h: number; paletteIndex: number; layout: string; industry: string; title: string; subtitle: string; cta: string; motifId: string; headlineFont: string; bodyFont: string }
/* ---------------- Industry-aware template generation ----------------
   Kinds, layouts, illustrations, palettes and copy are constrained by the
   industry so a fishing charter never gets a costume-contest poster. */

const GENERIC_LAYOUTS = ['Centered', 'Split', 'Editorial', 'Badge', 'Frame', 'Arch', 'Pattern', 'Banner', 'Story', 'Ledger', 'Minimal', 'Collage', 'Two Column', 'Rail'] as const;

type KindGroup = 'print' | 'social' | 'event' | 'commerce' | 'merch' | 'banner';

const KIND_GROUPS: Record<KindGroup, TemplateKind[]> = {
  print: ['Poster', 'Flyer', 'Magazine Cover', 'Newspaper Front', 'Comic Cover', 'Cover', 'Letterhead', 'Menu', 'Menu Board', 'Window Poster', 'Rollup Banner', 'Notebook Cover', 'Invitation'],
  social: ['Social', 'Story', 'Thumbnail', 'App Screenshot', 'Stream Overlay', 'Zoom Background', 'Wallpaper', 'Desktop Wallpaper', 'YouTube Banner', 'Presentation'],
  event: ['Invitation', 'Ticket', 'Coupon', 'Certificate', 'Card', 'Greeting Card', 'Postcard', 'Price Tag', 'Gift Tag', 'Gift Card', 'Label'],
  commerce: ['Business Card', 'Label', 'Shopping Bag', 'Tote Bag', 'Mug Wrap', 'Phone Case', 'Car Decal', 'Window Decal', 'Vinyl Sleeve', 'Product Box', 'Puzzle Box', 'Board Game Box', 'Water Bottle Label', 'Gift Card', 'Postcard'],
  merch: ['T Shirt', 'Wrapping Paper', 'Fabric Pattern', 'Logo'],
  banner: ['Banner', 'Email Header', 'Hanging Sign'],
};

const GROUP_RULES: { tokens: string[]; groups: KindGroup[] }[] = [
  { tokens: ['music', 'festival', 'venue', 'band', 'dj', 'club', 'theater', 'cinema', 'comedy', 'arcade', 'game', 'vr'], groups: ['print', 'social', 'event', 'merch', 'banner'] },
  { tokens: ['wedding', 'bridal', 'venue', 'ceremony', 'event', 'planning', 'conference', 'catering'], groups: ['print', 'event', 'social', 'banner'] },
  { tokens: ['restaurant', 'cafe', 'coffee', 'bakery', 'patisserie', 'bar', 'brewery', 'winery', 'tea', 'juice', 'dessert', 'chocolate', 'pizza', 'burger', 'sushi', 'food', 'market', 'distillery'], groups: ['print', 'social', 'event', 'commerce', 'banner'] },
  { tokens: ['shop', 'store', 'boutique', 'fashion', 'jewel', 'gift', 'florist', 'pet store', 'bookstore', 'record', 'comic', 'thrift', 'ecommerce', 'toy', 'beauty', 'salon', 'barber', 'nail'], groups: ['social', 'print', 'commerce', 'event', 'banner'] },
  { tokens: ['fitness', 'yoga', 'gym', 'pilates', 'spa', 'wellness', 'dance', 'martial', 'swim', 'climb', 'sport', 'club'], groups: ['social', 'print', 'event', 'merch', 'banner'] },
  { tokens: ['finance', 'legal', 'insurance', 'consulting', 'real estate', 'mortgage', 'it support', 'web design', 'marketing', 'logistics', 'accounting', 'storage', 'moving', 'plumbing', 'construction', 'automotive', 'cleaning'], groups: ['social', 'banner', 'print', 'event'] },
  { tokens: ['gallery', 'studio', 'photo', 'film', 'art', 'design', 'tattoo', 'pottery', 'craft', 'print', 'calligraphy'], groups: ['print', 'social', 'event', 'merch', 'banner'] },
  { tokens: ['charity', 'community', 'school', 'education', 'academy', 'tutor', 'museum', 'zoo', 'garden', 'planetarium'], groups: ['print', 'social', 'event', 'merch', 'banner'] },
];

function kindGroupsFor(industry: string): TemplateKind[] {
  const haystack = industry.toLowerCase();
  const groups = GROUP_RULES.find((rule) => rule.tokens.some((token) => haystack.includes(token)))?.groups
    ?? (['print', 'social', 'event', 'commerce', 'merch', 'banner'] as KindGroup[]);
  const kinds = [...new Set(groups.flatMap((group) => KIND_GROUPS[group]))];
  return kinds.filter((kind) => !HALLOWEEN_KINDS.includes(kind as typeof HALLOWEEN_KINDS[number]));
}

const LAYOUTS_FOR_GROUP: Record<KindGroup, string[]> = {
  print: ['Centered', 'Frame', 'Editorial', 'Split', 'Arch', 'Pattern', 'Minimal', 'Ledger'],
  social: ['Centered', 'Story', 'Split', 'Badge', 'Editorial', 'Pattern'],
  event: ['Centered', 'Frame', 'Arch', 'Badge', 'Split', 'Minimal'],
  commerce: ['Split', 'Editorial', 'Centered', 'Minimal', 'Badge'],
  merch: ['Pattern', 'Centered', 'Badge'],
  banner: ['Banner', 'Split', 'Editorial', 'Centered'],
};

function groupForKind(kind: TemplateKind): KindGroup {
  for (const group of Object.keys(KIND_GROUPS) as KindGroup[]) {
    if (KIND_GROUPS[group].includes(kind)) return group;
  }
  return 'print';
}

const KINDS_FOR_INDUSTRY = new Map<string, TemplateKind[]>();
function kindsForIndustry(name: string): TemplateKind[] {
  const cached = KINDS_FOR_INDUSTRY.get(name);
  if (cached) return cached;
  const kinds = kindGroupsFor(name);
  KINDS_FOR_INDUSTRY.set(name, kinds);
  return kinds;
}

/** Approximate size of the design space this generator can express. */
export const TEMPLATE_COUNT = (() => {
  let total = 0;
  for (const industry of INDUSTRIES) {
    const copyCombos = industry.heads.length * industry.subs.length * industry.ctas.length;
    const kinds = kindsForIndustry(industry.name).length;
    const layouts = Object.values(LAYOUTS_FOR_GROUP).reduce((sum, list) => sum + list.length, 0) / 6;
    total += copyCombos * kinds * Math.max(1, Math.round(layouts)) * PALETTE_COUNT * FONT_PAIRINGS.length;
  }
  return total * MOTIFS.length;
})();

export function getTemplate(index: number): TemplateSpec {
  const i = ((index % TEMPLATE_COUNT) + TEMPLATE_COUNT) % TEMPLATE_COUNT;
  const rng = rngFor(`tpl-${i}`);
  const industry = pick(rng, INDUSTRIES);
  const isHalloween = industry.name === 'Halloween';
  const kinds = isHalloween ? (HALLOWEEN_KINDS as unknown as TemplateKind[]) : kindsForIndustry(industry.name);
  const kind = kinds[Math.floor(rng() * kinds.length)] ?? 'Poster';
  const size = TEMPLATE_KINDS[kind];
  const layouts = isHalloween ? (HALLOWEEN_LAYOUT_NAMES as unknown as string[]) : (LAYOUTS_FOR_GROUP[groupForKind(kind)] ?? GENERIC_LAYOUTS);
  const pair = isHalloween ? pick(rng, HALLOWEEN_FONT_PAIRINGS) : pick(rng, FONT_PAIRINGS);
  const pool = motifPool(industry.name, isHalloween, MOTIFS.map((m) => m.id));
  return {
    index: i, kind, w: size.w, h: size.h,
    paletteIndex: isHalloween ? 64 + Math.floor(rng() * HALLOWEEN_PALETTE_COUNT) : Math.floor(rng() * PALETTE_COUNT),
    layout: layouts[Math.floor(rng() * layouts.length)] ?? 'Centered',
    industry: industry.name,
    title: pick(rng, industry.heads), subtitle: pick(rng, industry.subs), cta: pick(rng, industry.ctas),
    motifId: pool.length ? pool[Math.floor(rng() * pool.length)] : MOTIFS[0].id,
    headlineFont: pair.headline, bodyFont: pair.body,
  };
}
/** Dedicated Halloween template space: every axis is Halloween-specific. */
export function getHalloweenTemplate(index: number): TemplateSpec {
  const i = ((index % HALLOWEEN_TEMPLATE_COUNT) + HALLOWEEN_TEMPLATE_COUNT) % HALLOWEEN_TEMPLATE_COUNT;
  const rng = rngFor(`htpl-${i}`);
  const kind = pick(rng, HALLOWEEN_KINDS) as TemplateKind;
  const size = TEMPLATE_KINDS[kind];
  const pair = pick(rng, HALLOWEEN_FONT_PAIRINGS);
  return {
    index: i, kind, w: size.w, h: size.h,
    paletteIndex: 64 + Math.floor(rng() * HALLOWEEN_PALETTE_COUNT),
    layout: pick(rng, HALLOWEEN_LAYOUT_NAMES),
    industry: 'Halloween',
    title: pick(rng, HALLOWEEN_HEADS), subtitle: pick(rng, HALLOWEEN_SUBS), cta: pick(rng, HALLOWEEN_CTAS),
    motifId: pick(rng, HALLOWEEN_MOTIF_POOL),
    headlineFont: pair.headline, bodyFont: pair.body,
  };
}
const TEMPLATE_SEARCH_SAMPLE_SIZE = 24000;
const templateSearchPools = new Map<'general' | 'halloween', TemplateSpec[]>();
const templateSearchResults = new Map<string, TemplateSpec[]>();
function templateTokens(value: string): string[] {
  return value.replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
}
function templateSearchPool(scope: 'general' | 'halloween'): TemplateSpec[] {
  const cached = templateSearchPools.get(scope);
  if (cached) return cached;
  const pool = scope === 'halloween'
    ? Array.from({ length: TEMPLATE_SEARCH_SAMPLE_SIZE }, (_, index) => getHalloweenTemplate(index))
    : (() => {
      const step = Math.max(1, Math.floor(TEMPLATE_COUNT / TEMPLATE_SEARCH_SAMPLE_SIZE));
      return Array.from({ length: TEMPLATE_SEARCH_SAMPLE_SIZE }, (_, index) => getTemplate(index * step));
    })();
  templateSearchPools.set(scope, pool);
  return pool;
}
function rankTemplateResults(query: string, kind: string): TemplateSpec[] {
  const tokens = templateTokens(query);
  const scope = tokens.includes('halloween') || tokens.includes('spooky') ? 'halloween' : 'general';
  const cacheKey = `${scope}|${kind}|${tokens.join(' ')}`;
  const cached = templateSearchResults.get(cacheKey);
  if (cached) return cached;
  const candidates: { spec: TemplateSpec; score: number; index: number }[] = [];
  for (const spec of templateSearchPool(scope)) {
    if (kind !== 'All' && spec.kind !== kind) continue;
    const fields = [
      templateTokens(`${spec.title} ${spec.subtitle} ${spec.industry}`),
      templateTokens(spec.kind),
      templateTokens(MOTIF_LABELS[spec.motifId] || spec.motifId),
      templateTokens(spec.layout),
      templateTokens(`${spec.headlineFont} ${spec.bodyFont}`),
    ];
    let score = 0;
    let matched = true;
    for (const token of tokens) {
      const fieldIndex = fields.findIndex((field) => field.some((word) => word === token || (token.length >= 3 && word.startsWith(token))));
      if (fieldIndex < 0) { matched = false; break; }
      score += fieldIndex === 0 ? 12 : fieldIndex === 1 ? 6 : fieldIndex === 2 ? 4 : fieldIndex === 3 ? 2 : 1;
      if (fields[fieldIndex].includes(token)) score += 1;
    }
    if (!matched) continue;
    const phrase = tokens.join(' ');
    if (phrase && templateTokens(`${spec.title} ${spec.subtitle} ${spec.industry}`).join(' ').includes(phrase)) score += 10;
    candidates.push({ spec, score, index: spec.index });
  }
  const ranked = candidates.sort((a, b) => b.score - a.score || a.index - b.index).map((item) => item.spec);
  templateSearchResults.set(cacheKey, ranked);
  if (templateSearchResults.size > 16) templateSearchResults.delete(templateSearchResults.keys().next().value!);
  return ranked;
}
export function searchTemplates(query: string, kind: string, offset: number, limit: number): TemplateSpec[] {
  // Unfiltered browse is direct and lazy; filtered results are exact token matches,
  // relevance-ranked within a fixed, deterministic 24k candidate search index.
  const tokens = templateTokens(query);
  if (!tokens.length && kind === 'All') return Array.from({ length: limit }, (_, index) => getTemplate(offset + index));
  if (!tokens.length) {
    const ranked = rankTemplateResults('', kind);
    return ranked.slice(offset, offset + limit);
  }
  const ranked = rankTemplateResults(query, kind);
  return ranked.slice(offset, offset + limit);
}
export function hasMoreTemplateResults(query: string, kind: string, loaded: number): boolean {
  const tokens = templateTokens(query);
  if (!tokens.length && kind === 'All') return loaded < TEMPLATE_COUNT;
  return rankTemplateResults(query, kind).length > loaded;
}
export const SYSTEM_FONTS = [
  'Arial', 'Arial Black', 'Bahnschrift', 'Calibri', 'Cambria', 'Candara', 'Century Gothic',
  'Comic Sans MS', 'Consolas', 'Constantia', 'Corbel', 'Courier New', 'Franklin Gothic Medium',
  'Gabriola', 'Georgia', 'Impact', 'Lucida Console', 'Lucida Handwriting', 'Palatino Linotype',
  'Rockwell', 'Segoe Print', 'Segoe UI', 'Sitka Text', 'Tahoma', 'Times New Roman',
  'Trebuchet MS', 'Verdana',
] as const;
export const GOOGLE_FONTS = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Poppins', 'Playfair Display', 'Merriweather',
  'Lora', 'Oswald', 'Raleway', 'Nunito', 'Work Sans', 'DM Sans', 'Space Grotesk', 'Bebas Neue',
  'Archivo', 'Manrope', 'Sora', 'Outfit', 'Caveat', 'Pacifico', 'Dancing Script', 'Fraunces',
  'Libre Baskerville', 'Rubik', 'Karla', 'Mulish', 'Josefin Sans', 'Bricolage Grotesque',
  'Abril Fatface', 'Alfa Slab One', 'Anton', 'Baloo 2', 'Barlow', 'Bitter', 'Bungee', 'Cabin',
  'Chivo', 'Comfortaa', 'Cormorant Garamond', 'Crimson Text', 'EB Garamond', 'Exo 2', 'Fira Sans',
  'Gabarito', 'Heebo', 'IBM Plex Sans', 'IBM Plex Serif', 'Inconsolata', 'Jost', 'Kanit',
  'Libre Franklin', 'Lobster', 'M PLUS Rounded 1c', 'Noto Sans', 'Nunito Sans', 'Overpass',
  'PT Sans', 'PT Serif', 'Permanent Marker', 'Prompt', 'Quicksand', 'Righteous', 'Roboto Slab',
  'Rokkitt', 'Sacramento', 'Satisfy', 'Shadows Into Light', 'Signika', 'Source Sans 3',
  'Source Serif 4', 'Special Elite', 'Teko', 'Titan One', 'Ubuntu', 'Urbanist', 'Varela Round',
  'Vollkorn', 'Yanone Kaffeesatz', 'Zilla Slab',
  'DM Serif Display', 'Cinzel', 'Great Vibes', 'Archivo Black', 'Bodoni Moda', 'Italiana',
  'Marcellus', 'Cormorant SC', 'IBM Plex Mono', 'JetBrains Mono', 'Alex Brush', 'Allura',
  'Khand', 'Saira Condensed',
  'Creepster', 'Nosifer', 'Eater', 'Butcherman', 'Frijole', 'Ribeye',
  // Second wave: contemporary sans and grotesques
  'Figtree', 'Onest', 'Instrument Sans', 'Plus Jakarta Sans', 'Albert Sans', 'Schibsted Grotesk',
  'Epilogue', 'Red Hat Display', 'Be Vietnam Pro', 'Commissioner', 'Familjen Grotesk',
  'Hanken Grotesk', 'Kumbh Sans', 'Spline Sans', 'Asap', 'Assistant', 'Barlow Condensed',
  'Public Sans', 'Rethink Sans', 'Wix Madefor Display', 'Geologica', 'Gantari', 'Anybody',
  'Anek Latin',
  // Editorial serifs
  'Newsreader', 'Spectral', 'Literata', 'Petrona', 'Gelasio', 'Yeseva One', 'Playfair Display SC',
  'Prata', 'DM Serif Text', 'Instrument Serif', 'Cormorant Infant', 'Eczar', 'Marcellus SC',
  'Gilda Display', 'Crimson Pro', 'Libre Caslon Text', 'Frank Ruhl Libre', 'Faustina',
  'Source Serif Pro',
  // Display and poster faces
  'Monoton', 'Audiowide', 'Orbitron', 'Russo One', 'Zen Dots', 'Black Ops One', 'Passion One',
  'Bowlby One', 'Syne', 'Unbounded', 'Bungee Spice', 'Climate Crisis', 'Rubik Mono One',
  'Rubik Glitch', 'Tilt Neon', 'Stalinist One',
  // Script and handwriting
  'Parisienne', 'Tangerine', 'Pinyon Script', 'Kaushan Script', 'Yellowtail', 'Courgette', 'Cookie',
  'Marck Script', 'Homemade Apple', 'Indie Flower', 'Patrick Hand', 'Architects Daughter',
  'Gloria Hallelujah', 'Nothing You Could Do', 'La Belle Aurore', 'Amatic SC',
  // Monospaced
  'Space Mono', 'Fira Code', 'Source Code Pro', 'Courier Prime', 'DM Mono', 'Martian Mono',
  'Roboto Mono', 'Ubuntu Mono', 'Anonymous Pro', 'Cousine',
] as const;
export type FontCategory = 'Sans' | 'Serif' | 'Display' | 'Script' | 'Mono';
const SCRIPT_FONTS = new Set([
  'Caveat', 'Pacifico', 'Dancing Script', 'Lobster', 'Sacramento', 'Satisfy', 'Shadows Into Light',
  'Great Vibes', 'Alex Brush', 'Allura', 'Parisienne', 'Tangerine', 'Pinyon Script', 'Kaushan Script',
  'Yellowtail', 'Courgette', 'Cookie', 'Marck Script', 'Homemade Apple', 'Indie Flower',
  'Patrick Hand', 'Architects Daughter', 'Gloria Hallelujah', 'Nothing You Could Do',
  'La Belle Aurore', 'Amatic SC', 'Comfortaa',
]);
const MONO_FONTS = new Set([
  'Inconsolata', 'IBM Plex Mono', 'JetBrains Mono', 'Space Mono', 'Fira Code', 'Source Code Pro',
  'Courier Prime', 'DM Mono', 'Martian Mono', 'Roboto Mono', 'Ubuntu Mono', 'Anonymous Pro',
  'Cousine', 'Consolas', 'Courier New', 'Lucida Console',
]);
const DISPLAY_FONTS = new Set([
  'Bebas Neue', 'Abril Fatface', 'Alfa Slab One', 'Anton', 'Bungee', 'Righteous', 'Titan One',
  'Archivo Black', 'Permanent Marker', 'Special Elite', 'Creepster', 'Nosifer', 'Eater',
  'Butcherman', 'Frijole', 'Ribeye', 'Italiana', 'Monoton', 'Audiowide', 'Orbitron', 'Russo One',
  'Zen Dots', 'Black Ops One', 'Passion One', 'Bowlby One', 'Syne', 'Unbounded', 'Bungee Spice',
  'Climate Crisis', 'Rubik Mono One', 'Rubik Glitch', 'Tilt Neon', 'Stalinist One', 'Khand',
  'Saira Condensed', 'Barlow Condensed', 'Oswald', 'Teko', 'Yanone Kaffeesatz',
]);
const SERIF_FONTS = new Set([
  'Playfair Display', 'Merriweather', 'Lora', 'Libre Baskerville', 'Fraunces', 'Bitter',
  'Cormorant Garamond', 'Crimson Text', 'EB Garamond', 'IBM Plex Serif', 'PT Serif', 'Roboto Slab',
  'Rokkitt', 'Source Serif 4', 'Vollkorn', 'Zilla Slab', 'DM Serif Display', 'Cinzel', 'Bodoni Moda',
  'Marcellus', 'Cormorant SC', 'Newsreader', 'Spectral', 'Literata', 'Petrona', 'Gelasio',
  'Yeseva One', 'Playfair Display SC', 'Prata', 'DM Serif Text', 'Instrument Serif',
  'Cormorant Infant', 'Eczar', 'Marcellus SC', 'Gilda Display', 'Crimson Pro', 'Libre Caslon Text',
  'Frank Ruhl Libre', 'Faustina', 'Source Serif Pro', 'Georgia', 'Times New Roman', 'Cambria',
  'Constantia', 'Palatino Linotype', 'Sitka Text',
]);
export function fontCategory(family: string): FontCategory {
  if (SCRIPT_FONTS.has(family)) return 'Script';
  if (MONO_FONTS.has(family)) return 'Mono';
  if (DISPLAY_FONTS.has(family)) return 'Display';
  if (SERIF_FONTS.has(family)) return 'Serif';
  return 'Sans';
}
export const FONT_CATEGORIES: FontCategory[] = ['Sans', 'Serif', 'Display', 'Script', 'Mono'];
export const FONTS = [...SYSTEM_FONTS, ...GOOGLE_FONTS] as const;
const SYSTEM_FONT_SET = new Set<string>(SYSTEM_FONTS);
const requestedFonts = new Map<string, 'pending' | 'ok' | 'basic'>();

/**
 * Load one Google family on demand. The weight request is optimistic (400/700);
 * families that only ship a single weight answer with a 400, so we retry once
 * without an axis instead of leaving the row in a fallback face.
 */
export function ensureFontLoaded(family: string): void {
  if (SYSTEM_FONT_SET.has(family) || requestedFonts.has(family)) return;
  if (typeof document === 'undefined') return;
  requestedFonts.set(family, 'pending');
  const fam = family.trim().replace(/ /g, '+');
  const base = `https://fonts.googleapis.com/css2?family=${fam}`;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `${base}:wght@400;700&display=swap`;
  link.dataset.fontFamily = family;
  const retry = () => {
    if (requestedFonts.get(family) !== 'pending') return;
    requestedFonts.set(family, 'basic');
    link.remove();
    const plain = document.createElement('link');
    plain.rel = 'stylesheet';
    plain.href = `${base}&display=swap`;
    plain.dataset.fontFamily = family;
    document.head.appendChild(plain);
  };
  link.addEventListener('error', retry);
  document.head.appendChild(link);
}
const groupRequested = new Set<string>();
/** Load every family in one category with a single stylesheet request. */
export function ensureFontGroupLoaded(category: FontCategory | 'All'): void {
  if (typeof document === 'undefined' || groupRequested.has(category)) return;
  groupRequested.add(category);
  const families = GOOGLE_FONTS.filter((family) => category === 'All' || fontCategory(family) === category);
  if (!families.length) return;
  const query = families.map((family) => `family=${family.trim().replace(/ /g, '+')}`).join('&');
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${query}&display=swap`;
  link.dataset.fontGroup = category;
  document.head.appendChild(link);
}
export function fontFamiliesIn(category: FontCategory | 'All'): string[] {
  return FONTS.filter((family) => category === 'All' || fontCategory(family) === category);
}
let previewsRequested = false;
/** Warm the families used by curated and generated templates only. */
export function preloadFontPreviews(): void {
  if (previewsRequested || typeof document === 'undefined') return;
  previewsRequested = true;
  for (const family of new Set(FONT_PAIRINGS.flatMap((pair) => [pair.headline, pair.body]))) ensureFontLoaded(family);
}
export const EMPTY_DESIGN = { w: 1080, h: 1080 };
