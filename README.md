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
- **Templates:** 4,096 generated template combinations (posters, social, stories, banners,
  cards, logos, presentations, flyers) across 12 industries — click any to edit it.
- **Element library:** 1,536 categories (topics × asset types × styles) and billions of
  seeded variations (motif × palette × treatment × rotation × composition), generated on
  demand — click or drag onto the canvas; every element stays editable as vector objects.
- **Text & brand:** heading/body presets, fonts, curated palettes, logo marks.
- **Uploads:** add your images/SVG; drag them straight onto the design.
- **Layers panel:** reorder, show/hide, lock, delete, select objects.
- **AI Studio:**
  - *Background generation* — text prompt via an online Flux model, with a local
    procedural generator (offline fallback + shuffleable variations).
  - *Remove background* — ISNet model in-browser (`@imgly/background-removal`);
    local chroma-key fallback offline. First run downloads the model (~80 MB, cached).
    Note: that package is AGPL-licensed — check terms before commercial redistribution.
  - *Upscale image* — ESRGAN-medium (`upscaler`, 2×/4×) in-browser; canvas enhancement fallback.
- **Projects:** save/reopen designs in this browser (localStorage), export/import project JSON.
- **Export:** PNG/JPG (1×/2×/3×), **SVG** (native vectors), **PDF**, **AI** (PDF-compatible
  vector file — modern `.ai` files are PDF-based and open in Illustrator/Inkscape/Affinity),
  **EPS** (PostScript paths/text; raster/gradient objects are approximated — prefer SVG/AI
  for faithful vectors), and editable Vekly JSON.

## Architecture notes

See `docs/ARCHITECTURE.md` for the research decisions (Fabric.js vs Konva/Paper.js),
the seeded catalog design (how 1,536 categories / billions of variations work without
storing billions of files), AI model choices, and the Tauri/GitHub release setup.
Canva UI/design references collected during research are in `references/`.

Keyboard: `Del` delete · `Ctrl+Z/Y` undo/redo · `Ctrl+D` duplicate · `Ctrl+C/V` copy/paste.
