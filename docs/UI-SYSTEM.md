# Vekly UI system

One primary colour, one neutral canvas, one type scale. The layout language takes cues from
Canva's design system (spacing rhythm, weight contrast, card behaviour) while the mark, palette,
libraries and copy are Vekly's own.

## Brand mark

`VeklyMark` in `src/App.tsx`: a single ring containing a geometric **V**, drawn on a 64 unit grid.

- Ring: `stroke-width 4.6`, radius 29.
- V: one polyline `M19.4 20.6 29.6 44.2a2.6 2.6 0 0 0 4.8 0L44.6 20.6`, `stroke-width 6.6`, round joins.
- Accent dot at `45.8, 15.2` is drawn at 30px and above, and dropped below that so the mark
  stays crisp at tab and favicon sizes.

The favicon is the same V on a solid brand tile, which survives 16px rendering. `theme-color` is
the brand colour. `BrandLock` pairs mark and wordmark everywhere.

## Colour

| Token | Value | Use |
| --- | --- | --- |
| `--brand` | `#6c2bd9` | every primary action, active state and the mark |
| `--brand-hover` | `#5a20bc` | hover on primary |
| `--brand-soft` | `rgba(108,43,217,.07)` | selected chips, hovered tiles |
| `--ink` | `#0e1318` | headings |
| `--ink-2` / `--muted` / `--faint` | `#3c4043` / `#5f6368` / `#9aa0a6` | body, secondary, tertiary |
| `--paper` / `--surface` / `--canvas` | `#ffffff` / `#f4f5f7` / `#eff1f4` | panels, bands, canvas |
| `--border` / `--border-strong` | `#e1e3e6` / `#c7cdd3` | hairlines, inputs |

There is no gradient in the interface. Hierarchy comes from weight and spacing, not from
additional hues.

## Shape and motion

Radii stay small: 8px controls, 12px cards, 16px sheets, pills only for chips. Motion is 180ms
`cubic-bezier(.4,0,.2,1)` for state changes and 200 to 260ms for lifts. Scrollbars are invisible
everywhere; scrolling itself is unchanged.

## Vector library

1,168 assets across sixteen families: emblems, monograms, seals, ornaments, patterns, frames, corners,
dividers, labels, ribbons, awards, badges, arrows, alphabet, numerals and wreaths. The catalogue lives in `src/lib/vectorTemplates.ts` and pulls
generator sets from dedicated modules so a new pack never touches the catalogue file:

| Module | Adds |
| --- | --- |
| `src/lib/vector/kit.ts` | palettes, text metrics, arc text, rules, stars, leaf and petal primitives |
| `src/lib/vector/ornaments.ts` | dividers, keylines, deco fan, corner rules, arch bracket, fern, sunburst, bead swag |
| `src/lib/vector/patterns.ts` | honeycomb, circle lattice, gingham, triangle tile, running bond, fish scale |
| `src/lib/vector/letters.ts` | A to Z lettermark badges in two optical styles |
| `src/lib/vector/motifs.ts` | wine, music, cycling, press, workshop and aero emblem motifs |
| `src/lib/vector/badges.ts` | shield, hexagon, arch, pennant and ticket badges |
| `src/lib/vector/borders.ts` | corner block, beaded and pinstripe page borders |
| `src/lib/vector/marks.ts` | arch, pin, triad, bloom, link, meridian, spark and page marks |
| `src/lib/vector/arrows.ts` | eight arrow silhouettes with generated heads |
| `src/lib/vector/wreaths.ts` | laurel, olive, oak, fern, ribbon, star, double and arch wreaths, leaf by leaf |

Everything is drawn with explicit geometry and eight ink palettes, so nothing is randomised and
every asset is identical in the card, the dialog, the hero collage and the editor. `vectorSvg(id)`
caches markup; assets are inserted as editable SVG groups and can be downloaded as standalone SVG
from the preview dialog. Browse order is family first, then palette, which keeps a grid row full of
different marks instead of eight recolours of the same one.

Frames are 1200 × 1600, everything else 1200 × 1200. `npm run test:library` parses every asset and
fails on a missing `viewBox`, malformed markup, active content or a dash in a title.

## Icon library

`src/lib/iconSet.ts` and `src/lib/iconExtra.ts` hold 107 icons on a 24 unit grid, one stroke weight
(1.7), a 20 unit live area and round caps and joins. They are grouped into interface, studio,
commerce, food, nature, travel, media, tech, social and weather, and render from 22px to 26px.
The second pack fills in studio controls, document actions and shopkeeping.

## Layout

| Width | Behaviour |
| --- | --- |
| ≥1240px | full nav, two column hero with the vector collage |
| ≤1120px | tighter hero |
| ≤960px | nav links hidden, single column hero, collage hidden, inline panel 288px |
| ≤760px | bottom tab bar, panel sheet with scrim, dialogs as bottom sheets |
| ≤520px | wrapped topbar, icon only page bar, zoom slider hidden |
| ≤380px | two column vector grid |
| landscape phones | reduced hero, no collage |

## Editing surfaces

Objects, not pictures. The layers panel lists every shape on the page with a
readable name, supports shift-click multi-select, Group and Ungroup, and shows a
group's children indented beneath it, so a grouping never hides the pieces
inside it; ungroup when a part needs its own edit. Double-clicking a name edits
it, so a rule can be called what it is before it reaches an exported layer.
Arrow keys nudge the selection by one pixel and Shift with an arrow nudges by
ten.

More options carries a geometry row (X, Y, W, H) in page units and an angle
field with quarter turn buttons for the corner workflow; groups, type and images
resize proportionally so a drawn mark never distorts, while plain shapes scale
freely. The properties panel edits the selection in place: fill, stroke, weight,
opacity, corner radius, typography and arrangement.

Selecting two or more objects adds an arrangement bar: align left, centre, right,
top, middle or bottom, plus distribute horizontally or vertically. Alignment uses
the selection's own bounding edges, and distribution equalises the gaps while
the outermost objects stay put. Dragging a single object snaps it to the page
edges, the page centres and the edges and centres of every other object within a
few pixels, and shows a hairline guide for each axis that caught. With the Grid
toggle on, the same 40px layout grid joins the snap targets. Guides live outside
the artwork: they never reach the layers panel, project files or an export.

Step and repeat in the context bar copies the selection across and down by whole
objects plus a gap, up to eight by eight. It works on one object or a whole
multi-selection, which is how one corner ornament becomes a border.

The Elements panel starts with an icon set, a Saved row, a row of eight page
frames, a row of eight corner ornaments and the shape tools, then the browsable
library. Save selection crops the current selection to its own bounds and keeps
it as a tile, in the browser between visits, so a composed rule, monogram or
masthead can be dropped back onto any page; each saved tile can be removed. Frames
drop in as border pieces only, without a backdrop; corners land at the top left
of the page ready to be duplicated and rotated into the other three. The library
can be paged or shuffled across millions of entries instead of resurfacing the
first page.

The export menu offers four quality presets (2K, 4K, 8K, 16K) and states the
resulting pixel size for the current page. Raster formats render at that size;
PNG keeps the page's transparency and JPEG composites onto the page colour, so a
selection-only JPEG is not black. SVG, PDF, AI and EPS scale their page box and
keep every object separate. A
"Selection only" switch limits any of those formats to what is selected, which is
how one ornament or one line of type is lifted out on its own; it stays disabled
until something is selected. SVG exports nest the objects inside named layers
(Background, Frame, Objects, Illustration, Type, then one layer per inserted
asset), so a design reopens in a vector editor with its structure intact rather
than as a single flattened picture. The menu carries no technical footnotes.

## Copy rules

The interface avoids paragraphs: labels, counts and one headline carry the page. No dashes
of any kind are used in interface text, including template titles and export labels.

## Verification

`npx tsc --noEmit`, `npm run build`, `npm run test:library`, `node scripts/.tmp/e2e3.mjs`,
`node scripts/.tmp/e2e4.mjs`, `npm run test:edit`. The last one applies a
template, proves the object count and naming, recolours one frame rule, groups
and ungroups from the layers panel, aligns and distributes a multi-selection,
drags an object onto a neighbour edge and checks the guide stays out of the
project file, nudges with the arrow keys, renames a layer, types an exact position, size and quarter turn, exports a JPEG and
confirms the page colour is restored, and reads the export quality and scope
controls.
