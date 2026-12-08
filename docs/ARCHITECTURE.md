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

## Creative library: index space is not a reviewed asset count
The catalog is procedurally addressed and lazily rendered. Its large integer ranges describe seed/index spaces, **not** a count of stored, unique, quality-approved, legally cleared, or visually inspected designs. Seeded combinations can collide or produce weak compositions; they must not be marketed as unique assets. The seasonal source library currently contains 20 hand-authored SVG motifs and 12 curated holiday template compositions. The quality utility performs SVG structure/security checks and in-batch exact/paint-only duplicate checks, but never grants visual, cultural, originality, or legal approval. All entries remain `pending-human-review` and `not-cleared` for commercial use.

Template search samples the indexed space on demand. Selected designs materialize as Fabric objects. SVG motifs are imported as editable objects/groups; ungrouping exposes individual shapes. The current index does not provide a durable asset database, batch-generation queue, persistent catalog index, asynchronous cancellation/retry, perceptual-image similarity, or a 100,000-item reviewed collection.

## Storage
Projects serialize to Fabric JSON in browser `localStorage` (uploads stored as data URLs), capped at 24 projects. Storage quota is browser-dependent; failed writes now surface as a save failure and leave the editor dirty. This is not a database, server sync, authentication system, or durable cloud backup. Large uploads can exceed quota; export the Vekly project file or remove uploads. An IndexedDB migration is a future option.

## Vector export truth-in-labeling
SVG is the native editable export. EPS is a limited PostScript conversion and now rejects known unsupported constructs rather than silently skipping raster images, transparency, paint servers, and several SVG effects; font mapping/geometry fidelity is still not a substitute for validating in a target vector editor. AI output is a vector PDF payload using an `.ai` extension, **not a native Illustrator-authored document** and without Illustrator-specific metadata. Export is not externally validated against Illustrator in this environment.
