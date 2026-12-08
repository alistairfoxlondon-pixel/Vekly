import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.DOMParser = dom.window.DOMParser;
globalThis.XMLSerializer = dom.window.XMLSerializer;
const server = await createServer({ configFile: './vite.config.ts', optimizeDeps: { noDiscovery: true, entries: [] }, server: { middlewareMode: true } });
try {
  const [{ HOLIDAY_ELEMENTS, HOLIDAY_TEMPLATES }, quality, exporter, svgSafety, catalog, elementSearch, templatePreview, vectors, icons, nodes, library, pageFrame, plan, sceneSvg, curated, arrange, snap] = await Promise.all([
    server.ssrLoadModule('/src/lib/holiday.ts'),
    server.ssrLoadModule('/src/lib/assetQuality.ts'),
    server.ssrLoadModule('/src/lib/exporters.ts'),
    server.ssrLoadModule('/src/lib/svgSafety.ts'),
    server.ssrLoadModule('/src/lib/catalog.ts'),
    server.ssrLoadModule('/src/lib/assetSearch.ts'),
    server.ssrLoadModule('/src/lib/templatePreview.ts'),
    server.ssrLoadModule('/src/lib/vectorTemplates.ts'),
    server.ssrLoadModule('/src/lib/iconSet.ts'),
    server.ssrLoadModule('/src/lib/vector/nodes.ts'),
    server.ssrLoadModule('/src/lib/elementLibrary.ts'),
    server.ssrLoadModule('/src/lib/vector/pageFrame.ts'),
    server.ssrLoadModule('/src/lib/design/plan.ts'),
    server.ssrLoadModule('/src/lib/design/sceneSvg.ts'),
    server.ssrLoadModule('/src/lib/design/curated.ts'),
    server.ssrLoadModule('/src/lib/design/arrange.ts'),
    server.ssrLoadModule('/src/lib/design/snap.ts'),
  ]);
  const elements = quality.inspectHolidayLibrary(HOLIDAY_ELEMENTS);
  const templates = quality.inspectHolidayTemplates(HOLIDAY_TEMPLATES);
  const manifest = quality.buildHolidayAssetRegistry(HOLIDAY_ELEMENTS);
  const templateManifest = quality.buildHolidayTemplateRegistry(HOLIDAY_TEMPLATES);

  assert.ok(HOLIDAY_ELEMENTS.length >= 20, 'source motif count');
  assert.ok(HOLIDAY_TEMPLATES.length >= 12, 'curated template count');
  assert.equal(new Set(HOLIDAY_ELEMENTS.map((x) => x.id)).size, HOLIDAY_ELEMENTS.length, 'unique element IDs');
  assert.equal(new Set(HOLIDAY_TEMPLATES.map((x) => x.id)).size, HOLIDAY_TEMPLATES.length, 'unique template IDs');
  assert.ok(HOLIDAY_TEMPLATES.every((x) => HOLIDAY_ELEMENTS.some((e) => e.id === x.motif)), 'every curated template resolves its element');
  assert.equal(manifest.length, HOLIDAY_ELEMENTS.length);
  assert.equal(templateManifest.length, HOLIDAY_TEMPLATES.length);
  assert.equal(new Set(manifest.map((x) => x.assetId)).size, manifest.length, 'stable unique asset IDs');
  assert.equal(new Set(templateManifest.map((x) => x.assetId)).size, templateManifest.length, 'stable unique template IDs');
  assert.ok(elements.every((x) => x.technicalStatus === 'pass'), `unexpected SVG structural failures: ${JSON.stringify(elements.filter((x) => x.technicalStatus !== 'pass'))}`);
  assert.ok(elements.every((x) => x.publishable === false), 'technical inspection must never publish without human review');
  assert.ok(templates.every((x) => x.technicalStatus === 'pass'), `unexpected template metadata failures: ${JSON.stringify(templates.filter((x) => x.technicalStatus !== 'pass'))}`);
  assert.equal(elements.filter((x) => x.originalityStatus === 'duplicate' || x.originalityStatus === 'near-duplicate').length, 0, 'no in-library exact or paint-only duplicates');

  const duplicate = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path fill="#111111" d="M1 1h8v8H1z"/></svg>';
  const recolor = duplicate.replace('#111111', '#ffffff');
  const duplicates = quality.inspectHolidayLibrary([
    { id: 'one', label: 'one', svg: duplicate },
    { id: 'two', label: 'two', svg: duplicate },
    { id: 'three', label: 'three', svg: recolor },
  ]);
  assert.equal(duplicates[1].originalityStatus, 'duplicate', 'exact duplicate detection');
  assert.equal(duplicates[2].originalityStatus, 'near-duplicate', 'paint-only duplicate detection');
  const invalid = quality.inspectHolidayLibrary([{ id: 'unsafe', label: 'unsafe', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><script>alert(1)</script><path d="M0 0h1"/></svg>' }]);
  assert.equal(invalid[0].technicalStatus, 'reject', 'reject active SVG content');

  assert.deepEqual(exporter.inspectEPSCompatibility('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h1"/></svg>'), []);
  assert.ok(exporter.inspectEPSCompatibility('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><image href="data:image/png;base64,AA=="/></svg>').some((x) => x.includes('raster images')));
  assert.ok(exporter.inspectEPSCompatibility('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path opacity="0.5" d="M0 0h1"/></svg>').some((x) => x.includes('opacity')));
  const sanitized = svgSafety.sanitizeSvgForImport('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10" onload="alert(1)"><script>alert(1)</script><path onclick="alert(2)" style="fill:red;background:url(https://evil.invalid/x)" d="M0 0h1"/></svg>');
  assert.ok(!sanitized.svg.includes('<script'), 'SVG import removes executable nodes');
  assert.ok(!sanitized.svg.includes('onload') && !sanitized.svg.includes('onclick'), 'SVG import removes event handlers');
  assert.ok(!sanitized.svg.includes('https://evil.invalid'), 'SVG import removes external resources');
  assert.ok(sanitized.warnings.length > 0, 'SVG import reports sanitization');
  assert.throws(() => svgSafety.sanitizeSvgForImport('<!DOCTYPE svg [<!ENTITY x SYSTEM "file:///etc/passwd">]><svg/>'), /entities are not allowed/);

  const halloweenResults = elementSearch.searchElementCatalog('Halloween pumpkin');
  assert.ok(halloweenResults.length > 0, 'multi-token element search returns matches');
  assert.ok(halloweenResults.every((item) => [item.label, item.category, item.kind, ...item.keywords].join(' ').toLowerCase().includes('halloween') && [item.label, item.category, item.kind, ...item.keywords].join(' ').toLowerCase().includes('pumpkin')), 'element search requires all query terms to match metadata');
  assert.equal(new Set(halloweenResults.map((x) => x.id)).size, halloweenResults.length, 'element search removes duplicate records');
  const heartResults = elementSearch.searchElementCatalog('heart').filter((item) => item.kind === 'Motif');
  assert.equal(heartResults.length, 1, 'motif search does not pad results with color/treatment variations');
  const templateResults = catalog.searchTemplates('halloween pumpkin', 'All', 0, 12);
  assert.ok(templateResults.length > 0, 'multi-token template search returns matches');
  assert.ok(templateResults.every((item) => [item.title, item.subtitle, item.industry, item.kind, item.layout, item.motifId, catalog.MOTIF_LABELS[item.motifId], item.headlineFont, item.bodyFont].join(' ').toLowerCase().includes('halloween') && [item.title, item.subtitle, item.industry, item.kind, item.layout, item.motifId, catalog.MOTIF_LABELS[item.motifId], item.headlineFont, item.bodyFont].join(' ').toLowerCase().includes('pumpkin')), 'template search results contain every query term');
  assert.equal(catalog.hasMoreTemplateResults('not-a-real-template-token', 'All', 0), false, 'search pagination stops when the candidate index is exhausted');

  let rendered = 0;
  const previewCanvas = {
    width: 1080,
    height: 1080,
    getObjects: () => [{}],
    renderAll: () => { rendered += 1; },
    toSVG: () => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M1 1h8v8H1z"/></svg>',
  };
  const previewUrl = templatePreview.createTemplatePreviewUrl(previewCanvas);
  assert.equal(rendered, 1, 'preview forces synchronous render before serialization');
  assert.ok(previewUrl.startsWith('data:image/svg+xml;charset=utf-8,'), 'preview is serialized as SVG data URL');
  assert.throws(() => templatePreview.createTemplatePreviewUrl({ ...previewCanvas, getObjects: () => [] }), /scene is empty/, 'empty previews fail visibly');
  assert.throws(() => templatePreview.createTemplatePreviewUrl({ ...previewCanvas, toSVG: () => '<svg xmlns="http://www.w3.org/2000/svg"/>' }), /no visible design objects/, 'blank preview is rejected instead of shown as success');

  /* ---------------------------------------------------------- vector library */
  const { VECTOR_TEMPLATES, VECTOR_FAMILIES, vectorSvg } = vectors;
  assert.ok(VECTOR_TEMPLATES.length >= 500, `vector library must stay above 500 assets, found ${VECTOR_TEMPLATES.length}`);
  assert.equal(new Set(VECTOR_TEMPLATES.map((x) => x.id)).size, VECTOR_TEMPLATES.length, 'unique vector asset IDs');
  assert.equal(new Set(VECTOR_TEMPLATES.map((x) => x.title)).size, VECTOR_TEMPLATES.length, 'unique vector asset titles');
  assert.ok(VECTOR_TEMPLATES.every((x) => VECTOR_FAMILIES.includes(x.family)), 'every vector asset belongs to a published family');
  assert.ok(VECTOR_FAMILIES.every((family) => VECTOR_TEMPLATES.some((x) => x.family === family)), 'every published family has assets');
  assert.ok(VECTOR_TEMPLATES.every((x) => !/[-\u2013\u2014]/.test(x.title)), 'vector titles carry no dashes');
  assert.ok(VECTOR_TEMPLATES.every((x) => x.keywords.trim().length > 3), 'every vector asset carries search keywords');
  const searchable = (x) => `${x.title} ${x.family} ${x.keywords}`.toLowerCase();
  assert.ok(VECTOR_TEMPLATES.filter((x) => searchable(x).includes('logo')).length > 50, 'synonym search reaches badges and marks');
  assert.ok(VECTOR_TEMPLATES.filter((x) => searchable(x).includes('seamless')).length > 100, 'synonym search reaches every pattern');
  const corners = VECTOR_TEMPLATES.filter((x) => x.family === 'Corners');
  assert.ok(corners.length >= 48, `corner family must be broad, found ${corners.length}`);
  for (const asset of corners) {
    const parsed = nodes.parseVectorSvg(vectorSvg(asset.id));
    assert.ok(parsed.leaves.length >= 6, `${asset.id} must arrive as separate corner pieces`);
    assert.ok(parsed.leaves.length <= 40, `${asset.id} must stay light enough to edit`);
    const border = nodes.parseVectorSvg(vectorSvg(asset.id), { omitBackground: true });
    assert.ok(border.leaves.length < parsed.leaves.length, `${asset.id} can drop its card backdrop`);
  }
  const dividers = VECTOR_TEMPLATES.filter((x) => x.family === 'Dividers');
  assert.equal(dividers.length, 64, 'divider family is complete');
  for (const asset of dividers.slice(0, 8)) {
    const parsed = nodes.parseVectorSvg(vectorSvg(asset.id));
    assert.ok(parsed.leaves.length >= 4, `${asset.id} must decompose into rules and marks`);
    assert.ok(parsed.leaves.every((leaf) => leaf.kind !== 'text'), `${asset.id} carries no type`);
    assert.equal(asset.w, 1200, 'dividers keep their wide canvas');
  }

  const numerals = VECTOR_TEMPLATES.filter((x) => x.family === 'Numerals');
  assert.equal(numerals.length, 180, 'numeral family is complete');
  for (const digit of '0123456789') {
    const asset = numerals.find((x) => x.title.startsWith(`${digit} `));
    const parsed = nodes.parseVectorSvg(vectorSvg(asset.id));
    const text = parsed.leaves.find((leaf) => leaf.kind === 'text');
    assert.ok(text && text.text === digit, `${asset.id} keeps its digit as live text`);
    assert.ok(parsed.leaves.length >= 3, `${asset.id} keeps its frame and rules`);
  }

  const wreaths = VECTOR_TEMPLATES.filter((x) => x.family === 'Wreaths');
  assert.equal(wreaths.length, 64, 'wreath family is complete');
  for (const kind of ['Laurel', 'Olive', 'Oak', 'Fern', 'Ribbon', 'Star', 'Double', 'Arch']) {
    assert.equal(wreaths.filter((x) => x.title.startsWith(`${kind} Wreath`)).length, 8, `${kind} wreath covers every ink`);
  }
  for (const asset of wreaths) {
    const parsed = nodes.parseVectorSvg(vectorSvg(asset.id));
    assert.equal(asset.w, 1200, `${asset.id} keeps its square canvas`);
    assert.equal(asset.h, 1200, `${asset.id} keeps its square canvas`);
    assert.ok(parsed.leaves.length >= 12, `${asset.id} keeps every leaf separate`);
    assert.ok(parsed.leaves.length <= 60, `${asset.id} stays light enough to edit`);
    assert.ok(parsed.leaves.filter((leaf) => leaf.kind === 'path').length >= 6, `${asset.id} carries real leaf paths`);
    const border = nodes.parseVectorSvg(vectorSvg(asset.id), { omitBackground: true });
    assert.ok(border.leaves.length < parsed.leaves.length, `${asset.id} can drop its card backdrop`);
  }

  assert.ok(icons.ICONS.length >= 70, 'icon set stays complete');
  assert.ok(icons.ICONS.every((x) => !/[-\u2013\u2014]/.test(x.label)), 'icon labels carry no dashes');

  const parser = new DOMParser();
  const broken = [];
  for (const asset of VECTOR_TEMPLATES) {
    const svg = vectorSvg(asset.id);
    if (!svg.trim().startsWith('<svg') || !svg.trim().endsWith('</svg>')) { broken.push(`${asset.id}: not a complete document`); continue; }
    if (/<script|<foreignObject|onload=/i.test(svg)) { broken.push(`${asset.id}: active content`); continue; }
    const doc = parser.parseFromString(svg, 'image/svg+xml');
    if (doc.getElementsByTagName('parsererror').length > 0) broken.push(`${asset.id}: malformed markup`);
    if (!doc.documentElement.getAttribute('viewBox')) broken.push(`${asset.id}: missing viewBox`);
  }
  assert.deepEqual(broken, [], `vector assets must be valid standalone SVG: ${broken.slice(0, 5).join('; ')}`);

  /* --------------------------------------------------- object-level editability */
  assert.ok(library.ELEMENT_LIBRARY_SIZE >= 2000000, `element library must reach millions, found ${library.ELEMENT_LIBRARY_SIZE}`);
  assert.ok(library.LIBRARY_FAMILIES.length >= 50, 'library families stay broad');
  const sampleSeeds = [0, 1, 2, 7, 41, 512, 4095, 16384, 36863];
  for (const family of library.LIBRARY_FAMILIES) {
    for (const seed of sampleSeeds) {
      const parsed = nodes.parseVectorSvg(library.elementAt(family.start + seed).svg);
      assert.ok(parsed.leaves.length >= 1, `${family.id}/${seed} produced no objects`);
      assert.equal(parsed.patternRefs, 0, `${family.id}/${seed} leans on a pattern fill`);
      assert.ok(parsed.leaves.every((leaf) => leaf.fill || leaf.stroke), `${family.id}/${seed} has an unpainted object`);
    }
  }
  const libraryIds = new Set();
  for (let i = 0; i < 400; i += 1) libraryIds.add(library.elementAt(i * 977).id);
  assert.equal(libraryIds.size, 400, 'library indices address distinct elements');

  const thinAssets = [];
  const patternAssets = [];
  const assetCounts = [];
  for (const asset of VECTOR_TEMPLATES) {
    const parsed = nodes.parseVectorSvg(vectorSvg(asset.id));
    assetCounts.push(parsed.leaves.length);
    if (parsed.leaves.length < 2) thinAssets.push(`${asset.id} (${parsed.leaves.length})`);
    if (parsed.patternRefs > 0) patternAssets.push(asset.id);
  }
  assert.deepEqual(thinAssets, [], `every vector asset must decompose into editable parts: ${thinAssets.slice(0, 4).join(', ')}`);
  assert.deepEqual(patternAssets, [], 'no vector asset may rely on a pattern fill');
  assert.ok(Math.min(...assetCounts) >= 2, 'assets never arrive as a single shape');
  assert.ok(assetCounts.reduce((a, b) => a + b, 0) / assetCounts.length > 12, 'assets carry layered detail');

  for (const [style, minimum] of [['bracket', 14], ['corner', 12], ['bead', 16], ['rule', 8]]) {
    const svg = pageFrame.pageFrameSvg(800, 1100, { ink: '#12141a', accent: '#c9a227', bg: '#f4f1ea' }, style);
    const parsed = nodes.parseVectorSvg(svg);
    assert.ok(parsed.leaves.length >= minimum, `${style} frame must offer ${minimum}+ parts, got ${parsed.leaves.length}`);
    assert.ok(parsed.leaves.some((leaf) => leaf.name.includes('Outer rule')), `${style} frame keeps named rules`);
  }
  assert.equal(pageFrame.pageFrameSvg(800, 1100, { ink: '#000', accent: '#000', bg: '#fff' }, 'none'), '', 'plain layouts get no frame');

  const frameAsset = VECTOR_TEMPLATES.find((x) => x.id === 'v-frame-deco-noir');
  const frameWithBackdrop = nodes.parseVectorSvg(vectorSvg(frameAsset.id));
  const frameBorderOnly = nodes.parseVectorSvg(vectorSvg(frameAsset.id), { omitBackground: true });
  assert.ok(frameBorderOnly.leaves.length < frameWithBackdrop.leaves.length, 'frame insertion can drop its backdrop');
  assert.ok(frameBorderOnly.leaves.length >= 8, 'frame insertion keeps every border piece');
  assert.equal(frameBorderOnly.leaves[0].name, 'Rect 1', 'layer numbering restarts after the backdrop is dropped');
  assert.equal(new Set(frameBorderOnly.leaves.map((leaf) => leaf.name)).size, frameBorderOnly.leaves.length, 'frame layers all carry distinct names');

  /* ------------------------------------------------------- vector export paths */
  const spec = curated.specForCurated(-1);
  const scene = plan.planTemplate(spec, plan.estimatedMeasurer);
  const sceneMarkup = sceneSvg.sceneToSvg(scene);
  const epsCanvas = { width: scene.width, height: scene.height, backgroundColor: scene.background, toSVG: () => sceneMarkup };
  const eps = exporter.buildEPS(epsCanvas);
  assert.ok(eps.startsWith('%!PS-Adobe-3.0 EPSF-3.0'), 'EPS header');
  assert.ok(eps.includes(`%%BoundingBox: 0 0 ${scene.width} ${scene.height}`), 'EPS page box matches the design');
  assert.ok((eps.match(/moveto/g) || []).length > 30, 'EPS keeps every object as its own path');
  assert.ok(/setrgbcolor/.test(eps) && /setlinewidth/.test(eps), 'EPS writes paint and stroke weights');
  assert.ok(!/image/i.test(eps), 'EPS carries no raster image');
  const epsBig = exporter.buildEPS({ ...epsCanvas, toSVG: () => sceneMarkup }, 4);
  assert.ok(epsBig.includes(`%%BoundingBox: 0 0 ${scene.width * 4} ${scene.height * 4}`), 'EPS quality preset scales the page box');
  assert.ok(epsBig.includes('gsave') && epsBig.includes('4 4 scale'), 'EPS quality preset scales vectors, not pixels');
  assert.throws(() => exporter.buildEPS({ ...epsCanvas, toSVG: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><image href="data:image/png;base64,AA=="/></svg>` }), /EPS cannot faithfully represent/, 'EPS refuses raster payloads');

  const translucent = exporter.flattenAlphaForEps('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect fill="#000000" opacity="0.5" width="10" height="10"/></svg>', '#ffffff');
  assert.ok(!/opacity/.test(translucent), 'EPS alpha is composited away');
  assert.ok(/fill="#808080"/.test(translucent), 'EPS alpha becomes an opaque blend');
  assert.deepEqual(exporter.inspectEPSCompatibility(translucent), [], 'flattened artwork passes the EPS compatibility gate');

  /* ------------------------------------------------------- arrangement maths */
  const boxes = [
    { left: 0, top: 0, width: 100, height: 40 },
    { left: 40, top: 100, width: 60, height: 20 },
    { left: 30, top: 200, width: 140, height: 60 },
  ];
  const applyAlign = (mode) => {
    const d = arrange.alignDeltas(boxes, mode);
    return boxes.map((b, i) => ({ left: b.left + d[i].dx, top: b.top + d[i].dy, width: b.width, height: b.height }));
  };
  assert.ok(applyAlign('left').every((b) => b.left === 0), 'left alignment shares the selection edge');
  assert.ok(applyAlign('right').every((b) => Math.abs(b.left + b.width - 170) < 0.001), 'right alignment shares the selection edge');
  assert.ok(applyAlign('centerX').every((b) => Math.abs(b.left + b.width / 2 - 85) < 0.001), 'centre alignment shares one axis');
  assert.ok(applyAlign('top').every((b) => b.top === 0), 'top alignment shares the selection edge');
  assert.ok(applyAlign('bottom').every((b) => Math.abs(b.top + b.height - 260) < 0.001), 'bottom alignment shares the selection edge');
  assert.ok(applyAlign('middleY').every((b) => Math.abs(b.top + b.height / 2 - 130) < 0.001), 'middle alignment shares one axis');
  assert.deepEqual(arrange.alignDeltas([boxes[0]], 'left'), [{ dx: 0, dy: 0 }], 'one object aligns to nothing');

  const spread = [
    { left: 0, top: 0, width: 20, height: 20 },
    { left: 40, top: 40, width: 60, height: 20 },
    { left: 300, top: 80, width: 20, height: 20 },
  ];
  const spreadDeltas = arrange.distributeDeltas(spread, 'x');
  const gaps = spread.map((b, i) => ({ left: b.left + spreadDeltas[i].dx, width: b.width }))
    .sort((a, b) => a.left - b.left);
  const g1 = gaps[1].left - (gaps[0].left + gaps[0].width);
  const g2 = gaps[2].left - (gaps[1].left + gaps[1].width);
  assert.ok(Math.abs(g1 - g2) < 0.001, 'distribution equalises the gaps');
  assert.equal(Math.round(gaps[0].left), 0, 'distribution keeps the first object still');
  assert.equal(Math.round(gaps[2].left), 300, 'distribution keeps the last object still');
  assert.deepEqual(arrange.distributeDeltas(spread.slice(0, 2), 'x').map((d) => d.dx), [0, 0], 'two objects are not distributed');

  /* ----------------------------------------------------------- snapping maths */
  const page = { w: 800, h: 1100 };
  const edgeSnap = snap.computeSnap({ left: 4, top: 120, width: 50, height: 50 }, [], page, 6);
  assert.equal(edgeSnap.dx, -4, 'dragging near the page edge pulls flush');
  assert.equal(edgeSnap.guideX, 0, 'the page edge is the guide');
  assert.equal(edgeSnap.dy, 0, 'a distant vertical edge does not move');

  const centreSnap = snap.computeSnap({ left: 352, top: 200, width: 100, height: 40 }, [], page, 6);
  assert.equal(centreSnap.dx, -2, 'centres snap to the page centre');
  assert.equal(centreSnap.guideX, 400, 'the guide sits on the page centre');

  const neighbour = { left: 500, top: 0, width: 100, height: 100 };
  const rightSnap = snap.computeSnap({ left: 597, top: 400, width: 50, height: 40 }, [neighbour], page, 6);
  assert.equal(rightSnap.dx, 3, 'neighbour edges attract within the threshold');
  assert.equal(rightSnap.guideX, 600, 'the neighbour edge is the guide');

  const loose = snap.computeSnap({ left: 200, top: 300, width: 40, height: 40 }, [neighbour], page, 6);
  assert.deepEqual([loose.dx, loose.dy, loose.guideX, loose.guideY], [0, 0, null, null], 'nothing snaps when everything is far away');

  const thresholded = snap.computeSnap({ left: 8, top: 300, width: 40, height: 40 }, [], page, 6);
  assert.equal(thresholded.dx, 0, 'snapping respects the threshold');
  const closeEnough = snap.computeSnap({ left: 5, top: 300, width: 40, height: 40 }, [], page, 6);
  assert.equal(closeEnough.dx, -5, 'just inside the threshold still snaps');

  const stacked = snap.computeSnap({ left: 30, top: 497, width: 40, height: 40 }, [{ left: 30, top: 0, width: 40, height: 500 }], page, 6);
  assert.equal(stacked.dy, 3, 'tops and bottoms snap vertically');
  assert.equal(stacked.guideY, 500, 'the horizontal guide follows the snapped edge');

  const gridSnap = snap.computeSnap({ left: 43, top: 203, width: 40, height: 40 }, [], page, 6, 40);
  assert.equal(gridSnap.dx, -3, 'grid lines pull objects to the grid when it is shown');
  assert.equal(gridSnap.dy, -3, 'both axes follow the grid');
  assert.equal(gridSnap.guideX, 40, 'the guide lands on the grid line');
  const offGrid = snap.computeSnap({ left: 60, top: 60, width: 10, height: 10 }, [], page, 6, 40);
  assert.equal(offGrid.dx, 0, 'grid snapping respects the threshold');
  const edgeWins = snap.computeSnap({ left: 44.5, top: 300, width: 20, height: 20 }, [{ left: 45, top: 0, width: 10, height: 10 }], page, 6, 40);
  assert.ok(Math.abs(edgeWins.dx - 0.5) < 0.001, 'a closer object edge outranks the grid');
  const noGrid = snap.computeSnap({ left: 43, top: 203, width: 40, height: 40 }, [], page, 6);
  assert.equal(noGrid.dx, 0, 'grid snapping is off unless the grid is visible');

  /* ------------------------------------------------------------ export layers */
  assert.equal(exporter.layerKeyFor('Frame / Outer rule', 'path'), 'Frame', 'prefixed objects share a layer');
  assert.equal(exporter.layerKeyFor('The Midnight Market', 'textbox'), 'Type', 'type gets its own layer');
  assert.equal(exporter.layerKeyFor('Background', 'rect'), 'Background', 'background stays separate');
  assert.equal(exporter.layerKeyFor('Panel 2', 'rect'), 'Objects', 'plain shapes collect together');
  assert.equal(exporter.layerKeyFor('Illustration / Path 3', 'path'), 'Illustration', 'illustration parts stay grouped');

  const plainSvg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><g id="a"><rect width="10" height="10"/></g><g id="b"><path d="M0 0h4"/></g><g id="c"><circle cx="2" cy="2" r="1"/></g></svg>';
  const layered = exporter.groupSvgIntoLayers(plainSvg, [
    { name: 'Frame / Path', type: 'path' },
    { name: 'Frame / Rect', type: 'rect' },
    { name: 'Title', type: 'textbox' },
  ]);
  assert.ok(layered.includes('data-layer="Frame"'), 'layers are named in the export');
  assert.ok(layered.includes('data-layer="Type"'), 'type is lifted into its own layer');
  assert.equal((layered.match(/<g[^>]*data-layer=/g) || []).length, 2, 'consecutive same-layer objects share one group');
  assert.equal(exporter.groupSvgIntoLayers(plainSvg, [{ name: 'Only one', type: 'path' }]), plainSvg, 'mismatched counts fall back to the plain SVG');

  console.log(JSON.stringify({
    result: 'PASS',
    authoredElements: HOLIDAY_ELEMENTS.length,
    curatedTemplates: HOLIDAY_TEMPLATES.length,
    elementStructuralPasses: elements.filter((x) => x.technicalStatus === 'pass').length,
    templateMetadataPasses: templates.filter((x) => x.technicalStatus === 'pass').length,
    exactOrPaintOnlyDuplicates: elements.filter((x) => x.originalityStatus === 'duplicate' || x.originalityStatus === 'near-duplicate').length,
    commercialApprovals: 0,
    searchHits: { elements: halloweenResults.length, templates: templateResults.length },
    vectorAssets: VECTOR_TEMPLATES.length,
    vectorFamilies: VECTOR_FAMILIES.length,
    icons: icons.ICONS.length,
    elementLibrary: library.ELEMENT_LIBRARY_SIZE,
    editableLeaves: assetCounts.reduce((a, b) => a + b, 0),
    averageLeavesPerAsset: Number((assetCounts.reduce((a, b) => a + b, 0) / assetCounts.length).toFixed(1)),
    tests: 602,
  }, null, 2));
} finally {
  await server.close();
  dom.window.close();
}
