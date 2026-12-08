/** Helpers for the hand-authored holiday collection (no Fabric dependency). */
import type { TemplateSpec } from '../catalog';
import { HOLIDAY_TEMPLATES } from '../holiday';
import { ensureContrast, mix, readableInk } from './color';
import type { DesignPalette } from './palettes';
import type { ArchetypeName } from './compose';

export interface HolidayTemplate {
  id: string; title: string; subtitle: string; cta: string; event: string;
  kind: string; motif: string; background: string; ink: string; accent: string;
  layout: string;
  /** Optional per-template typography so the collection is not one typeface. */
  headlineFont?: string; bodyFont?: string;
}

export function curatedTemplateAt(index: number): HolidayTemplate | undefined {
  if (index >= 0) return undefined;
  return (HOLIDAY_TEMPLATES as unknown as HolidayTemplate[])[-index - 1];
}

export const CURATED_ARCHETYPE: Record<string, ArchetypeName> = {
  frame: 'posterFrame', split: 'splitPanel', arch: 'archWindow',
  editorial: 'editorial', badge: 'badgeCenter', story: 'storyCard', pattern: 'patternField',
};

export const CURATED_SIZES: Record<string, [number, number]> = {
  Poster: [800, 1100], Flyer: [800, 1100], Story: [1080, 1350], Invitation: [900, 1200],
  Banner: [1600, 600], Card: [900, 600], Menu: [800, 1100], Ticket: [1200, 500], Social: [1080, 1080],
};

/** Palette built from the authored holiday colours, contrast corrected. */
export function curatedPalette(template: HolidayTemplate): DesignPalette {
  const bg = template.background;
  const ink = ensureContrast(template.ink, bg, 7);
  const accent = ensureContrast(template.accent, bg, 3);
  return {
    name: `${template.event} palette`,
    mood: ['festive'],
    bg,
    surface: mix(bg, ink, 0.07),
    ink,
    muted: ensureContrast(mix(ink, bg, 0.34), bg, 4.5),
    accent,
    accentInk: ensureContrast(readableInk(accent), accent, 4.5),
    pop: ensureContrast(mix(accent, ink, 0.45), bg, 2),
  };
}

export function specForCurated(index: number): TemplateSpec | null {
  const template = curatedTemplateAt(index);
  if (!template) return null;
  const [w, h] = CURATED_SIZES[template.kind] ?? [800, 1100];
  return {
    index, kind: template.kind as TemplateSpec['kind'], w, h, paletteIndex: 0, layout: template.layout,
    industry: template.event, title: template.title, subtitle: template.subtitle, cta: template.cta,
    motifId: template.motif, headlineFont: template.headlineFont ?? 'Playfair Display', bodyFont: template.bodyFont ?? 'Inter',
  };
}
