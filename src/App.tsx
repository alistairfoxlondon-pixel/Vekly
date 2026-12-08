import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import {
  Canvas, Rect, Circle, Ellipse, Triangle, Line, Polygon, Path, Textbox, FabricImage, PencilBrush, Group,
  loadSVGFromString, util as fabricUtil,
} from 'fabric';
import {
  Search, Plus, Undo2, Redo2, Download, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Upload, Type, Shapes,
  Layers, Sparkles, Trash2, Copy, Lock, Eye, EyeOff, Image as ImageIcon, Palette, X, Check, Bold, Italic,
  Underline, PenTool, Maximize2, Save, Star, Square, Circle as CircleIcon, Triangle as TriangleIcon, Minus,
  ArrowUp, ArrowDown, Home, RefreshCw, FolderOpen, Eraser, MousePointer2, AlignLeft, AlignCenter, AlignRight,
  Ungroup, SlidersHorizontal, Pencil, LetterSpacing, LineHeight, PanelLeftClose, PanelLeftOpen, BringToFront,
  SendToBack,
} from 'lucide-react';
import {
  CATEGORIES, FONTS, GOOGLE_FONTS, MOTIFS, PALETTES, SYSTEM_FONTS, TEMPLATE_KINDS,
  assetSvg, ensureFontLoaded, getAsset, getGeneratedElement, getPalette, hasMoreTemplateResults, preloadFontPreviews, rngFor, searchTemplates,
  type AssetSpec, type TemplateKind, type TemplateSpec,
} from './lib/catalog';
import { HOLIDAY_ELEMENTS, HOLIDAY_TEMPLATES } from './lib/holiday';
import { inspectHolidayLibrary, inspectHolidayTemplates } from './lib/assetQuality';
import { searchElementCatalog } from './lib/assetSearch';
import { createTemplatePreviewUrl } from './lib/templatePreview';
import { sanitizeSvgForImport, svgDataUrlToText, svgTextToDataUrl } from './lib/svgSafety';
import { generateAiBackground, proceduralBackground, removeBackgroundAI, srcToDataURL, upscaleAI } from './lib/ai';
import { exportAI, exportEPS, exportJSON, exportPDF, exportPSD, exportRaster, exportSVG } from './lib/exporters';
import { deleteProject, listProjects, saveProject, uid, type SavedProject } from './lib/projects';

type Tab = 'templates' | 'elements' | 'text' | 'uploads' | 'brand' | 'ai' | 'layers' | 'projects';
type Pending = { kind: 'template'; spec: TemplateSpec } | { kind: 'blank'; w: number; h: number; label: string } | { kind: 'project'; project: SavedProject };
const ACCENT = '#7C3AED';

function hexLuminance(hex: string): number {
  const m = hex.match(/^#?([0-9a-f]{6})$/i);
  if (!m) return 0.1;
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}
function textOn(bg: string): string {
  return hexLuminance(bg) > 0.35 ? '#141414' : '#FFFFFF';
}
function starPoints(cx: number, cy: number, outer: number, inner: number, n = 5) {
  const pts: { x: number; y: number }[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? outer : inner; const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  }
  return pts;
}
const curatedTemplates: TemplateSpec[] = HOLIDAY_TEMPLATES.map((t, i) => ({
  index: -i - 1, kind: t.kind, ...TEMPLATE_KINDS[t.kind], paletteIndex: 0,
  layout: t.layout, industry: t.event, title: t.title, subtitle: t.subtitle, cta: t.cta,
  motifId: t.motif, headlineFont: 'Georgia', bodyFont: 'Arial',
}));
function queryMatches(query: string, ...fields: string[]): boolean {
  const tokens = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!tokens.length) return true;
  const searchable = fields.join(' ').toLowerCase();
  return tokens.every((token) => searchable.includes(token));
}

function TemplatePreview({ spec, h = 168 }: { spec: TemplateSpec; h?: number }) {
  const curated = spec.index < 0 ? HOLIDAY_TEMPLATES[-spec.index - 1] : undefined;
  const curatedMotif = curated && HOLIDAY_ELEMENTS.find((item) => item.id === curated.motif);
  const pal = getPalette(spec.paletteIndex);
  const motif = getAsset(spec.index, 3);
  const svg = assetSvg({ ...motif, motifId: spec.motifId, paletteIndex: spec.paletteIndex, rotation: 0, cluster: false });
  if (curated && curatedMotif) return <div className="curated-thumb" style={{ height: h, background: curated.background, color: curated.ink }}><span className="curated-thumb-motif" dangerouslySetInnerHTML={{ __html: curatedMotif.svg }} /><span className="curated-thumb-event" style={{ color: curated.accent }}>{curated.event}</span><strong>{curated.title}</strong><small>{curated.subtitle}</small></div>;
  const blockClass = spec.layout.includes('Bottom') ? 'tpl-block bottom'
    : spec.layout.includes('Top') ? 'tpl-block top'
    : spec.layout.includes('Split') || spec.layout.includes('Side') || spec.layout.includes('Rail') ? 'tpl-block' : '';
  return (
    <div className={`tpl-preview${blockClass === 'tpl-block' ? ' with-side' : ''}`} style={{ height: h, background: pal.colors[4] }}>
      {blockClass && <div className={blockClass} style={{ background: pal.colors[0] }} />}
      <div className="tpl-circle" style={{ background: pal.colors[1] }} />
      <div className="tpl-motif" dangerouslySetInnerHTML={{ __html: svg }} />
      <div className="tpl-title" style={{ color: pal.colors[3], fontFamily: spec.headlineFont }}>{spec.title}</div>
      <div className="tpl-cta" style={{ background: pal.colors[0], color: textOn(pal.colors[0]), fontFamily: spec.bodyFont }}>{spec.cta}</div>
    </div>
  );
}

/** Auto-loads more content when scrolled into view, with a three-dot loading animation. */
function InfiniteLoader({ onLoadMore }: { onLoadMore: () => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const cbRef = useRef(onLoadMore);
  cbRef.current = onLoadMore;
  const busyRef = useRef(false);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer: number | undefined;
    const ob = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting) || busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      timer = window.setTimeout(() => {
        cbRef.current();
        busyRef.current = false;
        setBusy(false);
      }, 450);
    }, { rootMargin: '260px' });
    ob.observe(el);
    return () => { ob.disconnect(); window.clearTimeout(timer); };
  }, []);
  return (
    <div ref={ref} className="load-more">
      {busy && <span className="load-dots" aria-label="Loading more"><i /><i /><i /></span>}
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<'home' | 'editor'>('home');
  const [previewSpec, setPreviewSpec] = useState<TemplateSpec | null>(null);
  const [elementPreview, setElementPreview] = useState<{ id: string; label: string; svg: string } | null>(null);
  const [elementPreviewBg, setElementPreviewBg] = useState<'checker' | 'light' | 'dark'>('checker');
  const [elementPreviewZoom, setElementPreviewZoom] = useState(1);
  const [previewImage, setPreviewImage] = useState('');
  const [previewError, setPreviewError] = useState(false);
  const [previewAttempt, setPreviewAttempt] = useState(0);
  const [tab, setTab] = useState<Tab>('templates');
  const [title, setTitle] = useState('Untitled design');
  const [design, setDesign] = useState({ w: 800, h: 1100 });
  const [fit, setFit] = useState(0.4);
  const [zoomFactor, setZoomFactor] = useState(1);
  const [tick, setTick] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState('');
  const [exportOpen, setExportOpen] = useState(false);
  const [ctxMore, setCtxMore] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);
  const [fontQuery, setFontQuery] = useState('');
  const [pageBg, setPageBg] = useState('#FFFFFF');
  const [rasterScale, setRasterScale] = useState(2);
  const [showGrid, setShowGrid] = useState(false);
  const [drawMode, setDrawMode] = useState(false);
  const [drawColor, setDrawColor] = useState('#111827');
  const [drawWidth, setDrawWidth] = useState(5);
  const [uploads, setUploads] = useState<string[]>([]);
  const [projects, setProjects] = useState<SavedProject[]>(() => listProjects());
  const [pageMeta, setPageMeta] = useState<{ w: number; h: number }[]>([{ w: 800, h: 1100 }]);
  const [currentPage, setCurrentPage] = useState(0);
  const [thumbs, setThumbs] = useState<string[]>([]);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);
  const [homeQuery, setHomeQuery] = useState('');
  const [homeKind, setHomeKind] = useState('All');
  const [homeCount, setHomeCount] = useState(24);
  const [panelQuery, setPanelQuery] = useState('');
  const [panelKind, setPanelKind] = useState('All');
  const [panelCount, setPanelCount] = useState(24);
  const [catQuery, setCatQuery] = useState('');
  const [catIndex, setCatIndex] = useState(0);
  const [assetOffset, setAssetOffset] = useState(0);
  const [genOffset, setGenOffset] = useState(0);
  const [catPickerOpen, setCatPickerOpen] = useState(false);
  const [catPickerQuery, setCatPickerQuery] = useState('');
  const [searchCount, setSearchCount] = useState(24);
  const [aiPrompt, setAiPrompt] = useState('calm ocean waves, flat illustration, soft light');
  const [aiBusy, setAiBusy] = useState('');
  const [bgSeed, setBgSeed] = useState(1);
  const [upscaleScale, setUpscaleScale] = useState<2 | 4>(2);
  const [presetText, setPresetText] = useState('Your text here');
  const deferredHomeQuery = useDeferredValue(homeQuery);
  const deferredPanelQuery = useDeferredValue(panelQuery);
  const deferredCatQuery = useDeferredValue(catQuery);

  const canvasElRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<any>(null);
  const designRef = useRef({ w: 800, h: 1100 });
  const pagesRef = useRef<{ json: string; w: number; h: number }[]>([]);
  const currentPageRef = useRef(0);
  const applyingRef = useRef(false);
  const historyRef = useRef<{ undo: string[]; redo: string[] }>({ undo: [], redo: [] });
  const historyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pendingRef = useRef<Pending | null>(null);
  const clipboardRef = useRef<any>(null);
  const projectIdRef = useRef(uid());
  const fileRef = useRef<HTMLInputElement>(null);
  const bgBackgrounds = useMemo(() => Array.from({ length: 6 }, (_, i) => proceduralBackground(720, 720, `bg-${bgSeed}-${i}`)), [bgSeed]);
  const holidayAssetChecks = useMemo(() => inspectHolidayLibrary(HOLIDAY_ELEMENTS), []);
  const holidayTemplateChecks = useMemo(() => inspectHolidayTemplates(HOLIDAY_TEMPLATES), []);
  useEffect(() => () => { if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current); }, []);

  const bump = () => setTick((t) => t + 1);
  const showToast = (m: string) => { setToast(m); if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current); toastTimerRef.current = window.setTimeout(() => { setToast(''); toastTimerRef.current = null; }, 3200); };
  const showElementPreview = (item: { id: string; label: string; svg: string }) => { setElementPreview(item); setElementPreviewZoom(1); setElementPreviewBg('checker'); };
  const c = () => canvasRef.current;
  const active = () => c()?.getActiveObject() ?? null;

  /* ---------------- fit / zoom ---------------- */
  const fitStage = () => {
    const wrap = wrapRef.current; if (!wrap) return;
    const { w, h } = designRef.current;
    const base = Math.min((wrap.clientWidth - 64) / w, (wrap.clientHeight - 110) / h);
    setFit(Math.max(0.05, base * zoomFactor));
  };
  useEffect(() => { fitStage(); }, [zoomFactor, design.w, design.h, view]);
  useEffect(() => { if (tab === 'text' || view === 'home') preloadFontPreviews(); }, [tab, view]);
  useEffect(() => {
    const wrap = wrapRef.current; if (!wrap) return;
    const ro = new ResizeObserver(() => fitStage());
    ro.observe(wrap); return () => ro.disconnect();
  }, [view, zoomFactor, design.w, design.h]);

  function setDesignSize(w: number, h: number) {
    designRef.current = { w, h }; setDesign({ w, h });
    const cv = c(); if (cv) cv.setDimensions({ width: w, height: h });
  }

  /* ---------------- serialization / history ---------------- */
  const serialize = () => JSON.stringify(c().toJSON(['name', 'vxType']));
  async function loadJson(json: string) {
    const cv = c(); applyingRef.current = true;
    try {
      const p = cv.loadFromJSON(json);
      if (p && typeof p.then === 'function') await Promise.race([p, new Promise((r) => window.setTimeout(r, 3000))]);
      else await new Promise((r) => window.setTimeout(r, 350));
    } catch { /* keep current canvas if a page cannot load */ }
    const bg = cv.getObjects().find((o: any) => o.name === '__bg');
    if (bg && typeof bg.fill === 'string') setPageBg(bg.fill);
    cv.requestRenderAll(); applyingRef.current = false;
  }
  function resetHistory() {
    historyRef.current = { undo: [serialize()], redo: [] };
    setCanUndo(false); setCanRedo(false);
  }
  function pushHistory() {
    if (applyingRef.current) return;
    const h = historyRef.current;
    h.undo.push(serialize()); if (h.undo.length > 60) h.undo.shift();
    h.redo = []; setCanUndo(h.undo.length > 1); setCanRedo(false); setDirty(true);
  }
  function scheduleHistory() {
    if (applyingRef.current) return;
    if (historyTimer.current) clearTimeout(historyTimer.current);
    historyTimer.current = setTimeout(() => { pushHistory(); bump(); }, 350);
  }
  async function undo() {
    const h = historyRef.current; if (h.undo.length <= 1) return;
    h.redo.push(h.undo.pop()!); await loadJson(h.undo[h.undo.length - 1]);
    setCanUndo(h.undo.length > 1); setCanRedo(true); bump();
  }
  async function redo() {
    const h = historyRef.current; const next = h.redo.pop(); if (!next) return;
    h.undo.push(next); await loadJson(next);
    setCanUndo(h.undo.length > 1); setCanRedo(h.redo.length > 0); bump();
  }

  /* ---------------- object helpers ---------------- */
  function tag(obj: any, name: string, vxType = '') { obj.set({ name, vxType }); return obj; }
  function finishAdd(obj: any) { const cv = c(); cv.add(obj); cv.setActiveObject(obj); cv.requestRenderAll(); bump(); return obj; }

  async function addSvgString(svg: string, size: number, x: number, y: number, name: string) {
    const parsed: any = await loadSVGFromString(svg);
    const objects = parsed?.objects || parsed;
    if (!objects?.length) return null;
    let group: any;
    try { group = fabricUtil.groupSVGElements(objects, parsed.options); }
    catch (error) { console.error('Could not group SVG objects', error); showToast('Element could not be added'); return null; }
    if (!group) return null;
    tag(group, name, 'element');
    group.set({ left: x, top: y, originX: 'center', originY: 'center' });
    if (size) group.scaleToWidth(size);
    return finishAdd(group);
  }
  async function addUpload(url: string, opts: { x?: number; y?: number } = {}) {
    if (/^data:image\/svg\+xml(?:;|,)/i.test(url)) {
      const sanitized = sanitizeSvgForImport(svgDataUrlToText(url));
      if (sanitized.warnings.length) showToast(`SVG sanitized: ${sanitized.warnings.join('; ')}`);
      const { w, h } = designRef.current;
      return addSvgString(sanitized.svg, Math.min(w, h) * 0.5, opts.x ?? w / 2, opts.y ?? h / 2, 'Imported SVG');
    }
    return addImageUrl(url, opts);
  }
  async function addImageUrl(url: string, opts: { cover?: boolean; x?: number; y?: number; width?: number; name?: string } = {}) {
    const cv = c(); const { w, h } = designRef.current;
    let img: any;
    try { img = await FabricImage.fromURL(url, { crossOrigin: 'anonymous' }); }
    catch { img = await FabricImage.fromURL(url); }
    if (!img) return null;
    tag(img, opts.name || 'Image', 'image');
    if (opts.cover) {
      const s = Math.max(w / img.width, h / img.height);
      img.set({ left: 0, top: 0, scaleX: s, scaleY: s, lockMovementX: true, lockMovementY: true, lockRotation: true, lockScalingX: true, lockScalingY: true, selectable: false, evented: false });
      cv.getObjects().filter((o: any) => o.name === '__bgImg').forEach((o: any) => cv.remove(o));
      img.set('name', '__bgImg');
      cv.add(img); cv.sendObjectToBack(img);
    } else {
      const targetW = opts.width ?? Math.min(w * 0.55, img.width);
      img.set({ left: opts.x ?? w / 2, top: opts.y ?? h / 2, originX: 'center', originY: 'center' });
      img.scaleToWidth(targetW);
      cv.add(img); cv.setActiveObject(img);
    }
    cv.requestRenderAll(); bump();
    return img;
  }
  function addText(text: string, opts: { size?: number; weight?: string; width?: number; fill?: string; x?: number; y?: number; align?: CanvasTextAlign; fontFamily?: string } = {}) {
    const { w } = designRef.current;
    const fontFamily = opts.fontFamily ?? 'Inter';
    ensureFontLoaded(fontFamily);
    const t = new Textbox(text, {
      left: opts.x ?? w / 2, top: opts.y ?? designRef.current.h / 2, originX: 'center', originY: 'center',
      width: opts.width ?? Math.min(560, w * 0.72), fontSize: opts.size ?? 44, fontFamily,
      fill: opts.fill ?? '#111827', textAlign: opts.align ?? 'center', fontWeight: (opts.weight ?? 'normal') as any,
    });
    tag(t, text.slice(0, 24) || 'Text', 'textbox');
    return finishAdd(t);
  }
  function addShape(kind: string) {
    const { w, h } = designRef.current; const cx = w / 2, cy = h / 2; const s = Math.min(w, h) * 0.32;
    const base = { left: cx - s / 2, top: cy - s / 2, fill: ACCENT, name: kind, vxType: 'shape' };
    let obj: any;
    if (kind === 'Rectangle') obj = new Rect({ ...base, width: s, height: s * 0.72 });
    else if (kind === 'Circle') obj = new Circle({ ...base, radius: s / 2 });
    else if (kind === 'Ellipse') obj = new Ellipse({ ...base, rx: s / 2, ry: s * 0.32 });
    else if (kind === 'Triangle') obj = new Triangle({ ...base, width: s, height: s });
    else if (kind === 'Star') obj = new Polygon(starPoints(s / 2, s / 2, s / 2, s * 0.21), { ...base, left: cx - s / 2, top: cy - s / 2 });
    else if (kind === 'Line') obj = new Line([cx - s / 2, cy, cx + s / 2, cy], { stroke: ACCENT, strokeWidth: 6, name: 'Line', vxType: 'shape' });
    else obj = new Rect({ ...base, width: s, height: s });
    tag(obj, kind, 'shape');
    return finishAdd(obj);
  }
  async function addAsset(spec: AssetSpec, x?: number, y?: number) {
    const { w, h } = designRef.current;
    await addSvgString(assetSvg(spec), Math.min(w, h) * 0.34, x ?? w / 2, y ?? h / 2, spec.label);
    pushHistory();
  }

  function setBackground(fill: string | any, name = 'Background colour') {
    const cv = c(); const { w, h } = designRef.current;
    cv.getObjects().filter((o: any) => ['__bg', '__bgImg'].includes(o.name)).forEach((o: any) => cv.remove(o));
    const bg: any = new Rect({ left: 0, top: 0, width: w, height: h, fill, name: '__bg', vxType: 'background', selectable: true, evented: false, lockMovementX: true, lockMovementY: true, lockRotation: true, lockScalingX: true, lockScalingY: true });
    if (typeof fill === 'string') setPageBg(fill);
    tag(bg, name, 'background'); bg.set('name', '__bg'); cv.add(bg); cv.sendObjectToBack(bg); cv.requestRenderAll(); bump();
  }
  function resizePage(w: number, h: number) {
    const cv = c(); if (!cv) return;
    setDesignSize(w, h);
    cv.getObjects().filter((o: any) => o.name === '__bg' || o.name === '__bgImg').forEach((o: any) => { o.set({ width: w, height: h }); o.setCoords(); });
    cv.requestRenderAll(); scheduleHistory(); bump();
    showToast(`Page resized to ${w} × ${h}`);
  }

  /* ---------------- templates / blank / starter ---------------- */
  async function renderTemplate(cv: Canvas, spec: TemplateSpec) {
    const pal = getPalette(spec.paletteIndex);
    const L = spec.layout;
    const w = spec.w, h = spec.h, short = Math.min(w, h);
    cv.setDimensions({ width: w, height: h });
    cv.clear(); cv.backgroundColor = pal.colors[4];
    const bg = new Rect({ left: 0, top: 0, width: w, height: h, fill: pal.colors[4], name: 'Background', selectable: true, evented: false, lockMovementX: true, lockMovementY: true, lockRotation: true, lockScalingX: true, lockScalingY: true });
    tag(bg, 'Background', 'background'); bg.set('name', '__bg'); cv.add(bg);
    async function addTemplateSvg(svg: string, size: number, x: number, y: number, name: string) {
      const parsed = await loadSVGFromString(svg);
      const objects = parsed.objects.filter((o): o is NonNullable<typeof o> => o !== null);
      if (!objects.length) throw new Error('Template motif could not be loaded');
      const group = fabricUtil.groupSVGElements(objects, parsed.options);
      tag(group, name, 'element');
      group.set({ left: x, top: y, originX: 'center', originY: 'center' });
      group.scaleToWidth(size); cv.add(group);
    }
    const curated = spec.index < 0 ? HOLIDAY_TEMPLATES[-spec.index - 1] : undefined;
    if (curated) {
      const motif = HOLIDAY_ELEMENTS.find((item) => item.id === curated.motif);
      if (!motif) throw new Error('Collection motif not found');
      bg.set('fill', curated.background); cv.backgroundColor = curated.background;
      const unit = Math.min(w, h);
      const isSplit = curated.layout === 'split';
      const margin = w * 0.085;
      if (curated.layout === 'frame') cv.add(new Rect({ left: margin * 0.65, top: margin * 0.65, width: w - margin * 1.3, height: h - margin * 1.3, fill: 'transparent', stroke: curated.accent, strokeWidth: unit * 0.003, name: 'Frame' }));
      if (curated.layout === 'arch') cv.add(new Rect({ left: w * 0.22, top: h * 0.065, width: w * 0.56, height: h * 0.35, rx: w * 0.28, ry: w * 0.28, fill: curated.accent, opacity: 0.14, name: 'Arch' }));
      if (isSplit) cv.add(new Rect({ left: w * 0.56, top: 0, width: w * 0.44, height: h, fill: curated.accent, opacity: 0.12, name: 'Side panel' }));
      await addTemplateSvg(motif.svg, unit * (isSplit ? 0.35 : 0.32), isSplit ? w * 0.78 : w / 2, h * (isSplit ? 0.41 : 0.235), 'Illustration');
      const textWidth = isSplit ? w * 0.44 : w * 0.78;
      const x = isSplit ? margin : w / 2;
      const origin = isSplit ? 'left' : 'center';
      const align = isSplit ? 'left' : 'center';
      let y = h * (isSplit ? 0.18 : 0.46);
      const addText = (text: string, fontSize: number, color: string, name: string, opts: Record<string, unknown> = {}) => {
        const object = new Textbox(text, { left: x, top: y, width: textWidth, originX: origin, fontSize, fill: color, textAlign: align, ...opts });
        tag(object, name, 'textbox'); cv.add(object); y += object.height + unit * 0.035; return object;
      };
      addText(curated.event, unit * 0.022, curated.accent, 'Event', { fontFamily: 'Arial', fontWeight: 'bold', charSpacing: 100 });
      addText(curated.title, unit * (isSplit ? 0.067 : 0.073), curated.ink, 'Headline', { fontFamily: 'Georgia', fontWeight: 'bold', lineHeight: 1.08 });
      addText(curated.subtitle, unit * 0.029, curated.ink, 'Subheading', { fontFamily: 'Arial', lineHeight: 1.3 });
      cv.add(new Rect({ left: isSplit ? x : x - unit * 0.05, top: y, width: unit * 0.1, height: Math.max(2, unit * 0.004), fill: curated.accent, name: 'Divider' }));
      y += unit * 0.035;
      addText(curated.cta, unit * 0.019, curated.accent, 'Details', { fontFamily: 'Arial', fontWeight: 'bold', charSpacing: 60 });
      cv.discardActiveObject(); cv.requestRenderAll(); return;
    }
      const side = /Split|Side|Rail|Two Column|Overlay|Grid/.test(L);
      const left = /Editorial|Left/.test(L);
      const centered = !side && !left;
      const tx = centered ? w / 2 : side ? w * 0.07 : w * 0.08;
      const align: CanvasTextAlign = centered ? 'center' : 'left';
      const textW = Math.min(w * (centered ? 0.82 : side ? 0.44 : 0.6), 820);
      const rng = rngFor(`tpl-deco-${spec.index}`);
      const decoKind = Math.floor(rng() * 4);
      const decoName = 'Decoration';
      if (decoKind === 0) {
        const dot = Math.max(3, short * 0.008), gap = dot * 2.6;
        for (let r = 0; r < 5; r++) for (let col = 0; col < 6; col++) {
          cv.add(new Circle({ left: w * 0.87 - col * gap, top: h * 0.07 + r * gap, radius: dot / 2, fill: pal.colors[0], opacity: 0.5, name: decoName }));
        }
      } else if (decoKind === 1) {
        const archW = short * 0.5;
        cv.add(new Rect({ left: -archW * 0.35, top: h - archW * 0.55, width: archW, height: archW, fill: pal.colors[1], opacity: 0.18, name: decoName }));
      } else if (decoKind === 2) {
        cv.add(new Triangle({ left: w - short * 0.42, top: -short * 0.12, width: short * 0.5, height: short * 0.5, angle: 90, fill: pal.colors[2], opacity: 0.22, name: decoName }));
      } else {
        for (let i = 0; i < 4; i++) cv.add(new Rect({ left: 0, top: h - short * 0.16 + i * short * 0.035, width: w, height: short * 0.016, fill: i % 2 ? pal.colors[0] : pal.colors[1], opacity: 0.5, name: decoName }));
      }
      if (/Badge|Arch/.test(L)) {
        const bx = centered ? w / 2 : w * 0.72, by = h * 0.24, br = short * 0.19;
        cv.add(new Circle({ left: bx - br, top: by - br, radius: br, fill: pal.colors[0], opacity: 0.16, name: decoName }));
      }
      if (side) cv.add(new Rect({ left: w * 0.58, top: 0, width: w * 0.42, height: h, fill: pal.colors[1], opacity: 0.14, name: decoName }));
      if (/Diagonal/.test(L)) {
        const panel = new Path(`M ${w * 0.5} 0 L ${w} 0 L ${w} ${h} L ${w * 0.72} ${h} Z`, { fill: pal.colors[1], opacity: 0.85, name: decoName });
        tag(panel, 'Diagonal panel', 'shape'); cv.add(panel);
      }
      if (/Wave/.test(L)) {
        const baseY = h * 0.84, amp = short * 0.045;
        const wave = new Path(`M 0 ${h} L 0 ${baseY} Q ${w * 0.25} ${baseY - amp * 2} ${w * 0.5} ${baseY} Q ${w * 0.75} ${baseY + amp * 2} ${w} ${baseY} L ${w} ${h} Z`, { fill: pal.colors[1], opacity: 0.8, name: decoName });
        tag(wave, 'Wave footer', 'shape'); cv.add(wave);
      }
      if (/Frame/.test(L) || spec.kind === 'Certificate' || spec.kind === 'Window Poster') {
        const inset = Math.max(10, short * 0.04);
        const fr = new Rect({ left: inset, top: inset, width: w - inset * 2, height: h - inset * 2, fill: 'transparent', stroke: pal.colors[0], strokeWidth: Math.max(2, short * 0.005), name: 'Frame' });
        tag(fr, 'Frame', 'shape'); cv.add(fr);
      }
      if (spec.kind === 'Certificate') {
        const inset2 = Math.max(16, short * 0.056);
        const fr2 = new Rect({ left: inset2, top: inset2, width: w - inset2 * 2, height: h - inset2 * 2, fill: 'transparent', stroke: pal.colors[2], strokeWidth: Math.max(1.2, short * 0.0025), name: 'Inner frame' });
        tag(fr2, 'Inner frame', 'shape'); cv.add(fr2);
        const sealX = w * 0.86, sealY = h * 0.84, sealR = short * 0.038;
        const ribbonL = new Rect({ left: sealX - sealR * 0.45, top: sealY + sealR * 0.55, width: sealR * 0.42, height: sealR * 1.1, fill: pal.colors[1], angle: 18, name: 'Seal ribbon' });
        tag(ribbonL, 'Seal ribbon', 'shape'); cv.add(ribbonL);
        const seal = new Circle({ left: sealX - sealR, top: sealY - sealR, radius: sealR, fill: pal.colors[0], name: 'Seal' });
        tag(seal, 'Seal', 'shape'); cv.add(seal);
        const hub = new Circle({ left: sealX - sealR * 0.45, top: sealY - sealR * 0.45, radius: sealR * 0.45, fill: pal.colors[4], name: 'Seal center' });
        tag(hub, 'Seal center', 'shape'); cv.add(hub);
      }
      if (spec.kind.includes('Ticket')) {
        const perfX = w * 0.78;
        const perf = new Line([perfX, 0, perfX, h], { stroke: pal.colors[3], strokeWidth: Math.max(2, short * 0.004), strokeDashArray: [short * 0.02, short * 0.014], opacity: 0.55, name: 'Perforation' });
        tag(perf, 'Perforation', 'shape'); cv.add(perf);
        const notchR = short * 0.028;
        [0, h].forEach((ny) => {
          const notch = new Circle({ left: perfX - notchR, top: ny - notchR, radius: notchR, fill: pal.colors[4], name: 'Ticket notch' });
          tag(notch, 'Ticket notch', 'shape'); cv.add(notch);
        });
      }
      if (/Grid/.test(L) && !/Collage/.test(L)) {
        const tileA = new Rect({ left: 0, top: 0, width: w / 2, height: h / 2, fill: pal.colors[1], opacity: 0.32, name: decoName });
        tag(tileA, 'Grid tile', 'shape'); cv.add(tileA);
        const tileB = new Rect({ left: w / 2, top: h / 2, width: w / 2, height: h / 2, fill: pal.colors[2], opacity: 0.32, name: decoName });
        tag(tileB, 'Grid tile', 'shape'); cv.add(tileB);
      }
      if (/Overlay/.test(L)) {
        const ov = new Rect({ left: w * 0.58, top: 0, width: w * 0.42, height: h, fill: pal.colors[0], opacity: 0.92, name: 'Overlay panel' });
        tag(ov, 'Overlay panel', 'shape'); cv.add(ov);
      }
      if (spec.kind === 'Vinyl Sleeve') {
        const recX = w / 2, recY = h * 0.44, recR = short * 0.3;
        const rec = new Circle({ left: recX - recR, top: recY - recR, radius: recR, fill: pal.colors[1], name: 'Vinyl record' });
        tag(rec, 'Vinyl record', 'shape'); cv.add(rec);
        const lab = new Circle({ left: recX - recR * 0.36, top: recY - recR * 0.36, radius: recR * 0.36, fill: pal.colors[4], name: 'Record label' });
        tag(lab, 'Record label', 'shape'); cv.add(lab);
        const hole = new Circle({ left: recX - recR * 0.07, top: recY - recR * 0.07, radius: recR * 0.07, fill: pal.colors[3], name: 'Record hole' });
        tag(hole, 'Record hole', 'shape'); cv.add(hole);
      }
      if (spec.kind === 'Rollup Banner') {
        const bandTop = new Rect({ left: 0, top: 0, width: w, height: h * 0.09, fill: pal.colors[0], name: 'Top band' });
        tag(bandTop, 'Top band', 'shape'); cv.add(bandTop);
        const bandBot = new Rect({ left: 0, top: h * 0.91, width: w, height: h * 0.09, fill: pal.colors[0], name: 'Bottom band' });
        tag(bandBot, 'Bottom band', 'shape'); cv.add(bandBot);
      }
      if (spec.kind === 'App Screenshot') {
        const fx = w * 0.19, fy = h * 0.07, fw = w * 0.62, fh = h * 0.86;
        const dev = new Rect({ left: fx, top: fy, width: fw, height: fh, fill: 'transparent', stroke: pal.colors[3], strokeWidth: Math.max(3, short * 0.012), name: 'Device frame' });
        tag(dev, 'Device frame', 'shape'); cv.add(dev);
        const notchDot = new Circle({ left: w / 2 - short * 0.012, top: fy + short * 0.02, radius: short * 0.012, fill: pal.colors[3], name: 'Device notch' });
        tag(notchDot, 'Device notch', 'shape'); cv.add(notchDot);
      }
      if (spec.kind === 'Hanging Sign') {
        const bar = new Rect({ left: w * 0.16, top: 0, width: w * 0.68, height: short * 0.028, fill: pal.colors[3], name: 'Sign bar' });
        tag(bar, 'Sign bar', 'shape'); cv.add(bar);
        [w * 0.3, w * 0.7].forEach((chainX) => {
          const chain = new Line([chainX, short * 0.028, chainX, h * 0.13], { stroke: pal.colors[3], strokeWidth: Math.max(2, short * 0.004), name: 'Sign chain' });
          tag(chain, 'Sign chain', 'shape'); cv.add(chain);
        });
        const signBoard = new Rect({ left: w * 0.2, top: h * 0.13, width: w * 0.6, height: h * 0.52, fill: 'transparent', stroke: pal.colors[0], strokeWidth: Math.max(3, short * 0.006), name: 'Sign board' });
        tag(signBoard, 'Sign board', 'shape'); cv.add(signBoard);
      }
      if (/Zigzag/.test(L)) {
        const zy = h * 0.66, zamp = short * 0.035, zsteps = 8;
        let zd = `M 0 ${zy}`;
        for (let i = 1; i <= zsteps; i++) zd += ` L ${((w / zsteps) * i).toFixed(1)} ${(zy + (i % 2 ? -zamp : zamp)).toFixed(1)}`;
        const zig = new Path(zd, { fill: 'transparent', stroke: pal.colors[0], strokeWidth: Math.max(2, short * 0.007), strokeLinejoin: 'round', name: 'Zigzag divider' });
        tag(zig, 'Zigzag divider', 'shape'); cv.add(zig);
      }
      if (/Circle Frame/.test(L)) {
        const cfr = new Circle({ left: w / 2 - short * 0.36, top: h * 0.4 - short * 0.36, radius: short * 0.36, fill: 'transparent', stroke: pal.colors[1], strokeWidth: Math.max(2, short * 0.008), name: 'Circle frame' });
        tag(cfr, 'Circle frame', 'shape'); cv.add(cfr);
      }
      if (spec.kind === 'Gift Card') {
        const chip = new Rect({ left: w * 0.09, top: h * 0.34, width: w * 0.17, height: h * 0.2, rx: short * 0.02, ry: short * 0.02, fill: pal.colors[2], name: 'Card chip' });
        tag(chip, 'Card chip', 'shape'); cv.add(chip);
        const stripe = new Rect({ left: 0, top: 0, width: w, height: h * 0.14, fill: pal.colors[0], name: 'Card stripe' });
        tag(stripe, 'Card stripe', 'shape'); cv.add(stripe);
      }
      if (spec.kind === 'Postcard') {
        const stamp = new Rect({ left: w * 0.8, top: h * 0.06, width: w * 0.13, height: h * 0.19, fill: 'transparent', stroke: pal.colors[0], strokeWidth: Math.max(2, short * 0.005), name: 'Stamp' });
        tag(stamp, 'Stamp', 'shape'); cv.add(stamp);
        const postmark = new Circle({ left: w * 0.79 - short * 0.05, top: h * 0.05, radius: short * 0.05, fill: 'transparent', stroke: pal.colors[3], strokeWidth: Math.max(1.5, short * 0.004), opacity: 0.6, name: 'Postmark' });
        tag(postmark, 'Postmark', 'shape'); cv.add(postmark);
      }
      if (spec.kind === 'Phone Case') {
        const camCut = new Rect({ left: w * 0.09, top: h * 0.05, width: w * 0.3, height: h * 0.13, rx: short * 0.02, ry: short * 0.02, fill: 'transparent', stroke: pal.colors[3], strokeWidth: Math.max(2, short * 0.006), name: 'Camera cutout' });
        tag(camCut, 'Camera cutout', 'shape'); cv.add(camCut);
        const lens1 = new Circle({ left: w * 0.16, top: h * 0.085, radius: short * 0.022, fill: 'transparent', stroke: pal.colors[3], strokeWidth: Math.max(1.5, short * 0.004), name: 'Lens ring' });
        tag(lens1, 'Lens ring', 'shape'); cv.add(lens1);
        const btnEdge = new Rect({ left: w * 0.985, top: h * 0.22, width: w * 0.015, height: h * 0.09, fill: pal.colors[3], name: 'Side button' });
        tag(btnEdge, 'Side button', 'shape'); cv.add(btnEdge);
      }
      if (spec.kind === 'Shopping Bag') {
        const bagTop = h * 0.32;
        [w * 0.42, w * 0.58].forEach((hx) => {
          const handle = new Path(`M ${hx - short * 0.08} ${bagTop} A ${short * 0.08} ${short * 0.08} 0 0 1 ${hx + short * 0.08} ${bagTop}`, { fill: 'transparent', stroke: pal.colors[3], strokeWidth: Math.max(2, short * 0.006), name: 'Bag handle' });
          tag(handle, 'Bag handle', 'shape'); cv.add(handle);
        });
        const bagBody = new Rect({ left: w * 0.23, top: bagTop, width: w * 0.54, height: h * 0.5, fill: 'transparent', stroke: pal.colors[0], strokeWidth: Math.max(3, short * 0.006), name: 'Bag outline' });
        tag(bagBody, 'Bag outline', 'shape'); cv.add(bagBody);
      }
      const motifSize = short * 0.3;
      const motifX = centered ? w / 2 : side ? w * 0.79 : w * 0.78;
      const motifY = h * (centered ? 0.22 : 0.36);
      const motifSvg = assetSvg({ id: 't', categoryIndex: spec.index, motifId: spec.motifId, label: spec.industry, paletteIndex: spec.paletteIndex + 5, mode: 'duotone', rotation: 0, cluster: false });
      await addTemplateSvg(motifSvg, motifSize, motifX, motifY, spec.industry);
      if (/Collage|Scatter/.test(L)) {
        const m2 = MOTIFS[(spec.index + 11) % MOTIFS.length];
        const m3 = MOTIFS[(spec.index + 23) % MOTIFS.length];
        await addTemplateSvg(assetSvg({ id: 't2', categoryIndex: 1, motifId: m2.id, label: m2.label, paletteIndex: spec.paletteIndex + 9, mode: 'filled', rotation: 12, cluster: false }), motifSize * 0.4, w * 0.15, h * 0.2, m2.label);
        await addTemplateSvg(assetSvg({ id: 't3', categoryIndex: 2, motifId: m3.id, label: m3.label, paletteIndex: spec.paletteIndex + 17, mode: 'outline', rotation: -8, cluster: false }), motifSize * 0.34, w * 0.88, h * 0.6, m3.label);
      }
      cv.discardActiveObject();
      const gap = short * 0.018;
      let y = h * (centered ? 0.46 : 0.18);
      const frng = rngFor(`tpl-fonts-${spec.index}`);
      const HEADLINE_FONTS = ['Playfair Display', 'Montserrat', 'Bebas Neue', 'Poppins', 'Fraunces', 'DM Serif Display', 'Libre Baskerville', 'Merriweather', 'Lora', 'Cormorant Garamond', 'Abril Fatface', 'Alfa Slab One', 'Oswald', 'Archivo Black', 'Cormorant Garamond', 'Cinzel'];
      const SCRIPT_FONTS = ['Caveat', 'Pacifico', 'Dancing Script', 'Great Vibes'];
      const BODY_FONTS = ['Inter', 'Montserrat', 'Poppins', 'Roboto', 'Open Sans', 'Lato', 'Source Sans 3'];
      const useScript = frng() < 0.18;
      const headlineFont = spec.headlineFont || (useScript ? SCRIPT_FONTS[Math.floor(frng() * SCRIPT_FONTS.length)] : HEADLINE_FONTS[Math.floor(frng() * HEADLINE_FONTS.length)]);
      const bodyFont = spec.bodyFont || BODY_FONTS[Math.floor(frng() * BODY_FONTS.length)];
      ensureFontLoaded(headlineFont);
      ensureFontLoaded(bodyFont);
      try {
        await Promise.race([
          Promise.all([document.fonts.load(`700 60px "${headlineFont}"`), document.fonts.load(`400 24px "${bodyFont}"`), document.fonts.load(`700 24px "${bodyFont}"`)]),
          new Promise((r) => setTimeout(r, 3000)),
        ]);
      } catch { /* fall back to metric-compatible system rendering */ }
      const kicker = new Textbox(spec.industry.toUpperCase(), { left: tx, top: y, width: textW, originX: centered ? 'center' : 'left', fontSize: Math.max(12, short * 0.021), fontFamily: bodyFont, fontWeight: 'bold', charSpacing: 140, fill: pal.colors[0], textAlign: align });
      tag(kicker, 'Category', 'textbox'); cv.add(kicker); y += kicker.height + gap * 0.6;
      const title = new Textbox(spec.title, { left: tx, top: y, width: textW, originX: centered ? 'center' : 'left', fontSize: Math.max(26, short * 0.072), fontFamily: headlineFont, fontWeight: 'bold', fill: pal.colors[3], textAlign: align, lineHeight: 1.04 });
      tag(title, 'Headline', 'textbox'); cv.add(title); y += title.height + gap;
      cv.add(new Rect({ left: centered ? tx - short * 0.045 : tx, top: y, width: short * 0.09, height: Math.max(4, short * 0.01), fill: pal.colors[0], name: 'Rule' }));
      y += Math.max(4, short * 0.01) + gap;
      const sub = new Textbox(spec.subtitle, { left: tx, top: y, width: textW * 0.92, originX: centered ? 'center' : 'left', fontSize: Math.max(15, short * 0.03), fontFamily: bodyFont, fill: pal.colors[3], opacity: 0.72, textAlign: align });
      tag(sub, 'Subheading', 'textbox'); cv.add(sub); y += sub.height + gap * 1.4;
      const ctaSize = Math.max(14, short * 0.028);
      const ctaX = centered ? tx : tx + textW * 0.3;
      const ctaText = new Textbox(spec.cta, { left: ctaX, top: y + short * 0.02, originX: 'center', width: textW * 0.6, fontSize: ctaSize, fontFamily: bodyFont, fontWeight: 'bold', fill: textOn(pal.colors[0]), textAlign: 'center' });
      const padX = short * 0.035, padY = short * 0.018;
      const btnW = Math.min(textW, ctaText.width + padX * 2), btnH = ctaText.height + padY * 2;
      const btn = new Rect({ left: ctaX, top: y, width: btnW, height: btnH, fill: pal.colors[0], originX: 'center', name: 'Button background' });
      btn.setCoords();
      ctaText.set({ top: y + btnH / 2, originY: 'center' });
      tag(btn, 'Button background', 'shape'); tag(ctaText, 'Button text', 'textbox');
      cv.add(btn); cv.add(ctaText);
      cv.discardActiveObject();
      cv.requestRenderAll();
  }
  async function applyTemplate(spec: TemplateSpec) {
    const cv = c(); if (!cv) return;
    applyingRef.current = true;
    try {
      await renderTemplate(cv, spec);
      const { w, h } = spec;
      setDesignSize(w, h);
      setPageBg(spec.index < 0 ? HOLIDAY_TEMPLATES[-spec.index - 1].background : getPalette(spec.paletteIndex).colors[4]);
      pagesRef.current = [{ json: serialize(), w, h }];
      setPageMeta([{ w, h }]); currentPageRef.current = 0; setCurrentPage(0);
      setTitle(spec.title);
    } catch (err) {
      console.error('Template failed to load', err);
      showToast('Template could not be fully loaded');
    } finally {
      applyingRef.current = false;
      resetHistory(); bump(); setDirty(false);
    }
  }
  async function applyBlank(w: number, h: number, label: string) {
    const cv = c(); if (!cv) return;
    applyingRef.current = true;
    setDesignSize(w, h); cv.clear(); cv.backgroundColor = '#FFFFFF';
    setBackground('#FFFFFF', 'Background');
    setTitle(label);
    const t = addText(label, { size: Math.min(w, h) * 0.055, weight: 'bold', y: h * 0.44 });
    const s = addText('Start designing', { size: Math.min(w, h) * 0.028, y: h * 0.54, fill: '#6B7280' });
    void t; void s;
    pagesRef.current = [{ json: serialize(), w, h }];
    setPageMeta([{ w, h }]); currentPageRef.current = 0; setCurrentPage(0);
    applyingRef.current = false; resetHistory(); bump(); setDirty(false);
  }
  async function applyPending() {
    const p = pendingRef.current; pendingRef.current = null;
    if (!p) { await applyBlank(800, 1100, 'Untitled design'); return; }
    if (p.kind === 'template') await applyTemplate(p.spec);
    else if (p.kind === 'blank') await applyBlank(p.w, p.h, p.label);
    else await loadProject(p.project);
  }

  /* ---------------- canvas init ---------------- */
  function initCanvas() {
    if (canvasRef.current || !canvasElRef.current) return;
    const { w, h } = designRef.current;
    const cv: any = new Canvas(canvasElRef.current, { width: w, height: h, preserveObjectStacking: true, stopContextMenu: true, fireMiddleClick: false });
    canvasRef.current = cv;
    cv.on('selection:created', bump); cv.on('selection:updated', bump); cv.on('selection:cleared', bump);
    cv.on('object:modified', scheduleHistory); cv.on('object:added', (e: any) => { if (e.target?.vxType !== 'background') scheduleHistory(); });
    cv.on('object:removed', scheduleHistory);
    cv.on('path:created', (e: any) => { tag(e.path, 'Drawing', 'path'); scheduleHistory(); bump(); });
    cv.on('text:changed', scheduleHistory);
    if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') (window as any).__veklyCanvas = cv;
    window.setTimeout(() => { void applyPending(); }, 60);
  }
  useEffect(() => {
    if (view === 'editor') { initCanvas(); fitStage(); }
    else if (canvasRef.current) { try { canvasRef.current.dispose(); } catch { /* already gone */ } canvasRef.current = null; }
  }, [view]);

  /* ---------------- pages ---------------- */
  function captureCurrent() {
    const idx = currentPageRef.current; const cv = c(); if (!cv) return;
    pagesRef.current[idx] = { json: serialize(), w: designRef.current.w, h: designRef.current.h };
    try {
      const thumb = cv.toDataURL({ format: 'jpeg', quality: 0.55, multiplier: 0.12 });
      setThumbs((t) => { const n = [...t]; n[idx] = thumb; return n; });
    } catch { /* ignore */ }
  }
  async function switchPage(i: number) {
    if (i === currentPageRef.current) return;
    captureCurrent();
    currentPageRef.current = i; setCurrentPage(i);
    const pg = pagesRef.current[i];
    if (pg) { setDesignSize(pg.w, pg.h); await loadJson(pg.json); }
    resetHistory(); bump();
  }
  async function addPage() {
    captureCurrent();
    const { w, h } = designRef.current;
    pagesRef.current.push({ json: '', w, h });
    setPageMeta((m) => { const n = [...m, { w, h }]; return n; });
    const idx = pagesRef.current.length - 1;
    currentPageRef.current = idx; setCurrentPage(idx);
    applyingRef.current = true;
    c().clear(); c().backgroundColor = '#FFFFFF'; setBackground('#FFFFFF', 'Background');
    pagesRef.current[idx] = { json: serialize(), w, h };
    applyingRef.current = false; resetHistory(); bump();
  }
  function duplicatePage() {
    captureCurrent();
    const src = pagesRef.current[currentPageRef.current];
    pagesRef.current.splice(currentPageRef.current + 1, 0, { ...src });
    setPageMeta((m) => { const n = [...m]; n.splice(currentPageRef.current + 1, 0, m[currentPageRef.current]); return n; });
    setCurrentPage(currentPageRef.current + 1); currentPageRef.current += 1;
    resetHistory(); bump();
  }
  async function deletePage(i: number) {
    if (pageMeta.length <= 1) return;
    captureCurrent();
    pagesRef.current.splice(i, 1); setPageMeta((m) => m.filter((_, x) => x !== i));
    const next = Math.max(0, Math.min(i, pagesRef.current.length - 1));
    currentPageRef.current = next; setCurrentPage(next);
    const pg = pagesRef.current[next];
    if (pg) { setDesignSize(pg.w, pg.h); await loadJson(pg.json); }
    resetHistory(); bump();
  }

  /* ---------------- projects ---------------- */
  async function loadProject(p: SavedProject) {
    projectIdRef.current = p.id; setTitle(p.title); setUploads(p.uploads || []);
    pagesRef.current = p.pages.map((x) => ({ ...x }));
    setPageMeta(p.pages.map((x) => ({ w: x.w, h: x.h })));
    const idx = Math.min(p.currentPage || 0, p.pages.length - 1);
    currentPageRef.current = idx; setCurrentPage(idx);
    const pg = pagesRef.current[idx];
    if (pg) { setDesignSize(pg.w, pg.h); await loadJson(pg.json); }
    resetHistory(); bump(); setDirty(false);
  }
  function persistProject(): SavedProject | null {
    captureCurrent();
    const saved: SavedProject = {
      id: projectIdRef.current, title: title || 'Untitled design', updated: Date.now(),
      pages: pagesRef.current.map((p) => ({ ...p })), currentPage: currentPageRef.current, uploads,
    };
    try {
      setProjects(saveProject(saved)); setDirty(false); showToast('Saved');
      return saved;
    } catch (error) {
      console.error('Project save failed', error);
      setDirty(true); showToast('Save failed. Browser storage is full; export a project file or remove large uploads.');
      return null;
    }
  }

  /* ---------------- selection actions ---------------- */
  function mutate(props: Record<string, any>) {
    const o = active(); if (!o) return; o.set(props); o.setCoords(); c().requestRenderAll(); scheduleHistory(); bump();
  }
  function editActiveText() {
    const o = active(); if (!o) return;
    if (o.type === 'group') { showToast('Ungroup to edit the text inside'); return; }
    if (!o.enterEditing) { showToast('Select a text element'); return; }
    o.enterEditing(); o.selectAll(); c().requestRenderAll(); bump();
  }
  function ungroupActive() {
    const o = active(); if (!o || o.type !== 'group') return;
    const M = o.calcTransformMatrix();
    const items: any[] = o.removeAll ? o.removeAll() : [];
    c().remove(o);
    for (const obj of items) {
      const m = fabricUtil.multiplyTransformMatrices(M, obj.calcTransformMatrix());
      const q = fabricUtil.qrDecompose(m);
      obj.set({ originX: 'center', originY: 'center', left: q.translateX, top: q.translateY, scaleX: q.scaleX, scaleY: q.scaleY, angle: q.angle, skewX: q.skewX, skewY: q.skewY });
      obj.setCoords();
      c().add(obj);
    }
    c().discardActiveObject(); c().requestRenderAll(); scheduleHistory(); bump();
    showToast('Ungrouped');
  }
  function reorderActive(dir: 1 | -1 | 2 | -2) {
    const o = active(); if (!o) return;
    if (dir === 2) c().bringObjectToFront(o); else if (dir === -2) c().sendObjectToBack(o);
    else if (dir === 1) c().bringObjectForward(o); else c().sendObjectBackward(o);
    c().requestRenderAll(); scheduleHistory(); bump();
  }
  async function duplicateActive() {
    const o = active(); if (!o) return;
    try {
      const cloned: any = await o.clone(['name', 'vxType']);
      cloned.set({ left: (o.left || 0) + 24, top: (o.top || 0) + 24 });
      c().add(cloned); c().setActiveObject(cloned); c().requestRenderAll(); scheduleHistory(); bump();
    } catch { showToast('Could not duplicate'); }
  }
  function deleteActive() { const o = active(); if (!o) return; c().remove(o); c().discardActiveContext(); c().requestRenderAll(); scheduleHistory(); bump(); }
  function alignPage(mode: string) {
    const o = active(); if (!o) return; const { w, h } = designRef.current;
    const r = o.getBoundingRect();
    let dx = 0, dy = 0;
    if (mode === 'left') dx = -r.left; if (mode === 'center') dx = w / 2 - (r.left + r.width / 2);
    if (mode === 'right') dx = w - (r.left + r.width); if (mode === 'top') dy = -r.top;
    if (mode === 'middle') dy = h / 2 - (r.top + r.height / 2); if (mode === 'bottom') dy = h - (r.top + r.height);
    o.left = (o.left || 0) + dx; o.top = (o.top || 0) + dy; o.setCoords(); c().requestRenderAll(); scheduleHistory(); bump();
  }
  async function copyActive() { const o = active(); if (!o) return; try { clipboardRef.current = await o.clone(['name', 'vxType']); showToast('Copied'); } catch { /* noop */ } }
  async function pasteClipboard() {
    const o = clipboardRef.current; if (!o) return;
    try { const cl: any = await o.clone(['name', 'vxType']); cl.set({ left: (cl.left || 0) + 28, top: (cl.top || 0) + 28 }); c().add(cl); c().setActiveObject(cl); c().requestRenderAll(); scheduleHistory(); bump(); } catch { /* noop */ }
  }
  function toggleDraw(on: boolean) {
    const cv = c(); if (!cv) return;
    setDrawMode(on); cv.isDrawingMode = on;
    if (on) { cv.freeDrawingBrush = new PencilBrush(cv); cv.freeDrawingBrush.color = drawColor; cv.freeDrawingBrush.width = drawWidth; }
    bump();
  }
  useEffect(() => { const cv = c(); if (cv?.freeDrawingBrush) { cv.freeDrawingBrush.color = drawColor; cv.freeDrawingBrush.width = drawWidth; } }, [drawColor, drawWidth]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (view !== 'editor') return;
      const target = e.target as HTMLElement;
      const editingText = (active() as any)?.isEditing;
      const inField = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
      if ((e.key === 'Delete' || e.key === 'Backspace') && !inField && !editingText) { e.preventDefault(); deleteActive(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); void (e.shiftKey ? redo() : undo()); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); void redo(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); void duplicateActive(); }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c' && !inField) void copyActive();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'v' && !inField) void pasteClipboard();
      if (e.key === 'Escape') toggleDraw(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  /* ---------------- uploads ---------------- */
  async function handleFiles(files: FileList | null) {
    if (!files?.length) return;
    const urls: string[] = [];
    let sanitizationWarningCount = 0;
    try {
      for (const file of Array.from(files)) {
        const isSvg = file.type === 'image/svg+xml' || file.name.toLowerCase().endsWith('.svg');
        if (isSvg) {
          const sanitized = sanitizeSvgForImport(await file.text());
          urls.push(svgTextToDataUrl(sanitized.svg));
          sanitizationWarningCount += sanitized.warnings.length;
        } else {
          const url = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(reader.error ?? new Error(`Unable to read ${file.name}`));
            reader.readAsDataURL(file);
          });
          urls.push(url);
        }
      }
      setUploads((uploadsNow) => [...urls, ...uploadsNow]);
      if (view === 'editor') for (const url of urls) await addUpload(url);
      showToast(`${urls.length} added${sanitizationWarningCount ? `; removed unsafe SVG content (${sanitizationWarningCount} warnings)` : ''}`);
    } catch (error) {
      console.error('Import failed', error);
      showToast(error instanceof Error ? error.message : 'Import failed. Check the file and try again.');
    }
  }

  /* ---------------- AI actions ---------------- */
  async function replaceSelectedImage(newUrl: string) {
    const o = active(); if (!o || o.type !== 'image') return;
    const props = { left: o.left, top: o.top, angle: o.angle, flipX: o.flipX, flipY: o.flipY, opacity: o.opacity, name: o.name, vxType: 'image' };
    const dispW = (o.width || 100) * (o.scaleX || 1), dispH = (o.height || 100) * (o.scaleY || 1);
    let img: any; try { img = await FabricImage.fromURL(newUrl, { crossOrigin: 'anonymous' }); } catch { img = await FabricImage.fromURL(newUrl); }
    if (!img) return;
    img.set({ ...props, scaleX: dispW / img.width, scaleY: dispH / img.height });
    tag(img, props.name || 'Image', 'image');
    c().remove(o); c().add(img); c().setActiveObject(img); c().requestRenderAll(); scheduleHistory(); bump();
  }
  async function aiRemoveBg() {
    const o = active(); if (!o || o.type !== 'image') { showToast('Select an image'); return; }
    setAiBusy('Loading model');
    try { await removeBackgroundAI(o.getSrc()).then(async (r) => replaceSelectedImage(r.url)); showToast('Background removed'); }
    catch { showToast('Removal failed'); } finally { setAiBusy(''); }
  }
  async function aiUpscale() {
    const o = active(); if (!o || o.type !== 'image') { showToast('Select an image'); return; }
    setAiBusy('Upscaling');
    try { const r = await upscaleAI(o.getSrc(), upscaleScale); await replaceSelectedImage(r.url); showToast('Image upscaled'); }
    catch { showToast('Upscaling failed'); } finally { setAiBusy(''); }
  }
  async function aiGenerateBg(promptOverride?: string) {
    const prompt = (promptOverride ?? aiPrompt).trim() || 'abstract shapes background';
    setAiBusy('Generating');
    try {
      const r = await generateAiBackground(prompt, designRef.current.w, designRef.current.h);
      const url = r.source === 'ai' ? await srcToDataURL(r.url).catch(() => r.url) : r.url;
      await addImageUrl(url, { cover: true, name: '__bgImg' });
      showToast('Background applied');
      scheduleHistory();
    } catch { showToast('Background generation failed'); } finally { setAiBusy(''); }
  }

  /* ---------------- export ---------------- */
  async function doExport(kind: string) {
    const cv = c(); if (!cv) return;
    setExportOpen(false);
    try {
      if (kind === 'png') exportRaster(cv, title, 'png', rasterScale);
      else if (kind === 'jpg') exportRaster(cv, title, 'jpeg', rasterScale);
      else if (kind === 'svg') exportSVG(cv, title);
      else if (kind === 'pdf') await exportPDF(cv, title);
      else if (kind === 'ai') await exportAI(cv, title);
      else if (kind === 'eps') exportEPS(cv, title);
      else if (kind === 'psd') await exportPSD(cv, title);
      else if (kind === 'json') exportJSON(cv, title);
      showToast(`Exported ${kind.toUpperCase()}`);
    } catch (error) {
      console.error('Export failed', error);
      showToast(error instanceof Error ? error.message : 'Export failed. Try SVG or project JSON.');
    }
  }

  /* ---------------- drag & drop onto canvas ---------------- */
  function stagePoint(e: React.DragEvent) {
    const rect = stageRef.current?.getBoundingClientRect(); if (!rect || !fit) return { x: designRef.current.w / 2, y: designRef.current.h / 2 };
    return { x: (e.clientX - rect.left) / fit, y: (e.clientY - rect.top) / fit };
  }
  async function onDrop(e: React.DragEvent) {
    e.preventDefault();
    const raw = e.dataTransfer.getData('text/plain'); if (!raw) return;
    try {
      const data = JSON.parse(raw); const p = stagePoint(e);
      if (data.kind === 'asset') await addAsset(getAsset(data.cat, data.variant), p.x, p.y);
      else if (data.kind === 'gen') { const el = getGeneratedElement(data.index); await addSvgString(el.svg, Math.min(designRef.current.w, designRef.current.h) * 0.34, p.x, p.y, el.family); pushHistory(); }
      else if (data.kind === 'upload') await addUpload(data.url, { x: p.x, y: p.y });
      else if (data.kind === 'bg') await addImageUrl(data.url, { cover: true, name: '__bgImg' });
    } catch { /* ignore */ }
  }

  /* ---------------- derived selection info ---------------- */
  const act = view === 'editor' ? active() : null;
  const isText = !!act && (act.type === 'textbox' || act.type === 'i-text' || act.type === 'text');
  const isImage = !!act && act.type === 'image';
  const fillVal = act && typeof act.fill === 'string' ? act.fill : (act?.fill ? ACCENT : ACCENT);
  const fontVal = isText ? (act.fontFamily || 'Arial') : 'Arial';
  const fontSizeVal = isText ? Math.round(act.fontSize || 24) : 24;
  const pickerCats = useMemo(() => {
    const tokens = catPickerQuery.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const list = tokens.length ? CATEGORIES.filter((x) => { const n = x.name.toLowerCase(); return tokens.every((t) => n.includes(t)); }) : CATEGORIES;
    return list.slice(0, 120);
  }, [catPickerQuery]);
  const elementResults = useMemo(() => deferredCatQuery.trim() ? searchElementCatalog(deferredCatQuery) : null, [deferredCatQuery]);
  const panelTemplates = useMemo(() => searchTemplates(deferredPanelQuery, panelKind, 0, panelCount), [deferredPanelQuery, panelKind, panelCount]);
  const homeTemplates = useMemo(() => searchTemplates(deferredHomeQuery, homeKind, 0, homeCount), [deferredHomeQuery, homeKind, homeCount]);
  const stageObjects = useMemo(() => {
    void tick; const cv = c(); if (!cv) return [] as any[];
    return [...cv.getObjects()].reverse();
  }, [tick, view]);

  function openTemplate(spec: TemplateSpec) { pendingRef.current = { kind: 'template', spec }; setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }
  function openBlank(w: number, h: number, label: string) { pendingRef.current = { kind: 'blank', w, h, label }; projectIdRef.current = uid(); setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }
  function openProject(p: SavedProject) { pendingRef.current = { kind: 'project', project: p }; setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }

  useEffect(() => {
    if (!previewSpec) return;
    let cancelled = false;
    let canvas: Canvas | null = null;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setPreviewSpec(null); };
    window.addEventListener('keydown', onKeyDown);
    setPreviewImage(''); setPreviewError(false);
    void (async () => {
      try {
        canvas = new Canvas(document.createElement('canvas'), { enableRetinaScaling: false });
        await renderTemplate(canvas, previewSpec);
        const previewUrl = createTemplatePreviewUrl(canvas);
        if (!cancelled) setPreviewImage(previewUrl);
      } catch (error) {
        console.error('Template preview failed', error);
        if (!cancelled) setPreviewError(true);
      } finally {
        if (canvas) await canvas.dispose();
      }
    })();
    return () => { cancelled = true; window.removeEventListener('keydown', onKeyDown); };
  }, [previewSpec, previewAttempt]);

  useEffect(() => {
    if (!elementPreview) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setElementPreview(null); };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [elementPreview]);

  const templatePreviewDialog = previewSpec && <div className="preview-overlay" onClick={() => setPreviewSpec(null)}>
    <div className="preview-dialog" role="dialog" aria-modal="true" aria-label="Template preview" onClick={(e) => e.stopPropagation()}>
      <div className="preview-heading"><div><h2>{previewSpec.title}</h2><p>{previewSpec.kind} · {previewSpec.w} × {previewSpec.h}</p></div><button className="icon-btn" aria-label="Close preview" onClick={() => setPreviewSpec(null)}><X size={20} /></button></div>
      <div className="preview-art">{previewImage ? <img src={previewImage} alt={`Preview of ${previewSpec.title}`} onError={() => { setPreviewImage(''); setPreviewError(true); }} /> : <p role={previewError ? 'alert' : undefined}>{previewError ? 'Unable to render this template.' : 'Rendering preview…'}</p>}</div>
      <div className="preview-actions">{previewError && <button className="btn ghost" onClick={() => setPreviewAttempt((attempt) => attempt + 1)}>Retry preview</button>}<button className="btn ghost" onClick={() => setPreviewSpec(null)}>Cancel</button><button className="btn primary" disabled={!previewImage} onClick={() => { const selected = previewSpec; setPreviewSpec(null); if (view === 'home') openTemplate(selected); else void applyTemplate(selected); }}>Use template</button></div>
    </div>
  </div>;
  const elementPreviewDialog = elementPreview && <div className="preview-overlay" onClick={() => setElementPreview(null)}>
    <div className="preview-dialog element-preview-dialog" role="dialog" aria-modal="true" aria-label={`${elementPreview.label} vector preview`} onClick={(e) => e.stopPropagation()}>
      <div className="preview-heading"><div><h2>{elementPreview.label}</h2><p>SVG source preview · scalable vector · individual shapes remain editable after insertion</p></div><button className="icon-btn" aria-label="Close preview" onClick={() => setElementPreview(null)}><X size={20} /></button></div>
      <div className="element-preview-controls">
        <label>Canvas <select value={elementPreviewBg} onChange={(e) => setElementPreviewBg(e.target.value as typeof elementPreviewBg)}><option value="checker">Transparent checker</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
        <label>Zoom <input aria-label="Preview zoom" type="range" min={50} max={200} value={elementPreviewZoom * 100} onChange={(e) => setElementPreviewZoom(+e.target.value / 100)} /></label>
      </div>
      <div className={`element-preview-stage ${elementPreviewBg}`}><div style={{ transform: `scale(${elementPreviewZoom})` }} dangerouslySetInnerHTML={{ __html: elementPreview.svg }} /></div>
      <p className="element-preview-disclosure">Source SVG preview. Human originality, cultural and licensing review pending.</p>
      <div className="preview-actions"><button className="btn ghost" onClick={() => setElementPreview(null)}>Close</button><button className="btn primary" onClick={() => { const selected = elementPreview; setElementPreview(null); void addSvgString(selected.svg, Math.min(designRef.current.w, designRef.current.h) * 0.3, designRef.current.w / 2, designRef.current.h / 2, selected.label).then((obj) => { if (obj) pushHistory(); }); }}>Add editable element</button></div>
    </div>
  </div>;

  /* ================= HOME ================= */
  if (view === 'home') {
    return (
      <div className="home">
        <header className="home-nav">
          <div className="logo"><span className="logo-mark">V</span> Vekly</div>
          <div className="home-nav-actions">
            <button className="btn primary" onClick={() => openBlank(800, 1100, 'Untitled design')}><Plus size={16} /> New design</button>
          </div>
        </header>
        <section className="hero">
          <h1>What are you making<br />today?</h1>
          <p className="hero-sub">Create posters, logos and social graphics. Preview templates before editing.</p>
          <div className="hero-sizes">
            {([['Poster', 800, 1100], ['Post', 1080, 1080], ['Story', 1080, 1350], ['Banner', 1600, 600], ['Logo', 800, 800], ['Slides', 1280, 720]] as const).map(([label, w, h]) => (
              <button key={label} className="size-chip" onClick={() => openBlank(w, h, label)}>{label} <span style={{ opacity: 0.55, fontWeight: 500 }}>{w}×{h}</span></button>
            ))}
          </div>
        </section>
        <section className="home-search">
          <div className="search-box grow"><Search size={18} /><input value={homeQuery} onChange={(e) => { setHomeQuery(e.target.value); setHomeCount(24); }} placeholder="Search templates" /></div>
          <select value={homeKind} onChange={(e) => { setHomeKind(e.target.value); setHomeCount(24); }}>
            <option>All</option>
            {Object.keys(TEMPLATE_KINDS).map((k) => <option key={k}>{k}</option>)}
          </select>
        </section>
        <div className="quick-chips home-grid-wrap" style={{ paddingTop: 0 }}>
          {['Halloween', 'Coffee', 'Festival', 'Fitness', 'Wedding', 'Real Estate', 'Restaurant', 'Travel', 'Tech', 'Bakery'].map((q) => (
            <button key={q} className="quick-chip" onClick={() => { setHomeQuery(q); setHomeCount(24); }}>{q}</button>
          ))}
          {homeQuery && <button className="quick-chip" onClick={() => { setHomeQuery(''); setHomeCount(24); }}>Clear</button>}
        </div>
        <section className="home-grid-wrap">
          <div className="section-head"><h2>Holiday collection</h2></div>
          <p>Original, editable designs for seasonal events. Select a design to preview it.</p>
          <div className="library-audit-summary">
            <b>{HOLIDAY_ELEMENTS.length} authored source elements · {HOLIDAY_TEMPLATES.length} curated template compositions</b>
            <span>{holidayAssetChecks.filter((x) => x.technicalStatus === 'pass').length} / {holidayAssetChecks.length} SVGs pass structural checks · {holidayTemplateChecks.filter((x) => x.technicalStatus === 'pass').length} / {holidayTemplateChecks.length} templates pass metadata checks.</span>
            <span>All still require visual, originality, cultural-context and licensing review. No commercial-use clearance is asserted.</span>
          </div>
          <div className="tpl-grid">{curatedTemplates.filter((t) => (homeKind === 'All' || t.kind === homeKind) && queryMatches(deferredHomeQuery, t.title, t.subtitle, t.cta, t.industry, t.kind, t.motifId)).map((t) => <button key={t.index} className="tpl-card" onClick={() => setPreviewSpec(t)}><TemplatePreview spec={t} /><div className="tpl-meta"><b>{t.title}</b><span>{t.industry} · {t.kind}</span></div></button>)}</div>
          <div className="section-head"><h2>Templates</h2></div><p>Select a template to preview the actual design before using it.</p>
          <div className="tpl-grid">
            {homeTemplates.map((t) => (
              <button key={t.index} className="tpl-card" onClick={() => setPreviewSpec(t)}>
                <TemplatePreview spec={t} />
                <div className="tpl-meta"><b>{t.title}</b><span>{t.kind} {t.industry}</span></div>
              </button>
            ))}
          </div>
          {homeTemplates.length === 0 && <div className="panel-empty">No generated templates matched this search.</div>}
          {hasMoreTemplateResults(deferredHomeQuery, homeKind, homeTemplates.length) && <InfiniteLoader onLoadMore={() => setHomeCount((c) => c + 24)} />}
          {projects.length > 0 && <>
            <div className="section-head"><h2>Recent</h2></div>
            <div className="recent-row">
              {projects.slice(0, 8).map((p) => (
                <div key={p.id} className="recent-card">
                  <button className="recent-open" onClick={() => openProject(p)}>
                    <b>{p.title}</b>
                    <span>{p.pages.length} page{p.pages.length !== 1 ? 's' : ''}</span>
                  </button>
                  <button className="icon-btn" title="Delete" onClick={() => { deleteProject(p.id); setProjects(listProjects()); }}><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </>}
        </section>
        {templatePreviewDialog}
        {elementPreviewDialog}
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  /* ================= EDITOR ================= */
  const rail: { id: Tab; label: string; icon: any }[] = [
    { id: 'templates', label: 'Templates', icon: Shapes },
    { id: 'elements', label: 'Elements', icon: Star },
    { id: 'text', label: 'Text', icon: Type },
    { id: 'uploads', label: 'Uploads', icon: Upload },
    { id: 'brand', label: 'Brand', icon: Palette },
    { id: 'ai', label: 'AI Studio', icon: Sparkles },
    { id: 'layers', label: 'Layers', icon: Layers },
    { id: 'projects', label: 'Projects', icon: FolderOpen },
  ];
  const selRect = act ? (() => { try { return act.getBoundingRect(); } catch { return null; } })() : null;

  return (
    <div className="editor">
      {/* Header */}
      <header className="topbar">
        <button className="logo-btn" onClick={() => { if (persistProject()) setView('home'); }}>
          <span className="logo-mark small">V</span><span className="logo-word">Vekly</span>
        </button>
        <div className="topbar-group">
          <button className="icon-btn" title="Undo (Ctrl+Z)" disabled={!canUndo} onClick={() => void undo()}><Undo2 size={17} /></button>
          <button className="icon-btn" title="Redo (Ctrl+Y)" disabled={!canRedo} onClick={() => void redo()}><Redo2 size={17} /></button>
          <button className="icon-btn" title="Draw" style={drawMode ? { background: '#141414', color: '#fff' } : undefined} onClick={() => toggleDraw(!drawMode)}><PenTool size={17} /></button>
          {drawMode && <span className="draw-tools"><input type="color" value={drawColor} onChange={(e) => setDrawColor(e.target.value)} /><input type="range" min={1} max={24} value={drawWidth} onChange={(e) => setDrawWidth(+e.target.value)} /></span>}
        </div>
        <input className="title-input" value={title} onChange={(e) => { setTitle(e.target.value); setDirty(true); }} aria-label="Design title" />
        {dirty && <span className="save-dot" title="Unsaved" />}
        <button className="btn ghost" onClick={() => { persistProject(); }}><Save size={15} /> Save</button>
        <button className="btn ghost" title="Present" onClick={() => wrapRef.current?.requestFullscreen().catch(() => undefined)}><Maximize2 size={15} /></button>
        <div className="export-wrap">
          <button className="btn primary" onClick={() => setExportOpen((o) => !o)}><Download size={15} /> Export <ChevronDown size={14} /></button>
          {exportOpen && (
            <div className="export-menu">
              <div className="export-scale">Size
                <select value={rasterScale} onChange={(e) => setRasterScale(+e.target.value)}><option value={1}>1×</option><option value={2}>2×</option><option value={3}>3×</option></select>
              </div>
              {([['png', 'PNG'], ['jpg', 'JPG'], ['svg', 'SVG'], ['pdf', 'PDF'], ['ai', 'AI-compatible PDF'], ['eps', 'EPS'], ['psd', 'PSD'], ['json', 'Project file']] as const).map(([k, label]) => (
                <button key={k} onClick={() => void doExport(k)}>{label}</button>
              ))}
              <p className="export-note">AI export is a vector PDF payload with an .ai extension, not a native Illustrator document. EPS is rejected when unsupported objects would be lost.</p>
            </div>
          )}
        </div>
      </header>

      <div className="workbench">
        {/* Rail */}
        <nav className="rail">
          {rail.map((r) => {
            const Icon = r.icon;
            return <button key={r.id} className={`rail-btn ${tab === r.id ? 'on' : ''}`} onClick={() => { setTab(r.id); setPanelOpen(true); }}><Icon size={20} /><span>{r.label}</span></button>;
          })}
          <button className="rail-btn rail-toggle" title={panelOpen ? 'Hide panel' : 'Show panel'} onClick={() => setPanelOpen((v) => !v)}>
            {panelOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}<span>{panelOpen ? 'Hide' : 'Show'}</span>
          </button>
        </nav>

        {/* Side panel */}
        <aside className={`panel ${panelOpen ? '' : 'closed'}`}>
          {tab === 'templates' && (
            <div className="panel-body">
              <h3>Templates</h3><p>Select a template to preview it before using it.</p>
              <div className="search-box"><Search size={16} /><input value={panelQuery} onChange={(e) => { setPanelQuery(e.target.value); setPanelCount(24); }} placeholder="Search templates" /></div>
              <select value={panelKind} onChange={(e) => { setPanelKind(e.target.value); setPanelCount(24); }}>
                <option>All</option>{Object.keys(TEMPLATE_KINDS).map((k) => <option key={k}>{k}</option>)}
              </select>
              <h4 className="panel-sub">Holiday collection</h4>
              <div className="mini-tpl-grid">{curatedTemplates.filter((t) => (panelKind === 'All' || panelKind === t.kind) && queryMatches(deferredPanelQuery, t.title, t.industry, t.subtitle, t.cta, t.kind, t.motifId)).map((t) => <button key={t.index} className="mini-tpl" onClick={() => setPreviewSpec(t)}><TemplatePreview spec={t} h={124} /><span>{t.title}</span></button>)}</div>
              <h4 className="panel-sub">More templates</h4>
              <div className="mini-tpl-grid">
                {panelTemplates.map((t) => (
                  <button key={t.index} className="mini-tpl" onClick={() => setPreviewSpec(t)}>
                    <TemplatePreview spec={t} h={124} /><span>{t.title}</span>
                  </button>
                ))}
              </div>
              {panelTemplates.length === 0 && <div className="panel-empty">No matching templates in the current search index.</div>}
              {hasMoreTemplateResults(deferredPanelQuery, panelKind, panelTemplates.length) && <InfiniteLoader onLoadMore={() => setPanelCount((c) => c + 24)} />}
            </div>
          )}
          {tab === 'elements' && (
            <div className="panel-body">
              <h3><span className="h3-icon"><Shapes size={16} /></span>Elements</h3>
              <div className="search-box"><Search size={16} /><input value={catQuery} onChange={(e) => { setCatQuery(e.target.value); setSearchCount(24); }} placeholder="Search elements" /></div>
              <div className="shape-row">
                {[{ n: 'Rectangle', I: Square }, { n: 'Circle', I: CircleIcon }, { n: 'Triangle', I: TriangleIcon }, { n: 'Star', I: Star }, { n: 'Line', I: Minus }, { n: 'Ellipse', I: CircleIcon }].map(({ n, I }) => (
                  <button key={n} className="shape-btn" title={n} onClick={() => addShape(n)}>{n === 'Line' ? <svg width="16" height="16" viewBox="0 0 16 16"><line x1="3" y1="13" x2="13" y2="3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg> : <I size={16} />}</button>
                ))}
              </div>
              {elementResults ? (
                <>
                  <h4 className="panel-sub">Results</h4>
                  {elementResults.length === 0 && <div className="panel-empty">No elements match your search</div>}
                  <div className="asset-grid">
                    {elementResults.slice(0, searchCount).map((r) => (
                      <button key={r.id} className="asset-card" title={`${r.kind} · ${r.category}`} onClick={() => showElementPreview({ id: r.id, label: r.label, svg: r.svg })}>
                        <span dangerouslySetInnerHTML={{ __html: r.svg }} /><small>{r.label}</small><small className="asset-preview-hint">{r.kind}</small>
                      </button>
                    ))}
                  </div>
                  {searchCount < elementResults.length && <InfiniteLoader onLoadMore={() => setSearchCount((c) => c + 24)} />}
                </>
              ) : (
                <>
                  <h4 className="panel-sub">Original holiday motifs</h4>
                  <div className="asset-grid">
                    {HOLIDAY_ELEMENTS.map((item) => <button key={item.id} className="asset-card" onClick={() => showElementPreview(item)}><span dangerouslySetInnerHTML={{ __html: item.svg }} /><small>{item.label}</small><small className="asset-preview-hint">Preview · inspect vector</small></button>)}
                  </div>
                  <div className="cat-picker">
                    <button className="cat-picker-btn" onClick={() => setCatPickerOpen((o) => !o)}>
                      <span>{CATEGORIES[catIndex]?.name ?? 'Category'}</span><ChevronDown size={15} />
                    </button>
                    {catPickerOpen && (
                      <div className="cat-picker-pop">
                        <div className="search-box"><Search size={14} /><input autoFocus value={catPickerQuery} onChange={(e) => setCatPickerQuery(e.target.value)} placeholder="Find category" /></div>
                        <div className="cat-list">
                          {pickerCats.map((cat) => (
                            <button key={cat.index} className={cat.index === catIndex ? 'on' : ''} onClick={() => { setCatIndex(cat.index); setAssetOffset(0); setGenOffset(0); setCatPickerOpen(false); setCatPickerQuery(''); }}>{cat.name}</button>
                          ))}
                          {pickerCats.length === 0 && <div className="cat-empty">No categories match</div>}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="asset-grid">
                    {Array.from({ length: assetOffset + 12 }, (_, i) => i).map((i) => {
                      const a = getAsset(catIndex, i);
                      return (
                        <button key={a.id} className="asset-card" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify({ kind: 'asset', cat: catIndex, variant: i }))} onClick={() => showElementPreview({ id: a.id, label: a.label, svg: assetSvg(a) })}>
                          <span dangerouslySetInnerHTML={{ __html: assetSvg(a) }} /><small>{a.label}</small><small className="asset-preview-hint">Preview · inspect vector</small>
                        </button>
                      );
                    })}
                    {Array.from({ length: genOffset + 12 }, (_, i) => i).map((i) => {
                      const el = getGeneratedElement(i);
                      return (
                        <button key={el.id} className="asset-card" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify({ kind: 'gen', index: i }))} onClick={() => showElementPreview({ id: el.id, label: el.family, svg: el.svg })}>
                          <span dangerouslySetInnerHTML={{ __html: el.svg }} /><small>{el.family}</small><small className="asset-preview-hint">Preview · inspect vector</small>
                        </button>
                      );
                    })}
                  </div>
                  <InfiniteLoader onLoadMore={() => { setAssetOffset((o) => o + 12); setGenOffset((o) => o + 12); }} />
                </>
              )}
            </div>
          )}
          {tab === 'text' && (
            <div className="panel-body">
              <h3>Text</h3>
              <div className="text-presets">
                <button className="text-preset" title="Add heading" onClick={() => addText(presetText, { size: 64, weight: 'bold' })}><span style={{ fontSize: 26, fontWeight: 800 }}>Aa</span></button>
                <button className="text-preset" title="Add subheading" onClick={() => addText(presetText, { size: 36, weight: 'bold' })}><span style={{ fontSize: 19, fontWeight: 700 }}>Aa</span></button>
                <button className="text-preset" title="Add body text" onClick={() => addText(presetText, { size: 22 })}><span style={{ fontSize: 14 }}>Aa</span></button>
              </div>
              <button className="btn primary wide" onClick={() => addText(presetText, {})}><Type size={15} /> Add text box</button>
              <input value={presetText} onChange={(e) => setPresetText(e.target.value)} placeholder="Text" />
              <div className="search-box"><Search size={15} /><input value={fontQuery} onChange={(e) => setFontQuery(e.target.value)} placeholder="Search fonts" /></div>
              <h4 className="panel-sub">Fonts</h4>
              <div className="font-list">
                {FONTS.filter((f) => f.toLowerCase().includes(fontQuery.trim().toLowerCase())).map((f) => (
                  <button key={f} className={`font-row ${isText && fontVal === f ? 'on' : ''}`} style={{ fontFamily: f }} onClick={() => { ensureFontLoaded(f); if (isText && act) mutate({ fontFamily: f }); else addText(presetText, { fontFamily: f }); }}>{f}</button>
                ))}
              </div>
            </div>
          )}
          {tab === 'uploads' && (
            <div className="panel-body">
              <h3>Uploads</h3>
              <button className="upload-drop" onClick={() => fileRef.current?.click()}><Upload size={20} /> Upload</button>
              <input ref={fileRef} type="file" accept="image/*,.svg" multiple hidden onChange={(e) => void handleFiles(e.target.files)} />
              {uploads.length > 0 && <h4 className="panel-sub">Files</h4>}
              <div className="upload-grid">
                {uploads.map((u, i) => (
                  <button key={i} className="upload-card" draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify({ kind: 'upload', url: u }))} onClick={() => void addUpload(u)}>
                    <img src={u} alt="" />
                  </button>
                ))}
              </div>
              <h4 className="panel-sub">Patterns</h4>
              <div className="upload-grid">
                {bgBackgrounds.slice(0, 3).map((u, i) => (
                  <button key={i} className="upload-card" onClick={() => void addImageUrl(u)}><img src={u} alt="" /></button>
                ))}
              </div>
            </div>
          )}
          {tab === 'brand' && (
            <div className="panel-body">
              <h3>Brand</h3>
              <h4 className="panel-sub">Colors</h4>
              {PALETTES.map((p) => (
                <button key={p.name} className="palette-row" title={p.name} onClick={() => { if (act && !isImage) mutate({ fill: p.colors[0] }); else showToast('Select a shape or text'); }}>
                  <span className="swatches">{p.colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
                </button>
              ))}
              <h4 className="panel-sub">Marks</h4>
              <div className="asset-grid">
                {MOTIFS.slice(0, 12).map((m, i) => {
                  const a = getAsset(i, 5);
                  return <button key={m.id} className="asset-card" title={m.label} onClick={() => showElementPreview({ id: `brand-${m.id}`, label: m.label, svg: assetSvg({ ...a, motifId: m.id }) })}><span dangerouslySetInnerHTML={{ __html: assetSvg({ ...a, motifId: m.id }) }} /><small className="asset-preview-hint">Preview</small></button>;
                })}
              </div>
            </div>
          )}
          {tab === 'ai' && (
            <div className="panel-body">
              <h3>AI Studio</h3>
              {aiBusy && <div className="ai-status"><RefreshCw size={14} className="spin" /> {aiBusy}</div>}
              <h4 className="panel-sub">Background</h4>
              <textarea value={aiPrompt} onChange={(e) => setAiPrompt(e.target.value)} rows={3} placeholder="Describe a background" />
              <button className="btn primary wide" disabled={!!aiBusy} onClick={() => void aiGenerateBg()}><Sparkles size={15} /> Generate</button>
              <div className="ai-bg-head"><span>Patterns</span><button className="btn ghost small" title="Shuffle" onClick={() => setBgSeed((s) => s + 1)}><RefreshCw size={13} /></button></div>
              <div className="ai-bg-grid">
                {bgBackgrounds.map((u, i) => (
                  <button key={i} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify({ kind: 'bg', url: u }))} onClick={() => void addImageUrl(u, { cover: true, name: '__bgImg' })}><img src={u} alt="" /></button>
                ))}
              </div>
              <h4 className="panel-sub">Image</h4>
              <button className="btn ghost wide" disabled={!!aiBusy} onClick={() => void aiRemoveBg()}><Eraser size={15} /> Remove background</button>
              <div className="row-gap">
                <select value={upscaleScale} onChange={(e) => setUpscaleScale(+e.target.value as 2 | 4)}><option value={2}>2×</option><option value={4}>4×</option></select>
                <button className="btn ghost" disabled={!!aiBusy} onClick={() => void aiUpscale()}><Sparkles size={15} /> Upscale</button>
              </div>
            </div>
          )}
          {tab === 'layers' && (
            <div className="panel-body">
              <h3>Layers</h3>
              <div className="layers-list">
                {stageObjects.map((o: any, i: number) => (
                  <div key={o.__uid || i} className={`layer-row ${(act && act === o) ? 'on' : ''}`}>
                    <button className="layer-name" onClick={() => { c().setActiveObject(o); bump(); }}>
                      {o.type === 'textbox' || o.type === 'text' ? <Type size={14} /> : o.type === 'image' ? <ImageIcon size={14} /> : <Shapes size={14} />}
                      <span>{o.name || o.type}</span>
                    </button>
                    <button className="icon-btn tiny" title="Bring forward" onClick={() => { c().bringObjectForward(o); c().requestRenderAll(); scheduleHistory(); bump(); }}><ArrowUp size={13} /></button>
                    <button className="icon-btn tiny" title="Send backward" onClick={() => { c().sendObjectBackward(o); c().requestRenderAll(); scheduleHistory(); bump(); }}><ArrowDown size={13} /></button>
                    <button className="icon-btn tiny" title="Show/hide" onClick={() => { o.visible = o.visible === false; c().requestRenderAll(); scheduleHistory(); bump(); }}>{o.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}</button>
                    <button className="icon-btn tiny" title="Lock/unlock" onClick={() => { const v = !o.lockMovementX; o.set({ lockMovementX: v, lockMovementY: v, lockScalingX: v, lockScalingY: v, lockRotation: v }); c().requestRenderAll(); scheduleHistory(); bump(); }}><Lock size={13} /></button>
                    <button className="icon-btn tiny" title="Delete" onClick={() => { c().remove(o); scheduleHistory(); bump(); }}><Trash2 size={13} /></button>
                  </div>
                ))}
                {stageObjects.length === 0 && <p className="hint">No layers</p>}
              </div>
            </div>
          )}
          {tab === 'projects' && (
            <div className="panel-body">
              <h3>Projects</h3>
              <button className="btn primary wide" onClick={() => { persistProject(); }}><Save size={15} /> Save</button>
              <div className="project-list">
                {projects.map((p) => (
                  <div key={p.id} className="project-row">
                    <button className="project-open" onClick={() => void loadProject(p)}><b>{p.title}</b><span>{p.pages.length} pages</span></button>
                    <button className="icon-btn" onClick={() => { deleteProject(p.id); setProjects(listProjects()); }}><Trash2 size={15} /></button>
                  </div>
                ))}
                {projects.length === 0 && <p className="hint">No projects</p>}
              </div>
              <h4 className="panel-sub">Open file</h4>
              <button className="btn ghost wide" onClick={() => fileRef.current?.click()}><FolderOpen size={15} /> Import</button>
            </div>
          )}
        </aside>

        {/* Canvas column */}
        <section className="canvas-col">
          <div className="context-bar">
            {act ? (
              <>
                <span className="ctx-kind" title={act.name || act.type}>{act.name || act.type}</span>
                {isText && <>
                  <select className="font-select" value={fontVal} onChange={(e) => { ensureFontLoaded(e.target.value); mutate({ fontFamily: e.target.value }); }}>
                    <optgroup label="System fonts">{SYSTEM_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}</optgroup>
                    <optgroup label="Google Fonts">{GOOGLE_FONTS.map((f) => <option key={f} value={f}>{f}</option>)}</optgroup>
                  </select>
                  <div className="fs-stepper" title="Font size">
                    <button onClick={() => mutate({ fontSize: Math.max(6, fontSizeVal - 2) })}><ChevronDown size={14} /></button>
                    <input type="number" value={fontSizeVal} onChange={(e) => mutate({ fontSize: Math.max(6, +e.target.value || fontSizeVal) })} />
                    <button onClick={() => mutate({ fontSize: fontSizeVal + 2 })}><ChevronUp size={14} /></button>
                  </div>
                  <div className="ctx-group">
                    <button className={`icon-btn ${act.fontWeight === 'bold' ? 'on' : ''}`} title="Bold" onClick={() => mutate({ fontWeight: act.fontWeight === 'bold' ? 'normal' : 'bold' })}><Bold size={15} /></button>
                    <button className={`icon-btn ${act.fontStyle === 'italic' ? 'on' : ''}`} title="Italic" onClick={() => mutate({ fontStyle: act.fontStyle === 'italic' ? 'normal' : 'italic' })}><Italic size={15} /></button>
                    <button className={`icon-btn ${act.underline ? 'on' : ''}`} title="Underline" onClick={() => mutate({ underline: !act.underline })}><Underline size={15} /></button>
                  </div>
                  <div className="ctx-group">
                    <button className={`icon-btn ${act.textAlign === 'left' ? 'on' : ''}`} title="Align left" onClick={() => mutate({ textAlign: 'left' })}><AlignLeft size={15} /></button>
                    <button className={`icon-btn ${act.textAlign === 'center' ? 'on' : ''}`} title="Align center" onClick={() => mutate({ textAlign: 'center' })}><AlignCenter size={15} /></button>
                    <button className={`icon-btn ${act.textAlign === 'right' ? 'on' : ''}`} title="Align right" onClick={() => mutate({ textAlign: 'right' })}><AlignRight size={15} /></button>
                  </div>
                  <button className="icon-btn" title="Edit text" onClick={editActiveText}><Pencil size={15} /></button>
                </>}
                {!isImage && <label className="color-chip" title="Color"><input type="color" value={fillVal.startsWith('#') ? fillVal : ACCENT} onChange={(e) => mutate({ fill: e.target.value })} /><span style={{ background: fillVal.startsWith('#') ? fillVal : ACCENT }} /></label>}
                {isImage && <button className="icon-btn" title="Flip" onClick={() => mutate({ flipX: !act.flipX })}><RefreshCw size={15} /></button>}
                {act.type === 'group' && <button className="icon-btn" title="Ungroup" onClick={ungroupActive}><Ungroup size={15} /></button>}
                <div className="ctx-more-wrap">
                  <button className={`icon-btn ${ctxMore ? 'on' : ''}`} title="More options" onClick={() => setCtxMore((v) => !v)}><SlidersHorizontal size={15} /></button>
                  {ctxMore && (
                    <div className="ctx-flyout">
                      <div className="fly-row"><span>Opacity</span><input type="range" min={5} max={100} value={Math.round((act.opacity ?? 1) * 100)} onChange={(e) => mutate({ opacity: +e.target.value / 100 })} /></div>
                      {isText && <>
                        <div className="fly-row"><span><LetterSpacing size={14} /></span><input type="range" min={-100} max={800} value={Math.round(act.charSpacing || 0)} onChange={(e) => mutate({ charSpacing: +e.target.value })} /></div>
                        <div className="fly-row"><span><LineHeight size={14} /></span><input type="range" min={60} max={240} value={Math.round((act.lineHeight || 1.16) * 100)} onChange={(e) => mutate({ lineHeight: +e.target.value / 100 })} /></div>
                      </>}
                      <div className="fly-label">Position on page</div>
                      <div className="fly-grid">
                        {(['left', 'center', 'right', 'top', 'middle', 'bottom'] as const).map((m) => <button key={m} className="btn tiny2 ghost" onClick={() => alignPage(m)}>{m}</button>)}
                      </div>
                      <div className="fly-label">Layer order</div>
                      <div className="fly-grid">
                        <button className="btn tiny2 ghost" title="Bring to front" onClick={() => reorderActive(2)}><BringToFront size={14} /></button>
                        <button className="btn tiny2 ghost" title="Bring forward" onClick={() => reorderActive(1)}><ArrowUp size={14} /></button>
                        <button className="btn tiny2 ghost" title="Send backward" onClick={() => reorderActive(-1)}><ArrowDown size={14} /></button>
                        <button className="btn tiny2 ghost" title="Send to back" onClick={() => reorderActive(-2)}><SendToBack size={14} /></button>
                      </div>
                    </div>
                  )}
                </div>
                <span className="ctx-sep" />
                <button className="icon-btn" title="Duplicate" onClick={() => void duplicateActive()}><Copy size={15} /></button>
                <button className="icon-btn danger" title="Delete" onClick={deleteActive}><Trash2 size={15} /></button>
              </>
            ) : (
              <>
                <span className="ctx-hint">Page</span>
                <label className="color-chip" title="Page background"><input type="color" value={pageBg} onChange={(e) => { setPageBg(e.target.value); setBackground(e.target.value, 'Background'); }} /><span style={{ background: pageBg }} /></label>
                <span className="ctx-size">{design.w} × {design.h}</span>
                <select className="resize-select" value="" onChange={(e) => { const [w, h] = e.target.value.split('x').map(Number); if (w && h) resizePage(w, h); }}>
                  <option value="">Resize page</option>
                  {([['Poster', 800, 1100], ['Post', 1080, 1080], ['Story', 1080, 1350], ['Banner', 1600, 600], ['Logo', 800, 800], ['Slides', 1280, 720], ['Card', 900, 600], ['Flyer A4', 827, 1169]] as const).map(([label, w, h]) => <option key={label} value={`${w}x${h}`}>{label} {w} × {h}</option>)}
                </select>
              </>
            )}
          </div>

          <div className="stage-wrap" ref={wrapRef} onDragOver={(e) => e.preventDefault()} onDrop={(e) => void onDrop(e)}>
            <div className="stage-scroll">
              <div className="stage" ref={stageRef} style={{ width: design.w * fit, height: design.h * fit }}>
                <div className="stage-inner" style={{ transform: `scale(${fit})`, width: design.w, height: design.h }}>
                  <canvas ref={canvasElRef} />
                  {showGrid && <div className="design-grid" style={{ width: design.w, height: design.h }} />}
                </div>
                {act && selRect && act.name !== '__bg' && (
                  <div className="floating-bar" style={{ left: (selRect.left + selRect.width / 2) * fit, top: selRect.top * fit }}>
                    <button title="Duplicate" onClick={() => void duplicateActive()}><Copy size={14} /></button>
                    <button title="Delete" onClick={deleteActive}><Trash2 size={14} /></button>
                    <button title="Bring forward" onClick={() => { c().bringObjectForward(act); c().requestRenderAll(); scheduleHistory(); bump(); }}><ArrowUp size={14} /></button>
                    <button title="Send backward" onClick={() => { c().sendObjectBackward(act); c().requestRenderAll(); scheduleHistory(); bump(); }}><ArrowDown size={14} /></button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <footer className="pagebar">
            <button className="btn ghost small" onClick={() => toggleDraw(false)}><MousePointer2 size={14} /> Select</button>
            <button className={`btn small ${drawMode ? 'primary' : 'ghost'}`} onClick={() => toggleDraw(!drawMode)}><PenTool size={14} /> Draw</button>
            <button className={`btn small ${showGrid ? 'primary' : 'ghost'}`} onClick={() => setShowGrid((g) => !g)}><span className="grid-ico" /> Grid</button>
            <div className="pages-strip">
              {pageMeta.map((p, i) => (
                <span key={i} className={`page-thumb ${i === currentPage ? 'on' : ''}`}>
                  <button className="page-open" onClick={() => void switchPage(i)} title={`Page ${i + 1} ${p.w}×${p.h}`}>
                    {thumbs[i] ? <img src={thumbs[i]} alt="" /> : <span className="page-num">{i + 1}</span>}
                  </button>
                  {pageMeta.length > 1 && <span className="page-tools">
                    <button title="Duplicate page" onClick={() => { captureCurrent(); duplicatePage(); }}><Copy size={11} /></button>
                    <button title="Delete page" onClick={() => void deletePage(i)}><X size={11} /></button>
                  </span>}
                </span>
              ))}
              <button className="add-page" title="Add page" onClick={() => void addPage()}><Plus size={16} /></button>
            </div>
            <div className="zoom-ctl">
              <span>{Math.round(fit * 100)}%</span>
              <input type="range" min={10} max={250} value={Math.round(fit * 100)} onChange={(e) => {
                const wrap = wrapRef.current; if (!wrap) return;
                const { w, h } = designRef.current;
                const base = Math.min((wrap.clientWidth - 64) / w, (wrap.clientHeight - 110) / h);
                setZoomFactor(Math.max(0.2, Math.min(4, (+e.target.value / 100) / base)));
              }} />
              <button className="btn tiny2 ghost" onClick={() => setZoomFactor(1)}>Fit</button>
            </div>
          </footer>
        </section>
      </div>
      {templatePreviewDialog}
      {elementPreviewDialog}
      {toast && <div className="toast">{toast}</div>}
      <input ref={fileRef} type="file" accept="image/*,.svg,.json" hidden onChange={(e) => {
        const f = e.target.files?.[0]; if (!f) return;
        if (f.name.endsWith('.json')) {
          f.text().then(async (txt) => {
            try {
              const data = JSON.parse(txt);
              if (data.pages && data.title) { await loadProject(data as SavedProject); showToast('Project imported'); }
              else if (data.objects) { applyingRef.current = true; await loadJson(txt); applyingRef.current = false; resetHistory(); showToast('Design imported'); }
            } catch { showToast('Incompatible file'); }
          });
        } else void handleFiles(e.target.files);
        e.target.value = '';
      }} />
    </div>
  );
}
