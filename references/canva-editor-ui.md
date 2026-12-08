# Canva editor UI — synthesized reference

Paraphrased from Canva Help / Design School and public guides (see README.md sources).

## Overall layout (desktop editor)
```
┌ Header: Home/File menu · mode · undo/redo · save status · design title · Share/Present ┐
├ Left rail ─ Side panel ─┬ Context toolbar (changes per selection) ────────────────────┤
│ icons/tabs  │ scrollable │   Canvas (center)  · Floating toolbar on selected element    │
│ Design      │ panel      │   Pages stacked vertically, gray work area around page(s)     │
│ Elements    │ content    │                                                               │
│ Text        │            ├ Footer: Notes · Timer · page thumbnails/count · zoom · grid ┘
│ Brand/Uploads/Projects/Tools/Apps                                                       │
└─────────────────────────────────────────────────────────────────────────────────────────┘
```

## Zones
1. **Header (top, full width)** — design-level actions: menu/Home, File, Resize, Editing/Commenting/Viewing mode switcher, undo/redo, autosave status, editable design title, collaborators, Share, Present.
2. **Side panel / Object panel (left)** — add-new-content area. Narrow icon rail + expandable panel (~350px when expanded for app panels).
   Tabs: Design/Templates, Elements, Text, Brand, Uploads, Projects, Tools (Shapes, Lines, Draw, Sticky notes, Tables), Apps, Photos, Audio.
   Hover a tab = preview/peeking panel; click = pin open; click again / close button = close. Search box at top of panel content.
3. **Canvas (center)** — live page(s) on a neutral gray workspace. Click empty canvas = page selected. Drag elements; selection outline with handles (move, resize corners, rotate top handle). Multi-page: pages stack vertically; add-page control between/after pages.
4. **Contextual toolbar (below header, "quick actions")** — swaps entirely by selection:
   - Nothing/page: background color, Edit, Position, Animate
   - Text: font family, size −/＋, color (A), bold/italic/underline/strikethrough, case, alignment, lists, spacing (line/letter), transparency, Effects, Animate, Position
   - Shape: Edit (swap shape), fill color, border style, transparency, Effects, Animate, Position, Copy style (paint roller)
   - Photo: Edit (photo editor), Crop, Flip, Position, transparency/Effects
   - Video: Trim, Crop, Position
   - Multiple (Shift-click): Position (align/layers); Group lives on floating toolbar
   - "See all" expands into an Edit panel with the full option set for that element type.
5. **Floating toolbar (attached to selection)** — quick element actions: Ask AI, Comment, Lock, Duplicate, Delete, More (…).
6. **Footer (bottom)** — Presenter notes, Timer, page count/thumbnails, Grid view, Scroll view, zoom control (slider + fit/%), Full screen, Help.

## Homepage patterns (for a dashboard/home screen)
- Top-left menu icon opens the full site menu without leaving the editor; logo hover shows close; Home returns to homepage.
- Create/discover area, templates browsing, recent designs/projects grid, folders/sections.

## Interactions to replicate
- Contextual everything: toolbars/panels react to selection type — never show all tools at once.
- Hover-to-peek side panel, click-to-pin.
- Page-level controls appear at page edges (add, duplicate, reorder ↑↓, delete, background on canvas click).
- Keyboard: Delete removes selection, arrows nudge, Shift-click multi-select, Ctrl/⌘+Z undo — wire these in our version.

Inspiration only: build a similar layout with our own branding/name and original assets — do not reuse Canva's logo, templates, or proprietary assets.
