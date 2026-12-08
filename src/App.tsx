import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  Canvas, Rect, Circle, Ellipse, Triangle, Line, Polygon, Path, Textbox, FabricImage, PencilBrush, Group,
  ActiveSelection, loadSVGFromString, util as fabricUtil,
} from 'fabric';
import {
  Plus, Undo2, Redo2, Download, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Upload, Type, Shapes,
  Layers, Sparkles, Trash2, Copy, Lock, Eye, EyeOff, Image as ImageIcon, Palette, X, Check, Bold, Italic,
  Underline, PenTool, Maximize2, Save, Star, Square, Circle as CircleIcon, Triangle as TriangleIcon, Minus,
  ArrowUp, ArrowDown, Home, RefreshCw, FolderOpen, Eraser, MousePointer2, AlignLeft, AlignCenter, AlignRight,
  Ungroup, SlidersHorizontal, Pencil, LetterSpacing, LineHeight, PanelLeftClose, PanelLeftOpen, BringToFront,
  SendToBack, Boxes, AlignStartVertical, AlignCenterVertical, AlignEndVertical, AlignStartHorizontal, AlignCenterHorizontal, AlignEndHorizontal, AlignHorizontalSpaceBetween, AlignVerticalSpaceBetween, Grid3x3, RotateCcw, RotateCw,
} from 'lucide-react';
import {
  CATEGORIES, FONTS, FONT_CATEGORIES, GOOGLE_FONTS, MOTIFS, PALETTES, SYSTEM_FONTS, TEMPLATE_KINDS,
  assetSvg, ensureFontGroupLoaded, ensureFontLoaded, fontCategory, fontFamiliesIn, getAsset, getGeneratedElement, getPalette,
  hasMoreTemplateResults, preloadFontPreviews, rngFor, searchTemplates,
  type AssetSpec, type FontCategory, type TemplateKind, type TemplateSpec,
} from './lib/catalog';
import { ELEMENT_LIBRARY_SIZE, LIBRARY_FAMILIES, PER_FAMILY, elementAt, libraryPage, searchLibrary } from './lib/elementLibrary';
import { HOLIDAY_ELEMENTS, HOLIDAY_TEMPLATES } from './lib/holiday';
import { searchElementCatalog } from './lib/assetSearch';
import { buildTemplatePreview, type PreviewArtwork } from './lib/templatePreview';
import { templateThumbSvg } from './lib/templateThumb';
import { renderTemplateScene, specForCurated } from './lib/templateRenderer';
import { sanitizeSvgForImport, svgDataUrlToText, svgTextToDataUrl } from './lib/svgSafety';
import { generateAiBackground, proceduralBackground, removeBackgroundAI, srcToDataURL, upscaleAI } from './lib/ai';
import { exportAI, exportEPS, exportJSON, exportPDF, exportPSD, exportRaster, exportSVG } from './lib/exporters';
import { deleteProject, listProjects, saveProject, uid, type SavedProject } from './lib/projects';
import { VECTOR_FAMILIES, VECTOR_TEMPLATES, vectorById, vectorSvg, type VectorTemplate } from './lib/vectorTemplates';
import { ICON_GROUPS, ICONS } from './lib/iconSet';
import { buildVectorObjects } from './lib/vector/build';
import { buildEPS, buildExportSvg } from './lib/exporters';
import { alignDeltas, distributeDeltas, type AlignMode, type DistributeAxis } from './lib/design/arrange';
import { computeSnap } from './lib/design/snap';

type SavedElement = { id: string; title: string; svg: string; w: number; h: number; addedAt: number };
const SAVED_KEY = 'vekly.savedElements';

type Tab = 'templates' | 'elements' | 'text' | 'uploads' | 'brand' | 'ai' | 'layers' | 'projects';
type Pending = { kind: 'template'; spec: TemplateSpec } | { kind: 'blank'; w: number; h: number; label: string } | { kind: 'project'; project: SavedProject };
const ACCENT = '#7C3AED';
/** Rendered tiles per panel visit: keeps the DOM light on a six-figure library. */
const ELEMENT_RENDER_CAP = 216;
const ELEMENT_SEARCH_CAP = 240;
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


/**
 * Vekly mark: a single ring with a geometric V. The ring and the V share the
 * same stroke logic, so the mark holds together from 20px to 96px. Below 30px
 * the accent dot is dropped, which keeps the favicon and tab icon crisp.
 */
function VeklyMark({ size = 32, dot }: { size?: number; dot?: boolean }) {
  const withDot = dot ?? size >= 30;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="4.6" />
      <path d="M19.4 20.6 29.6 44.2a2.6 2.6 0 0 0 4.8 0L44.6 20.6" fill="none" stroke="currentColor" strokeWidth="6.6" strokeLinecap="round" strokeLinejoin="round" />
      {withDot && <circle cx="45.8" cy="15.2" r="4.2" fill="currentColor" />}
    </svg>
  );
}
function BrandLock({ size = 30, word = true }: { size?: number; word?: boolean }) {
  return (
    <span className="brand-lock">
      <span className="brand-mark"><VeklyMark size={size} /></span>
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
  const [previewObjects, setPreviewObjects] = useState(0);
  const [previewVector, setPreviewVector] = useState<VectorTemplate | null>(null);
  const [vectorFamily, setVectorFamily] = useState<'All' | VectorTemplate['family']>('All');
  const [vectorCount, setVectorCount] = useState(18);
  const [iconGroup, setIconGroup] = useState<string>('All');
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
  useEffect(() => { fitRef.current = fit; }, [fit]);
  const [tick, setTick] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState('');
  const [exportOpen, setExportOpen] = useState(false);
  const [ctxMore, setCtxMore] = useState(false);
  const [renaming, setRenaming] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [repeatOpen, setRepeatOpen] = useState(false);
  const [repeatCols, setRepeatCols] = useState(2);
  const [repeatRows, setRepeatRows] = useState(1);
  const [repeatGap, setRepeatGap] = useState(24);
  const [saved, setSaved] = useState<SavedElement[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 24) : [];
    } catch { return []; }
  });
  const [panelOpen, setPanelOpen] = useState(true);
  const [fontQuery, setFontQuery] = useState('');
  const [pageBg, setPageBg] = useState('#FFFFFF');
  const [exportQuality, setExportQuality] = useState<2 | 4 | 8 | 16>(4);
  const [exportSelOnly, setExportSelOnly] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  useEffect(() => { gridRef.current = showGrid ? 40 : 0; }, [showGrid]);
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
  const [panelQuery, setPanelQuery] = useState('');
  const [panelKind, setPanelKind] = useState('All');
  const [panelCount, setPanelCount] = useState(24);
  const [panelVectorLimit, setPanelVectorLimit] = useState(24);
  const [catQuery, setCatQuery] = useState('');
  const [catIndex, setCatIndex] = useState(0);
  const [libFamily, setLibFamily] = useState<string>('all');
  const [libOffset, setLibOffset] = useState(0);
  const [libStart, setLibStart] = useState(0);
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
  const fitRef = useRef(1);
  const gridRef = useRef(0);
  const guidesRef = useRef<{ x: any; y: any } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pendingRef = useRef<Pending | null>(null);
  const pendingElementRef = useRef<{ svg: string; label: string; fit?: number } | null>(null);
  const pendingVectorRef = useRef<VectorTemplate | null>(null);
  const clipboardRef = useRef<any>(null);
  const projectIdRef = useRef(uid());
  const fileRef = useRef<HTMLInputElement>(null);
  const bgBackgrounds = useMemo(() => Array.from({ length: 6 }, (_, i) => proceduralBackground(720, 720, `bg-${bgSeed}-${i}`)), [bgSeed]);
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
  useEffect(() => { if (tab === 'text' && view === 'editor') preloadFontPreviews(); }, [tab, view]);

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
  function startRename(o: any, key: string) { setRenaming(key); setRenameDraft(o.name || ''); }
  function commitRename(o: any) {
    const next = renameDraft.trim();
    if (next && next !== o.name) { o.set({ name: next }); scheduleHistory(); bump(); }
    setRenaming(null);
  }
  function finishAdd(obj: any) { const cv = c(); cv.add(obj); cv.setActiveObject(obj); cv.requestRenderAll(); bump(); return obj; }

  /**
   * Place an authored SVG on the canvas as independent objects.
   *
   * One path, rule or letter becomes one object with its own name, fill and
   * stroke. Nothing is merged into a group, so every part of a frame or badge
   * stays selectable, movable, resizable and recolourable, and the SVG and EPS
   * writers emit one element per object.
   */
  async function addSvgString(svg: string, size: number, x: number, y: number, name: string, options?: { omitBackground?: boolean; width?: number; maxHeight?: number }) {
    const cv = c();
    if (!cv) return null;
    let built: any[] = [];
    try {
      built = buildVectorObjects(svg, {
        x, y, width: options?.width ?? (size || undefined), maxHeight: options?.maxHeight,
        prefix: name, omitBackground: options?.omitBackground,
      }).objects;
    } catch (error) {
      console.warn('Vector build failed, falling back to SVG import', error);
      built = [];
    }
    if (built.length) {
      built.forEach((obj) => { tag(obj, obj.name || name, 'vector'); cv.add(obj); });
      if (built.length === 1) cv.setActiveObject(built[0]);
      else cv.setActiveObject(new ActiveSelection(built, { canvas: cv }));
      cv.requestRenderAll();
      bump();
      scheduleHistory();
      return built[0];
    }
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
  async function applyBlank(w: number, h: number, label: string, placeholder = true) {
    const cv = c(); if (!cv) return;
    applyingRef.current = true;
    setDesignSize(w, h); cv.clear(); cv.backgroundColor = '#FFFFFF';
    setBackground('#FFFFFF', 'Background');
    setTitle(label);
    if (placeholder) {
      addText(label, { size: Math.min(w, h) * 0.055, weight: 'bold', y: h * 0.44 });
      addText('Start designing', { size: Math.min(w, h) * 0.028, y: h * 0.54, fill: '#6B7280' });
    }
    pagesRef.current = [{ json: serialize(), w, h }];
    setPageMeta([{ w, h }]); currentPageRef.current = 0; setCurrentPage(0);
    applyingRef.current = false; resetHistory(); bump(); setDirty(false);
  }
  async function applyPending() {
    const p = pendingRef.current; pendingRef.current = null;
    if (!p) { await applyBlank(800, 1100, 'Untitled design'); }
    else if (p.kind === 'template') await applyTemplate(p.spec);
    else if (p.kind === 'blank') await applyBlank(p.w, p.h, p.label, !pendingVectorRef.current);
    else await loadProject(p.project);
    // A vector picked on the home page rides along and lands on the new page.
    const pickedVector = pendingVectorRef.current; pendingVectorRef.current = null;
    if (pickedVector) {
      const { w, h } = designRef.current;
      await addSvgString(vectorSvg(pickedVector.id), Math.min(w, h) * 0.94, w / 2, h / 2, pickedVector.title, { omitBackground: pickedVector.family === 'Frames' || pickedVector.family === 'Corners' });
      pushHistory();
    }
    const picked = pendingElementRef.current; pendingElementRef.current = null;
    if (picked) {
      const { w, h } = designRef.current;
      await addSvgString(picked.svg, Math.min(w, h) * (picked.fit ?? 0.42), w / 2, h / 2, picked.label);
      pushHistory();
    }
  }

  /** Keep a copy of the selection in the Elements panel for reuse. */
  async function saveSelectionToLibrary() {
    const cv = c(); const act = cv?.getActiveObject();
    if (!cv || !act) { showToast('Select something first'); return; }
    const objs: any[] = act.type === 'activeselection' ? (act as any).getObjects() : [act];
    if (!objs.length) return;
    const boxes = objs.map((o) => o.getBoundingRect());
    const left = Math.min(...boxes.map((b) => b.left));
    const top = Math.min(...boxes.map((b) => b.top));
    const w = Math.max(1, Math.max(...boxes.map((b) => b.left + b.width)) - left);
    const h = Math.max(1, Math.max(...boxes.map((b) => b.top + b.height)) - top);
    try {
      const host = document.createElement('canvas');
      const temp: any = new Canvas(host, { width: Math.ceil(w), height: Math.ceil(h), renderOnAddRemove: false, selection: false });
      for (const src of objs) {
        const clone: any = await src.clone(['name', 'vxType']);
        clone.set({ left: (src.left || 0) - left, top: (src.top || 0) - top });
        clone.setCoords();
        temp.add(clone);
      }
      const svg = buildExportSvg(temp, 1).replace(/^[\s\S]*?(<svg\b)/i, '$1');
      temp.dispose();
      const name = (objs.length === 1 && act.name) ? act.name : `${objs.length} objects`;
      const entry: SavedElement = { id: uid(), title: name, svg, w, h, addedAt: Date.now() };
      const next = [entry, ...saved].slice(0, 24);
      setSaved(next);
      try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* storage full */ }
      showToast('Saved to Elements');
    } catch (error) {
      console.error('Could not save selection', error);
      showToast('Could not save that selection');
    }
  }

  function removeSaved(id: string) {
    const next = saved.filter((item) => item.id !== id);
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* ignore */ }
  }

  /** Step and repeat: copy the selection across and down, keeping the gaps. */
  async function repeatSelection() {
    const cv = c(); if (!cv) return;
    const act = cv.getActiveObject(); if (!act) return;
    const objs: any[] = act.type === 'activeselection' ? (act as any).getObjects() : [act];
    if (!objs.length) return;
    const boxes = objs.map((o) => o.getBoundingRect());
    const left = Math.min(...boxes.map((b) => b.left));
    const top = Math.min(...boxes.map((b) => b.top));
    const width = Math.max(...boxes.map((b) => b.left + b.width)) - left;
    const height = Math.max(...boxes.map((b) => b.top + b.height)) - top;
    let added = 0;
    for (let row = 0; row < repeatRows; row += 1) {
      for (let col = 0; col < repeatCols; col += 1) {
        if (!row && !col) continue;
        for (const src of objs) {
          try {
            const clone: any = await src.clone(['name', 'vxType']);
            clone.set({
              left: (src.left || 0) + col * (width + repeatGap),
              top: (src.top || 0) + row * (height + repeatGap),
            });
            clone.setCoords();
            cv.add(clone);
            added += 1;
          } catch { /* skip one copy */ }
        }
      }
    }
    setRepeatOpen(false);
    cv.requestRenderAll();
    if (added) { pushHistory(); bump(); showToast(`Placed ${added} cop${added === 1 ? 'y' : 'ies'}`); }
  }

  /* ---------------- snapping ---------------- */
  const GUIDE = '#4f7cf7';

  function guideLines() {
    const cv = c(); if (!cv) return null;
    if (!guidesRef.current) {
      const base = {
        stroke: GUIDE, strokeWidth: 1, selectable: false, evented: false,
        excludeFromExport: true, name: '__guide', visible: false, strokeUniform: true,
      };
      const x = new Line([0, 0, 0, 1], base);
      const y = new Line([0, 0, 1, 1], { ...base, y1: 0, y2: 0 });
      cv.add(x); cv.add(y);
      guidesRef.current = { x, y };
    }
    return guidesRef.current;
  }
  function hideGuides() {
    const cv = c(); const lines = guidesRef.current;
    if (!cv || !lines) return;
    if (lines.x.visible || lines.y.visible) {
      lines.x.set({ visible: false }); lines.y.set({ visible: false });
      cv.requestRenderAll();
    }
  }
  /** Pull the dragged object onto the nearest page or neighbour edge. */
  function snapMoving(target: any) {
    const cv = c(); if (!cv || !target || target.name === '__guide') return;
    if (target.type === 'activeselection') return;
    const { w, h } = designRef.current;
    const box = target.getBoundingRect();
    const others = cv.getObjects()
      .filter((o: any) => o !== target && o.name !== '__guide' && o.visible !== false && o.vxType !== 'background')
      .map((o: any) => o.getBoundingRect());
    const zoom = Math.max(0.15, fitRef.current || 1);
    const result = computeSnap(box, others, { w, h }, 6 / zoom, gridRef.current);
    if (result.dx || result.dy) {
      target.set({ left: (target.left || 0) + result.dx, top: (target.top || 0) + result.dy });
      target.setCoords();
    }
    const lines = guideLines();
    if (!lines) return;
    const width = 1 / zoom;
    if (result.guideX !== null) lines.x.set({ x1: result.guideX, y1: 0, x2: result.guideX, y2: h, visible: true, strokeWidth: width });
    else lines.x.set({ visible: false });
    if (result.guideY !== null) lines.y.set({ x1: 0, y1: result.guideY, x2: w, y2: result.guideY, visible: true, strokeWidth: width });
    else lines.y.set({ visible: false });
    cv.requestRenderAll();
  }

  /* ---------------- canvas init ---------------- */
  function initCanvas() {
    if (canvasRef.current || !canvasElRef.current) return;
    const { w, h } = designRef.current;
    const cv: any = new Canvas(canvasElRef.current, { width: w, height: h, preserveObjectStacking: true, stopContextMenu: true, fireMiddleClick: false });
    canvasRef.current = cv;
    cv.on('selection:created', bump); cv.on('selection:updated', bump); cv.on('selection:cleared', bump);
    cv.on('object:moving', (e: any) => snapMoving(e.target));
    cv.on('mouse:up', hideGuides);
    window.addEventListener('mouseup', hideGuides);
    window.addEventListener('blur', hideGuides);
    cv.on('object:modified', (e: any) => { hideGuides(); scheduleHistory(); }); cv.on('object:added', (e: any) => { if (e.target?.vxType !== 'background') scheduleHistory(); });
    cv.on('object:removed', scheduleHistory);
    cv.on('path:created', (e: any) => { tag(e.path, 'Drawing', 'path'); scheduleHistory(); bump(); });
    cv.on('text:changed', scheduleHistory);
    if (window.location.hostname === '127.0.0.1' || window.location.hostname === 'localhost') {
      (window as any).__veklyCanvas = cv;
      // Local test hook: the same EPS writer the Export menu calls.
      (window as any).__veklyEps = (scale = 1) => buildEPS(cv as unknown as Parameters<typeof buildEPS>[0], scale);
      (window as any).__veklySvg = (scale = 1) => buildExportSvg(cv as unknown as Parameters<typeof buildExportSvg>[0], scale);
    }
    window.setTimeout(() => { void applyPending(); }, 60);
  }
  useEffect(() => {
    if (view === 'editor') { initCanvas(); fitStage(); }
    else if (canvasRef.current) { try { canvasRef.current.dispose(); } catch { /* already gone */ } canvasRef.current = null; }
    return () => {
      window.removeEventListener('mouseup', hideGuides);
      window.removeEventListener('blur', hideGuides);
    };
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
  /** Apply a property to the selection, and to every child of a multi-selection. */
  function mutate(props: Record<string, any>) {
    const cv = c(); const o = active() as any; if (!cv || !o) return;
    const targets = o.type === 'activeselection' ? o.getObjects() : [o];
    targets.forEach((item: any) => item.set(props));
    o.set(props); o.setCoords();
    cv.requestRenderAll(); scheduleHistory(); bump();
  }
  /** Exact page geometry from the More panel. Groups, type and images resize
   *  proportionally so a drawn mark never distorts; plain shapes scale freely. */
  function setGeometry(kind: 'left' | 'top' | 'width' | 'height', value: number) {
    const o = active() as any;
    if (!o || o.type === 'activeselection' || !Number.isFinite(value)) return;
    let box: any; try { box = o.getBoundingRect(); } catch { return; }
    if (kind === 'left') { mutate({ left: (o.left || 0) + (value - box.left) }); return; }
    if (kind === 'top') { mutate({ top: (o.top || 0) + (value - box.top) }); return; }
    const uniform = o.type === 'group' || o.type === 'textbox' || o.type === 'text' || o.type === 'i-text' || o.type === 'image';
    if (kind === 'width') {
      if (!box.width || value <= 0) return;
      const k = value / box.width;
      mutate(uniform ? { scaleX: (o.scaleX || 1) * k, scaleY: (o.scaleY || 1) * k } : { scaleX: (o.scaleX || 1) * k });
    } else {
      if (!box.height || value <= 0) return;
      const k = value / box.height;
      mutate(uniform ? { scaleX: (o.scaleX || 1) * k, scaleY: (o.scaleY || 1) * k } : { scaleY: (o.scaleY || 1) * k });
    }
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
  /** Group a multi-selection. Groups stay enterable so parts remain reachable. */
  function groupActive() {
    const cv = c(); const act = cv?.getActiveObject() as any;
    if (!cv || !act || act.type !== 'activeselection') { showToast('Select two or more objects first'); return; }
    const items: any[] = act.getObjects().slice();
    cv.discardActiveObject();
    items.forEach((item) => cv.remove(item));
    const group = new Group(items, { interactive: true, subTargetCheck: true });
    tag(group, 'Group', 'group');
    cv.add(group);
    cv.setActiveObject(group);
    cv.requestRenderAll(); scheduleHistory(); bump();
    showToast('Grouped');
  }
  /** Select several objects at once; used by shift-click in the layers list. */
  function selectMany(objects: any[]) {
    const cv = c(); if (!cv) return;
    if (!objects.length) { cv.discardActiveObject(); cv.requestRenderAll(); bump(); return; }
    if (objects.length === 1) cv.setActiveObject(objects[0]);
    else cv.setActiveObject(new ActiveSelection(objects, { canvas: cv }));
    cv.requestRenderAll(); bump();
  }
  /** Align or distribute a multi-selection inside its own bounding box. */
  function arrangeSelection(kind: 'align' | 'distribute', value: AlignMode | DistributeAxis) {
    const cv = c(); const act = cv?.getActiveObject() as any;
    if (!cv || !act || act.type !== 'activeselection') return;
    const items: any[] = act.getObjects().slice();
    if (items.length < 2) return;
    const boxes = items.map((item) => {
      const r = item.getBoundingRect();
      return { left: r.left, top: r.top, width: r.width, height: r.height };
    });
    const deltas = kind === 'align'
      ? alignDeltas(boxes, value as AlignMode)
      : distributeDeltas(boxes, value as DistributeAxis);
    items.forEach((item, index) => {
      const { dx, dy } = deltas[index];
      if (!dx && !dy) return;
      item.set({ left: (item.left || 0) + dx, top: (item.top || 0) + dy });
      item.setCoords();
    });
    act.setCoords();
    cv.requestRenderAll(); scheduleHistory(); bump();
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
  function deleteActive() {
    const cv = c(); const o = active() as any; if (!cv || !o) return;
    const targets = o.type === 'activeselection' ? o.getObjects() : [o];
    cv.discardActiveObject();
    targets.forEach((item: any) => cv.remove(item));
    cv.requestRenderAll(); scheduleHistory(); bump();
  }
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'g' && !inField) { e.preventDefault(); if (e.shiftKey) ungroupActive(); else groupActive(); }
      const nudge: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      if (nudge[e.key] && !inField && !editingText && !e.ctrlKey && !e.metaKey) {
        const act = active();
        if (act) {
          e.preventDefault();
          const [dx, dy] = nudge[e.key];
          const step = e.shiftKey ? 10 : 1;
          const targets: any[] = act.type === 'activeselection' ? (act as any).getObjects() : [act];
          targets.forEach((o) => { o.set({ left: (o.left || 0) + dx * step, top: (o.top || 0) + dy * step }); o.setCoords(); });
          if (act.type === 'activeselection') (act as any).setCoords();
          c().requestRenderAll();
          scheduleHistory();
          bump();
        }
      }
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
  /** 2K/4K/8K/16K on the long edge, applied to rasters and vector page size alike. */
  function qualityScale() {
    const { w, h } = designRef.current;
    return Math.max(1, Math.min(16, (exportQuality * 1024) / Math.max(w, h)));
  }
  /** Run an export with only the current selection visible, then restore. */
  async function withSelectionOnly(fn: () => void | Promise<void>) {
    const cv = c(); const act = cv?.getActiveObject();
    if (!exportSelOnly || !cv || !act) return fn();
    const selected: any[] = act.type === 'activeselection' ? (act as any).getObjects() : [act];
    const states: { o: any; visible: boolean }[] = cv.getObjects().map((o: any) => ({ o, visible: o.visible !== false }));
    cv.getObjects().forEach((o: any) => o.set({ visible: selected.includes(o) }));
    cv.requestRenderAll();
    try { await fn(); } finally {
      states.forEach(({ o, visible }) => o.set({ visible }));
      cv.requestRenderAll();
    }
  }

  async function doExport(kind: string) {
    const cv = c(); if (!cv) return;
    setExportOpen(false);
    const scale = qualityScale();
    try {
      await withSelectionOnly(async () => {
        if (kind === 'png') exportRaster(cv, title, 'png', scale);
        else if (kind === 'jpg') exportRaster(cv, title, 'jpeg', scale, pageBg);
        else if (kind === 'svg') exportSVG(cv, title, scale);
        else if (kind === 'pdf') await exportPDF(cv, title, scale);
        else if (kind === 'ai') await exportAI(cv, title, scale);
        else if (kind === 'eps') exportEPS(cv, title, scale);
        else if (kind === 'psd') await exportPSD(cv, title);
        else if (kind === 'json') exportJSON(cv, title);
      });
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
  const strokeVal = act && typeof act.stroke === 'string' && act.stroke !== 'none' ? act.stroke : '';
  const strokeOnly = !!act && !isImage && !!strokeVal && (!act.fill || act.fill === '' || act.fill === 'none');
  const paintVal = strokeOnly ? strokeVal : fillVal;
  const fontVal = isText ? (act.fontFamily || 'Arial') : 'Arial';
  const fontSizeVal = isText ? Math.round(act.fontSize || 24) : 24;
  const geomBox = act && act.type !== 'activeselection' ? (() => { try { return act.getBoundingRect(); } catch { return null; } })() : null;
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
  const libWindow = Math.min(shownElements, familyTotal - libStart);
  const libraryTiles = useMemo(() => {
    if (libFamily === 'motifs') return HOLIDAY_ELEMENTS.slice(0, shownElements).map((item) => ({ id: item.id, label: item.label, svg: item.svg, index: -1 }));
    if (libFamily === 'all') return Array.from({ length: Math.max(0, libWindow) }, (_, i) => elementAt(libStart + i));
    return libraryPage(libFamily, libStart, Math.max(0, libWindow));
  }, [libFamily, shownElements, libStart, libWindow]);
  const panelTemplates = useMemo(() => searchTemplates(deferredPanelQuery, panelKind, 0, panelCount), [deferredPanelQuery, panelKind, panelCount]);
  const filteredFonts = useMemo(() => {
    const query = fontQuery.trim().toLowerCase();
    const list = fontFamiliesIn(fontCat);
    return query ? list.filter((f) => f.toLowerCase().includes(query)) : list;
  }, [fontQuery, fontCat]);
  useEffect(() => { if (tab === 'text') ensureFontGroupLoaded(fontCat); }, [tab, fontCat]);
  const framePicks = useMemo(() => VECTOR_TEMPLATES.filter((t) => t.family === 'Frames').slice(0, 8), []);
  const cornerPicks = useMemo(() => VECTOR_TEMPLATES.filter((t) => t.family === 'Corners').slice(0, 8), []);
  const stageObjects = useMemo(() => {
    void tick; const cv = c(); if (!cv) return [] as any[];
    return [...cv.getObjects()].filter((o: any) => o.name !== '__guide').reverse();
  }, [tick, view]);

  function openTemplate(spec: TemplateSpec) { pendingRef.current = { kind: 'template', spec }; setView('editor'); if (canvasRef.current) window.setTimeout(() => void applyPending(), 30); }
  function downloadVector(t: VectorTemplate) {
    const blob = new Blob([vectorSvg(t.id)], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${t.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.svg`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  /** Rasterise nothing: build the artwork on an offscreen canvas and write EPS. */
  async function svgToEpsString(svg: string): Promise<string> {
    const temp = new Canvas(document.createElement('canvas'), { width: 1000, height: 1000, enableRetinaScaling: false, selection: false });
    try {
      buildVectorObjects(svg, { x: 500, y: 500, width: 920 }).objects.forEach((object) => temp.add(object));
      temp.backgroundColor = '#ffffff';
      return buildEPS(temp as unknown as Parameters<typeof buildEPS>[0]);
    } finally {
      void temp.dispose();
    }
  }
  function downloadString(name: string, text: string, type: string) {
    if (typeof URL.createObjectURL !== 'function') return;
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name; a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function downloadVectorEps(t: VectorTemplate) {
    try {
      const ps = await svgToEpsString(vectorSvg(t.id));
      downloadString(`${t.title.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.eps`, ps, 'application/postscript');
      showToast('EPS downloaded');
    } catch (error) {
      console.error('EPS export failed', error);
      showToast('EPS export failed. SVG is available.');
    }
  }
  /** Per-asset download: the raw SVG or the same objects written as EPS. */
  async function downloadElementFile(label: string, svg: string, format: 'svg' | 'eps') {
    const base = label.toLowerCase().replace(/[^a-z0-9]+/g, '_') || 'element';
    if (format === 'svg') { downloadString(`${base}.svg`, svg, 'image/svg+xml;charset=utf-8'); return; }
    try { downloadString(`${base}.eps`, await svgToEpsString(svg), 'application/postscript'); showToast('EPS downloaded'); }
    catch (error) { console.error('EPS export failed', error); showToast('EPS export failed. SVG is available.'); }
  }
  async function copyVector(t: VectorTemplate) {
    try {
      await navigator.clipboard.writeText(vectorSvg(t.id));
      showToast('SVG copied');
    } catch {
      downloadVector(t);
      showToast('SVG downloaded');
    }
  }
  function openVector(t: VectorTemplate) {
    pendingVectorRef.current = t;
    pendingRef.current = { kind: 'blank', w: t.w, h: t.h, label: t.title };
    projectIdRef.current = uid();
    setView('editor');
    if (canvasRef.current) window.setTimeout(() => void applyPending(), 30);
  }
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
    setPreviewArt(null); setPreviewStatus('loading'); setPreviewError(''); setPreviewObjects(0);
    void (async () => {
      try {
        canvas = new Canvas(document.createElement('canvas'), { enableRetinaScaling: false });
        await renderTemplateScene(canvas, previewSpec);
        setPreviewObjects(canvas.getObjects().length);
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
    if (!exportOpen && !ctxMore && !repeatOpen) return;
    const closeAll = () => { setExportOpen(false); setCtxMore(false); setRepeatOpen(false); };
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('.export-wrap') || target?.closest('.ctx-more-wrap')) return;
      closeAll();
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') closeAll(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [exportOpen, ctxMore, repeatOpen]);

  const templatePreviewDialog = previewSpec && <div className="preview-overlay" onClick={() => setPreviewSpec(null)}>
    <div className="preview-dialog" ref={previewDialogRef} role="dialog" aria-modal="true" aria-label={`Preview of ${previewSpec.title}`} onClick={(e) => e.stopPropagation()}>
      <div className="preview-heading">
        <div>
          <h2>{previewSpec.title}</h2>
          <p>{previewSpec.kind} · {previewSpec.w} × {previewSpec.h} · {previewSpec.industry}</p>
          {previewObjects > 0 && <p className="preview-objects">{previewObjects} objects, each editable</p>}
        </div>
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
        {previewStatus === 'error' && <div className="preview-failure" role="alert"><b>Preview failed</b><span>{previewError}</span><button className="btn ghost sm" onClick={() => setPreviewAttempt((attempt) => attempt + 1)}>Try again</button></div>}
        {previewArt && <div className="preview-svg" style={{ width: `${Math.round(previewArt.width * previewZoom * 0.6)}px`, maxWidth: '100%' }} dangerouslySetInnerHTML={{ __html: previewArt.svg }} />}
      </div>
      <div className="preview-actions">
        {previewError && previewStatus === 'ready' && <span className="preview-note">{previewError}</span>}
        <button className="btn ghost" onClick={() => setPreviewSpec(null)}>Cancel</button>
        <button className="btn primary" disabled={!previewArt} onClick={() => { const selected = previewSpec; setPreviewSpec(null); if (view === 'home') openTemplate(selected); else void applyTemplate(selected); }}>Use template</button>
      </div>
    </div>
  </div>;
  const vectorBrowse = useMemo(() => VECTOR_TEMPLATES.filter((t) => vectorFamily === 'All' || t.family === vectorFamily), [vectorFamily]);
  const applyVector = (t: VectorTemplate) => {
    setPreviewVector(null);
    if (view === 'home') { openVector(t); return; }
    void addSvgString(vectorSvg(t.id), Math.min(designRef.current.w, designRef.current.h) * 0.9, designRef.current.w / 2, designRef.current.h / 2, t.title, { omitBackground: t.family === 'Frames' || t.family === 'Corners' }).then((o) => { if (o) pushHistory(); });
  };
  const stepVector = (delta: number) => {
    if (!previewVector || vectorBrowse.length === 0) return;
    const index = vectorBrowse.findIndex((t) => t.id === previewVector.id);
    const next = vectorBrowse[(index + delta + vectorBrowse.length) % vectorBrowse.length];
    if (next) setPreviewVector(next);
  };

  useEffect(() => {
    if (!previewVector) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setPreviewVector(null); return; }
      if (event.key === 'Enter') { event.preventDefault(); applyVector(previewVector); return; }
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const index = vectorBrowse.findIndex((t) => t.id === previewVector.id);
      const next = vectorBrowse[(index + (event.key === 'ArrowRight' ? 1 : vectorBrowse.length - 1)) % vectorBrowse.length];
      if (next) setPreviewVector(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewVector, vectorBrowse]);

  const vectorPreviewDialog = previewVector && <div className="preview-overlay" onClick={() => setPreviewVector(null)}>
    <div className="vector-dialog" role="dialog" aria-modal="true" aria-label={previewVector.title} onClick={(e) => e.stopPropagation()}>
      <div className="vector-dialog-art" dangerouslySetInnerHTML={{ __html: vectorSvg(previewVector.id) }} />
      <div className="vector-dialog-bar">
        <div className="vector-dialog-meta">
          <b>{previewVector.title}</b>
          <span>{previewVector.family} · {previewVector.w} × {previewVector.h}</span>
        </div>
        <div className="vector-dialog-actions">
          <button className="icon-btn" aria-label="Previous design" onClick={() => stepVector(-1)}><ChevronLeft size={18} /></button>
          <button className="icon-btn" aria-label="Next design" onClick={() => stepVector(1)}><ChevronRight size={18} /></button>
          <button className="icon-btn" aria-label="Copy SVG" onClick={() => void copyVector(previewVector)}><Copy size={17} /></button>
          <button className="btn ghost" onClick={() => downloadVector(previewVector)}>SVG</button>
          <button className="btn ghost" onClick={() => void downloadElementFile(previewVector.title, vectorSvg(previewVector.id), 'eps')}>EPS</button>
          <button className="btn ghost" onClick={() => setPreviewVector(null)}>Close</button>
          <button className="btn primary" onClick={() => applyVector(previewVector)}>Use</button>
        </div>
      </div>
    </div>
  </div>;
  const elementPreviewDialog = elementPreview && <div className="preview-overlay" onClick={() => setElementPreview(null)}>
    <div className="preview-dialog element-preview-dialog" role="dialog" aria-modal="true" aria-label={`${elementPreview.label} vector preview`} onClick={(e) => e.stopPropagation()}>
      <div className="preview-heading"><div><h2>{elementPreview.label}</h2><p>Editable vector</p></div><button className="icon-btn" aria-label="Close preview" onClick={() => setElementPreview(null)}><X size={20} /></button></div>
      <div className="element-preview-controls">
        <label>Canvas <select value={elementPreviewBg} onChange={(e) => setElementPreviewBg(e.target.value as typeof elementPreviewBg)}><option value="checker">Transparent checker</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
        <label>Zoom <input aria-label="Preview zoom" type="range" min={50} max={200} value={elementPreviewZoom * 100} onChange={(e) => setElementPreviewZoom(+e.target.value / 100)} /></label>
      </div>
      <div className={`element-preview-stage ${elementPreviewBg}`}><div style={{ transform: `scale(${elementPreviewZoom})` }} dangerouslySetInnerHTML={{ __html: elementPreview.svg }} /></div>
      <div className="preview-actions">
        <button className="btn ghost" onClick={() => void downloadElementFile(elementPreview.label, elementPreview.svg, 'svg')}>SVG</button>
        <button className="btn ghost" onClick={() => void downloadElementFile(elementPreview.label, elementPreview.svg, 'eps')}>EPS</button>
        <button className="btn ghost" onClick={() => setElementPreview(null)}>Close</button><button className="btn primary" onClick={() => {
          const selected = elementPreview; setElementPreview(null);
          if (view === 'home') { pendingElementRef.current = { svg: selected.svg, label: selected.label }; openBlank(1080, 1080, selected.label); return; }
          void addSvgString(selected.svg, Math.min(designRef.current.w, designRef.current.h) * 0.3, designRef.current.w / 2, designRef.current.h / 2, selected.label).then((obj) => { if (obj) pushHistory(); });
        }}>Add editable element</button></div>
    </div>
  </div>;

  /* ================= HOME ================= */
  if (view === 'home') {
    const term = deferredHomeQuery.trim().toLowerCase();
    const vectors = VECTOR_TEMPLATES.filter((t) => (vectorFamily === 'All' || t.family === vectorFamily)
      && (!term || `${t.title} ${t.family} ${t.keywords}`.toLowerCase().includes(term)));
    const jumpTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const goFamily = (family: 'All' | VectorTemplate['family']) => {
      setVectorFamily(family);
      setVectorCount(18);
      jumpTo('templates');
    };
    const heroPicks = ['v-emblem-coffee-noir', 'v-pattern-deco-ivory', 'v-mono-orbit-clay', 'v-ribbon-rosette-forest']
      .map((id) => vectorById(id))
      .filter(Boolean) as VectorTemplate[];
    return (
      <div className="home">
        <header className="home-nav">
          <button className="home-brand" onClick={() => document.querySelector('.home')?.scrollTo({ top: 0, behavior: 'smooth' })}>
            <BrandLock size={28} />
          </button>
          <nav className="home-links" aria-label="Sections">
            <a href="#templates" onClick={(e) => { e.preventDefault(); jumpTo('templates'); }}>Templates</a>
            <a href="#icons" onClick={(e) => { e.preventDefault(); jumpTo('icons'); }}>Icons</a>
            <a href="#type" onClick={(e) => { e.preventDefault(); jumpTo('type'); }}>Type</a>
            {projects.length > 0 && <a href="#recent" onClick={(e) => { e.preventDefault(); jumpTo('recent'); }}>Recent</a>}
          </nav>
          <div className="home-nav-actions">
            <button className="btn ghost home-blank" onClick={() => openBlank(1080, 1080, 'Untitled')}><Plus size={16} /> Blank</button>
            <button className="btn primary" onClick={() => openBlank(1080, 1080, 'Untitled')}>Create</button>
          </div>
        </header>

        <section className="hero">
          <div className="hero-copy">
            <h1>Design anything,<br /><span className="accent-text">beautifully.</span></h1>
            <div className="hero-search">
              <input
                value={homeQuery}
                onChange={(e) => { setHomeQuery(e.target.value); setVectorCount(18); }}
                placeholder="Search vectors"
                aria-label="Search templates"
              />
              <button className="btn primary" onClick={() => jumpTo('templates')}>Search</button>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            {heroPicks.map((t, i) => (
              <button key={t.id} className={`hero-card hero-card-${i}`} style={{ aspectRatio: `${t.w} / ${t.h}` }} onClick={() => setPreviewVector(t)} tabIndex={-1}>
                <span className="hero-card-art" dangerouslySetInnerHTML={{ __html: vectorSvg(t.id) }} />
              </button>
            ))}
          </div>
        </section>

        <section className="home-section" id="templates">
          <div className="section-head">
            <h2>Vector templates</h2>
            <span className="count-chip">{vectors.length}</span>
          </div>
          <div className="chip-row">
            {(['All', ...VECTOR_FAMILIES] as const).map((f) => (
              <button key={f} className={`chip ${vectorFamily === f ? 'on' : ''}`} aria-pressed={vectorFamily === f} onClick={() => { setVectorFamily(f); setVectorCount(18); }}>{f}</button>
            ))}
          </div>
          {vectors.length === 0 && <div className="empty-state">No matches</div>}
          <div className="vec-grid">
            {vectors.slice(0, vectorCount).map((t) => (
              <button key={t.id} className="vec-card" onClick={() => setPreviewVector(t)} aria-label={t.title}>
                <span className="vec-thumb" style={{ aspectRatio: `${t.w} / ${t.h}` }} dangerouslySetInnerHTML={{ __html: vectorSvg(t.id) }} />
                <span className="vec-name">{t.title}</span>
              </button>
            ))}
          </div>
          {vectors.length > vectorCount && (
            <div className="section-more">
              <button className="btn ghost" onClick={() => setVectorCount((v) => v + 18)}>Show more</button>
            </div>
          )}
        </section>

        <section className="home-section" id="icons">
          <div className="section-head">
            <h2>Icons</h2>
            <span className="count-chip">{ICONS.length}</span>
          </div>
          <div className="icon-grid">
            {ICONS.map((ic) => (
              <button key={ic.id} className="icon-tile" aria-label={ic.label} title={ic.label} onClick={() => showElementPreview({ id: ic.id, label: ic.label, svg: ic.svg })}>
                <span dangerouslySetInnerHTML={{ __html: ic.svg }} />
              </button>
            ))}
          </div>
        </section>

        <section className="home-section" id="type">
          <div className="section-head"><h2>Type</h2></div>
          <div className="home-fonts">
            {['Playfair Display', 'Instrument Serif', 'Bebas Neue', 'Space Grotesk', 'Fraunces', 'Syne', 'Pinyon Script', 'Space Mono', 'Newsreader', 'Unbounded'].map((f) => (
              <button key={f} className="home-font" style={{ fontFamily: `"${f}"` }} onMouseEnter={() => ensureFontLoaded(f)} onClick={() => openBlank(1080, 1080, `${f} specimen`)}>
                <span className="home-font-sample">Aa</span>
                <span className="home-font-name">{f}</span>
              </button>
            ))}
          </div>
        </section>

        {projects.length > 0 && (
          <section className="home-section" id="recent">
            <div className="section-head"><h2>Recent</h2></div>
            <div className="recent-row">
              {projects.slice(0, 8).map((p) => (
                <div key={p.id} className="recent-card">
                  <button className="recent-open" onClick={() => openProject(p)}>
                    <b>{p.title}</b><span>{p.pages.length}</span>
                  </button>
                  <button className="icon-btn danger" title="Delete" aria-label={`Delete ${p.title}`} onClick={() => { deleteProject(p.id); setProjects(listProjects()); }}><Trash2 size={15} /></button>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="home-footer">
          <div className="home-footer-top">
            <div className="home-footer-brand">
              <BrandLock size={26} />
              <span className="home-footer-tag">Vectors, icons and type in one editor</span>
            </div>
            <div className="home-footer-links">
              <div>
                <b>Vectors</b>
                <button onClick={() => goFamily('Emblems')}>Emblems</button>
                <button onClick={() => goFamily('Patterns')}>Patterns</button>
                <button onClick={() => goFamily('Ornaments')}>Ornaments</button>
                <button onClick={() => goFamily('Alphabet')}>Letters</button>
              </div>
              <div>
                <b>Library</b>
                <button onClick={() => goFamily('All')}>All vectors<span className="footer-count">{VECTOR_TEMPLATES.length}</span></button>
                <a href="#icons" onClick={(e) => { e.preventDefault(); jumpTo('icons'); }}>Icons<span className="footer-count">{ICONS.length}</span></a>
                <a href="#type" onClick={(e) => { e.preventDefault(); jumpTo('type'); }}>Fonts<span className="footer-count">{FONTS.length}</span></a>
              </div>
              <div>
                <b>Create</b>
                <button onClick={() => openBlank(1080, 1080, 'Square')}>Square</button>
                <button onClick={() => openBlank(1080, 1350, 'Portrait')}>Portrait</button>
                <button onClick={() => openBlank(1920, 1080, 'Wide')}>Wide</button>
              </div>
            </div>
          </div>
          <div className="home-footer-bottom"><span>© {new Date().getFullYear()} Vekly</span><span>Editable vectors</span></div>
        </footer>

        {vectorPreviewDialog}
        {templatePreviewDialog}
        {elementPreviewDialog}
        {toast && <div className="toast">{toast}</div>}
      </div>
    );
  }

  /* ================= EDITOR ================= */
  const panelTerm = deferredPanelQuery.trim().toLowerCase();
  const panelVectors = VECTOR_TEMPLATES.filter((t) => (vectorFamily === 'All' || t.family === vectorFamily)
    && (!panelTerm || `${t.title} ${t.family} ${t.keywords}`.toLowerCase().includes(panelTerm)));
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
          <span className="brand-mark"><VeklyMark size={26} /></span><span className="logo-word">Vekly</span>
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
          <button className="btn primary" onClick={() => setExportOpen((o) => !o)}><Download size={15} /> <span>Export</span> <ChevronDown size={14} /></button>
          {exportOpen && (
            <div className="export-menu">
              <div className="export-quality" role="group" aria-label="Output quality">
                <span>Quality</span>
                <div>
                  {([2, 4, 8, 16] as const).map((k) => (
                    <button key={k} className={exportQuality === k ? 'on' : ''} aria-pressed={exportQuality === k} onClick={() => setExportQuality(k)}>{k}K</button>
                  ))}
                </div>
              </div>
              <button
                className={`export-scope ${exportSelOnly ? 'on' : ''}`}
                aria-pressed={exportSelOnly}
                disabled={!act}
                title={act ? 'Export only what is selected' : 'Select something on the canvas first'}
                onClick={() => setExportSelOnly((v) => !v)}
              >
                <span>Selection only</span>
                <em>{act ? (act.type === 'activeselection' ? `${(act as any).size()} objects` : '1 object') : 'Nothing selected'}</em>
              </button>
              <p className="export-size">
                {Math.round(designRef.current.w * qualityScale())} × {Math.round(designRef.current.h * qualityScale())} px
              </p>
              {([['png', 'PNG'], ['jpg', 'JPG'], ['svg', 'SVG'], ['pdf', 'PDF'], ['ai', 'AI PDF'], ['eps', 'EPS'], ['psd', 'PSD'], ['json', 'Project file']] as const).map(([k, label]) => (
                <button key={k} onClick={() => void doExport(k)}>{label}</button>
              ))}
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
              <div className="panel-head"><h3>Templates</h3><span className="panel-count">{VECTOR_TEMPLATES.length}</span></div>
              <div className="search-box"><input value={panelQuery} onChange={(e) => { setPanelQuery(e.target.value); setPanelVectorLimit(24); }} placeholder="Search vectors" /></div>
              <div className="chip-row">
                {(['All', ...VECTOR_FAMILIES] as const).map((f) => (
                  <button key={f} className={`chip ${vectorFamily === f ? 'on' : ''}`} aria-pressed={vectorFamily === f} onClick={() => { setVectorFamily(f); setPanelVectorLimit(24); }}>{f}</button>
                ))}
              </div>
              <div className="mini-vec-grid">
                {panelVectors.slice(0, panelVectorLimit).map((t) => (
                  <button key={t.id} className="mini-vec" title={t.title} aria-label={t.title} onClick={() => setPreviewVector(t)}>
                    <span style={{ aspectRatio: `${t.w} / ${t.h}` }} dangerouslySetInnerHTML={{ __html: vectorSvg(t.id) }} />
                  </button>
                ))}
              </div>
              {panelVectors.length > panelVectorLimit && (
                <button className="btn ghost panel-more" onClick={() => setPanelVectorLimit((v) => v + 24)}>More</button>
              )}
              <h4 className="panel-sub">Occasions</h4>
              <div className="mini-tpl-grid">
                {curatedTemplates.filter((t) => (panelKind === 'All' || t.kind === panelKind) && queryMatches(deferredPanelQuery, t.title, t.industry, t.subtitle, t.cta, t.kind, t.motifId)).slice(0, 12).map((t) => (
                  <button key={t.index} className="mini-tpl" onClick={() => setPreviewSpec(t)}>
                    <TemplatePreview spec={t} h={104} /><span>{t.title}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          {tab === 'elements' && (
            <div className="panel-body">
              <div className="panel-head">
                <h3>Elements</h3>
                <span className="panel-count">{ICONS.length}</span>
              </div>
              <div className="search-box"><input value={catQuery} onChange={(e) => { setCatQuery(e.target.value); setSearchCount(36); }} placeholder="Search elements" /></div>
              <div className="chip-row">
                {['All', ...ICON_GROUPS].map((g) => (
                  <button key={g} className={`chip ${iconGroup === g ? 'on' : ''}`} aria-pressed={iconGroup === g} onClick={() => setIconGroup(g)}>{g}</button>
                ))}
              </div>
              <div className="asset-grid">
                {ICONS.filter((ic) => iconGroup === 'All' || ic.group === iconGroup).map((ic) => (
                  <button key={ic.id} className="asset-tile" title={ic.label} aria-label={ic.label} onClick={() => showElementPreview(ic)}>
                    <span dangerouslySetInnerHTML={{ __html: ic.svg }} />
                  </button>
                ))}
              </div>
              <h4 className="panel-sub">Saved</h4>
              <div className="saved-row">
                <button className="saved-add" onClick={() => void saveSelectionToLibrary()} disabled={!act} title={act ? 'Save the selection to Elements' : 'Select something on the canvas first'}>
                  <Plus size={14} /><span>Save selection</span>
                </button>
                {saved.map((item) => (
                  <div className="saved-item" key={item.id}>
                    <button className="frame-tile saved-tile" title={item.title} aria-label={item.title}
                      onClick={() => {
                        const { w, h } = designRef.current;
                        const targetW = Math.min(item.w, w * 0.52);
                        void addSvgString(item.svg, targetW, w / 2, h / 2, item.title, { width: targetW, maxHeight: h * 0.52 })
                          .then((obj) => { if (obj) { pushHistory(); showToast('Added to page'); } });
                      }}>
                      <span dangerouslySetInnerHTML={{ __html: item.svg }} />
                    </button>
                    <button className="saved-del" title="Remove" aria-label={`Remove ${item.title}`} onClick={() => removeSaved(item.id)}><X size={10} /></button>
                  </div>
                ))}
              </div>
              <h4 className="panel-sub">Frames</h4>
              <div className="frame-row">
                {framePicks.map((t) => (
                  <button key={t.id} className="frame-tile" title={t.title} aria-label={t.title}
                    onClick={() => void addSvgString(vectorSvg(t.id), designRef.current.w * 0.96, designRef.current.w / 2, designRef.current.h / 2, t.title, {
                      omitBackground: true, width: designRef.current.w * 0.96, maxHeight: designRef.current.h * 0.96,
                    }).then((obj) => { if (obj) { pushHistory(); showToast('Frame added'); } })}>
                    <span dangerouslySetInnerHTML={{ __html: vectorSvg(t.id) }} />
                  </button>
                ))}
              </div>
              <h4 className="panel-sub">Corners</h4>
              <div className="frame-row">
                {cornerPicks.map((t) => (
                  <button key={t.id} className="frame-tile corner-tile" title={t.title} aria-label={t.title}
                    onClick={() => {
                      const { w, h } = designRef.current;
                      const size = Math.min(w, h) * 0.44;
                      void addSvgString(vectorSvg(t.id), size, size * 0.52, size * 0.52, t.title, {
                        omitBackground: true, width: size, maxHeight: size,
                      }).then((obj) => { if (obj) { pushHistory(); showToast('Corner added'); } });
                    }}>
                    <span dangerouslySetInnerHTML={{ __html: vectorSvg(t.id) }} />
                  </button>
                ))}
              </div>
              <h4 className="panel-sub">Shapes</h4>
              <div className="shape-row">
                {[{ n: 'Rectangle', I: Square }, { n: 'Circle', I: CircleIcon }, { n: 'Triangle', I: TriangleIcon }, { n: 'Star', I: Star }, { n: 'Line', I: Minus }, { n: 'Ellipse', I: CircleIcon }].map(({ n, I }) => (
                  <button key={n} className="shape-btn" title={n} aria-label={n} onClick={() => addShape(n)}>{n === 'Line' ? <svg width="16" height="16" viewBox="0 0 16 16"><line x1="3" y1="13" x2="13" y2="3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg> : <I size={16} />}</button>
                ))}
              </div>
              {elementResults ? (
                <>
                  <h4 className="panel-sub">Results</h4>
                  {elementResults.length === 0 && <div className="panel-empty">No matches</div>}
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
                  <h4 className="panel-sub">Library</h4>
                  <div className="chip-row">
                    <button className={`chip ${libFamily === 'all' ? 'on' : ''}`} onClick={() => { setLibFamily('all'); setLibStart(0); setLibOffset(0); }}>All</button>
                    <button className={`chip ${libFamily === 'motifs' ? 'on' : ''}`} onClick={() => { setLibFamily('motifs'); setLibStart(0); setLibOffset(0); }}>Seasonal</button>
                    {LIBRARY_FAMILIES.map((f) => (
                      <button key={f.id} className={`chip ${libFamily === f.id ? 'on' : ''}`} aria-pressed={libFamily === f.id} onClick={() => { setLibFamily(f.id); setLibStart(0); setLibOffset(0); }}>{f.label}</button>
                    ))}
                  </div>
                  {libFamily !== 'motifs' && (
                    <div className="lib-nav">
                      <button className="icon-btn tiny" aria-label="Previous set" title="Previous set" disabled={libStart === 0} onClick={() => { setLibStart((v) => Math.max(0, v - 36)); setLibOffset(0); }}><ChevronLeft size={14} /></button>
                      <span>{(libStart + 1).toLocaleString('en-US')} to {Math.min(libStart + libWindow, familyTotal).toLocaleString('en-US')}</span>
                      <button className="icon-btn tiny" aria-label="Next set" title="Next set" disabled={libStart + libWindow >= familyTotal} onClick={() => { setLibStart((v) => Math.min(Math.max(0, familyTotal - 36), v + 36)); setLibOffset(0); }}><ChevronRight size={14} /></button>
                      <button className="btn ghost sm" onClick={() => { setLibStart(Math.max(0, Math.floor(Math.random() * Math.max(1, familyTotal - 36)))); setLibOffset(0); }}><RefreshCw size={13} /> Shuffle</button>
                    </div>
                  )}
                  {libFamily !== 'motifs' && <p className="panel-note">{familyTotal.toLocaleString('en-US')} editable elements</p>}
                  <div className="asset-grid">
                    {libraryTiles.map((el) => (
                      <button key={el.id} className="asset-tile lib-tile" title={el.label} aria-label={el.label} draggable
                        onDragStart={(e) => e.dataTransfer.setData('text/plain', JSON.stringify({ kind: 'lib', index: el.index }))}
                        onClick={() => showElementPreview(el)}>
                        <span dangerouslySetInnerHTML={{ __html: el.svg }} />
                      </button>
                    ))}
                  </div>
                  {canLoadMoreElements && <InfiniteLoader onLoadMore={() => setLibOffset((o) => o + 36)} />}
                  {!canLoadMoreElements && shownElements >= ELEMENT_RENDER_CAP && (
                    <p className="panel-note">{ELEMENT_RENDER_CAP.toLocaleString('en-US')} of {familyTotal.toLocaleString('en-US')}</p>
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
              <div className="search-box"><input value={fontQuery} onChange={(e) => setFontQuery(e.target.value)} placeholder="Search fonts" /></div>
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
              <div className="panel-head">
                <h3>Layers</h3>
                <span className="count-chip">{stageObjects.length}</span>
              </div>
              <div className="layer-actions">
                <button className="btn ghost sm" onClick={groupActive}><Boxes size={13} /> Group</button>
                <button className="btn ghost sm" onClick={ungroupActive}><Ungroup size={13} /> Ungroup</button>
              </div>
              <p className="hint">Shift-click rows to select several objects. Double-click a name to rename it.</p>
              <div className="layers-list">
                {stageObjects.map((o: any, i: number) => (
                  <div key={o.__uid || i}>
                  <div className={`layer-row ${(act && act === o) ? 'on' : ''}`}>
                    {renaming === (o.__uid || String(i)) ? (
                      <input
                        className="layer-rename"
                        autoFocus
                        value={renameDraft}
                        aria-label="Layer name"
                        onChange={(e) => setRenameDraft(e.target.value)}
                        onBlur={() => commitRename(o)}
                        onKeyDown={(e) => {
                          e.stopPropagation();
                          if (e.key === 'Enter') { e.preventDefault(); commitRename(o); }
                          else if (e.key === 'Escape') { e.preventDefault(); setRenaming(null); }
                        }}
                      />
                    ) : (
                    <button className="layer-name" title={`${o.name || o.type} (double-click to rename)`} onDoubleClick={(event) => { event.preventDefault(); startRename(o, o.__uid || String(i)); }} onClick={(event) => {
                      const cv = c(); if (!cv) return;
                      if (event.shiftKey) {
                        const current = cv.getActiveObject() as any;
                        const list = current?.type === 'activeselection' ? current.getObjects().slice() : current ? [current] : [];
                        const next = list.includes(o) ? list.filter((item: any) => item !== o) : [...list, o];
                        selectMany(next);
                      } else { cv.setActiveObject(o); cv.requestRenderAll(); bump(); }
                    }}>
                      {o.type === 'textbox' || o.type === 'text' ? <Type size={14} /> : o.type === 'image' ? <ImageIcon size={14} /> : o.type === 'group' ? <Boxes size={14} /> : <Shapes size={14} />}
                      <span>{o.name || o.type}</span>
                    </button>
                    )}
                    <button className="icon-btn tiny" title="Bring forward" onClick={() => { c().bringObjectForward(o); c().requestRenderAll(); scheduleHistory(); bump(); }}><ArrowUp size={13} /></button>
                    <button className="icon-btn tiny" title="Send backward" onClick={() => { c().sendObjectBackward(o); c().requestRenderAll(); scheduleHistory(); bump(); }}><ArrowDown size={13} /></button>
                    <button className="icon-btn tiny" title="Show/hide" onClick={() => { o.visible = o.visible === false; c().requestRenderAll(); scheduleHistory(); bump(); }}>{o.visible === false ? <EyeOff size={13} /> : <Eye size={13} />}</button>
                    <button className="icon-btn tiny" title="Lock/unlock" onClick={() => { const v = !o.lockMovementX; o.set({ lockMovementX: v, lockMovementY: v, lockScalingX: v, lockScalingY: v, lockRotation: v }); c().requestRenderAll(); scheduleHistory(); bump(); }}><Lock size={13} /></button>
                    <button className="icon-btn tiny" title="Delete" onClick={() => { c().remove(o); scheduleHistory(); bump(); }}><Trash2 size={13} /></button>
                  </div>
                  {o.type === 'group' && (
                    <div className="layer-children">
                      {(o._objects || []).map((child: any, ci: number) => (
                        <button key={child.__uid || ci} className="layer-child" title={`${child.name || child.type} (part of ${o.name || 'group'})`} onClick={() => { const cv = c(); if (!cv) return; cv.setActiveObject(o as any); bump(); }}>
                          <span>{child.name || child.type}</span>
                        </button>
                      ))}
                    </div>
                  )}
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
                {act.type === 'activeselection' && (
                  <>
                    <span className="ctx-count">{act.getObjects().length} selected</span>
                    <div className="ctx-group arrange-group" aria-label="Align selection">
                      <button className="icon-btn" title="Align left" onClick={() => arrangeSelection('align', 'left')}><AlignStartVertical size={15} /></button>
                      <button className="icon-btn" title="Align centre" onClick={() => arrangeSelection('align', 'centerX')}><AlignCenterVertical size={15} /></button>
                      <button className="icon-btn" title="Align right" onClick={() => arrangeSelection('align', 'right')}><AlignEndVertical size={15} /></button>
                      <button className="icon-btn" title="Align top" onClick={() => arrangeSelection('align', 'top')}><AlignStartHorizontal size={15} /></button>
                      <button className="icon-btn" title="Align middle" onClick={() => arrangeSelection('align', 'middleY')}><AlignCenterHorizontal size={15} /></button>
                      <button className="icon-btn" title="Align bottom" onClick={() => arrangeSelection('align', 'bottom')}><AlignEndHorizontal size={15} /></button>
                      <button className="icon-btn" title="Distribute across" onClick={() => arrangeSelection('distribute', 'x')}><AlignHorizontalSpaceBetween size={15} /></button>
                      <button className="icon-btn" title="Distribute down" onClick={() => arrangeSelection('distribute', 'y')}><AlignVerticalSpaceBetween size={15} /></button>
                    </div>
                  </>
                )}
                <div className="ctx-more-wrap repeat-wrap">
                  <button className={`icon-btn ${repeatOpen ? 'on' : ''}`} title="Step and repeat" aria-expanded={repeatOpen} onClick={() => setRepeatOpen((v) => !v)}><Grid3x3 size={15} /></button>
                  {repeatOpen && (
                    <div className="ctx-flyout repeat-flyout">
                      <span className="fly-label">Step and repeat</span>
                      <div className="fly-row"><span>Across</span><input type="number" min={1} max={8} value={repeatCols} onChange={(e) => setRepeatCols(Math.max(1, Math.min(8, +e.target.value || 1)))} aria-label="Copies across" /></div>
                      <div className="fly-row"><span>Down</span><input type="number" min={1} max={8} value={repeatRows} onChange={(e) => setRepeatRows(Math.max(1, Math.min(8, +e.target.value || 1)))} aria-label="Copies down" /></div>
                      <div className="fly-row"><span>Gap</span><input type="range" min={0} max={160} step={4} value={repeatGap} onChange={(e) => setRepeatGap(+e.target.value)} aria-label="Gap between copies" /></div>
                      <p className="repeat-total">{repeatCols * repeatRows - 1 === 0 ? 'Set a second copy' : `${repeatCols * repeatRows - 1} new ${repeatCols * repeatRows - 1 === 1 ? 'copy' : 'copies'}`}</p>
                      <button className="btn small primary repeat-go" onClick={() => void repeatSelection()}>Place copies</button>
                    </div>
                  )}
                </div>
                {!isImage && <label className="color-chip" title={strokeOnly ? 'Stroke colour' : 'Fill colour'}><input type="color" value={paintVal.startsWith('#') ? paintVal : ACCENT} onChange={(e) => mutate(strokeOnly ? { stroke: e.target.value } : { fill: e.target.value })} /><span style={{ background: paintVal.startsWith('#') ? paintVal : ACCENT }} /></label>}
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
                      {!isText && !isImage && (
                        <>
                          {strokeVal && <div className="fly-row"><span>Stroke</span><input type="range" min={1} max={60} value={Math.round(act.strokeWidth || 1)} onChange={(e) => mutate({ strokeWidth: +e.target.value })} /></div>}
                          <label className="fly-row"><span>Stroke colour</span><input type="color" value={strokeVal.startsWith('#') ? strokeVal : ACCENT} onChange={(e) => mutate({ stroke: e.target.value })} /></label>
                        </>
                      )}
                      {geomBox && (
                        <>
                          <div className="fly-label">Geometry</div>
                          <div className="geom-grid">
                            <label><span>X</span><input type="number" value={Math.round(geomBox.left)} onChange={(e) => setGeometry('left', +e.target.value)} aria-label="X position" /></label>
                            <label><span>Y</span><input type="number" value={Math.round(geomBox.top)} onChange={(e) => setGeometry('top', +e.target.value)} aria-label="Y position" /></label>
                            <label><span>W</span><input type="number" min={1} value={Math.round(geomBox.width)} onChange={(e) => setGeometry('width', +e.target.value)} aria-label="Width" /></label>
                            <label><span>H</span><input type="number" min={1} value={Math.round(geomBox.height)} onChange={(e) => setGeometry('height', +e.target.value)} aria-label="Height" /></label>
                          </div>
                        </>
                      )}
                      {geomBox && (
                        <div className="fly-row"><span>Angle</span>
                          <div className="angle-row">
                            <button className="btn tiny2 ghost" title="Rotate left 90°" onClick={() => mutate({ angle: ((Math.round(act.angle || 0) - 90) % 360 + 360) % 360 })}><RotateCcw size={13} /></button>
                            <input type="number" value={Math.round(act.angle || 0)} onChange={(e) => mutate({ angle: +e.target.value })} aria-label="Rotation" />
                            <button className="btn tiny2 ghost" title="Rotate right 90°" onClick={() => mutate({ angle: ((Math.round(act.angle || 0) + 90) % 360 + 360) % 360 })}><RotateCw size={13} /></button>
                          </div>
                        </div>
                      )}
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
