/**
 * Abstract monogram marks, second set.
 *
 * Each mark is built in the same 100 unit box as the first set and uses two
 * inks only, so twenty marks still read as one family. They are deliberately
 * geometric: a mark that survives at 16px is worth more than a detailed one.
 */

import { stroke, type Palette } from './kit';

export interface MarkEntry {
  label: string;
  draw: (p: Palette) => string;
}

const ring = (r: number, color: string, w = 12) => `<circle cx="0" cy="0" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`;

export const EXTRA_MARKS: Record<string, MarkEntry> = {
  arch: {
    label: 'Arch',
    draw: (p) => `
      <path d="M-74 84V0a74 74 0 0 1 148 0v84" ${stroke(p.ink, 13)}/>
      <path d="M-42 84V4a42 42 0 0 1 84 0v80" ${stroke(p.accent, 10)}/>
      <path d="M-92 84H92" ${stroke(p.ink, 8)}/>`,
  },
  keyhole: {
    label: 'Pin',
    draw: (p) => `
      <circle cx="0" cy="-28" r="50" fill="${p.ink}"/>
      <path d="M-22 6 0 64 22 6z" fill="${p.ink}"/>
      <circle cx="0" cy="-28" r="17" fill="${p.bg}"/>
      <circle cx="0" cy="-28" r="72" fill="none" stroke="${p.accent}" stroke-width="7"/>`,
  },
  triad: {
    label: 'Triad',
    draw: (p) =>
      [0, 1, 2]
        .map((i) => `<g transform="rotate(${i * 120} 0 0)"><path d="M0-88 30-32H-30z" ${stroke(i === 1 ? p.accent : p.ink, 9)}/></g>`)
        .join('') + `<circle cx="0" cy="0" r="16" fill="${p.accent}"/>`,
  },
  bloom: {
    label: 'Bloom',
    draw: (p) =>
      Array.from({ length: 8 }, (_, i) => `<ellipse cx="0" cy="-54" rx="26" ry="46" fill="${i % 2 ? p.accent : p.ink}" transform="rotate(${i * 45})"/>`).join('') +
      `<circle cx="0" cy="0" r="18" fill="${p.bg}"/>`,
  },
  link: {
    label: 'Link',
    draw: (p) => `
      <rect x="-78" y="-34" width="112" height="68" rx="34" ${stroke(p.ink, 12)} transform="rotate(-45)"/>
      <rect x="-34" y="-34" width="112" height="68" rx="34" ${stroke(p.accent, 12)} transform="rotate(-45)"/>`,
  },
  meridian: {
    label: 'Meridian',
    draw: (p) => `
      ${ring(80, p.ink, 11)}
      <ellipse cx="0" cy="0" rx="34" ry="72" fill="none" stroke="${p.accent}" stroke-width="8"/>
      <path d="M-78 0H78" ${stroke(p.ink, 7)}/>`,
  },
  spark: {
    label: 'Spark',
    draw: (p) => `
      <path d="M0-96 22-22 96 0 22 22 0 96-22 22-96 0-22-22z" fill="${p.ink}"/>
      <circle cx="0" cy="0" r="16" fill="${p.accent}"/>`,
  },
  fold: {
    label: 'Page',
    draw: (p) => `
      <path d="M-80-80H28L80-28v108H-80z" ${stroke(p.ink, 12)}/>
      <path d="M28-80v52h52" ${stroke(p.accent, 10)}/>
      <path d="M-40 20H40M-40 52H40" ${stroke(p.ink, 8)}/>`,
  },
};
