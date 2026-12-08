# Vekly — architecture (from research, Dec 2026)

## Decisions
- **App shell:** React + TypeScript + Vite (web first). Same build is wrapped by **Tauri 2** (`src-tauri/`) for desktop;
  GitHub Actions (`tauri-action`, see `.github/workflows/release-desktop.yml`) builds Win/macOS/Linux installers on a `v*` tag.
  Rust is not installed on this machine, so the locally testable build is the web build (`npm run build` + `npm run preview`).
- **Canvas engine:** **Fabric.js** — chosen over Konva (no SVG export) and Paper.js (slow maintenance).
  Fabric gives object model, grouping, inline text editing, JSON serialization, and native SVG import/export.
- **Styling:** hand-written design-system CSS (Canva-like dark chrome, 8px spacing scale, per `references/`).
- **State/history:** React state + Fabric object events; undo/redo = stack of `canvas.toJSON()` snapshots (debounced).

## Vector formats
- **SVG:** native Fabric `toSVG()` (editable paths/text/shapes).
- **AI:** modern `.ai` files are PDF-based. We export a PDF-compatible file (via svg2pdf.js) saved as `.ai`;
  Illustrator/Inkscape/Affinity open it. It carries the vector artwork, not proprietary Illustrator extras.
- **EPS:** a small PostScript writer converts the SVG paths/text to EPS operators (fills/strokes/text).
  Raster images and gradients are approximated/skipped with a warning — SVG/AI are the faithful vector exports.
- **PNG/JPG/PDF/JSON:** raster exports at 1x/2x/3x; PDF via jsPDF; project JSON re-opens in Vekly.

## AI features (run in-browser, no server/key needed)
- **Background removal:** ISNet (fp16, “medium”) via `@imgly/background-removal` (ONNX/WebGPU/WASM, ~80 MB first download, cached).
  Falls back to a local chroma-key pass if the model can't load. Note: that package is AGPL — review licensing before commercial redistribution.
- **Upscaling:** ESRGAN-medium (`upscaler` + `@upscalerjs/esrgan-medium`, 2x/4x, models from CDN, cached after first use).
  Falls back to a canvas Lanczos-style resize + sharpen/contrast pass offline.
- **Background generation:** prompt → online image generation (Pollinations Flux, no key) with a local procedural
  gradient/mesh/pattern generator as offline fallback; either can be applied as the page background.

## Creative library at scale (no billions of files on disk)
Assets and templates are **generated from seeds**, not stored:
- **Categories:** topics × asset-types × styles taxonomy → a generated catalog index of **1,536 categories**
  (selected deterministically from the 5,184-combination taxonomy space). Metadata only; rendering is lazy.
- **Variations:** motif (hand-authored SVG primitives) × palette × treatment (fill/outline/duotone/gradient)
  × rotation/scale/composition → combinatorially billions/trillions of distinct results from one seed algorithm.
- **Templates:** layout archetypes × palettes × topic copy × sizes → generated catalog index of **4,096 templates**;
  the panel virtualizes (renders a page at a time). Clicking one materializes it as editable Fabric objects.
- **Insertion:** elements enter the canvas as editable Fabric objects (paths/groups/text/shapes), never flattened pictures,
  so every asset stays movable, recolorable, and exportable as vectors.

## Storage
Projects serialize to Fabric JSON in `localStorage` (uploads stored as data URLs). The storage layer is isolated
(`src/lib/projects.ts`) so it can be swapped for IndexedDB/cloud without touching the editor.
