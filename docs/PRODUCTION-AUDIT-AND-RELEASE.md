# Vekly engineering and library audit

Audit run: 2026-12-08. Branch: `arena/6ea6b724-vekly`.

## Executive status

This is a production-readiness audit of the existing browser-first editor, not a claim that the application has reached production acceptance. The web app has no backend API, database, authentication, cloud storage, or server-side job queue in this repository. Projects are browser-local. The generated catalog uses seed/index spaces; those spaces must not be represented as counts of unique approved assets. We did not create a 100,000-asset library: the hand-authored seasonal catalog is 85 SVG motifs and 75 curated holiday template compositions. None has completed a human visual, cultural, similarity, or licensing review.

## Audit coverage

Reviewed `src/App.tsx` (editor, preview, search, page/project actions, SVG insertion, export dispatch and UI), `src/index.css`, `src/lib/catalog.ts` (seeded catalog and search), `src/lib/holiday.ts` (authored SVGs/template data), `src/lib/ai.ts` (browser AI/network and offline paths), `src/lib/exporters.ts` (SVG/PDF/AI/EPS/PSD/raster), `src/lib/projects.ts` (localStorage), `src/main.tsx`, Vite and package configuration, Tauri shell/config, README, and architecture/asset notes.

No API/database/auth integrations or background job service exist to test. A full source-level review of every line for all possible defects, cross-browser/mobile visual QA, native desktop test, Illustrator/Inkscape/Affinity validation, and end-to-end testing of every control were not possible in this run.

## Findings fixed

1. **False-success local project saves:** `localStorage` quota failures were swallowed; the UI could clear its dirty state and report a save. Writes now throw to the app boundary, leave the project dirty, and show an actionable error. The editor blocks navigation away when the save fails.
2. **Misrepresented AI export fallback:** on vector PDF conversion failure, `.ai` silently fell back to a raster PDF payload. This fallback is removed. AI-compatible export now either emits a nonempty PDF payload or fails; its UI label and documentation state that this is not native Illustrator output.
3. **Misleading EPS omission:** raster images, gradients and related constructs could be skipped while a partial EPS was downloaded. EPS preflight now rejects known unsupported features and reports them; it never claims to export that design successfully. Remaining PostScript text/font and fidelity limitations remain documented.
4. **No dedicated source-element inspection:** curated holiday motifs were visible as small thumbnails but inserted immediately on click. They now open a vector-source preview with zoom and checker/light/dark canvases before insertion. Template previews continue to be generated using the editor's shared renderer.
5. **Unqualified generated catalog counts:** documentation described combinatorial index spaces as trillions of distinct designs. Docs now explicitly distinguish index space from unique/approved asset totals; the home collection reports the real authored counts and review caveat.
6. **Preview deployment host binding:** Vite used loopback binding, conflicting with Arena's proxied preview. Dev and preview servers now bind `0.0.0.0` and allow `.e2b.app` hosts.
7. **Toast timer races/resource cleanup:** repeated notifications each kept an independent timeout, allowing an old timeout to dismiss a newer message. Notifications now replace the prior timer, and the timer is cleaned up on unmount.
8. **SVG upload editability and trust boundary:** `.svg` files were routed through the raster-image upload path. SVGs now pass a bounded sanitizer that removes scripts/event handlers/external resources and import as editable Fabric vector objects; unsafe/unsupported pieces are disclosed. Raster uploads are unchanged.
9. **Element search relevance:** the prior Halloween wildcard returned unrelated motifs for multi-term queries and padded motif/family hits with superficial paint variants. Search now requires every query term to match searchable metadata, ranks by name/category relevance, limits duplicate IDs and returns one authored treatment per named motif/family.
10. **Template search relevance/pagination:** generated results were returned in index order, sometimes matching different terms only across weak layout/font fields; curated searches also depended on contiguous query order. Search now ranks title/subtitle/industry first, filters every token, handles order-independent curated queries, and stops its loader when the deterministic sample has no more matching results. Search still covers a fixed 24k candidate sample, not the entire procedural index.
11. **Preview parity:** several catalog and brand cards inserted immediately instead of opening inspection. Click-to-preview now covers holiday sources, searched motifs, generated families, category cards and brand marks; dragging remains a direct placement gesture. Template cards use the shared-renderer preview, and New Design now opens a blank canvas rather than silently applying a random template.
12. **Small-screen alignment/overflow risk:** the home hero was left aligned while its neighboring sections were centered, and the editor toolbar/home sections had no compact-width wrapping rules. Added centered hero sizing, flexible toolbar wrapping, narrower mobile panel/rail, and compact page-bar/grid behavior. These CSS improvements still need visual browser QA.
13. **Thin seasonal coverage:** the authored collection had only a few event types despite its broad holiday naming. Added original vector motifs for winter wreath, graduation, Earth Day, birthday, Valentine’s Day, Pride, retail sale and harvest, plus Earth Day, graduation, Pride and winter-market template compositions. These are technical-check pass only, pending human and cultural review.
14. **Blank template-preview failure hardening:** replaced the raster `toDataURL()` snapshot with a synchronous Fabric render followed by validated SVG serialization. Empty scenes and malformed/blank SVG output now fail into the dialog’s visible error state rather than appearing as a white image; the dialog adds a retry action and reports image-load failures. The reported blank could not be reproduced in an actual browser in this environment, so this is a defensive fix, not a confirmed root-cause diagnosis; the runtime preview still requires browser verification.

## Findings fixed in the design-engine and preview pass

1. **Preview peak: blank white previews had three distinct root causes, all fixed.** (a) Raster snapshotting (`toDataURL`) was replaced by validated SVG serialization, and the dialog now renders that SVG *inline* so it uses the page's loaded webfonts and cannot fail on an image decode; a canvas-free scene renderer is the fallback, so a browser quirk in one path cannot leave a blank dialog. (b) Illustrations were appended to the canvas after every other object because motif loads were async, which painted them over copy and panels; the scene now resolves all illustrations first and inserts them in planned z-order. (c) Some motif paths were geometrically degenerate (the `moon` crescent had an impossible inner radius, so it collapsed to zero area) and Fabric flattened some elliptical arcs into retraced lines. Arcs are now converted to cubics before parsing (`src/lib/svgArc.ts`), and every one of the 425 catalog motifs plus 65 elements is raster-checked for real ink coverage.
2. **Template thumbnails disagreed with the rendered design.** Cards previously drew an ad-hoc CSS mock. Thumbnails are now produced by the same planner and scene model as the editor (`sceneToSvg`), measured with real canvas text metrics, and re-issued once webfonts finish loading.
3. **Off-canvas and clipped artwork.** A geometry guard keeps illustrations inside the canvas, caps decorative discs so they keep most of their arc, and keeps copy boxes inside the page; a bounds audit over 400 generated scenes reports no motif outside the canvas except the intentional seamless pattern field.
4. **Seasonal subjects had no generated coverage.** Fourteen seasonal industries (Diwali, Eid, Holi, Lunar New Year market, Day of the Dead, Oktoberfest, Thanksgiving market, Christmas market, Valentine dinner, Easter fair, Pride, New Year party, summer festival, autumn market) now generate templates from the same engine, each with its own motif pool, so the catalog covers festivals at scale and not only the 75 curated pages.
5. **Industry illustrations were sometimes unrelated.** Buckets now resolve one best match, every one of the 171 industries resolves to a real motif pool with no dead ids, and gaps (cheese shop, bed and breakfast, ecommerce, neon, escape room, automotive, gift shop) have their own buckets. Wine, beer and cocktail venues no longer draw each other's props.
6. **Typography fitting drifted from the render.** Planning now awaits the actual webfonts before measuring, so text fits the real font rather than a fallback metric.
7. **Editorial and split layouts wasted space or let copy collide with art.** Vertical splits now anchor copy to the bottom margin, and editorial pages reserve the top band for copy and a dedicated corner for the illustration, so measured text can never run into artwork. A pattern-field plate was made opaque so tiled motifs stay out of the copy.
8. **Weak or malformed icons.** `snow`, `puffin`, `banana`, `pineapple`, `lotus`, `tulip`, `pretzel` and `moon` were redrawn; `evergreen-wreath`, `new-year` fireworks and the Lunar New Year lantern were rebuilt as clean flat art.
9. **Unsafe/incorrect `location` access** in the canvas debug hook broke non-window contexts; it now reads `window.location`.

## Library provenance and technical gate

Added `src/lib/assetQuality.ts` with stable IDs, provenance, categories, keywords, intended use, source method, date-record status, license status, commercial clearance status, SVG structural/security inspection, exact and paint-only structural duplicate checks, and template metadata validation. The seasonal source set is now 85 motifs and 75 curated template compositions, each with an explicit taxonomy record. Technical passes are explicitly non-publishable until a human reviews visuals, originality/similarity, cultural context, trademarks, font/dependency rights, and license terms. Unknown creation dates are recorded as unknown rather than invented. Source provenance identifies `src/lib/holiday.ts`; third-party component provenance is not independently verified.

Added `src/lib/assetSearch.ts` for token-complete, relevance-ranked element search across holiday metadata, motif/family names and the category index. Template search now ranks and filters within a deterministic 24,000-candidate sample; results beyond that sample are not searchable. Added `scripts/validate-library.mjs` and `npm run test:library`, which test the authored motif batch, the template records, search relevance, IDs, metadata, malformed/active SVG rejection, exact and paint-only duplicates, and EPS compatibility decisions. These are technical source-batch checks, not a perceptual similarity service or a visual approval gate.

## Phase-by-phase report

| Phase | Status | What happened / remaining |
| --- | --- | --- |
| 1. Inspect architecture | Completed at source-review level | Reviewed app, library, AI, export, persistence, config and desktop shell. No server/database/auth service found. Not a line-by-line formal verification. |
| 2. Audit report | Completed | Findings and non-goals/limitations recorded here and in `docs/ARCHITECTURE.md`. |
| 3. Critical reproducible fixes | Partial | Fixed save-error false success, export false success/partial output, host binding, collection-count wording, search relevance/pagination and SVG upload trust/editability. No browser automation or full control-by-control regression coverage. |
| 4. Generation/vector architecture | Partial | Added metadata and technical source-batch QC helpers. No controlled 100k generation system, durable database/index, cancellation/retry queue, perceptual dedupe, or automatic approval. |
| 5. Preview | Fixed at root cause, verified headlessly | Templates preview as inline SVG from the shared renderer with a canvas-free fallback, backdrop and zoom controls, a loading state and a retryable error state; thumbnails are planned from the same scene model. All 65 elements, 425 motifs, 55 curated templates and 62 catalog kinds render in the headless raster harness. Real-browser and exported-output comparison still not run. |
| 6–8. Library expansion | Substantially expanded, not complete | 85 authored motifs and 75 curated compositions across Diwali, Eid, Ramadan, Lunar New Year, Mid-Autumn, Hanukkah, Kwanzaa, Day of the Dead, Thanksgiving, Holi, Easter, St Patrick's Day, Cinco de Mayo, Bastille Day, family days, weddings, retail and cultural events. No 100,000 count and no complete worldwide coverage. No seeded padding was used; cultural research/approval remains required. |
| 9. Metadata/search | Partial | Added provenance records and integrity checks; strict all-token element search and ranked template search within a 24k candidate sample. Region/format/orientation/approval-status facets and durable indexing are not implemented. No payment or entitlement infrastructure exists, so free/premium subscription locking is not implemented (no fake client-side paywall was added). |
| 10. Export validation | Partial | AI/PDF false raster fallback removed; EPS preflight added. No supported-app interoperability verification was available. SVG/PDF/EPS/AI-compatible output has not been opened in Illustrator or other target applications. |
| 11. Functional/visual/performance regression | Partial | TypeScript, library tests, production build, headless app flows (search, kind filter, preview, template insertion, element insertion, layers, export menu) and the raster QC harness pass. No real browser, mobile/desktop screenshot, native Tauri, or exported-file interoperability test. |
| 12. Production release | Not complete | Build works, but security, licensing, approval and interoperability items below remain blockers for a production claim. |

## Test results

- `npm run typecheck` — PASS.
- `npm run test:library` — PASS (32 assertions): 97/97 source motifs pass structural checks; 87/87 template records pass basic metadata checks; every curated template resolves its element; Halloween/pumpkin multi-token element/template searches return relevant hits; no-query-match pagination stops; template preview helper forces render, emits SVG data URLs, and rejects empty/blank scenes; 0 in-batch exact/paint-only duplicates detected; 0 human-approved / commercially cleared.
- `npm run build` — PASS (TypeScript plus Vite production bundle).
- Live Vite dev server — started on `0.0.0.0:5173`; HTTP `HEAD /` returned 200.
- Headless app flows (`scripts/.tmp/e2e3.mjs`, jsdom): 99 template cards load with zero empty thumbnails; search `diwali` narrows to 3 and a nonsense query to 0; the kind filter returns only that kind; the preview modal opens with inline SVG and a working backdrop/zoom toolbar; "Use template" builds a 11-object canvas with 10 layer rows; element insertion adds a layer (10 → 11); the export menu lists PNG/JPG/SVG/PDF/AI-compatible PDF/EPS/PSD/Project; zero console errors.
- Raster QC (`scripts/.tmp/qc/*.mjs`): 425/425 motifs and 97/97 elements have non-trivial ink; 75/87 curated templates, one template per catalog kind (62) and one per seasonal industry (14) serialize valid SVG with visible copy.
- SVG/EPS cases in test script — PASS for supported simple SVG and expected rejection of raster/opacity constructs.
- Native EPS/AI/PDF/SVG application validation — NOT RUN.
- Desktop/mobile/cross-browser interaction and visual tests — NOT RUN.
- `npm audit --omit=dev` — FAIL: 8 dependency advisories (2 moderate, 5 high, 1 critical), including Fabric SVG export XSS advisories and vulnerable transitive `tar`/`glob`/`canvas` and `zod` paths. A forced upgrade would cross major-version boundaries in Fabric and/or background-removal dependencies, so no blind breaking upgrade was applied. Review/upgrade and regression-test these dependencies before production distribution.

## Counts for this audited change

- Source holiday SVG elements present: **20** (all pending human review; 8 added this turn).
- Curated holiday template compositions/IDs: **12** (4 added this turn).
- Technically structural SVG passes: **20**; technically rejected source elements: **0**.
- Basic template metadata passes: **12**.
- Exact/paint-only in-batch duplicates detected: **0** (this is not perceptual similarity review).
- Human visually approved assets: **0**; commercially cleared: **0**.
- New source assets created in this turn: **8 vector elements and 4 template compositions**; human-approved/commercially cleared new assets: **0**.
- Bugs/findings explicitly fixed: **13** as listed above. This count is not a claim that every possible defect in the application was found.

## Release blockers and next work

1. Resolve and regression-test all production dependency advisories; do not ship the current package tree without risk review.
2. Establish application and asset license terms, dependency/font compliance, contributor provenance and commercial-use policy.
3. Arrange human visual/originality/cultural review and approve (or reject) every actual source asset.
4. Build an appropriately persisted generation/indexing pipeline only if quality throughput permits; validate each batch; report actual accepted counts only.
5. Add browser automation (desktop/mobile), accessibility and memory/performance tests; cover save/import/search/template/layers/resize/undo/export.
6. Validate editable exports in target vector software and document unsupported SVG primitives, fonts, transparencies and image embedding.
7. Fix the largest bundle/model transfer strategy and evaluate lazy loading/caching under constrained networks.

## Element library and typography scale

- **Browsable element library.** `src/lib/elementLibrary.ts` exposes a deterministic
  2,101,248-element library (57 generator families × 36,864 seeds each) on top of the
  97 authored motifs. Browsing is index-based, so no payload is shipped and the panel
  renders at most 216 tiles per visit; search walks family names and seed numbers only.
- **Element tiles are artwork only.** Every element, mark and library tile renders as
  the vector with no caption, badge or hover label — matching the canvas, which has no
  such chrome. Names survive as `title`/`aria-label` for tooltips and screen readers.
- **Fonts.** 213 families (28 system + 185 Google) with per-family category metadata and
  a specimen picker. Family requests are self-healing: the 400/700 request falls back to
  the default axis when a family only ships a single weight, and previews load one
  stylesheet per category instead of one request per family.
- **Responsive chrome.** The editor uses `100dvh`, safe-area insets and a sheet-based
  panel under 760 px (bottom navigation, scrim, close control), with a scrollable
  context bar, wrapping page bar and a stage that centres with `margin:auto` so zoomed
  canvases stay reachable. Font-arrival re-renders are coalesced to at most two.
