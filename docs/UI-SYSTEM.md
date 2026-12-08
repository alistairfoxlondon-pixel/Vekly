# Vekly UI system

The interface was rebuilt around a single, restrained design language: one brand gradient, a
neutral grey canvas, modest radii, and a typographic scale that does the work that borders used to do.
The layout language is inspired by Canva's design system (spacing, weight contrast, card behaviour)
but the palette, mark, home page and editor chrome are Vekly's own.

## Brand mark

`VeklyMark` (in `src/App.tsx`) is a 40×40 rounded tile filled with the brand gradient, carrying a
single white geometric **V** drawn as one stroked polyline (`M11.6 12.2 20 28.2l8.4-16`, 4.1 stroke,
round joins). The gradient id is derived from `useId()` so multiple marks on one page never collide. It renders at any size from 20px (favicon) to 44px (home header) because the geometry is
proportional. `index.html` ships the same geometry as an inline SVG data-URI favicon and
`apple-touch-icon`, with `theme-color` set to the gradient's violet end.

`BrandLock` pairs the mark with the wordmark and is used in the home header and the editor topbar.

## Tokens

| Token | Value | Use |
| --- | --- | --- |
| `--brand` | `#7d2ae8` | primary actions, focus rings |
| `--brand-2` | `#00c4cc` | gradient end, accents |
| `--brand-grad` | `linear-gradient(135deg,#7d2ae8,#00c4cc)` | mark, Export CTA, hero accent |
| `--ink` | `#0e1318` | headings |
| `--ink-2` / `--ink-3` / `--ink-4` | `#3c4043` / `#5f6368` / `#9aa0a6` | body, secondary, muted |
| `--paper` / `--surface` / `--canvas` | `#ffffff` / `#f4f5f7` / `#eff1f4` | panels, bands, editor canvas |
| `--border` / `--border-2` | `#e1e3e6` / `#c7cdd3` | hairlines, inputs |
| `--r-xs … --r-lg` | 6 / 8 / 12 / 16 px | controls, cards, sheets |
| `--r-pill` | 999px | chips only |
| `--sh-1 … --sh-3` | 1px hairline → 24px float | elevation |
| `--fast` / `--ease` | 180ms / `cubic-bezier(.4,0,.2,1)` | all transitions |

Rules that keep the UI calm:

- **Radii stay small.** Cards are 12px, inputs and buttons 8px, sheets 16px. Anything above that is
  reserved for the pill-shaped filter chips and the logo tile.
- **One gradient per screen.** The mark, the primary CTA and the hero's accent span. Everything else
  is ink, grey or a single accent from the category palette.
- **Weight contrast over colour contrast** for hierarchy (800 for hero, 700 for card titles, 600 for
  labels, 400–500 for body).
- **White canvas dominates.** The design surface is never tinted.

## Scrolling

No visible scrollbars anywhere — `scrollbar-width: none` plus a zero-width webkit scrollbar, with
`body { overflow: hidden }` so only the home feed and the editor's own panes scroll. Scroll regions
keep their wheel/trackpad/touch behaviour. Nested scroll boxes (the old font list) were removed so
one surface scrolls at a time.

## Responsive behaviour

| Width | Behaviour |
| --- | --- |
| ≥1240px | full home nav, two-column hero with the fanned template collage |
| ≤1120px | tighter hero art, 3-up feature band, narrower rail |
| ≤960px | nav links hidden (sections remain reachable by scrolling), single-column hero, art hidden, inline panel 288px |
| ≤760px | bottom tab bar + panel as a sheet with a scrim, flat topbar, dialogs become bottom sheets, fixed context flyout |
| ≤520px | topbar wraps with the design title on its own row, icon-only page bar, zoom slider hidden |
| ≤380px | two-column template grid, stacked hero search |
| `max-height:520px` | landscape phones: shorter chrome, no hero art |

Thumbnails size themselves from the design's own aspect ratio (`thumbHeight`) so posters fill their
cards instead of sitting inside grey letterbox bars.

## Verification

- `npx tsc --noEmit`, `npm run build`, `npm run test:library`
- `node scripts/.tmp/e2e3.mjs` — editor flows, element insertion, export options, 213 fonts
- `node scripts/.tmp/e2e4.mjs` — home structure, hero preview, card counts, mobile panel sheet
