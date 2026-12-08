export interface PreviewCanvas {
  width: number;
  height: number;
  getObjects(): unknown[];
  renderAll(): unknown;
  toSVG(): string;
}

/** Flush Fabric's deferred paint, then snapshot the actual editable scene as vector SVG. */
export function createTemplatePreviewUrl(
  canvas: PreviewCanvas,
  parser: (source: string) => Document = (source) => new DOMParser().parseFromString(source, 'image/svg+xml'),
): string {
  const objects = canvas.getObjects();
  if (!objects.length || canvas.width <= 0 || canvas.height <= 0) throw new Error('Template scene is empty or has invalid dimensions.');

  // `requestRenderAll()` is scheduled on the next animation frame. A preview
  // requested immediately after async asset loading must force a synchronous
  // render before its snapshot is captured.
  canvas.renderAll();
  const svg = canvas.toSVG();
  const doc = parser(svg);
  const root = doc.documentElement;
  if (doc.querySelector('parsererror') || root?.localName !== 'svg' || root.namespaceURI !== 'http://www.w3.org/2000/svg') {
    throw new Error('Template renderer returned invalid SVG.');
  }
  if (!root.querySelector('path,rect,circle,ellipse,line,polyline,polygon,text,image')) {
    throw new Error('Template preview contains no visible design objects.');
  }
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
