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

`src/lib/vectorTemplates.ts` builds 424 assets across eight families: emblems, monograms, seals,
patterns, frames, labels, ribbons and awards. Everything is drawn with explicit geometry
(rings, arcs, typographic bands, crafted motifs) and eight ink palettes, so nothing is randomised
and every asset is identical in the card, the dialog and the editor. `vectorSvg(id)` caches the
markup; assets are inserted as editable SVG groups.

Frames are 1200 × 1600, everything else 1200 × 1200.

## Icon library

`src/lib/iconSet.ts` holds 76 icons on a 24 unit grid, one stroke weight (1.7), a 20 unit live area and
round caps and joins. They are grouped into interface, commerce, food, nature, travel, media, tech,
social and weather, and render from 22px to 26px in the app.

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

## Copy rules

The interface avoids paragraphs: labels, counts and one headline carry the page. No dashes
of any kind are used in interface text, including template titles and export labels.

## Verification

`npx tsc --noEmit`, `npm run build`, `npm run test:library`, `node scripts/.tmp/e2e3.mjs`,
`node scripts/.tmp/e2e4.mjs`.
