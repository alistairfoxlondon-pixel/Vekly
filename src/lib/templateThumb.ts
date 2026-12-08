/** Instant SVG thumbnails for template cards (no canvas, no image decode). */
import type { TemplateSpec } from './catalog';
import { browserMeasurer, estimatedMeasurer, planTemplate } from './design/plan';
import { sceneToSvg } from './design/sceneSvg';

const cache = new Map<string, string>();

if (typeof document !== 'undefined' && (document as any).fonts?.addEventListener) {
  // Metrics change once webfonts arrive; stale thumbnails would wrap differently.
  (document as any).fonts.addEventListener('loadingdone', () => cache.clear());
}

export function templateThumbSvg(spec: TemplateSpec): string {
  const key = `${spec.index}|${spec.w}x${spec.h}|${spec.kind}|${spec.layout}|${spec.title}`;
  const cached = cache.get(key);
  if (cached) return cached;
  const measure = typeof document === 'undefined' ? estimatedMeasurer : browserMeasurer();
  const svg = sceneToSvg(planTemplate(spec, measure));
  cache.set(key, svg);
  if (cache.size > 600) cache.delete(cache.keys().next().value!);
  return svg;
}
