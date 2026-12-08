# Vector library

796 pieces across twelve families, all generated from code. Nothing is traced,
sampled or imported: every asset is a deterministic SVG built from geometry and
type, which is why the same file renders identically in a library card, a hero
collage, the preview dialog and the editor after it is placed.

| Family | Pieces | What it is |
| --- | --- | --- |
| Emblems | 192 | circular badges: 24 motifs on 8 inks, ring and accent details |
| Monograms | 80 | 20 abstract marks on 4 inks, with a wordmark and rule beneath |
| Seals | 16 | certificate and certified stamp compositions |
| Ornaments | 64 | dividers, keylines, deco fan, corner rules, bracket, fern, sunburst, bead garland |
| Patterns | 120 | 15 seamless tiles: deco fans, herringbone, terrazzo, honeycomb, gingham, scales and more |
| Frames | 64 | 8 page borders at 1200 × 1600, including corner block, beaded and pinstripe |
| Labels | 40 | hang tag, apothecary, jar, price and swing tag |
| Ribbons | 32 | folded banner, scroll, bunting, rosette |
| Awards | 32 | rosette, medal, crest, certificate seal |
| Badges | 40 | shield, hexagon, arch, pennant and ticket with editable type |
| Arrows | 64 | block, chevron, curved, circle, split, double, tail and lozenge arrows |
| Alphabet | 52 | A to Z lettermark badges in a ring style and a tile style |

## Inks

Every family draws with the same eight palettes, so a set assembled from
different families still looks art directed.

| Name | Background | Ink | Accent |
| --- | --- | --- | --- |
| Noir | `#12141a` | `#f4f1ea` | `#c9a227` |
| Ivory | `#f6f1e7` | `#241f1a` | `#b08968` |
| Forest | `#17332c` | `#f0ead9` | `#c8b78c` |
| Clay | `#f5e6d8` | `#3f261c` | `#b4562f` |
| Midnight | `#111c33` | `#eef2f8` | `#8fb2e0` |
| Rose | `#fbeff1` | `#3a1f2a` | `#bd6f88` |
| Slate | `#eef1f5` | `#1b2430` | `#4b6a88` |
| Bone | `#fbfaf7` | `#191919` | `#191919` |

## Where the code lives

| File | Owns |
| --- | --- |
| `src/lib/vector/kit.ts` | palettes, glyph metrics, arc text, rules, stars, leaf and petal primitives, family keywords |
| `src/lib/vectorTemplates.ts` | the catalogue and the 472 core assets: emblem, seal, monogram, pattern, frame, label, ribbon and award builders |
| `src/lib/vector/ornaments.ts` | ornament pack |
| `src/lib/vector/patterns.ts` | second seamless pattern pack |
| `src/lib/vector/letters.ts` | lettermark alphabet |
| `src/lib/vector/motifs.ts` | wine, music, cycling, press, workshop and aero emblem motifs |
| `src/lib/vector/marks.ts` | abstract monogram marks |
| `src/lib/vector/badges.ts` | badge pack |
| `src/lib/vector/borders.ts` | second page border pack |
| `src/lib/vector/arrows.ts` | arrow set |
| `src/lib/iconSet.ts` + `src/lib/iconExtra.ts` | 107 stroke icons on a 24 unit grid |

Each pack exports an array of `VectorRecipe`:

```ts
export interface VectorRecipe {
  id: string;
  title: string;
  family: VectorFamily;
  w: number;
  h: number;
  render: () => string;
}
```

`vectorTemplates.ts` spreads those arrays into one catalogue, sorts it family
first and then palette, and exposes `VECTOR_TEMPLATES`, `VECTOR_FAMILIES`,
`vectorSvg(id)`, `vectorById(id)` and `VECTOR_COUNT`. The SVG cache holds the
whole library, so reopening a family never re-renders it.

## Adding a pack

1. Create a module under `src/lib/vector/` that imports `PALETTES`, the geometry
   helpers and the `VectorRecipe` type from `./kit`.
2. Return one recipe per palette, with an id of the form
   `v-<family>-<kind>-<palette>`. The trailing palette token is what the browse
   order and the palette index rely on.
3. Spread the array into `RECIPES` in `vectorTemplates.ts` and add the family to
   `FAMILY_ORDER` if it is new.
4. Give the family a synonym line in `FAMILY_KEYWORDS` so search finds it by use
   case, not just by name.
5. Render a sheet and look at it before committing. Full size, not a thumbnail.

## Rules

- Square canvas 1200 × 1200 unless the asset is a page frame, which is 1200 × 1600.
- Two inks plus the background. A family that needs a third colour is a new family.
- Type is real `<text>` in Inter or Georgia, never outlined, so the buyer can edit it.
- No dashes in titles, labels or in-app copy.
- Every generator returns a complete document: a missing `</svg>` produces a
  file that looks right on screen and fails in every other tool.

## Verification

```
npm run test:library
```

Parses all 796 assets as SVG, then asserts: unique ids and titles, every family
populated, no dashes in titles or icon labels, a `viewBox` on every asset, no
`script`, `foreignObject` or inline handler, and synonym coverage for search.
It also keeps the authored element and template suites green.

For visual checks the workflow is `@resvg/resvg-js`: rasterise a family at full
size, look at the sheet, fix the geometry, look again. resvg does not inherit
CSS, so QC scripts must embed the full `<svg>` string.
