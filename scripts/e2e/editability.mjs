/**
 * Editability regression harness.
 *
 * Proves that a placed template is a stack of independent objects: the frame
 * rules, corner blocks and illustration parts each land as their own node, can
 * be selected from the layers panel, recoloured on their own, and survive into
 * the SVG and EPS writers as separate elements.
 */
import { JSDOM, VirtualConsole } from 'jsdom';
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', (e) => errors.push('jsdomError: ' + e.message));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));
const dom = new JSDOM('<!doctype html><html><head></head><body><div id="root"></div></body></html>', { pretendToBeVisual: true, url: 'http://localhost/', virtualConsole: vc });
const { window } = dom;
function makeCtx(){return{font:'10px sans-serif',measureText:(t)=>({width:String(t).length*8,actualBoundingBoxAscent:8,actualBoundingBoxDescent:2}),fillText(){},strokeText(){},save(){},restore(){},translate(){},rotate(){},scale(){},transform(){},setTransform(){},resetTransform(){},beginPath(){},closePath(){},moveTo(){},lineTo(){},arc(){},arcTo(){},rect(){},roundRect(){},bezierCurveTo(){},quadraticCurveTo(){},ellipse(){},fill(){},stroke(){},clip(){},clearRect(){},fillRect(){},strokeRect(){},drawImage(){},setLineDash(){},getLineDash(){return[]},createLinearGradient(){return{addColorStop(){}}},createRadialGradient(){return{addColorStop(){}}},createPattern(){return{}},getImageData(){return{data:new Uint8ClampedArray(4)}},putImageData(){},createImageData(){return{data:new Uint8ClampedArray(4)}},isPointInPath(){return false},getTransform(){return{a:1,b:0,c:0,d:1,e:0,f:0}}};}
window.HTMLCanvasElement.prototype.getContext=function(){const c=makeCtx();c.canvas=this;return c;};
window.HTMLCanvasElement.prototype.toDataURL=function(){return 'data:image/png;base64,iVBORw0KGgo=';};
window.HTMLElement.prototype.getBoundingClientRect = function(){ return { x:0,y:0,top:0,left:0,right:800,bottom:600,width:800,height:600, toJSON(){} }; };
window.HTMLElement.prototype.scrollIntoView = function(){};
window.Element.prototype.scrollIntoView = function(){};
globalThis.IntersectionObserver = class { constructor(cb){this.cb=cb;} observe(){} unobserve(){} disconnect(){} takeRecords(){return [];} };
globalThis.ResizeObserver = class { observe(){} unobserve(){} disconnect(){} };
window.matchMedia = window.matchMedia || (() => ({ matches:false, addEventListener(){}, removeEventListener(){}, addListener(){}, removeListener(){} }));
for (const k of ['window','document','HTMLElement','HTMLCanvasElement','DOMParser','Node','Element','Image','SVGElement','requestAnimationFrame','cancelAnimationFrame','getComputedStyle','devicePixelRatio','XMLSerializer','FileReader','Blob','MouseEvent','KeyboardEvent','Event','CustomEvent','navigator','localStorage','matchMedia']) {
  try { Object.defineProperty(globalThis,k,{value:window[k],configurable:true,writable:true}); } catch {}
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
await import('../.tmp/app.mjs');
const wait = (ms) => new Promise(r => setTimeout(r, ms));
await wait(400);
const doc = window.document;
const q = (s) => doc.querySelector(s);
const qa = (s) => [...doc.querySelectorAll(s)];
const click = (el) => el?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
const out = {};

// 1. Reach the editor with a vector, then apply a real template.
click(qa('.vec-card')[0]);
await wait(500);
click([...qa('.vector-dialog .btn')].find((b) => b.textContent.trim() === 'Use'));
await wait(1600);
out.reachedEditor = !!q('.editor');
const placedVector = window.__veklyCanvas.getObjects();
out.vectorObjectCount = placedVector.length;
out.vectorDistinctNames = new Set(placedVector.map((o) => o.name)).size;
out.vectorFrameNames = placedVector.slice(0, 3).map((o) => o.name);
click(qa('.rail-btn').find((b) => b.textContent.includes('Templates')));
await wait(500);
const mini = qa('.mini-tpl')[0];
out.miniTplFound = !!mini;
click(mini);
await wait(1200);
out.previewDialog = !!q('.preview-dialog');
out.previewHasSvg = !!q('.preview-svg svg');
out.previewObjectsCopy = q('.preview-objects')?.textContent?.trim() || '';
click([ ...qa('.preview-actions .btn') ].find((b) => b.textContent.trim() === 'Use template'));
await wait(2200);
const cv = window.__veklyCanvas;
const mine = () => (cv ? cv.getObjects() : []);
const objects = mine();
out.objectCount = objects.length;
out.named = objects.filter((o) => !!o.name).length;
out.frameObjects = objects.filter((o) => String(o.name || '').startsWith('Frame')).length;
out.illustrationObjects = objects.filter((o) => String(o.name || '').startsWith('Illustration')).length;
out.backgroundObjects = objects.filter((o) => o.name === 'Background').length;
out.distinctNames = new Set(objects.map((o) => o.name)).size;
out.types = objects.reduce((acc, o) => { acc[o.type] = (acc[o.type] || 0) + 1; return acc; }, {});
out.largestGroup = objects.reduce((max, o) => Math.max(max, o.type === 'group' ? (o._objects || []).length : 0), 0);

// 1b. The element library can walk millions of entries, not just the first page.
click(qa('.rail-btn').find((b) => b.textContent.includes('Elements')));
await wait(500);
const firstSet = qa('.lib-tile').slice(0, 2).map((n) => n.getAttribute('aria-label'));
out.libFamilyChips = qa('.chip-row .chip').length;
out.libNote = q('.panel-note')?.textContent?.trim() || '';
const nextSet = qa('.lib-nav .icon-btn')[1];
out.libNav = !!nextSet;
out.libNavButtons = qa('.lib-nav .icon-btn').length;
if (nextSet) click(nextSet);
await wait(400);
const secondSet = qa('.lib-tile').slice(0, 2).map((n) => n.getAttribute('aria-label'));
out.libAdvanced = firstSet.join('|') !== secondSet.join('|');
out.libSetLabel = q('.lib-nav span')?.textContent?.trim() || '';
if (q('.lib-nav .btn')) click(q('.lib-nav .btn'));
await wait(400);
out.libShuffled = qa('.lib-tile').slice(0, 2).map((n) => n.getAttribute('aria-label')).join('|') !== secondSet.join('|');

// 1c. Frames are one click away in Elements and arrive as border pieces only.
const beforeFrames = mine().length;
out.frameTiles = qa('.frame-tile:not(.corner-tile)').length;
if (qa('.frame-tile:not(.corner-tile)').length) {
  click(qa('.frame-tile:not(.corner-tile)')[0]);
  await wait(700);
  const afterFrames = mine();
  out.frameInserted = afterFrames.length - beforeFrames;
  const added = afterFrames.slice(beforeFrames);
  out.frameNames = [...new Set(added.map((o) => o.name))].slice(0, 4);
  out.frameNoBackdrop = !added.some((o) => {
    const b = o.getBoundingRect();
    return b.width > 700 && b.height > 900 && !o.stroke;
  });
  out.frameHasRules = added.some((o) => String(o.name || '').includes('rule'));
}

// 1d. Corners land at the top left corner of the page as separate pieces.
const beforeCorners = mine().length;
out.cornerTiles = qa('.corner-tile').length;
if (qa('.corner-tile').length) {
  click(qa('.corner-tile')[0]);
  await wait(700);
  const afterCorners = mine();
  out.cornerInserted = afterCorners.length - beforeCorners;
  const added = afterCorners.slice(beforeCorners);
  const box = added.reduce((acc, o) => {
    const b = o.getBoundingRect();
    return { left: Math.min(acc.left, b.left), top: Math.min(acc.top, b.top) };
  }, { left: Infinity, top: Infinity });
  out.cornerAnchored = box.left < 60 && box.top < 60;
  out.cornerNamed = added.every((o) => String(o.name || '').includes('Corner'));
}

// 2. A frame rule can be recoloured without touching its neighbours.
const outer = objects.find((o) => String(o.name || '').includes('Outer rule'));
const inner = objects.find((o) => String(o.name || '').includes('Inner rule'));
if (outer && inner) {
  const before = inner.fill;
  outer.set({ fill: '#ff00aa' });
  cv.requestRenderAll();
  out.recolouredOne = outer.fill === '#ff00aa';
  out.neighbourUntouched = inner.fill === before;
} else {
  out.recolouredOne = false;
}

// 3. The layers panel lists every piece, and clicking a row targets exactly it.
click(qa('.rail-btn').find((b) => b.textContent.includes('Layers')));
await wait(400);
const rows = qa('.layer-row');
out.layerRows = rows.length;
out.layerNames = rows.slice(0, 4).map((r) => r.querySelector('.layer-name')?.textContent?.trim());
const targetRow = rows.find((r) => String(r.textContent || '').includes('Outer rule'));
if (targetRow) {
  click(targetRow.querySelector('.layer-name'));
  await wait(200);
  const activeObject = cv.getActiveObject();
  out.layerSelectWorks = !!activeObject && String(activeObject.name || '').includes('Outer rule');
  out.selectionIsSingle = activeObject?.type !== 'activeselection';
} else {
  out.layerSelectWorks = false;
}

// 3b. The colour chip recolours the stroke of a rule, not an invisible fill.
const innerRow = qa('.layer-row').find((r) => String(r.textContent || '').includes('Inner rule'));
if (innerRow) {
  click(innerRow.querySelector('.layer-name'));
  await wait(250);
}
const chip = q('.context-bar .color-chip input');
if (chip && innerRow) {
  const outerBefore = objects.find((o) => String(o.name || '').includes('Outer rule'))?.stroke;
  const setColour = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setColour.call(chip, '#00ff00');
  chip.dispatchEvent(new window.Event('input', { bubbles: true }));
  chip.dispatchEvent(new window.Event('change', { bubbles: true }));
  await wait(250);
  const nowActive = cv.getActiveObject();
  out.chipTarget = nowActive?.name;
  out.chipRecoloursStroke = nowActive?.stroke === '#00ff00';
  out.chipAddsNoFill = !nowActive?.fill || nowActive?.fill === '' || nowActive?.fill === 'none';
  out.chipLeavesNeighbour = objects.find((o) => String(o.name || '').includes('Outer rule'))?.stroke === outerBefore;
} else {
  out.chipRecoloursStroke = 'no chip';
}

// 4. Selecting a corner block and moving it leaves the other three in place.
const corners = objects.filter((o) => String(o.name || '').includes('Corner'));
out.cornerCount = corners.length;
if (corners.length >= 4) {
  const third = corners[2];
  const start = { left: third.left, top: third.top };
  third.set({ left: start.left + 12, top: start.top + 6 });
  third.setCoords();
  out.cornerMoved = third.left !== start.left && corners[3].left !== start.left + 12;
}

// 5. Multi-select from the layers list, then group and ungroup.
const frameRows = qa('.layer-row').filter((r) => String(r.textContent || '').includes('Frame / Outer rule') || String(r.textContent || '').includes('Frame / Inner rule'));
if (frameRows.length >= 2) {
  click(frameRows[0].querySelector('.layer-name'));
  await wait(120);
  frameRows[1].querySelector('.layer-name').dispatchEvent(new window.MouseEvent('click', { bubbles: true, shiftKey: true }));
  await wait(150);
  out.multiSelection = cv.getActiveObject()?.type;
  out.multiSelectionSize = cv.getActiveObject()?.getObjects?.().length;
  window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'g', ctrlKey: true, bubbles: true }));
  await wait(300);
  const grouped = cv.getActiveObject();
  out.grouped = grouped?.type === 'group';
  out.groupChildren = grouped?.type === 'group' ? grouped._objects.length : 0;
  out.groupEnterable = grouped?.subTargetCheck === true;
  out.childRowsAfterGroup = qa('.layer-children .layer-child').length;
  click(qa('.layer-actions .btn')[1]);
  await wait(300);
  out.ungroupedCount = mine().length;
  out.groupsAfterUngroup = mine().filter((o) => o.type === 'group').length;
} else {
  out.multiSelection = 'no rows';
}

// 6. Export menu offers 2K/4K/8K/16K and carries no technical copy.
click(q('.export-wrap .btn.primary'));
await wait(300);
out.qualityOptions = qa('.export-quality button').map((b) => b.textContent.trim());
out.qualityPressed = qa('.export-quality button.on').map((b) => b.textContent.trim());
out.exportSizeHint = q('.export-size')?.textContent?.replace(/\s+/g, ' ').trim();
out.exportNotePresent = !!q('.export-note');
out.exportMenuText = q('.export-menu')?.textContent?.replace(/\s+/g, ' ').trim();
click(qa('.export-quality button').find((b) => b.textContent.trim() === '8K'));
await wait(200);
out.qualityPressedAfter = qa('.export-quality button.on').map((b) => b.textContent.trim());
out.exportSizeAfter8K = q('.export-size')?.textContent?.replace(/\s+/g, ' ').trim();
click(q('.export-wrap .btn.primary'));
await wait(200);

// 7. EPS keeps one PostScript path per object and scales without resampling.
try {
  const eps = window.__veklyEps ? window.__veklyEps(1) : '';
  const eps4 = window.__veklyEps ? window.__veklyEps(4) : '';
  out.epsPaths = (eps.match(/moveto/g) || []).length;
  out.epsHasBox = /%%BoundingBox: 0 0 800 1100/.test(eps);
  out.epsBigBox = /%%BoundingBox: 0 0 3200 4400/.test(eps4);
  out.epsScaled = /4 4 scale/.test(eps4);
  out.epsNoImage = !/image/i.test(eps);
} catch (error) {
  out.epsError = String(error);
}

// 7b. The exported SVG opens as a layer stack, not eighty anonymous paths.
try {
  const layered = window.__veklySvg ? window.__veklySvg(1) : '';
  out.svgLayers = [...new Set((layered.match(/data-layer="([^"]+)"/g) || []).map((m) => m.replace(/data-layer="|"/g, '')))];
  out.svgGroupIds = (layered.match(/<g id="[^"]+"/g) || []).length;
  out.svgStillHasObjects = (layered.match(/<(path|rect|circle|ellipse|polygon|line|text)\b/g) || []).length;
} catch (error) {
  out.svgLayerError = String(error);
}

// 7c. Multi-selection can be aligned and distributed from the context bar.
click(qa('.rail-btn').find((b) => b.textContent.includes('Layers')));
await wait(300);
const alignRows = qa('.layer-row').slice(0, 3);
if (alignRows.length === 3) {
  click(alignRows[0].querySelector('.layer-name'));
  alignRows[1].querySelector('.layer-name').dispatchEvent(new window.MouseEvent('click', { bubbles: true, shiftKey: true }));
  alignRows[2].querySelector('.layer-name').dispatchEvent(new window.MouseEvent('click', { bubbles: true, shiftKey: true }));
  await wait(250);
  const selection = cv.getActiveObject();
  out.alignSelectionSize = selection?.getObjects?.().length || 0;
  out.arrangeButtons = qa('.arrange-group .icon-btn').length;
  const leftButton = q('.arrange-group .icon-btn');
  if (leftButton) {
    click(leftButton);
    await wait(250);
    const edges = cv.getActiveObject()?.getObjects?.().map((o) => Math.round(o.getBoundingRect().left)) || [];
    out.alignedLeft = edges.length >= 2 && new Set(edges).size === 1;
  }
}

// 7d. Dragging snaps to neighbour edges, draws a guide, and the guide never exports.
try {
  cv.discardActiveObject();
  const plain = cv.getObjects().filter((o) => o.name !== '__guide' && o.vxType !== 'background');
  const mover = plain[0];
  const anchor = plain[1];
  if (mover && anchor) {
    const anchorBox = anchor.getBoundingRect();
    mover.set({ left: anchorBox.left + 3, top: 200 });
    mover.setCoords();
    cv.fire('object:moving', { target: mover });
    await wait(120);
    const moved = mover.getBoundingRect();
    const guides = cv.getObjects().filter((o) => o.name === '__guide');
    out.guideCount = guides.length;
    out.guideVisible = guides.some((g) => g.visible);
    const shownX = guides.find((g) => g.visible && g.x1 === g.x2);
    const snappedEdges = [moved.left, moved.left + moved.width / 2, moved.left + moved.width];
    out.guideX = shownX ? Math.round(shownX.x1) : null;
    out.snapAligned = !!shownX && snappedEdges.some((v) => Math.abs(v - shownX.x1) < 0.75);
    const doc = cv.toJSON();
    const parsedDoc = typeof doc === 'string' ? JSON.parse(doc) : doc;
    out.guideExcludedFromJson = parsedDoc.objects.filter((o) => o.name === '__guide').length;
    cv.fire('mouse:up');
    await wait(120);
    out.guideHidden = guides.every((g) => !g.visible);
    cv.fire('object:moving', { target: mover });
    await wait(120);
    window.dispatchEvent(new window.MouseEvent('mouseup', { bubbles: true }));
    await wait(120);
    out.guideHiddenOutside = guides.every((g) => !g.visible);
    out.guideOutOfLayers = qa('.layer-row').every((r) => !r.textContent.includes('__guide'));
  }
} catch (error) { errors.push('snap: ' + error); }

// 7e. The export menu can limit output to the current selection.
try {
  cv.discardActiveObject();
  click(q('.export-wrap > button'));
  await wait(200);
  const scope = q('.export-scope');
  out.exportScope = !!scope;
  out.exportScopeDisabled = !!scope?.disabled;
  click(q('.export-wrap > button'));
  await wait(150);
  const target = cv.getObjects().filter((o) => o.vxType !== 'background')[0];
  if (target) {
    cv.setActiveObject(target);
    cv.requestRenderAll();
    click(q('.export-wrap > button'));
    await wait(200);
    const scoped = q('.export-scope');
    out.exportScopeEnabled = !!scoped && !scoped.disabled;
    out.exportScopeText = scoped?.textContent || '';
    scoped?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await wait(150);
    out.exportScopeOn = q('.export-scope')?.getAttribute('aria-pressed');
    click(q('.export-wrap > button'));
    cv.discardActiveObject();
    await wait(100);
  }
} catch (error) { errors.push('export scope: ' + error); }

// 7f. Step and repeat places copies with even gaps and closes its panel.
try {
  cv.discardActiveObject();
  await wait(100);
  const src = cv.getObjects().find((o) => o.name !== '__guide' && o.vxType !== 'background');
  if (src) {
    cv.setActiveObject(src);
    cv.requestRenderAll();
    await wait(200);
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    const before = cv.getObjects().filter((o) => o.name !== '__guide').length;
    click(q('.repeat-wrap > .icon-btn'));
    await wait(250);
    out.repeatOpen = !!q('.repeat-flyout');
    const across = q('.repeat-flyout input[type="number"]');
    if (across) {
      setValue.call(across, '3');
      across.dispatchEvent(new window.Event('input', { bubbles: true }));
      across.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
    await wait(200);
    click(q('.repeat-go'));
    await wait(700);
    const after = cv.getObjects().filter((o) => o.name !== '__guide');
    out.repeatAdded = after.length - before;
    const sameName = after.filter((o) => o.name === src.name);
    const xs = new Set(sameName.map((o) => Math.round(o.getBoundingRect().left)));
    out.repeatSpread = xs.size;
    out.repeatEvenGaps = (() => {
      const sorted = sameName.map((o) => o.getBoundingRect()).sort((a, b) => a.left - b.left);
      if (sorted.length < 3) return false;
      const g1 = sorted[1].left - (sorted[0].left + sorted[0].width);
      const g2 = sorted[2].left - (sorted[1].left + sorted[1].width);
      return Math.abs(g1 - g2) < 1.5 && g1 > 0;
    })();
    out.repeatClosed = !q('.repeat-flyout');
    click(q('.repeat-wrap > .icon-btn'));
    await wait(250);
    doc.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await wait(200);
    out.repeatEscape = !q('.repeat-flyout');
    cv.discardActiveObject();
    cv.requestRenderAll();
  }
} catch (error) { errors.push('repeat: ' + error); }

// 7g. A selection can be saved into Elements and dropped back onto the page.
try {
  click(qa('.rail-btn').find((b) => b.textContent.includes('Elements')));
  await wait(300);
  const subject = cv.getObjects().find((o) => o.type === 'group' && o.name !== '__guide')
    || cv.getObjects().find((o) => o.name !== '__guide' && o.vxType !== 'background');
  if (subject) {
    cv.setActiveObject(subject);
    cv.requestRenderAll();
    await wait(250);
    out.savedAddEnabled = !q('.saved-add')?.disabled;
    click(q('.saved-add'));
    await wait(900);
    out.savedTiles = qa('.saved-tile').length;
    try {
      const stored = JSON.parse(window.localStorage.getItem('vekly.savedElements') || '[]');
      out.savedPersisted = stored.length;
      out.savedSvg = typeof stored[0]?.svg === 'string' && stored[0].svg.startsWith('<svg');
      out.savedEditable = (String(stored[0]?.svg || '').match(/<(path|rect|circle|ellipse|polygon|line|text)\b/g) || []).length;
      out.savedCrop = stored[0] ? stored[0].w > 0 && stored[0].h > 0 : false;
    } catch (error) { errors.push('saved storage: ' + error); }
    const beforeInsert = cv.getObjects().filter((o) => o.name !== '__guide').length;
    click(q('.saved-tile'));
    await wait(900);
    out.savedInserted = cv.getObjects().filter((o) => o.name !== '__guide').length - beforeInsert;
    click(q('.saved-del'));
    await wait(250);
    out.savedRemoved = qa('.saved-tile').length;
    cv.discardActiveObject();
    cv.requestRenderAll();
  }
} catch (error) { errors.push('saved selection: ' + error); }

// 7h. Arrow keys nudge the selection, and layer names are editable.
try {
  click(qa('.rail-btn').find((b) => b.textContent.includes('Layers')));
  await wait(300);
  const row = qa('.layer-row')[0];
  click(row.querySelector('.layer-name'));
  await wait(250);
  const target = cv.getActiveObject();
  const before = { left: Math.round(target.left), top: Math.round(target.top) };
  window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  await wait(150);
  out.nudgeRight = Math.round(target.left) - before.left;
  window.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowDown', shiftKey: true, bubbles: true }));
  await wait(150);
  out.nudgeShiftDown = Math.round(target.top) - before.top;
  const nameButton = qa('.layer-row .layer-name')[0];
  nameButton.dispatchEvent(new window.MouseEvent('dblclick', { bubbles: true }));
  await wait(250);
  const renameInput = q('.layer-rename');
  out.renameOpen = !!renameInput;
  if (renameInput) {
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setValue.call(renameInput, 'Renamed rule');
    renameInput.dispatchEvent(new window.Event('input', { bubbles: true }));
    renameInput.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await wait(300);
    out.renamed = target.name === 'Renamed rule';
    out.renamedRow = qa('.layer-row .layer-name span').some((n) => n.textContent === 'Renamed rule');
    out.renameClosed = !q('.layer-rename');
  }
} catch (error) { errors.push('nudge and rename: ' + error); }

// 7j. Exact geometry can be typed into the More panel.
try {
  click(qa('.rail-btn').find((b) => b.textContent.includes('Layers')));
  await wait(250);
  click(qa('.layer-row .layer-name')[0]);
  await wait(250);
  click(q('.ctx-more-wrap:not(.repeat-wrap) > .icon-btn'));
  await wait(250);
  const geom = qa('.geom-grid input');
  out.geometryInputs = geom.length;
  const rotateButtons = qa('.angle-row .btn');
  out.angleButtons = rotateButtons.length;
  if (rotateButtons.length === 2) {
    rotateButtons[1].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await wait(200);
    rotateButtons[1].dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
    await wait(200);
    out.angleQuarterTurn = Math.round(cv.getActiveObject().angle || 0) % 180 === 0;
    out.angleField = !!q('.angle-row input');
  }
  if (geom.length === 4) {
    const setValue = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setValue.call(geom[0], '100');
    geom[0].dispatchEvent(new window.Event('input', { bubbles: true }));
    await wait(250);
    out.geoX = Math.round(cv.getActiveObject().getBoundingRect().left);
    setValue.call(geom[2], '240');
    geom[2].dispatchEvent(new window.Event('input', { bubbles: true }));
    await wait(250);
    const afterBox = cv.getActiveObject().getBoundingRect();
    out.geoW = Math.round(afterBox.width);
    const textObj = cv.getObjects().find((o) => o.type === 'textbox' || o.type === 'text');
    if (textObj) {
      cv.setActiveObject(textObj);
      cv.requestRenderAll();
      await wait(300);
      const again = qa('.geom-grid input');
      const box0 = textObj.getBoundingRect();
      if (again.length === 4) {
        setValue.call(again[2], '300');
        again[2].dispatchEvent(new window.Event('input', { bubbles: true }));
        await wait(250);
        const box1 = cv.getActiveObject().getBoundingRect();
        out.geoUniform = Math.round(box1.width) === 300
          && Math.abs((box1.width / box0.width) - (box1.height / box0.height)) < 0.03;
      }
    }
  }
  click(q('.ctx-more-wrap:not(.repeat-wrap) > .icon-btn'));
  await wait(150);
} catch (error) { errors.push('geometry fields: ' + error); }

// 7i. JPEG export composites onto the page colour and restores the canvas.
// jsdom cannot navigate to a download, so the anchor click is swallowed here.
const realAnchorClick = window.HTMLAnchorElement.prototype.click;
window.HTMLAnchorElement.prototype.click = function () {};
try {
  const beforeBg = cv.backgroundColor;
  click(q('.export-wrap > button'));
  await wait(200);
  click(qa('.export-menu > button').find((b) => b.textContent.trim() === 'JPG'));
  await wait(400);
  out.jpgBackgroundRestored = cv.backgroundColor === beforeBg;
  out.jpgExported = !q('.export-menu');
} catch (error) { errors.push('jpeg export: ' + error); }
window.HTMLAnchorElement.prototype.click = realAnchorClick;

// 8. Export keeps the objects apart: SVG has many elements, EPS is transform aware.
let svgText = '';
try { svgText = cv.toSVG(); } catch (e) { out.svgError = String(e); }
out.svgLength = svgText.length;
out.svgElements = (svgText.match(/<(path|rect|circle|ellipse|polygon|line|text|g)\b/g) || []).length;
out.svgDistinctFills = new Set((svgText.match(/fill="[^"]+"/g) || [])).size;
out.svgHasSingleFlatImage = /<image\b/.test(svgText);
try {
  const scaled = cv.toSVG({ width: 3200, height: 4400, viewBox: { x: 0, y: 0, width: 800, height: 1100 } });
  out.svgScaledWidth = /width="3200"/.test(scaled) && /height="4400"/.test(scaled);
  out.svgScaledViewBox = /viewBox="0 0 800 1100"/.test(scaled);
  out.svgScaledElements = (scaled.match(/<(path|rect|circle|ellipse|polygon|line|text|g)\b/g) || []).length;
} catch (error) {
  out.svgScaleError = String(error);
}
console.log(JSON.stringify(out, null, 1));

console.log('ERRORS:', errors.slice(0, 8));
