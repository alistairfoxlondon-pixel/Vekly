# Vekly — Vector Design Studio

A Canva-like graphic design application for creating and editing vector designs,
posters and graphics. Built with React + TypeScript + Vite + Fabric.js, with a
Tauri desktop shell and GitHub Actions releases.

## Run it now (test build)

```bash
npm install
npm run build
npm run preview
```

Then open **http://127.0.0.1:4173** — or run `npm run dev` for http://127.0.0.1:5173.

Quality checks: `npm run typecheck`, `npm run test:library`, and `npm run build`. The library test validates the current authored holiday source batch; it is not an end-to-end editor/export compatibility suite.

## Desktop app (Tauri)

Requires the Rust toolchain (https://rustup.rs), then:

```bash
npm run tauri:icon   # generates icons from src-tauri/icons/app-icon.png
npm run tauri:dev    # run the desktop app
npm run tauri:build  # build native installers into src-tauri/target/release/bundle/
```

Pushing a `v*` tag (e.g. `v0.1.0`) to GitHub runs `.github/workflows/release-desktop.yml`,
which builds Windows/macOS/Linux apps and attaches them to a GitHub Release.

## Features

- **Editor:** header with undo/redo, draw/pen tool, design title, save, present (fullscreen);
  contextual toolbars per selection (text font/size/style/align, shapes, images, opacity,
  align-to-page, duplicate/delete, layer order), floating quick-actions bar, grid overlay.
- **Pages:** add/duplicate/delete pages with thumbnails (bottom strip), per-page size.
- **Templates:** seeded poster, social, story, banner, card, logo, presentation and flyer layouts are generated on demand. The catalog index is a browseable seed space, not a count of unique or reviewed templates. The explicitly curated holiday collection currently contains 12 compositions.
- **Element library:** taxonomy and seeded motif catalog, generated on demand. Seed/index combinations are not certified unique assets. Element search requires all terms and prioritizes names/metadata; results preview before click-to-insert. The authored holiday source set has 20 SVG motifs and 12 curated holiday templates, still pending human visual/originality/cultural review and commercial licensing clearance.
- **Template search:** relevance-ranked within a deterministic 24,000-candidate sample of the much larger seed space; results preview before use. The sample is not an exhaustive search index or count of unique templates.
- **Subscriptions:** no billing, identity, or entitlement backend exists. Free/premium subscription locks are not represented as secure or implemented.
- **Text & brand:** heading/body presets, fonts, curated palettes, logo marks.
- **Uploads:** add raster images or sanitized SVG. SVG source is imported as editable vector objects; unsupported/unsafe content is removed with a warning.
- **Layers panel:** reorder, show/hide, lock, delete, select objects.
- **AI Studio:**
  - *Background generation* — text prompt via an online Flux model, with a local
    procedural generator (offline fallback + shuffleable variations).
  - *Remove background* — ISNet model in-browser (`@imgly/background-removal`);
    local chroma-key fallback offline. First run downloads the model (~80 MB, cached).
    Note: that package is AGPL-licensed — check terms before commercial redistribution.
  - *Upscale image* — ESRGAN-medium (`upscaler`, 2×/4×) in-browser; canvas enhancement fallback.
- **Projects:** save/reopen designs in this browser (localStorage), export/import project JSON.
- **Export:** PNG/JPG (1×/2×/3×), **SVG** (native vectors), **PDF**, **AI-compatible PDF payload** (saved with `.ai`, not a native Illustrator document), **EPS** (limited PostScript writer; known unsupported SVG features are rejected), PSD, and editable Vekly JSON. Validate exports in target applications before production use.

## Architecture notes

See `docs/ARCHITECTURE.md` for the research decisions (Fabric.js vs Konva/Paper.js),
the seeded catalog design (how 1,536 categories / billions of variations work without
storing billions of files), AI model choices, and the Tauri/GitHub release setup.
Canva UI/design references collected during research are in `references/`.

Keyboard: `Del` delete · `Ctrl+Z/Y` undo/redo · `Ctrl+D` duplicate · `Ctrl+C/V` copy/paste.
