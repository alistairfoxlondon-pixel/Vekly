/**
 * Extra emblems motifs.
 *
 * Every motif is drawn inside a 100 × 100 box centred on the origin, in the same
 * two inks as the core set: a solid ink silhouette with one accent detail. That
 * keeps a wine bar badge and a bakery badge reading as one family.
 */

export type MotifDraw = (ink: string, accent: string) => string;

export interface MotifEntry {
  label: string;
  draw: MotifDraw;
}

const line = (d: string, color: string, width = 4) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const EXTRA_MOTIFS: Record<string, MotifEntry> = {
  glass: {
    label: 'Wine Bar',
    draw: (ink, accent) => `
      <path d="M-24-38h48c0 26-11 42-24 42S-24-12-24-38z" fill="${ink}"/>
      ${line('M0 4v30M-19 34h38', ink, 4.4)}
      ${line('M-14-24h28', accent, 3.4)}`,
  },
  note: {
    label: 'Music Studio',
    draw: (ink, accent) => `
      <ellipse cx="-20" cy="30" rx="13" ry="10" transform="rotate(-18 -20 30)" fill="${ink}"/>
      <ellipse cx="22" cy="22" rx="13" ry="10" transform="rotate(-18 22 22)" fill="${ink}"/>
      <path d="M-8 30V-30l30-10v60h-8v-50l-14 5v35z" fill="${ink}"/>
      <circle cx="0" cy="-18" r="5" fill="${accent}"/>`,
  },
  bike: {
    label: 'Cycle Club',
    draw: (ink, accent) => `
      <circle cx="-26" cy="20" r="20" fill="none" stroke="${ink}" stroke-width="4.4"/>
      <circle cx="26" cy="20" r="20" fill="none" stroke="${ink}" stroke-width="4.4"/>
      ${line('M-26 20-6-16h18l14 36M-6-16-18 20M14-16l12 36M-34-16h14M-26 20h52', ink, 4.4)}
      <circle cx="26" cy="20" r="5" fill="${accent}"/>`,
  },
  book: {
    label: 'Press',
    draw: (ink, accent) => `
      <path d="M-42-26c15-7 28-5 42 4 14-9 27-11 42-4v52c-15-7-28-5-42 4-14-9-27-11-42-4z" fill="${ink}"/>
      ${line('M0-22v52', accent, 3.4)}
      ${line('M-32-12h20M-32 0h20M-32 12h16M12-12h20M12 0h20M12 12h16', accent, 2.4)}`,
  },
  hammer: {
    label: 'Workshop',
    draw: (ink, accent) => `
      <g transform="rotate(-32)">
        <rect x="-34" y="-42" width="68" height="24" rx="5" fill="${ink}"/>
        <rect x="-8" y="-18" width="16" height="64" rx="5" fill="${ink}"/>
        <rect x="-34" y="-42" width="16" height="24" rx="5" fill="${accent}"/>
      </g>`,
  },
  plane: {
    label: 'Aero Club',
    draw: (ink, accent) => `
      <path d="M0-46 9-8 44 4 44 16 9 10 7 32 20 43 20 50 0 45-20 50-20 43-7 32-9 10-44 16-44 4-9-8z" fill="${ink}"/>
      <circle cx="0" cy="-6" r="6" fill="${accent}"/>`,
  },
};
