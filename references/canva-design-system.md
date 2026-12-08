# Canva design system essentials — synthesized reference

From `official-md/` (canva.dev design guidelines + App UI Kit tokens) and Canva's Easel engineering post. Paraphrased.

## Foundations
- **Design tokens** are named variables (color, spacing, shadow, transition) exposed as CSS vars (kebab-case, `--ui-kit-…`), JS vars (camelCase), and constrained component props. Functional naming by role, not by hue (e.g. primary/secondary/tertiary actions, feedback positive/info/warn/critical, content text, control borders, surface backgrounds) with paired foregrounds (`colorPrimary` + `colorPrimaryFore`). Tokens auto-theme light/dark.
- **Spacing:** 8px base unit scale (`0, 1u=8px, 2u=16px, 3u=24px, 4u=32px…`). Layout components own inter-element spacing (`Rows`/`Columns`), elements only pad internally (`Box`). Iframe/panel margins 16px; 8px between related items; 24px between sections; 4px label-to-control. No margins on individual elements, no nested scrollbars, no horizontal scroll, avoid sticky except essential controls. Side/app panel ≈350px on desktop, full-width on mobile.
- **Breakpoints:** small 600px, medium 900px, large 1200px (min-width, mobile-first cascade).
- **Typography:** Canva Sans (body) + Canva Sans Display (medium/large titles). Title: xsmall 14px, small 16px, medium 20px, large 24px. Body `Text` pairs with like-sized `Title`. Don't underline for emphasis (links excepted); use bold/larger size. Keep label spacing consistent.
- **Colors:** vibrant palette, but UI surfaces mostly dark editor chrome with neutral grays in light theme. Use semantic roles + contrast-safe pairings rather than raw hexes per component.
- **Shadows/transitions:** subtle elevation shadows (mainly visible in light theme); short fade transitions on state changes (hover/focus/selected). Full token tables are in `official-md/tokens-*.md` (rendered as images on the site, so some value tables may be missing in Markdown).
- **Components (App UI Kit):** Button (primary/secondary/tertiary), TextInput/NumberInput/MultilineInput, Select, Checkbox, RadioGroup, SegmentedControl, Switch, Slider, Tabs, Pills, Cards (Image/Horizontal/Audio/Embed), ColorSelector/Swatch, SearchInputMenu, FileInput, Flyout, Alert, Badge, Avatar/AvatarGroup, ProgressBar/LoadingIndicator/Placeholder, Rows/Columns/Box/Grid/Masonry/Scrollable. Forms: always label + htmlFor/id, placeholders never replace labels, error state + message below input.
- **Accessibility:** use built-in labeled controls, sufficient contrast via functional colors, visible focus, keyboard operable.

## Practical defaults for our clone
- Editor chrome: dark header/side rail, light gray canvas workspace, white page, purple/blue accent for primary actions and selection outline (own accent to avoid branding copy).
- Radius: small (buttons/inputs ~8px, panels/cards ~12px). Borders: 1px neutral.
- Icons: outline, 20–24px in rail, 16–20px inline; text label under rail icons.

See `official-md/design-guidelines-*.md` and `official-md/tokens-*.md` for the source text.
