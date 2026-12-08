/**
 * Icon set, second pack.
 *
 * Same 24 unit grid, same 1.7 stroke, same 20 unit live area as the first pack,
 * so the two sets sit together without a visible seam. This pack fills the gaps
 * a design tool needs: studio controls, document handling and shopkeeping.
 */

type Def = [name: string, group: string, body: string];

const p = (d: string) => `<path d="${d}"/>`;
const c = (cx: number, cy: number, r: number) => `<circle cx="${cx}" cy="${cy}" r="${r}"/>`;
const r = (x: number, y: number, w: number, h: number, rx = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const l = (x1: number, y1: number, x2: number, y2: number) => `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
const dot = (cx: number, cy: number, rad = 1.1) => `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="#151b23" stroke="none"/>`;

export const EXTRA_DEFS: Def[] = [
  /* --------------------------------------------------------------- studio */
  ['pen', 'Studio', `${p('M4.6 19.4 6 14.6 15.4 5.2a2 2 0 0 1 2.8 2.8L8.8 17.4z')}${l(13.6, 7, 16.8, 10.2)}`],
  ['bezier', 'Studio', `${p('M5 17.8c5.6 0 5.2-11.6 13.4-11.6')}${r(3, 15.8, 4, 4, 1)}${r(16.4, 4.2, 4, 4, 1)}`],
  ['vector', 'Studio', `${r(4.6, 4.6, 14.8, 14.8, 2)}${c(4.6, 4.6, 1.8)}${c(19.4, 4.6, 1.8)}${c(4.6, 19.4, 1.8)}${c(19.4, 19.4, 1.8)}`],
  ['crop', 'Studio', `${p('M7 3v14h14')}${p('M3 7h14v14')}`],
  ['ruler', 'Studio', `${r(3, 8.6, 18, 6.8, 1.6)}${l(7, 8.6, 7, 12)}${l(10.4, 8.6, 10.4, 12)}${l(13.8, 8.6, 13.8, 12)}${l(17.2, 8.6, 17.2, 12)}`],
  ['palette', 'Studio', `${p('M12 20.4a8.4 8.4 0 1 1 8.4-8.4c0 2.8-2.2 3.2-4 3.2h-1.6a1.8 1.8 0 0 0-1.4 2.9 1.8 1.8 0 0 1-1.4 2.3z')}${dot(8.4, 9.4)}${dot(12, 7.4)}${dot(15.8, 9.8)}`],
  ['type', 'Studio', `${l(5, 6.4, 19, 6.4)}${l(12, 6.4, 12, 18.4)}${l(9.2, 18.4, 14.8, 18.4)}`],
  ['magic', 'Studio', `${l(4.6, 19.4, 14.6, 9.4)}${l(13, 7.8, 16.2, 11)}${l(18.6, 3.4, 18.6, 7)}${l(16.8, 5.2, 20.4, 5.2)}${l(7, 4.4, 7, 7.2)}${l(5.6, 5.8, 8.4, 5.8)}`],
  ['align', 'Studio', `${l(4, 6.4, 20, 6.4)}${l(4, 12, 14.4, 12)}${l(4, 17.6, 17.4, 17.6)}`],
  ['opacity', 'Studio', `${c(12, 12, 8)}<path d="M12 4a8 8 0 0 1 0 16z" fill="#151b23" stroke="none"/>`],
  ['swatch', 'Studio', `${r(8.6, 3.6, 11.8, 11.8, 1.8)}${r(3.6, 8.6, 11.8, 11.8, 1.8)}`],
  ['artboard', 'Studio', `${p('M3.6 8.6V3.6h5')}${p('M15.4 3.6h5v5')}${p('M20.4 15.4v5h-5')}${p('M8.6 20.4h-5v-5')}`],
  ['gradient', 'Studio', `${r(4, 4, 16, 16)}<path d="M4 8h16v2.4H4z" fill="#151b23" stroke="none" opacity=".85"/><path d="M4 11.6h16v2.4H4z" fill="#151b23" stroke="none" opacity=".55"/><path d="M4 15.2h16v2.4H4z" fill="#151b23" stroke="none" opacity=".28"/>`],
  ['rotate', 'Studio', `${p('M19.2 12a7.2 7.2 0 1 1-2.6-5.6')}${p('M19.6 4.4v4.4h-4.4')}`],
  ['flip', 'Studio', `${l(12, 3.6, 12, 20.4)}${p('M8.6 7 4.4 12l4.2 5z')}${p('M15.4 7l4.2 5-4.2 5z')}`],
  ['shadow', 'Studio', `<rect x="8.4" y="8.4" width="12" height="12" rx="2" fill="#151b23" stroke="none" opacity=".2"/>${r(3.6, 3.6, 12, 12, 2)}`],

  /* ------------------------------------------------------------ interface */
  ['filter', 'Interface', `${p('M4 5.4h16l-6.2 7.2v6.4l-3.6-2v-4.4z')}`],
  ['lock', 'Interface', `${r(5.4, 11, 13.2, 9.4, 2)}${p('M8.6 11V8.6a3.4 3.4 0 0 1 6.8 0V11')}`],
  ['eye', 'Interface', `${p('M3 12s3.6-6.2 9-6.2S21 12 21 12s-3.6 6.2-9 6.2S3 12 3 12z')}${c(12, 12, 2.8)}`],
  ['link', 'Interface', `${p('M9.8 14.2a4 4 0 0 0 5.6 0l3.2-3.2a4 4 0 0 0-5.6-5.6L11.4 7')}${p('M14.2 9.8a4 4 0 0 0-5.6 0l-3.2 3.2a4 4 0 0 0 5.6 5.6L12.6 17')}`],
  ['trash', 'Interface', `${l(4.4, 6.6, 19.6, 6.6)}${p('M6.8 6.6 7.8 20h8.4l1-13.4')}${p('M9.6 6.6V4.4h4.8v2.2')}`],
  ['download', 'Interface', `${l(12, 4, 12, 14.4)}${p('M8.2 10.8 12 14.6l3.8-3.8')}${p('M4.4 16.4v2.4a1.6 1.6 0 0 0 1.6 1.6h12a1.6 1.6 0 0 0 1.6-1.6v-2.4')}`],
  ['print', 'Interface', `${p('M7 8.4V4h10v4.4')}${r(4, 8.4, 16, 8.4, 2)}${r(7, 14, 10, 6, 1.4)}`],
  ['shield', 'Interface', `${p('M12 3.6l7 2.6v6c0 4.4-3 7.4-7 8.6-4-1.2-7-4.2-7-8.6v-6z')}`],
  ['sparkle', 'Interface', `${p('M12 4l1.8 4.8L18.6 11l-4.8 1.8L12 17.6l-1.8-4.8L5.4 11l4.8-1.8z')}`],

  /* ------------------------------------------------------------- commerce */
  ['receipt', 'Commerce', `${p('M6 3.8h12v16.8l-3-2-3 2-3-2-3 2z')}${l(9, 8.4, 15, 8.4)}${l(9, 12, 15, 12)}${l(9, 15.6, 13, 15.6)}`],
  ['wallet', 'Commerce', `${p('M3.4 8.6V18a2 2 0 0 0 2 2h13.2a2 2 0 0 0 2-2V8.6z')}${p('M3.4 8.6 14.8 3.8l1.8 4.8')}${dot(16.4, 14.2)}`],
  ['barcode', 'Commerce', `${l(4.2, 6, 4.2, 18)}${l(6.8, 6, 6.8, 18)}${l(9.4, 6, 9.4, 18)}${l(13, 6, 13, 18)}${l(15.2, 6, 15.2, 18)}${l(18, 6, 18, 18)}${l(20, 6, 20, 18)}`],
  ['percent', 'Commerce', `${c(7.4, 7.4, 2.6)}${c(16.6, 16.6, 2.6)}${l(6, 18, 18, 6)}`],
  ['package', 'Commerce', `${p('M12 3.6 20.4 8v8L12 20.4 3.6 16V8z')}${p('M3.6 8 12 12.4 20.4 8')}${l(12, 12.4, 12, 20.4)}`],
  ['boxopen', 'Commerce', `${p('M4 10.4 12 6l8 4.4v8L12 20.4 4 18.4z')}${p('M4 10.4 12 14.6l8-4.2')}${p('M12 14.6v5.8')}${p('M4 8.6 8 4.4h8l4 4.2')}`],
];
