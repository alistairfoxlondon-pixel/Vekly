export interface PreviewCanvas {
  width: number;
  height: number;
  getObjects(): unknown[];
  renderAll(): unknown;
  toSVG(): string;
}

export interface PreviewArtwork {
  /** Standalone SVG markup, safe to inject inline so document fonts apply. */
  svg: string;
  width: number;
  height: number;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Snapshot the real editable scene as validated SVG.
 *
 * The SVG is returned as markup (not a data URL) because template previews are
 * rendered inline: inline SVG uses the page's loaded webfonts, so the preview
 * matches the editor, and it cannot fail as an external image decode.
 */
export function buildTemplatePreview(
  canvas: PreviewCanvas,
  parser: (source: string) => Document = (source) => new DOMParser().parseFromString(source, 'image/svg+xml'),
): PreviewArtwork {
  const objects = canvas.getObjects();
  if (!objects.length || canvas.width <= 0 || canvas.height <= 0) throw new Error('Template scene is empty or has invalid dimensions.');

  // `requestRenderAll()` is scheduled on the next animation frame. A preview
  // requested immediately after async asset loading must force a synchronous
  // render before its snapshot is captured.
  canvas.renderAll();
  const svg = canvas.toSVG();
  const doc = parser(svg);
  const root = doc.documentElement;
  if (doc.querySelector('parsererror') || root?.localName !== 'svg' || root.namespaceURI !== SVG_NS) {
    throw new Error('Template renderer returned invalid SVG.');
  }
  if (!root.querySelector('path,rect,circle,ellipse,line,polyline,polygon,text,image')) {
    throw new Error('Template preview contains no visible design objects.');
  }
  if (!root.querySelector('text,path,circle,polygon')) {
    throw new Error('Template preview contains no artwork.');
  }
  return {
    svg: svg
      .replace(/<\?xml[^>]*\?>\s*/, '')
      .replace(/<!DOCTYPE[^>]*>\s*/, '')
      .trim(),
    width: canvas.width,
    height: canvas.height,
  };
}

/** Convenience wrapper for callers that want an image source rather than markup. */
export function createTemplatePreviewUrl(
  canvas: PreviewCanvas,
  parser: (source: string) => Document = (source) => new DOMParser().parseFromString(source, 'image/svg+xml'),
): string {
  const { svg } = buildTemplatePreview(canvas, parser);
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
