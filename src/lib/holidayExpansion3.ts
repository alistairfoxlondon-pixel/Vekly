/**
 * Expansion pack 3: twelve more original motifs and twelve curated templates.
 *
 * Same construction rules as packs 1 and 2 — geometry authored here on a
 * 200 × 200 canvas, flat shapes only, no traced or reproduced artwork. This
 * pack also varies the type pairings per template so the collection stops
 * looking like one family of layouts.
 */
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`;

export const EXPANDED_ELEMENTS_3 = [
  {
    id: 'diwali-clay-lamp', label: 'Diwali clay lamp',
    svg: svg(`<path d="M40 118h120c-4 24-24 40-60 40s-56-16-60-40z" fill="#b4532a"/><path d="M40 118h120c-2 9-7 17-15 23H55c-8-6-13-14-15-23z" fill="#d9723c"/><path d="M100 104c-12-12-10-30 2-38 12 8 14 26 2 38z" fill="#f2b134"/><path d="M100 96c-6-7-5-16 1-21 6 5 7 14 1 21z" fill="#fde3a7"/><rect x="94" y="112" width="12" height="12" rx="3" fill="#8d3a1c"/>`),
  },
  {
    id: 'eid-crescent-lantern', label: 'Eid crescent lantern',
    svg: svg(`<path d="M56 16h88" stroke="#a08a52" stroke-width="5" stroke-linecap="round"/><path d="M100 16v24" stroke="#a08a52" stroke-width="5" stroke-linecap="round"/><path d="M68 44h64l14 40v52q0 12-12 12H66q-12 0-12-12V84z" fill="#2f4a5c"/><path d="M68 44h64l8 24H60z" fill="#3f6076"/><path d="M66 148h68q12 0 12 12v6H54v-6q0-12 12-12z" fill="#243c4b"/><path d="M108 76a26 26 0 1 0 0 50 31 31 0 0 1 0-50z" fill="#e8c873"/><circle cx="82" cy="101" r="6" fill="#e8c873"/><path d="M100 172v10m-8 0h16m-16-4h16" stroke="#a08a52" stroke-width="4" stroke-linecap="round"/>`),
  },
  {
    id: 'holi-powder-bowl', label: 'Holi powder bowl',
    svg: svg(`<path d="M44 108h112c-2 30-24 52-56 52s-54-22-56-52z" fill="#3f4f7a"/><path d="M44 108h112v8H44z" fill="#5b6f9e"/><path d="M64 108c8-26 24-38 36-38s28 12 36 38z" fill="#e3572b"/><circle cx="86" cy="74" r="13" fill="#f2b134"/><circle cx="114" cy="70" r="11" fill="#d94b7a"/><circle cx="100" cy="58" r="8" fill="#5fae62"/>`),
  },
  {
    id: 'bonfire-night-flame', label: 'Bonfire night flame',
    svg: svg(`<path d="M60 168 140 148M60 148l80 20" stroke="#6b4a2a" stroke-width="9" stroke-linecap="round"/><path d="M100 36c26 26 34 44 34 62 0 24-16 40-34 40s-34-16-34-40c0-18 8-36 34-62z" fill="#e2571e"/><path d="M100 66c14 16 19 28 19 40 0 14-9 24-19 24s-19-10-19-24c0-12 5-24 19-40z" fill="#f2a03a"/><path d="M100 96c7 8 10 15 10 21 0 8-5 13-10 13s-10-5-10-13c0-6 3-13 10-21z" fill="#fde3a7"/>`),
  },
  {
    id: 'poppy-remembrance', label: 'Remembrance poppy',
    svg: svg(`<g fill="#c0303a"><ellipse cx="100" cy="62" rx="26" ry="22"/><ellipse cx="138" cy="100" rx="26" ry="22"/><ellipse cx="100" cy="138" rx="26" ry="22"/><ellipse cx="62" cy="100" rx="26" ry="22"/></g><g fill="#8f1f27"><ellipse cx="100" cy="70" rx="14" ry="11"/><ellipse cx="130" cy="100" rx="14" ry="11"/><ellipse cx="100" cy="130" rx="14" ry="11"/><ellipse cx="70" cy="100" rx="14" ry="11"/></g><circle cx="100" cy="100" r="13" fill="#20201c"/><g fill="#20201c"><circle cx="94" cy="94" r="2.6"/><circle cx="106" cy="94" r="2.6"/><circle cx="94" cy="106" r="2.6"/><circle cx="106" cy="106" r="2.6"/></g>`),
  },
  {
    id: 'autumn-leaf-wreath', label: 'Autumn leaf wreath',
    svg: svg(`${Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const x = 100 + Math.cos(a) * 62; const y = 100 + Math.sin(a) * 62;
      const deg = (a * 180) / Math.PI + 90;
      const fill = ['#c9652b', '#e0952f', '#a8452a', '#d8a63c'][i % 4];
      return `<path d="M0 0C12 -9 26 -6 30 6 18 16 4 12 0 0z" fill="${fill}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(1)}) scale(0.9)"/>`;
    }).join('')}<circle cx="100" cy="100" r="30" fill="none" stroke="#7a3d24" stroke-width="6"/><circle cx="100" cy="100" r="14" fill="#c9652b"/>`),
  },
  {
    id: 'winter-mitten', label: 'Winter mitten',
    svg: svg(`<ellipse cx="76" cy="116" rx="21" ry="27" fill="#c0303a" transform="rotate(-14 76 116)"/><path d="M88 74c0-20 14-34 32-34s32 14 32 34v78H88z" fill="#c0303a"/><path d="M88 74c0-20 14-34 32-34s32 14 32 34" fill="none" stroke="#8e1c2a" stroke-width="5"/><rect x="82" y="150" width="76" height="26" rx="10" fill="#f4ece0"/><rect x="82" y="150" width="76" height="26" rx="10" fill="none" stroke="#d9cbb8" stroke-width="3"/><path d="M82 163h76" stroke="#d9cbb8" stroke-width="3"/><g stroke="#fbeae4" stroke-width="4" stroke-linecap="round"><path d="M118 84v20M110 90l16 8M126 90l-16 8"/><path d="M118 120v16M111 125l14 6"/></g>`),
  },
  {
    id: 'coffee-cup-steam', label: 'Coffee cup with steam',
    svg: svg(`<path d="M50 96h96v40c0 20-16 32-34 32H84c-18 0-34-12-34-32z" fill="#3c2a22"/><path d="M50 96h96v10H50z" fill="#6b4c3c"/><path d="M146 104h10c12 0 20 8 20 18s-8 18-20 18h-10z" fill="none" stroke="#3c2a22" stroke-width="9"/><path d="M46 176h108" stroke="#3c2a22" stroke-width="8" stroke-linecap="round"/><path d="M76 74c-8-10-2-16 2-22M100 70c-8-10-2-16 2-22M124 74c-8-10-2-16 2-22" fill="none" stroke="#b9a99c" stroke-width="7" stroke-linecap="round"/>`),
  },
  {
    id: 'book-stack', label: 'Stacked books',
    svg: svg(`<rect x="46" y="132" width="112" height="26" rx="4" fill="#2f4a6b"/><rect x="46" y="132" width="14" height="26" fill="#22384f"/><rect x="54" y="104" width="98" height="26" rx="4" fill="#c07a2f"/><rect x="54" y="104" width="13" height="26" fill="#9c5c1e"/><rect x="62" y="76" width="82" height="26" rx="4" fill="#8a3b3b"/><rect x="62" y="76" width="12" height="26" fill="#6b2a2a"/><path d="M92 112h30M88 84h30" stroke="#f4e9d6" stroke-width="4" stroke-linecap="round"/>`),
  },
  {
    id: 'concert-ticket-stub', label: 'Festival ticket',
    svg: svg(`<path d="M36 70h128v22a12 12 0 0 0 0 24v22H36v-22a12 12 0 0 0 0-24z" fill="#f2b134"/><path d="M36 70h128v22a12 12 0 0 0 0 24v22H36v-22a12 12 0 0 0 0-24z" fill="none" stroke="#b47d18" stroke-width="3"/><path d="M120 78v58" stroke="#b47d18" stroke-width="3" stroke-dasharray="7 7"/><path d="M56 96h44M56 112h30" stroke="#6b4a12" stroke-width="6" stroke-linecap="round"/><circle cx="142" cy="100" r="14" fill="none" stroke="#6b4a12" stroke-width="5"/>`),
  },
  {
    id: 'lny-firecracker', label: 'Lunar new year firecrackers',
    svg: svg(`<g fill="#c0303a" stroke="#8e1c2a" stroke-width="3"><rect x="46" y="92" width="30" height="70" rx="11"/><rect x="85" y="78" width="30" height="84" rx="11"/><rect x="124" y="92" width="30" height="70" rx="11"/></g><g fill="#f2c94c"><rect x="46" y="104" width="30" height="9"/><rect x="46" y="140" width="30" height="9"/><rect x="85" y="92" width="30" height="9"/><rect x="85" y="132" width="30" height="9"/><rect x="124" y="104" width="30" height="9"/><rect x="124" y="140" width="30" height="9"/></g><path d="M61 92V74q0-14 14-14t14-10M100 78V58m0 0q20 0 20-18M139 92V70" fill="none" stroke="#8a7a4a" stroke-width="5" stroke-linecap="round"/><g fill="#f2b134"><circle cx="89" cy="46" r="6"/><circle cx="120" cy="34" r="6"/><circle cx="139" cy="66" r="5"/></g><path d="M100 62l4 9 10 2-7 7 2 10-9-5-9 5 2-10-7-7 10-2z" fill="#fde3a7"/>`),
  },
  {
    id: 'gallery-frame', label: 'Gallery frame',
    svg: svg(`<rect x="40" y="46" width="120" height="112" rx="4" fill="#c9a24a"/><rect x="52" y="58" width="96" height="88" fill="#f4efe4"/><path d="M52 146 84 106l24 26 20-22 20 36z" fill="#4b6b7a"/><circle cx="118" cy="82" r="10" fill="#c9a24a"/><rect x="40" y="168" width="120" height="10" rx="3" fill="#a8853a"/>`),
  },
];

export interface ExpandedTemplate3 {
  id: string; title: string; subtitle: string; cta: string; event: string;
  kind: 'Poster' | 'Social' | 'Invitation' | 'Flyer' | 'Banner' | 'Card' | 'Story' | 'Menu' | 'Ticket';
  motif: string; background: string; ink: string; accent: string;
  layout: 'arch' | 'split' | 'frame' | 'editorial' | 'badge' | 'story' | 'pattern';
  headlineFont?: string; bodyFont?: string;
}

export const EXPANDED_TEMPLATES_3: ExpandedTemplate3[] = [
  { id: 'diwali-lamp-night', title: 'A Thousand Lamps', subtitle: 'Rangoli at dusk, sweets after seven', cta: 'ADD CELEBRATION DETAILS', event: 'DIWALI NIGHT', kind: 'Poster', motif: 'diwali-clay-lamp', background: '#1c1130', ink: '#fdf1dd', accent: '#f2a03a', layout: 'badge', headlineFont: 'Fraunces', bodyFont: 'Figtree' },
  { id: 'eid-lantern-supper', title: 'Supper After Sunset', subtitle: 'A long table, dates and mint tea', cta: 'RESERVE A PLACE', event: 'EID GATHERING', kind: 'Invitation', motif: 'eid-crescent-lantern', background: '#0f2430', ink: '#f6ecd9', accent: '#e8c873', layout: 'frame', headlineFont: 'Cormorant Garamond', bodyFont: 'Onest' },
  { id: 'holi-colour-run', title: 'Colour Runs All Day', subtitle: 'Powder, music and street food from noon', cta: 'GET FESTIVAL PASSES', event: 'HOLI FESTIVAL', kind: 'Social', motif: 'holi-powder-bowl', background: '#fdf3ec', ink: '#2a2140', accent: '#e3572b', layout: 'story', headlineFont: 'Bebas Neue', bodyFont: 'Figtree' },
  { id: 'bonfire-night-social', title: 'Bonfire Night', subtitle: 'Fireworks at eight, cocoa all evening', cta: 'ADD EVENT DETAILS', event: 'NOVEMBER FIFTH', kind: 'Banner', motif: 'bonfire-night-flame', background: '#171a22', ink: '#f7efe2', accent: '#f2a03a', layout: 'editorial', headlineFont: 'Unbounded', bodyFont: 'Instrument Sans' },
  { id: 'remembrance-sunday', title: 'We Will Remember', subtitle: 'Service at eleven, wreaths at the memorial', cta: 'ADD SERVICE TIMES', event: 'REMEMBRANCE SUNDAY', kind: 'Poster', motif: 'poppy-remembrance', background: '#f4f1ea', ink: '#22201b', accent: '#c0303a', layout: 'split', headlineFont: 'Newsreader', bodyFont: 'Public Sans' },
  { id: 'harvest-table-supper', title: 'The Harvest Table', subtitle: 'Orchard cider, roast roots, shared plates', cta: 'BRING A DISH', event: 'HARVEST SUPPER', kind: 'Menu', motif: 'autumn-leaf-wreath', background: '#fbf2e2', ink: '#33230f', accent: '#a8452a', layout: 'arch', headlineFont: 'Spectral', bodyFont: 'Karla' },
  { id: 'winter-mitten-market', title: 'Mittens & Mulled Wine', subtitle: 'Sixty makers under one warm roof', cta: 'SEE OPENING TIMES', event: 'WINTER MARKET', kind: 'Flyer', motif: 'winter-mitten', background: '#f7f3ec', ink: '#2a2320', accent: '#c0303a', layout: 'pattern', headlineFont: 'Gelasio', bodyFont: 'Commissioner' },
  { id: 'coffee-cup-morning', title: 'Slow Morning Club', subtitle: 'Single origin, poured by hand, from seven', cta: 'SEE THE MENU', event: 'COFFEE WEEK', kind: 'Card', motif: 'coffee-cup-steam', background: '#fdf6ef', ink: '#33241c', accent: '#8a5a3a', layout: 'badge', headlineFont: 'Fraunces', bodyFont: 'Rethink Sans' },
  { id: 'book-week-stack', title: 'Book Week', subtitle: 'Readings, signings and a second hand stall', cta: 'ADD EVENT DETAILS', event: 'BOOK WEEK', kind: 'Poster', motif: 'book-stack', background: '#1f2430', ink: '#f4efe4', accent: '#e0a03a', layout: 'editorial', headlineFont: 'Prata', bodyFont: 'Albert Sans' },
  { id: 'festival-ticket-gig', title: 'One Night, Three Stages', subtitle: 'Gates at six, last set at midnight', cta: 'GET TICKETS', event: 'LIVE MUSIC', kind: 'Ticket', motif: 'concert-ticket-stub', background: '#161a1f', ink: '#fdf3dc', accent: '#f2b134', layout: 'story', headlineFont: 'Passion One', bodyFont: 'Manrope' },
  { id: 'lny-firecracker-market', title: 'Firecracker Market', subtitle: 'Red envelopes, tea stalls, blossom walks', cta: 'ADD MARKET DETAILS', event: 'LUNAR NEW YEAR', kind: 'Social', motif: 'lny-firecracker', background: '#7a1220', ink: '#ffeccd', accent: '#f2c94c', layout: 'split', headlineFont: 'Yeseva One', bodyFont: 'Spline Sans' },
  { id: 'gallery-frame-opening', title: 'Opening Night', subtitle: 'Twelve new works, artist talk at eight', cta: 'ADD GALLERY DETAILS', event: 'GALLERY OPENING', kind: 'Invitation', motif: 'gallery-frame', background: '#f6f3ec', ink: '#1d1c18', accent: '#8a6a2f', layout: 'frame', headlineFont: 'Instrument Serif', bodyFont: 'Figtree' },
];
