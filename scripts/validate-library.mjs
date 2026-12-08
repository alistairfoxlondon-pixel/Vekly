import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createServer } from 'vite';

const dom = new JSDOM('<!doctype html><html><body></body></html>');
globalThis.DOMParser = dom.window.DOMParser;
globalThis.XMLSerializer = dom.window.XMLSerializer;
const server = await createServer({ configFile: './vite.config.ts', optimizeDeps: { noDiscovery: true, entries: [] }, server: { middlewareMode: true } });
try {
  const [{ HOLIDAY_ELEMENTS, HOLIDAY_TEMPLATES }, quality, exporter, svgSafety, catalog, elementSearch, templatePreview, vectors, icons] = await Promise.all([
    server.ssrLoadModule('/src/lib/holiday.ts'),
    server.ssrLoadModule('/src/lib/assetQuality.ts'),
    server.ssrLoadModule('/src/lib/exporters.ts'),
    server.ssrLoadModule('/src/lib/svgSafety.ts'),
    server.ssrLoadModule('/src/lib/catalog.ts'),
    server.ssrLoadModule('/src/lib/assetSearch.ts'),
    server.ssrLoadModule('/src/lib/templatePreview.ts'),
    server.ssrLoadModule('/src/lib/vectorTemplates.ts'),
    server.ssrLoadModule('/src/lib/iconSet.ts'),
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
    tests: 38,
  }, null, 2));
} finally {
  await server.close();
  dom.window.close();
}
