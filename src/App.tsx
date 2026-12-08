import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';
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
  CATEGORIES, FONTS, FONT_CATEGORIES, GOOGLE_FONTS, MOTIFS, PALETTES, SYSTEM_FONTS, TEMPLATE_KINDS,
  assetSvg, ensureFontGroupLoaded, ensureFontLoaded, fontCategory, fontFamiliesIn, getAsset, getGeneratedElement, getPalette,
  hasMoreTemplateResults, preloadFontPreviews, rngFor, searchTemplates,
  type AssetSpec, type FontCategory, type TemplateKind, type TemplateSpec,
} from './lib/catalog';
import { ELEMENT_LIBRARY_SIZE, LIBRARY_FAMILIES, PER_FAMILY, elementAt, libraryPage, searchLibrary } from './lib/elementLibrary';
import { HOLIDAY_ELEMENTS, HOLIDAY_TEMPLATES } from './lib/holiday';
import { inspectHolidayLibrary, inspectHolidayTemplates } from './lib/assetQuality';
import { searchElementCatalog } from './lib/assetSearch';
import { buildTemplatePreview, type PreviewArtwork } from './lib/templatePreview';
import { templateThumbSvg } from './lib/templateThumb';
import { renderTemplateScene, specForCurated } from './lib/templateRenderer';
import { sanitizeSvgForImport, svgDataUrlToText, svgTextToDataUrl } from './lib/svgSafety';
import { generateAiBackground, proceduralBackground, removeBackgroundAI, srcToDataURL, upscaleAI } from './lib/ai';
import { exportAI, exportEPS, exportJSON, exportPDF, exportPSD, exportRaster, exportSVG } from './lib/exporters';
import { deleteProject, listProjects, saveProject, uid, type SavedProject } from './lib/projects';

type Tab = 'templates' | 'elements' | 'text' | 'uploads' | 'brand' | 'ai' | 'layers' | 'projects';
type Pending = { kind: 'template'; spec: TemplateSpec } | { kind: 'blank'; w: number; h: number; label: string } | { kind: 'project'; project: SavedProject };
const ACCENT = '#7C3AED';
/** Rendered tiles per panel visit — keeps the DOM light on a six-figure library. */
const ELEMENT_RENDER_CAP = 216;
const ELEMENT_SEARCH_CAP = 240;
const HOME_TEMPLATE_CAP = 96;
const PANEL_TEMPLATE_CAP = 72;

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
const curatedTemplates: TemplateSpec[] = HOLIDAY_TEMPLATES.flatMap((_, i) => {
  const spec = specForCurated(-i - 1);
  return spec ? [spec] : [];
});
function queryMatches(query: string, ...fields: string[]): boolean {
  const tokens = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!tokens.length) return true;
  const searchable = fields.join(' ').toLowerCase();
  return tokens.every((token) => searchable.includes(token));
}

/** Poster-ish designs get taller cards; wide banners stay short. */
function thumbHeight(spec: TemplateSpec): number {
  const ratio = spec.h / spec.w;
  return Math.round(Math.min(264, Math.max(150, 196 * ratio)));
}

function TemplatePreview({ spec, h = 168, fontEpoch = 0 }: { spec: TemplateSpec; h?: number; fontEpoch?: number }) {
  const svg = useMemo(() => {
    try {
      return templateThumbSvg(spec);
    } catch {
      return '';
    }
  }, [spec.index, spec.w, spec.h, spec.kind, spec.layout, fontEpoch]);
  return <div className="tpl-thumb" style={{ height: h }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;
}


/** Vekly brand mark: gradient tile with a single white geometric V. */
function VeklyMark({ size = 32, radius = 11 }: { size?: number; radius?: number }) {
  const gid = `vk-brand-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7d2ae8" /><stop offset="1" stopColor="#00c4cc" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx={radius} fill={`url(#${gid})`} />
      <path d="M11.6 12.2 20 28.2l8.4-16" fill="none" stroke="#fff" strokeWidth="4.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function BrandLock({ size = 30, word = true }: { size?: number; word?: boolean }) {
  return (
    <span className="brand-lock">
      <VeklyMark size={size} />
      {word && <span className="brand-word">Vekly</span>}
    </span>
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

/** Viewport flag used to switch the editor chrome between desktop and sheet layouts. */
function useMediaQuery(query: string): boolean {
  const read = () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false);
  const [matches, setMatches] = useState(read);
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    if (typeof mql.addEventListener === 'function') { mql.addEventListener('change', onChange); return () => mql.removeEventListener('change', onChange); }
    mql.addListener(onChange); return () => mql.removeListener(onChange);
  }, [query]);
  return matches;
}

export default function App() {
  const [view, setView] = useState<'home' | 'editor'>('home');
  const [previewSpec, setPreviewSpec] = useState<TemplateSpec | null>(null);
  const [elementPreview, setElementPreview] = useState<{ id: string; label: string; svg: string } | null>(null);
  const [elementPreviewBg, setElementPreviewBg] = useState<'checker' | 'light' | 'dark'>('checker');
  const [elementPreviewZoom, setElementPreviewZoom] = useState(1);
  const [previewArt, setPreviewArt] = useState<PreviewArtwork | null>(null);
  const [previewStatus, setPreviewStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const [previewError, setPreviewError] = useState('');
  const [previewAttempt, setPreviewAttempt] = useState(0);
  const [previewZoom, setPreviewZoom] = useState(1);
  const [previewBackdrop, setPreviewBackdrop] = useState<'light' | 'dark' | 'checker'>('checker');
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
  const [libFamily, setLibFamily] = useState<string>('all');
  const [libOffset, setLibOffset] = useState(0);
  const [fontCat, setFontCat] = useState<FontCategory | 'All'>('Sans');
  const [fontLimit, setFontLimit] = useState(40);
  const [catPickerOpen, setCatPickerOpen] = useState(false);
  const [catPickerQuery, setCatPickerQuery] = useState('');
  const [searchCount, setSearchCount] = useState(24);
  const [aiPrompt, setAiPrompt] = useState('calm ocean waves, flat illustration, soft light');
  const [aiBusy, setAiBusy] = useState('');
  const [bgSeed, setBgSeed] = useState(1);
  const [upscaleScale, setUpscaleScale] = useState<2 | 4>(2);
  const [presetText, setPresetText] = useState('Your text here');
  const isCompact = useMediaQuery('(max-width: 860px)');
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
  const pendingElementRef = useRef<{ svg: string; label: string } | null>(null);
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
    // Breathing room that matches the .stage-scroll padding at every breakpoint.
    const padX = wrap.clientWidth < 520 ? 32 : wrap.clientWidth < 900 ? 44 : 64;
    const padY = wrap.clientHeight < 420 ? 34 : 56;
    const base = Math.min((wrap.clientWidth - padX) / w, (wrap.clientHeight - padY) / h);
    setFit(Math.max(0.05, Math.min(base * zoomFactor, 4)));
  };
  useEffect(() => { fitStage(); }, [zoomFactor, design.w, design.h, view]);
  useEffect(() => { if (isCompact) setPanelOpen(false); }, [view, isCompact]);
  useEffect(() => { if (tab === 'text' || view === 'home') preloadFontPreviews(); }, [tab, view]);

  // Fonts arriving changes measured text, so re-issue the SVG thumbnails once.
  const [fontEpoch, setFontEpoch] = useState(0);
  useEffect(() => {
    if (typeof document === 'undefined' || !document.fonts) return;
    let alive = true;
    let timer: number | undefined;
    let bumps = 0;
    // Web fonts arrive in waves. Re-issuing every thumbnail on each wave made
    // the home grid flicker, so coalesce the events and re-render at most twice.
    const bump = () => {
      if (!alive || bumps >= 2) return;
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => { if (!alive) return; bumps += 1; setFontEpoch((epoch) => epoch + 1); }, 260);
    };
    document.fonts.ready.then(bump).catch(() => undefined);
    document.fonts.addEventListener('loadingdone', bump);
    return () => { alive = false; if (timer) window.clearTimeout(timer); document.fonts.removeEventListener('loadingdone', bump); };
  }, []);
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
  async function applyTemplate(spec: TemplateSpec) {
    const cv = c(); if (!cv) return;
    applyingRef.current = true;
    try {
      await renderTemplateScene(cv, spec);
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
    if (!p) { await applyBlank(800, 1100, 'Untitled design'); }
    else if (p.kind === 'template') await applyTemplate(p.spec);
    else if (p.kind === 'blank') await applyBlank(p.w, p.h, p.label);
    else await loadProject(p.project);
    // A vector picked on the home page rides along and lands on the new page.
    const picked = pendingElementRef.current; pendingElementRef.current = null;
    if (picked) {
      const { w, h } = designRef.current;
      await addSvgString(picked.svg, Math.min(w, h) * 0.42, w / 2, h / 2, picked.label);
      pushHistory();
    }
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
    if (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') (window as any).__veklyCanvas = cv;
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
      else if (data.kind === 'lib') { const el = elementAt(data.index); await addSvgString(el.svg, Math.min(designRef.current.w, designRef.current.h) * 0.34, p.x, p.y, el.label).then((obj) => { if (obj) pushHistory(); }); }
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
  const elementResults = useMemo(() => {
    const query = deferredCatQuery.trim();
    if (!query) return null;
    const authored = searchElementCatalog(query, 120).map((r) => ({ id: r.id, label: r.label, svg: r.svg }));
    const library = searchLibrary(query, ELEMENT_SEARCH_CAP - authored.length).map((r) => ({ id: r.id, label: r.label, svg: r.svg }));
    const seen = new Set<string>();
    return [...authored, ...library].filter((r) => (seen.has(r.id) ? false : (seen.add(r.id), true)));
  }, [deferredCatQuery]);
  const familyTotal = libFamily === 'motifs' ? HOLIDAY_ELEMENTS.length : libFamily === 'all' ? ELEMENT_LIBRARY_SIZE : PER_FAMILY;
  const shownElements = Math.min(libOffset + 36, familyTotal, ELEMENT_RENDER_CAP);
  const canLoadMoreElements = shownElements < Math.min(familyTotal, ELEMENT_RENDER_CAP);
  const libraryTiles = useMemo(() => {
    if (libFamily === 'motifs') return HOLIDAY_ELEMENTS.slice(0, shownElements).map((item) => ({ id: item.id, label: item.label, svg: item.svg, index: -1 }));
    if (libFamily === 'all') return Array.from({ length: shownElements }, (_, i) => elementAt(i));
    return libraryPage(libFamily, 0, shownElements);
  }, [libFamily, shownElements]);
  const panelTemplates = useMemo(() => searchTemplates(deferredPanelQuery, panelKind, 0, panelCount), [deferredPanelQuery, panelKind, panelCount]);
  const homeTemplates = useMemo(() => searchTemplates(deferredHomeQuery, homeKind, 0, homeCount), [deferredHomeQuery, homeKind, homeCount]);
  const filteredFonts = useMemo(() => {
    const query = fontQuery.trim().toLowerCase();
    const list = fontFamiliesIn(fontCat);
    return query ? list.filter((f) => f.toLowerCase().includes(query)) : list;
  }, [fontQuery, fontCat]);
  useEffect(() => { if (tab === 'text') ensureFontGroupLoaded(fontCat); }, [tab, fontCat]);
  const stageObjects = useMemo(() => {
    void tick; const cv = c(); if (!cv) return [] as any[];
    return [...cv.getObjects()].reverse();
  }, [tick, view]);

  function openTemplate(spec: TemplateSpec) { pendingRef.current = { kind: 'template', spec }; setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }
  function openBlank(w: number, h: number, label: string) { pendingRef.current = { kind: 'blank', w, h, label }; projectIdRef.current = uid(); setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }
  function openProject(p: SavedProject) { pendingRef.current = { kind: 'project', project: p }; setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }

  const previewCache = useRef(new Map<string, PreviewArtwork>());
  const previewDialogRef = useRef<HTMLDivElement | null>(null);

  // Shared modal behaviour for both preview dialogs: lock page scroll, move
  // focus inside, keep Tab within the dialog and restore focus on close.
  useEffect(() => {
    const open = Boolean(previewSpec || elementPreview);
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const focusables = () => [...(document.querySelectorAll<HTMLElement>('.preview-dialog button, .preview-dialog input, .preview-dialog select, .preview-dialog [tabindex]:not([tabindex="-1"])'))].filter((el) => !el.hasAttribute('disabled'));
    window.setTimeout(() => focusables()[0]?.focus(), 30);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      previous?.focus?.();
    };
  }, [previewSpec, elementPreview]);

  useEffect(() => {
    if (!previewSpec) { setPreviewArt(null); setPreviewStatus('idle'); return; }
    const key = `${previewSpec.index}|${previewSpec.w}x${previewSpec.h}|${previewSpec.kind}|${previewSpec.layout}`;
    setPreviewZoom(1);
    const cached = previewCache.current.get(key);
    if (cached) { setPreviewArt(cached); setPreviewStatus('ready'); setPreviewError(''); return; }

    let cancelled = false;
    let canvas: Canvas | null = null;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') setPreviewSpec(null); };
    window.addEventListener('keydown', onKeyDown);
    setPreviewArt(null); setPreviewStatus('loading'); setPreviewError('');
    void (async () => {
      try {
        canvas = new Canvas(document.createElement('canvas'), { enableRetinaScaling: false });
        await renderTemplateScene(canvas, previewSpec);
        const art = buildTemplatePreview(canvas);
        if (!cancelled) {
          previewCache.current.set(key, art);
          if (previewCache.current.size > 24) previewCache.current.delete(previewCache.current.keys().next().value!);
          setPreviewArt(art); setPreviewStatus('ready');
        }
      } catch (error) {
        console.error('Template preview failed', error);
        // Fall back to the deterministic scene renderer: it needs no canvas, so
        // a browser quirk in one rendering path can never leave a blank dialog.
        try {
          const fallback = { svg: templateThumbSvg(previewSpec), width: previewSpec.w, height: previewSpec.h };
          if (!cancelled) { setPreviewArt(fallback); setPreviewStatus('ready'); setPreviewError('Rendered with the fallback scene preview.'); }
        } catch (fallbackError) {
          console.error('Template fallback preview failed', fallbackError);
          if (!cancelled) {
            setPreviewStatus('error');
            setPreviewError(error instanceof Error ? error.message : 'Unable to render this template.');
          }
        }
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

  // Popovers should close on an outside press or Escape, like every other menu.
  useEffect(() => {
    if (!exportOpen && !ctxMore) return;
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('.export-wrap') || target?.closest('.ctx-more-wrap')) return;
      setExportOpen(false); setCtxMore(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { setExportOpen(false); setCtxMore(false); } };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [exportOpen, ctxMore]);

  const templatePreviewDialog = previewSpec && <div className="preview-overlay" onClick={() => setPreviewSpec(null)}>
    <div className="preview-dialog" ref={previewDialogRef} role="dialog" aria-modal="true" aria-label={`Preview of ${previewSpec.title}`} onClick={(e) => e.stopPropagation()}>
      <div className="preview-heading">
        <div><h2>{previewSpec.title}</h2><p>{previewSpec.kind} · {previewSpec.w} × {previewSpec.h} · {previewSpec.industry}</p></div>
        <button className="icon-btn" aria-label="Close preview" onClick={() => setPreviewSpec(null)}><X size={20} /></button>
      </div>
      <div className="preview-toolbar">
        <label>Backdrop
          <select value={previewBackdrop} onChange={(e) => setPreviewBackdrop(e.target.value as typeof previewBackdrop)}>
            <option value="checker">Transparent</option><option value="light">Light</option><option value="dark">Dark</option>
          </select>
        </label>
        <label>Zoom <input aria-label="Preview zoom" type="range" min={50} max={160} value={Math.round(previewZoom * 100)} onChange={(e) => setPreviewZoom(+e.target.value / 100)} /></label>
        <button className="btn ghost sm" onClick={() => setPreviewZoom(1)}>Reset</button>
      </div>
      <div className={`preview-art ${previewBackdrop}`}>
        {previewStatus === 'loading' && <div className="preview-loading" role="status"><span className="load-dots"><i /><i /><i /></span><span>Rendering preview…</span></div>}
        {previewStatus === 'error' && <div className="preview-failure" role="alert"><b>This template could not be rendered.</b><span>{previewError}</span><button className="btn ghost sm" onClick={() => setPreviewAttempt((attempt) => attempt + 1)}>Try again</button></div>}
        {previewArt && <div className="preview-svg" style={{ width: `${Math.round(previewArt.width * previewZoom * 0.6)}px`, maxWidth: '100%' }} dangerouslySetInnerHTML={{ __html: previewArt.svg }} />}
      </div>
      <div className="preview-actions">
        {previewError && previewStatus === 'ready' && <span className="preview-note">{previewError}</span>}
        <button className="btn ghost" onClick={() => setPreviewSpec(null)}>Cancel</button>
        <button className="btn primary" disabled={!previewArt} onClick={() => { const selected = previewSpec; setPreviewSpec(null); if (view === 'home') openTemplate(selected); else void applyTemplate(selected); }}>Use template</button>
      </div>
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
      <div className="preview-actions"><button className="btn ghost" onClick={() => setElementPreview(null)}>Close</button><button className="btn primary" onClick={() => {
          const selected = elementPreview; setElementPreview(null);
          if (view === 'home') { pendingElementRef.current = { svg: selected.svg, label: selected.label }; openBlank(1080, 1080, selected.label); return; }
          void addSvgString(selected.svg, Math.min(designRef.current.w, designRef.current.h) * 0.3, designRef.current.w / 2, designRef.current.h / 2, selected.label).then((obj) => { if (obj) pushHistory(); });
        }}>Add editable element</button></div>
    </div>
  </div>;

  /* ================= HOME ================= */
  if (view === 'home') {
    const curatedFiltered = curatedTemplates.filter(
      (t) => (homeKind === 'All' || t.kind === homeKind) && queryMatches(deferredHomeQuery, t.title, t.subtitle, t.cta, t.industry, t.kind, t.motifId),
    );
    const heroPicks = [curatedTemplates[4], curatedTemplates[19], curatedTemplates[41]].filter(Boolean);
    const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return (
      <div className="home">
        <header className="home-nav">
          <a className="home-brand" href="#" onClick={(e) => { e.preventDefault(); document.querySelector('.home')?.scrollTo({ top: 0, behavior: 'smooth' }); }}>
            <BrandLock size={30} />
          </a>
          <nav className="home-links" aria-label="Sections">
            <a href="#templates" onClick={(e) => { e.preventDefault(); jumpTo('templates'); }}>Templates</a>
            <a href="#elements" onClick={(e) => { e.preventDefault(); jumpTo('elements'); }}>Elements</a>
            <a href="#type" onClick={(e) => { e.preventDefault(); jumpTo('type'); }}>Type</a>
            {projects.length > 0 && <a href="#recent" onClick={(e) => { e.preventDefault(); jumpTo('recent'); }}>Recent</a>}
          </nav>
          <div className="home-nav-actions">
            <button className="btn ghost home-blank" onClick={() => openBlank(1080, 1080, 'Untitled design')}><Plus size={16} /> Blank</button>
            <button className="btn gradient" onClick={() => openBlank(800, 1100, 'Untitled design')}>Create a design</button>
          </div>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <span className="hero-eyebrow">Vector design studio</span>
            <h1>Design anything,<br /><span className="grad-text">beautifully.</span></h1>
            <p className="hero-sub">
              {HOLIDAY_TEMPLATES.length} curated designs, {(ELEMENT_LIBRARY_SIZE + HOLIDAY_ELEMENTS.length).toLocaleString('en-US')} vector
              elements and {FONTS.length} typefaces — every layer editable, every file print-ready.
            </p>
            <div className="hero-search">
              <Search size={19} />
              <input value={homeQuery} onChange={(e) => { setHomeQuery(e.target.value); setHomeCount(24); }} placeholder="Search templates, occasions and styles" aria-label="Search templates" />
              <button className="btn gradient" onClick={() => jumpTo('templates')}>Search</button>
            </div>
            <div className="hero-sizes">
              {([['Poster', 800, 1100], ['Post', 1080, 1080], ['Story', 1080, 1350], ['Banner', 1600, 600], ['Logo', 800, 800], ['Slides', 1280, 720]] as const).map(([label, w, h]) => (
                <button key={label} className="size-chip" onClick={() => openBlank(w, h, label)}>
                  <b>{label}</b><span>{w}×{h}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            {heroPicks.map((spec, i) => (
              <button key={spec.index} className={`hero-card hero-card-${i}`} onClick={() => setPreviewSpec(spec)} tabIndex={-1}>
                <TemplatePreview spec={spec} fontEpoch={fontEpoch} h={i === 1 ? 320 : 250} />
              </button>
            ))}
          </div>
        </section>

        <div className="home-strip">
          <span className="strip-label">Start with</span>
          <div className="quick-chips">
            {['Halloween', 'Coffee', 'Festival', 'Fitness', 'Wedding', 'Real Estate', 'Restaurant', 'Travel', 'Tech', 'Bakery'].map((q) => (
              <button key={q} className={`quick-chip ${homeQuery === q ? 'on' : ''}`} onClick={() => { setHomeQuery(q); setHomeCount(24); }}>{q}</button>
            ))}
            {homeQuery && <button className="quick-chip clear" onClick={() => { setHomeQuery(''); setHomeCount(24); }}><X size={13} /> Clear</button>}
          </div>
        </div>

        <section className="home-section" id="templates">
          <div className="section-head">
            <div>
              <h2>Curated collection</h2>
              <p>Hand-authored seasonal and occasion designs. Open one to preview it before you edit.</p>
            </div>
            <div className="section-tools">
              <span className="count-chip">{curatedFiltered.length} designs</span>
              <select value={homeKind} onChange={(e) => { setHomeKind(e.target.value); setHomeCount(24); }} aria-label="Filter by format">
                <option>All</option>
                {Object.keys(TEMPLATE_KINDS).map((k) => <option key={k}>{k}</option>)}
              </select>
            </div>
          </div>
          {curatedFiltered.length === 0 && <div className="empty-state">No curated designs match “{homeQuery.trim()}”. <button className="link-btn" onClick={() => { setHomeQuery(''); setHomeKind('All'); }}>Reset filters</button></div>}
          <div className="tpl-grid">
            {curatedFiltered.map((t) => (
              <button key={t.index} className="tpl-card" onClick={() => setPreviewSpec(t)}>
                <TemplatePreview spec={t} fontEpoch={fontEpoch} h={thumbHeight(t)} />
                <div className="tpl-meta"><b>{t.title}</b><span>{t.industry} · {t.kind}</span></div>
              </button>
            ))}
          </div>
        </section>

        <section className="home-section">
          <div className="section-head">
            <div>
              <h2>Made for every brief</h2>
              <p>Generated from {Object.keys(TEMPLATE_KINDS).length} formats and 171 industries, then finished with real type and colour.</p>
            </div>
            <span className="count-chip">{homeTemplates.length} shown</span>
          </div>
          {homeTemplates.length === 0 && <div className="empty-state">No generated designs match this search.</div>}
          <div className="tpl-grid">
            {homeTemplates.map((t) => (
              <button key={t.index} className="tpl-card" onClick={() => setPreviewSpec(t)}>
                <TemplatePreview spec={t} fontEpoch={fontEpoch} h={thumbHeight(t)} />
                <div className="tpl-meta"><b>{t.title}</b><span>{t.kind} · {t.industry}</span></div>
              </button>
            ))}
          </div>
          {hasMoreTemplateResults(deferredHomeQuery, homeKind, homeTemplates.length) && (homeCount < HOME_TEMPLATE_CAP
            ? <InfiniteLoader onLoadMore={() => setHomeCount((c) => Math.min(HOME_TEMPLATE_CAP, c + 24))} />
            : <div className="section-more"><button className="btn ghost" onClick={() => setHomeCount((c) => c + 24)}>Show more designs</button></div>)}
        </section>

        <section className="home-section" id="elements">
          <div className="section-head">
            <div>
              <h2>Elements</h2>
              <p>{(ELEMENT_LIBRARY_SIZE + HOLIDAY_ELEMENTS.length).toLocaleString('en-US')} original vectors — shapes stay editable after you drop them in.</p>
            </div>
            <div className="section-tools">
              <button className="btn ghost" onClick={() => { setTab('elements'); setPanelOpen(true); openBlank(1080, 1080, 'Untitled design'); }}>Browse all <ChevronRight size={15} /></button>
            </div>
          </div>
          <div className="home-elements">
            {Array.from({ length: 14 }, (_, i) => elementAt(i * 811 + 5)).map((el) => (
              <button key={el.id} className="asset-tile home-tile" title={el.label} aria-label={el.label} onClick={() => showElementPreview(el)}>
                <span dangerouslySetInnerHTML={{ __html: el.svg }} />
              </button>
            ))}
          </div>
        </section>

        <section className="home-section" id="type">
          <div className="section-head">
            <div>
              <h2>Typography</h2>
              <p>{FONTS.length} families, from editorial serifs to poster display faces. Every family is available in the editor.</p>
            </div>
            <div className="section-tools">
              <button className="btn ghost" onClick={() => { setTab('text'); setPanelOpen(true); openBlank(1080, 1080, 'Type specimen'); }}>Open font library <ChevronRight size={15} /></button>
            </div>
          </div>
          <div className="home-fonts">
            {['Playfair Display', 'Instrument Serif', 'Bebas Neue', 'Space Grotesk', 'Fraunces', 'Syne', 'Pinyon Script', 'Space Mono', 'Newsreader', 'Unbounded'].map((f) => (
              <button key={f} className="home-font" style={{ fontFamily: `"${f}"` }} onMouseEnter={() => ensureFontLoaded(f)} onClick={() => openBlank(1080, 1080, `${f} specimen`)}>
                <span className="home-font-sample">Aa</span>
                <span className="home-font-name">{f}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="feature-band">
          {[
            ['Editable vectors', 'Every element arrives as separate SVG paths you can recolour, scale and ungroup.'],
            ['Print-ready export', 'PNG, JPG, SVG, PDF, EPS, PSD and a project file — at 1× to 3×, measured in real units.'],
            ['Built to stay fast', 'Indexed libraries, lazy thumbnails and measured text keep the canvas smooth at any size.'],
          ].map(([title, body], i) => (
            <div key={title} className="feature">
              <span className="feature-num">0{i + 1}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </section>

        {projects.length > 0 && (
          <section className="home-section" id="recent">
            <div className="section-head"><div><h2>Recent</h2><p>Pick up where you left off.</p></div></div>
            <div className="recent-row">
              {projects.slice(0, 8).map((p) => (
                <div key={p.id} className="recent-card">
                  <button className="recent-open" onClick={() => openProject(p)}>
                    <b>{p.title}</b><span>{p.pages.length} page{p.pages.length !== 1 ? 's' : ''}</span>
                  </button>
                  <button className="icon-btn" title="Delete" aria-label={`Delete ${p.title}`} onClick={() => { deleteProject(p.id); setProjects(listProjects()); }}><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="home-section">
          <details className="library-status">
            <summary>Library status <span>{holidayAssetChecks.filter((x) => x.technicalStatus === 'pass').length}/{holidayAssetChecks.length} motifs structural · {holidayTemplateChecks.filter((x) => x.technicalStatus === 'pass').length}/{holidayTemplateChecks.length} templates metadata</span></summary>
            <p>{HOLIDAY_ELEMENTS.length} authored source elements and {HOLIDAY_TEMPLATES.length} curated compositions. All still require visual, originality, cultural-context and licensing review — no commercial-use clearance is asserted.</p>
          </details>
        </section>

        <footer className="home-footer">
          <div className="home-footer-top">
            <div className="home-footer-brand">
              <BrandLock size={26} />
              <p>Design anything, beautifully. Vector-first, print-ready, and fully editable.</p>
            </div>
            <div className="home-footer-links">
              <div><b>Create</b><a href="#templates" onClick={(e) => { e.preventDefault(); jumpTo('templates'); }}>Templates</a><a href="#elements" onClick={(e) => { e.preventDefault(); jumpTo('elements'); }}>Elements</a><a href="#type" onClick={(e) => { e.preventDefault(); jumpTo('type'); }}>Typography</a></div>
              <div><b>Start</b><button onClick={() => openBlank(800, 1100, 'Poster')}>Poster</button><button onClick={() => openBlank(1080, 1080, 'Social post')}>Social post</button><button onClick={() => openBlank(1080, 1350, 'Story')}>Story</button></div>
            </div>
          </div>
          <div className="home-footer-bottom"><span>© {new Date().getFullYear()} Vekly</span><span>Every asset is original. Review before commercial use.</span></div>
        </footer>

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
        <button className="logo-btn" title="Back to library" onClick={() => { if (persistProject()) setView('home'); }}>
          <VeklyMark size={26} /><span className="logo-word">Vekly</span>
        </button>
        <span className="topbar-divider" />
        <div className="topbar-group">
          <button className="icon-btn" title="Undo (Ctrl+Z)" disabled={!canUndo} onClick={() => void undo()}><Undo2 size={17} /></button>
          <button className="icon-btn" title="Redo (Ctrl+Y)" disabled={!canRedo} onClick={() => void redo()}><Redo2 size={17} /></button>
          <button className="icon-btn" title="Draw" style={drawMode ? { background: '#141414', color: '#fff' } : undefined} onClick={() => toggleDraw(!drawMode)}><PenTool size={17} /></button>
          {drawMode && <span className="draw-tools"><input type="color" value={drawColor} onChange={(e) => setDrawColor(e.target.value)} /><input type="range" min={1} max={24} value={drawWidth} onChange={(e) => setDrawWidth(+e.target.value)} /></span>}
        </div>
        <div className="title-wrap">
          <input className="title-input" value={title} onChange={(e) => { setTitle(e.target.value); setDirty(true); }} aria-label="Design title" />
          {dirty && <span className="save-dot" title="Unsaved changes" />}
        </div>
        <div className="topbar-right">
        <button className="btn ghost topbar-save" onClick={() => { persistProject(); }}><Save size={15} /> <span>Save</span></button>
        <button className="icon-btn" title="Present full screen" aria-label="Present full screen" onClick={() => wrapRef.current?.requestFullscreen().catch(() => undefined)}><Maximize2 size={16} /></button>
        <div className="export-wrap">
          <button className="btn gradient" onClick={() => setExportOpen((o) => !o)}><Download size={15} /> <span>Export</span> <ChevronDown size={14} /></button>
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
        </div>
      </header>

      <div className="workbench">
        {/* Rail */}
        <nav className="rail">
          {rail.map((r) => {
            const Icon = r.icon;
            return <button key={r.id} className={`rail-btn ${tab === r.id ? 'on' : ''}`} aria-pressed={tab === r.id} onClick={() => { setTab(r.id); setPanelOpen(true); }}><Icon size={20} /><span>{r.label}</span></button>;
          })}
          <button className="rail-btn rail-toggle" title={panelOpen ? 'Hide panel' : 'Show panel'} onClick={() => setPanelOpen((v) => !v)}>
            {panelOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}<span>{panelOpen ? 'Hide' : 'Show'}</span>
          </button>
        </nav>

        {/* Side panel */}
        {panelOpen && <button className="panel-scrim" aria-label="Close panel" tabIndex={-1} onClick={() => setPanelOpen(false)} />}
        <aside className={`panel ${panelOpen ? '' : 'closed'}`} aria-label="Design tools">
          <button className="panel-close" onClick={() => setPanelOpen(false)} aria-label="Close panel"><X size={18} /></button>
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
              {hasMoreTemplateResults(deferredPanelQuery, panelKind, panelTemplates.length) && (panelCount < PANEL_TEMPLATE_CAP
                ? <InfiniteLoader onLoadMore={() => setPanelCount((c) => Math.min(PANEL_TEMPLATE_CAP, c + 24))} />
                : <button className="btn ghost wide load-more-btn" onClick={() => setPanelCount((c) => c + 24)}>Show more</button>)}
            </div>
          )}
          {tab === 'elements' && (
            <div className="panel-body">
              <div className="panel-head">
                <h3>Elements</h3>
                <span className="panel-count">{(ELEMENT_LIBRARY_SIZE + HOLIDAY_ELEMENTS.length).toLocaleString('en-US')}</span>
              </div>
              <div className="search-box"><Search size={16} /><input value={catQuery} onChange={(e) => { setCatQuery(e.target.value); setSearchCount(36); }} placeholder="Search elements" /></div>
              <div className="shape-row">
                {[{ n: 'Rectangle', I: Square }, { n: 'Circle', I: CircleIcon }, { n: 'Triangle', I: TriangleIcon }, { n: 'Star', I: Star }, { n: 'Line', I: Minus }, { n: 'Ellipse', I: CircleIcon }].map(({ n, I }) => (
                  <button key={n} className="shape-btn" title={n} aria-label={n} onClick={() => addShape(n)}>{n === 'Line' ? <svg width="16" height="16" viewBox="0 0 16 16"><line x1="3" y1="13" x2="13" y2="3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg> : <I size={16} />}</button>
                ))}
              </div>
              {elementResults ? (
                <>
                  <h4 className="panel-sub">Results <span className="panel-count">{elementResults.length >= ELEMENT_SEARCH_CAP ? `${ELEMENT_SEARCH_CAP}+` : elementResults.length}</span></h4>
                  {elementResults.length === 0 && <div className="panel-empty">No elements match your search</div>}
                  <div className="asset-grid">
                    {elementResults.slice(0, searchCount).map((r) => (
                      <button key={r.id} className="asset-tile" title={r.label} aria-label={r.label} onClick={() => showElementPreview(r)}>
                        <span dangerouslySetInnerHTML={{ __html: r.svg }} />
                      </button>
                    ))}
                  </div>
                  {searchCount < elementResults.length && <InfiniteLoader onLoadMore={() => setSearchCount((c) => c + 36)} />}
                </>
              ) : (
                <>
                  <div className="chip-row">
                    <button className={`chip ${libFamily === 'all' ? 'on' : ''}`} onClick={() => { setLibFamily('all'); setLibOffset(0); }}>All</button>
                    <button className={`chip ${libFamily === 'motifs' ? 'on' : ''}`} onClick={() => { setLibFamily('motifs'); setLibOffset(0); }}>Holiday motifs</button>
                    {LIBRARY_FAMILIES.map((f) => (
                      <button key={f.id} className={`chip ${libFamily === f.id ? 'on' : ''}`} aria-pressed={libFamily === f.id} onClick={() => { setLibFamily(f.id); setLibOffset(0); }}>{f.label}</button>
                    ))}
                  </div>
                  <div className="asset-grid">
                    {libraryTiles.map((el) => (
                      <button key={el.id} className="asset-tile" title={el.label} aria-label={el.label} draggable
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify({ kind: 'lib', index: el.index }))}
                        onClick={() => showElementPreview(el)}>
                        <span dangerouslySetInnerHTML={{ __html: el.svg }} />
                      </button>
                    ))}
                  </div>
                  {canLoadMoreElements && <InfiniteLoader onLoadMore={() => setLibOffset((o) => o + 36)} />}
                  {!canLoadMoreElements && shownElements >= ELEMENT_RENDER_CAP && (
                    <p className="panel-note">Showing the first {ELEMENT_RENDER_CAP.toLocaleString('en-US')} of {familyTotal.toLocaleString('en-US')} — search or pick a family to reach the rest.</p>
                  )}
                </>
              )}
            </div>
          )}
          {tab === 'text' && (
            <div className="panel-body">
              <div className="panel-head">
                <h3>Text</h3>
                <span className="panel-count">{FONTS.length} fonts</span>
              </div>
              <div className="text-presets">
                <button className="text-preset" title="Add heading" onClick={() => addText(presetText, { size: 64, weight: 'bold' })}><span style={{ fontSize: 26, fontWeight: 800 }}>Aa</span></button>
                <button className="text-preset" title="Add subheading" onClick={() => addText(presetText, { size: 36, weight: 'bold' })}><span style={{ fontSize: 19, fontWeight: 700 }}>Aa</span></button>
                <button className="text-preset" title="Add body text" onClick={() => addText(presetText, { size: 22 })}><span style={{ fontSize: 14 }}>Aa</span></button>
              </div>
              <button className="btn primary wide" onClick={() => addText(presetText, {})}><Type size={15} /> Add text box</button>
              <div className="search-box"><Search size={15} /><input value={fontQuery} onChange={(e) => setFontQuery(e.target.value)} placeholder="Search fonts" /></div>
              <div className="chip-row">
                {(['All', ...FONT_CATEGORIES] as const).map((cat) => (
                  <button key={cat} className={`chip ${fontCat === cat ? 'on' : ''}`} aria-pressed={fontCat === cat} onClick={() => { setFontCat(cat); setFontLimit(40); ensureFontGroupLoaded(cat); }}>{cat}</button>
                ))}
              </div>
              <div className="font-list">
                {filteredFonts.slice(0, fontLimit).map((f) => (
                  <button key={f} className={`font-row ${isText && fontVal === f ? 'on' : ''}`} title={f} onMouseEnter={() => ensureFontLoaded(f)} onFocus={() => ensureFontLoaded(f)}
                    onClick={() => { ensureFontLoaded(f); if (isText && act) mutate({ fontFamily: f }); else addText(presetText, { fontFamily: f }); }}>
                    <span className="font-name">{f}<i>{fontCategory(f)}</i></span>
                    <span className="font-sample" style={{ fontFamily: `"${f}"` }}>Aa Bb Cc 123</span>
                  </button>
                ))}
                {filteredFonts.length === 0 && <div className="panel-empty">No fonts match “{fontQuery.trim()}”</div>}
                {filteredFonts.length > fontLimit && (
                  <button className="btn ghost wide" onClick={() => setFontLimit((n) => n + 40)}>Show {Math.min(40, filteredFonts.length - fontLimit)} more families</button>
                )}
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
                <button key={p.name} className="palette-row" title={`Apply ${p.name}`} onClick={() => { if (act && !isImage) mutate({ fill: p.colors[0] }); else showToast('Select a shape or text first'); }}>
                  <span className="swatches">{p.colors.map((c) => <i key={c} style={{ background: c }} />)}</span>
                  <span className="palette-name">{p.name}</span>
                </button>
              ))}
              <h4 className="panel-sub">Marks</h4>
              <div className="asset-grid">
                {MOTIFS.slice(0, 12).map((m, i) => {
                  const a = getAsset(i, 5);
                  return <button key={m.id} className="asset-tile" title={m.label} aria-label={m.label} onClick={() => showElementPreview({ id: `brand-${m.id}`, label: m.label, svg: assetSvg({ ...a, motifId: m.id }) })}><span dangerouslySetInnerHTML={{ __html: assetSvg({ ...a, motifId: m.id }) }} /></button>;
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
                const padX = wrap.clientWidth < 520 ? 32 : wrap.clientWidth < 900 ? 44 : 64;
                const padY = wrap.clientHeight < 420 ? 34 : 56;
                const base = Math.min((wrap.clientWidth - padX) / w, (wrap.clientHeight - padY) / h);
                setZoomFactor(Math.max(0.2, Math.min(4, (+e.target.value / 100) / Math.max(base, 0.01))));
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
