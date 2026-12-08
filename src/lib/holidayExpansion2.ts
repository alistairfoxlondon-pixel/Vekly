/**
 * Expansion pack 2: a second wave of original motifs and curated templates.
 *
 * Same rules as pack 1 — geometry authored here on a 200 × 200 canvas, flat
 * two-tone style, no traced or reproduced artwork, and no template that reuses
 * another template's palette, copy and layout combination.
 */
const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${body}</svg>`;
const leaf = (x: number, y: number, rot: number, fill: string, s = 1) =>
  `<path d="M0 0C14 -6 26 -2 32 10 20 20 6 18 0 0z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"/>`;

export const EXPANDED_ELEMENTS_2 = [
  {
    id: 'stpat-shamrock', label: 'St Patrick shamrock',
    svg: svg(`<path d="M96 108h8v58h-8z" fill="#3d6b34"/><g fill="#4f8a3c"><path d="M100 104c-4-24-24-34-38-24s-6 32 12 36c8 2 18 0 26-12z"/><path d="M100 104c4-24 24-34 38-24s6 32-12 36c-8 2-18 0-26-12z"/><path d="M100 62c-16-16-14-38 2-44 16 6 18 28 2 44z" fill="#5ba045"/></g><circle cx="100" cy="104" r="7" fill="#36602c"/>`),
  },
  {
    id: 'fiesta-guitar', label: 'Fiesta guitar',
    svg: svg(`<g transform="rotate(-14 100 100)"><rect x="93" y="18" width="14" height="58" rx="4" fill="#8c4a24"/><path d="M86 40h28v10H86zM90 24h20v8H90z" fill="#d8a44a"/><ellipse cx="100" cy="132" rx="42" ry="46" fill="#c8632c"/><ellipse cx="100" cy="104" rx="30" ry="28" fill="#d97a3a"/><circle cx="100" cy="118" r="13" fill="#43231a"/><path d="M86 96h28M84 88h32M88 80h24" stroke="#f6e3c4" stroke-width="3"/></g>`),
  },
  {
    id: 'ramadan-dates', label: 'Ramadan dates bowl',
    svg: svg(`<path d="M52 116h96l-10 40a12 12 0 0 1-12 10H74a12 12 0 0 1-12-10z" fill="#3f5d6b"/><path d="M52 116h96v10H52z" fill="#5b7f8d"/><g fill="#8a5a2b"><ellipse cx="78" cy="102" rx="16" ry="12" transform="rotate(-18 78 102)"/><ellipse cx="104" cy="96" rx="16" ry="12"/><ellipse cx="128" cy="104" rx="16" ry="12" transform="rotate(18 128 104)"/></g><g fill="#5d3a18"><ellipse cx="78" cy="100" rx="7" ry="4" transform="rotate(-18 78 100)"/><ellipse cx="104" cy="94" rx="7" ry="4"/><ellipse cx="128" cy="102" rx="7" ry="4" transform="rotate(18 128 102)"/></g><path d="M146 40a34 34 0 1 0 12 48 40 40 0 0 1-12-48z" fill="#d8b45c"/>`),
  },
  {
    id: 'midautumn-mooncake', label: 'Mid-autumn mooncake',
    svg: svg(`<circle cx="100" cy="100" r="66" fill="#c98b3f"/><circle cx="100" cy="100" r="54" fill="#e3ad63"/><g fill="#a86a2a">${Array.from({ length: 12 }, (_, i) => `<circle cx="${100 + 42 * Math.cos((i * Math.PI) / 6)}" cy="${100 + 42 * Math.sin((i * Math.PI) / 6)}" r="7"/>`).join('')}</g><g fill="none" stroke="#a86a2a" stroke-width="4">${Array.from({ length: 4 }, (_, i) => `<path d="M100 66c14 12 14 56 0 68-14-12-14-56 0-68z" transform="rotate(${i * 90} 100 100)"/>`).join('')}</g><circle cx="100" cy="100" r="9" fill="#8a531f"/>`),
  },
  {
    id: 'bastille-rosette', label: 'Bastille tricolour rosette',
    svg: svg(`${Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      const spread = 0.15;
      const cx = 100; const cy = 92;
      const p = (ang: number, r: number) => `${(cx + Math.cos(ang) * r).toFixed(1)} ${(cy + Math.sin(ang) * r).toFixed(1)}`;
      const fill = i % 3 === 0 ? '#2c3c63' : i % 3 === 1 ? '#f2f0ea' : '#c0303a';
      return `<path d="M${p(a - spread, 38)}L${p(a, 52)}L${p(a + spread, 38)}z" fill="${fill}"/>`;
    }).join('')}<circle cx="100" cy="92" r="38" fill="#2c3c63"/><circle cx="100" cy="92" r="30" fill="#f2f0ea"/><circle cx="100" cy="92" r="20" fill="#c0303a"/><circle cx="100" cy="92" r="8" fill="#f2f0ea"/><path d="M84 126l-10 48 20-12 10 14 4-50z" fill="#2c3c63"/><path d="M112 126l14 46-18-10-10 12-2-48z" fill="#c0303a"/>`),
  },
  {
    id: 'lny-gold-ingot', label: 'Lunar New Year gold ingot',
    svg: svg(`<path d="M28 134c0-12 8-20 18-25l32-14h44l32 14c10 5 18 13 18 25 0 14-10 22-24 22H52c-14 0-24-8-24-22z" fill="#d99a33"/><path d="M62 118c11-8 24-12 38-12s27 4 38 12c-11 8-24 12-38 12s-27-4-38-12z" fill="#f2c862"/><path d="M100 82c13 0 22 9 22 20s-9 18-22 18-22-7-22-18 9-20 22-20z" fill="#f2c862"/><path d="M100 96c6 0 10 4 10 9s-4 8-10 8-10-3-10-8 4-9 10-9z" fill="#d99a33"/><path d="M28 134h144" stroke="#b8802a" stroke-width="3" opacity=".5"/>`),
  },
  {
    id: 'thanksgiving-pie', label: 'Thanksgiving pie',
    svg: svg(`<ellipse cx="100" cy="146" rx="70" ry="20" fill="#c8873c"/><path d="M32 140c0-34 30-58 68-58s68 24 68 58z" fill="#e0a34e"/><path d="M44 132c0-26 24-44 56-44s56 18 56 44z" fill="#b06a2a"/><g stroke="#e8b063" stroke-width="5" stroke-linecap="round"><path d="M56 128 96 96M144 128 104 96M100 130V92M76 130 62 104M124 130 138 104"/></g><path d="M32 140h136" stroke="#8a531f" stroke-width="4" stroke-linecap="round"/>`),
  },
  {
    id: 'hanukkah-dreidel', label: 'Hanukkah dreidel',
    svg: svg(`<rect x="94" y="18" width="12" height="34" rx="3" fill="#8a6a33"/><rect x="86" y="24" width="28" height="10" rx="4" fill="#8a6a33"/><path d="M62 52h76l-38 74z" fill="#33518c" transform="translate(0 8)"/><path d="M62 60h76l-38 74z" fill="#4468a8"/><path d="M100 134l-12 18h24z" fill="#c9b076"/><g fill="#f4efdf"><circle cx="100" cy="88" r="6"/><circle cx="88" cy="104" r="5"/><circle cx="112" cy="104" r="5"/></g><path d="M100 66v22M88 96v-14M112 96v-14" stroke="#f4efdf" stroke-width="4" stroke-linecap="round"/>`),
  },
  {
    id: 'kwanzaa-corn', label: 'Kwanzaa corn and harvest',
    svg: svg(`<path d="M100 40c22 0 34 22 34 52s-12 60-34 60-34-30-34-60 12-52 34-52z" fill="#e0a93c"/><g fill="#b8802a">${Array.from({ length: 5 }, (_, r) => Array.from({ length: 4 }, (_, c) => `<circle cx="${86 + c * 10 + (r % 2 ? 5 : 0)}" cy="${62 + r * 16}" r="4"/>`).join('')).join('')}</g><path d="M62 96C40 86 26 66 30 44c22 4 36 22 38 44z" fill="#4f7d3a"/><path d="M138 96c22-10 36-30 32-52-22 4-36 22-38 44z" fill="#4f7d3a"/>`),
  },
  {
    id: 'valentine-locket', label: 'Valentine heart locket',
    svg: svg(`<path d="M100 26v18" stroke="#c9a24a" stroke-width="4"/><circle cx="100" cy="24" r="7" fill="none" stroke="#c9a24a" stroke-width="4"/><path d="M100 168c-46-30-64-52-64-76 0-18 14-30 32-30 14 0 24 8 32 20 8-12 18-20 32-20 18 0 32 12 32 30 0 24-18 46-64 76z" fill="#c02a54"/><path d="M100 152c-30-20-44-36-44-58 0-12 10-20 22-20 10 0 17 6 22 14 5-8 12-14 22-14 12 0 22 8 22 20 0 22-14 38-44 58z" fill="#dd5678"/><circle cx="100" cy="106" r="10" fill="#f7e2c4"/>`),
  },
  {
    id: 'easter-basket', label: 'Easter egg basket',
    svg: svg(`<path d="M52 112c8-40 24-56 48-56s40 16 48 56" fill="none" stroke="#b98a4a" stroke-width="10"/><path d="M42 112h116l-14 52a10 10 0 0 1-10 8H66a10 10 0 0 1-10-8z" fill="#c99a56"/><path d="M42 112h116v12H42z" fill="#a97b3f"/><g><ellipse cx="78" cy="106" rx="16" ry="20" fill="#e8825a"/><ellipse cx="112" cy="102" rx="15" ry="19" fill="#f2c14e"/><ellipse cx="98" cy="90" rx="13" ry="16" fill="#7fb3c4"/></g><g fill="#fdf3e2"><circle cx="72" cy="102" r="3"/><circle cx="84" cy="110" r="3"/><circle cx="106" cy="98" r="3"/><circle cx="116" cy="106" r="3"/></g>`),
  },
  {
    id: 'spring-chick', label: 'Spring chick in shell',
    svg: svg(`<path d="M56 130c8 34 26 50 44 50s36-16 44-50z" fill="#f4efe0"/><g stroke="#e2d9c2" stroke-width="4">${[64, 84, 104, 124].map((x) => `<path d="M${x} 132v44"/>`).join('')}</g><circle cx="100" cy="86" r="40" fill="#f2c14e"/><path d="M72 62c6-14 20-18 28-10" stroke="#e0a93c" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="88" cy="82" r="5" fill="#3a2a14"/><circle cx="112" cy="82" r="5" fill="#3a2a14"/><path d="M92 96h16l-8 12z" fill="#d97a3a"/><path d="M60 130c10-8 22-12 40-12s30 4 40 12" fill="#e8dfc9"/>`),
  },
  {
    id: 'solstice-candle', label: 'Winter solstice candle',
    svg: svg(`<g stroke="#d5a75a" stroke-width="5" stroke-linecap="round">${Array.from({ length: 8 }, (_, i) => `<path d="M100 34V16" transform="rotate(${i * 45} 100 60)"/>`).join('')}</g><circle cx="100" cy="60" r="18" fill="#d5a75a"/><path d="M76 92h48v84H76z" fill="#f2ece0"/><path d="M76 92h48v14H76z" fill="#dcd2bd"/><path d="M100 78c8 8 10 16 0 22-10-6-8-14 0-22z" fill="#e5a23c"/><path d="M100 92v-8" stroke="#8a6a33" stroke-width="3"/>`),
  },
  {
    id: 'beach-umbrella', label: 'Beach umbrella and sand',
    svg: svg(`<path d="M24 118c0-42 34-72 76-72s76 30 76 72z" fill="#e0733c"/><path d="M24 118c0-42 34-72 76-72v72z" fill="#f6f1e6"/><g fill="#e0733c"><path d="M52 118c0-30 12-52 24-58v58z" fill="#f6f1e6"/><path d="M100 60v58h24c0-30-12-52-24-58z"/></g><path d="M96 118h8v62h-8z" fill="#b98a4a"/><path d="M14 186c22-12 40-12 62-4s40 8 62-4 30-8 48 0" fill="none" stroke="#d8c48a" stroke-width="8" stroke-linecap="round"/>`),
  },
  {
    id: 'apple-basket', label: 'Harvest apple basket',
    svg: svg(`<path d="M48 118h104l-10 48a10 10 0 0 1-10 8H68a10 10 0 0 1-10-8z" fill="#a9673a"/><path d="M48 118h104v12H48z" fill="#8a4f2b"/><g><circle cx="76" cy="104" r="24" fill="#c0392b"/><circle cx="118" cy="98" r="26" fill="#d4452f"/><circle cx="150" cy="110" r="20" fill="#a92f22"/></g><g fill="#4f7d3a"><path d="M76 80c2-10 8-14 16-14-2 10-8 14-16 14z"/><path d="M118 72c4-10 10-14 18-12-4 10-10 14-18 12z"/></g><g stroke="#e8c9a0" stroke-width="3" opacity=".7"><path d="M64 112h28M104 108h28M138 116h20"/></g>`),
  },
  {
    id: 'school-cup', label: 'Back to school pencil cup',
    svg: svg(`<path d="M58 104h84v70a10 10 0 0 1-10 10H68a10 10 0 0 1-10-10z" fill="#3f6ab0"/><path d="M58 104h84v12H58z" fill="#2f528c"/><g><rect x="70" y="40" width="14" height="66" rx="3" fill="#e8b23c" transform="rotate(-8 77 73)"/><path d="M70 40l7-16 7 16z" fill="#f2e6c8" transform="rotate(-8 77 73)"/><rect x="94" y="34" width="14" height="72" rx="3" fill="#c0392b"/><rect x="118" y="46" width="12" height="60" rx="3" fill="#4f7d3a"/><rect x="136" y="30" width="16" height="76" rx="2" fill="#f2f0ea"/><path d="M136 30h16v8h-16z" fill="#8e9bb0"/></g>`),
  },
  {
    id: 'retirement-clock', label: 'Retirement pocket watch',
    svg: svg(`<circle cx="100" cy="22" r="8" fill="none" stroke="#c9a24a" stroke-width="6"/><circle cx="100" cy="112" r="62" fill="#c9a24a"/><circle cx="100" cy="112" r="52" fill="#f6f1e4"/><g stroke="#3a2f22" stroke-width="5" stroke-linecap="round"><path d="M100 112V76M100 112l24 18"/></g><circle cx="100" cy="112" r="5" fill="#3a2f22"/><g fill="#8a7a5a">${Array.from({ length: 12 }, (_, i) => `<circle cx="${100 + 42 * Math.cos((i * Math.PI) / 6)}" cy="${112 + 42 * Math.sin((i * Math.PI) / 6)}" r="2.6"/>`).join('')}</g><path d="M62 168c14-8 26-8 38 0s24 8 38 0" fill="none" stroke="#4f7d3a" stroke-width="6" stroke-linecap="round"/>`),
  },
  {
    id: 'book-launch', label: 'Book launch open book',
    svg: svg(`<path d="M100 62c-16-12-38-14-58-8v92c20-6 42-4 58 8z" fill="#f6f1e4"/><path d="M100 62c16-12 38-14 58-8v92c-20-6-42-4-58 8z" fill="#e8dfc9"/><path d="M100 62v92" stroke="#b8a98a" stroke-width="4"/><g stroke="#b8a98a" stroke-width="4" stroke-linecap="round"><path d="M58 78c12-2 24 0 32 4M58 96c12-2 24 0 32 4M58 114c12-2 24 0 32 4M110 82c10-4 22-6 32-4M110 100c10-4 22-6 32-4"/></g><path d="M152 36l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#9b3b2f"/>`),
  },
  {
    id: 'gallery-easel', label: 'Gallery easel and canvas',
    svg: svg(`<rect x="42" y="44" width="116" height="90" fill="#f6f1e4" stroke="#3a3a40" stroke-width="8"/><path d="M52 120l26-38 18 24 16-28 32 42z" fill="#4f7d3a"/><circle cx="128" cy="66" r="10" fill="#d9c9a3"/><path d="M66 134l-16 48M134 134l16 48M100 140v34M74 158h52" stroke="#3a3a40" stroke-width="8" stroke-linecap="round"/>`),
  },
  {
    id: 'pet-paw-heart', label: 'Pet adoption paw and heart',
    svg: svg(`<g fill="#c1653a"><ellipse cx="66" cy="76" rx="16" ry="20" transform="rotate(-20 66 76)"/><ellipse cx="96" cy="60" rx="16" ry="21"/><ellipse cx="128" cy="64" rx="16" ry="21" transform="rotate(12 128 64)"/><ellipse cx="154" cy="86" rx="15" ry="19" transform="rotate(26 154 86)"/></g><path d="M110 96c34 0 52 22 52 42 0 18-16 30-34 22-10-6-14-6-24 0-18 8-36-4-36-22 0-20 18-42 42-42z" fill="#9b4a28"/>`),
  },
];

export interface ExpandedTemplate2 {
  id: string; title: string; subtitle: string; cta: string; event: string;
  kind: 'Poster' | 'Social' | 'Invitation' | 'Flyer' | 'Banner' | 'Card' | 'Story' | 'Menu' | 'Ticket';
  motif: string; background: string; ink: string; accent: string;
  layout: 'arch' | 'split' | 'frame' | 'editorial' | 'badge' | 'story' | 'pattern';
}

export const EXPANDED_TEMPLATES_2: ExpandedTemplate2[] = [
  { id: 'stpat-pub-night', title: 'The Longest Night', subtitle: 'Traditional music, stout on tap, doors at seven', cta: 'ADD SESSION DETAILS', event: 'ST PATRICK\u2019S NIGHT', kind: 'Banner', motif: 'stpat-shamrock', background: '#0f2a1e', ink: '#eaf3e5', accent: '#d8a33f', layout: 'editorial' },
  { id: 'cinco-fiesta', title: 'Fiesta on Fifth', subtitle: 'Mariachi, tacos and a courtyard dance floor', cta: 'GET TICKETS', event: 'CINCO DE MAYO', kind: 'Social', motif: 'fiesta-guitar', background: '#fdf1e3', ink: '#3a1f2a', accent: '#d2412f', layout: 'story' },
  { id: 'ramadan-dates', title: 'Dates at Dusk', subtitle: 'Suhoor plates, mint tea and quiet courtyards', cta: 'RESERVE A TABLE', event: 'RAMADAN NIGHTS', kind: 'Card', motif: 'ramadan-dates', background: '#10202a', ink: '#f2e9d8', accent: '#c9a24a', layout: 'badge' },
  { id: 'midautumn-tea', title: 'Mooncake & Tea', subtitle: 'Five fillings, one lantern walk at nine', cta: 'ADD TASTING TIMES', event: 'MID-AUTUMN', kind: 'Menu', motif: 'midautumn-mooncake', background: '#fbf3e4', ink: '#332118', accent: '#b4552f', layout: 'editorial' },
  { id: 'bastille-street', title: 'Bal Populaire', subtitle: 'Street dancing from dusk on the fourteenth', cta: 'ADD PROGRAMME', event: 'BASTILLE DAY', kind: 'Poster', motif: 'bastille-rosette', background: '#f4f1ec', ink: '#1c2a55', accent: '#c8332f', layout: 'split' },
  { id: 'cny-prosperity-parade', title: 'Prosperity Parade', subtitle: 'Route map, drums and lion dancers at noon', cta: 'SEE THE ROUTE', event: 'LUNAR NEW YEAR', kind: 'Banner', motif: 'lny-gold-ingot', background: '#7a1220', ink: '#ffeccd', accent: '#e8b23c', layout: 'editorial' },
  { id: 'thanksgiving-pie-social', title: 'Pie Social', subtitle: 'Bring a crust, leave with a recipe', cta: 'SAVE A SLICE', event: 'THANKSGIVING WEEK', kind: 'Menu', motif: 'thanksgiving-pie', background: '#fdf3df', ink: '#3a2410', accent: '#9c5a1e', layout: 'editorial' },
  { id: 'hanukkah-dreidel-night', title: 'Spin & Light', subtitle: 'Dreidel rounds, cocoa and candle blessings', cta: 'ADD NIGHT DETAILS', event: 'HANUKKAH', kind: 'Card', motif: 'hanukkah-dreidel', background: '#f7f3e8', ink: '#23201a', accent: '#33518c', layout: 'badge' },
  { id: 'kwanzaa-first-fruits', title: 'First Fruits', subtitle: 'Seven nights, one table, one shared harvest', cta: 'ADD GATHERING INFO', event: 'KWANZAA', kind: 'Invitation', motif: 'kwanzaa-corn', background: '#241a14', ink: '#f4e8d6', accent: '#c9a24a', layout: 'frame' },
  { id: 'valentine-locket-dinner', title: 'Keep It Close', subtitle: 'A four-course dinner for two, candlelit', cta: 'BOOK FOR TWO', event: 'VALENTINE\u2019S DAY', kind: 'Card', motif: 'valentine-locket', background: '#fdeff2', ink: '#3c1b26', accent: '#c02a54', layout: 'story' },
  { id: 'easter-basket-brunch', title: 'Basket Blessing', subtitle: 'Egg hunt at ten, brunch on the terrace', cta: 'RESERVE BRUNCH', event: 'EASTER SUNDAY', kind: 'Flyer', motif: 'easter-basket', background: '#f4f8ee', ink: '#26331f', accent: '#6a9b32', layout: 'split' },
  { id: 'spring-seedling-sunday', title: 'Seedling Sunday', subtitle: 'Heritage seeds, tool sharpening, soil clinic', cta: 'ADD MARKET INFO', event: 'SPRING MARKET', kind: 'Poster', motif: 'spring-chick', background: '#f6f8f0', ink: '#223022', accent: '#4f7d3a', layout: 'editorial' },
  { id: 'solstice-supper', title: 'Longest Night Supper', subtitle: 'Firelit plates, mulled cider, late music', cta: 'ADD SUPPER DETAILS', event: 'WINTER SOLSTICE', kind: 'Invitation', motif: 'solstice-candle', background: '#14202b', ink: '#f2ece0', accent: '#d5a75a', layout: 'frame' },
  { id: 'beach-sunset-party', title: 'Salt & Sunset', subtitle: 'Beach volleyball, tacos and a DJ at six', cta: 'GET DAY PASSES', event: 'SUMMER SERIES', kind: 'Banner', motif: 'beach-umbrella', background: '#fdf4e6', ink: '#12333f', accent: '#e0733c', layout: 'story' },
  { id: 'apple-press-market', title: 'Pressed & Picked', subtitle: 'Cider pressing, orchard tours, pie stall', cta: 'PLAN YOUR VISIT', event: 'HARVEST MARKET', kind: 'Flyer', motif: 'apple-basket', background: '#faf2e2', ink: '#33240f', accent: '#a4402c', layout: 'pattern' },
  { id: 'school-supply-fair', title: 'Ready, Set, September', subtitle: 'Uniforms, stationery and laptop clinics', cta: 'SEE OPENING HOURS', event: 'BACK TO SCHOOL', kind: 'Poster', motif: 'school-cup', background: '#f2f5fb', ink: '#1f2c47', accent: '#3f6ab0', layout: 'split' },
  { id: 'retirement-garden', title: 'Time For The Garden', subtitle: 'Thirty years of service, one long lunch', cta: 'ADD LUNCH DETAILS', event: 'RETIREMENT', kind: 'Invitation', motif: 'retirement-clock', background: '#f6f1e6', ink: '#2b2a22', accent: '#7f6a3f', layout: 'badge' },
  { id: 'book-launch-first', title: 'First Edition', subtitle: 'Reading, signing and a short Q&A', cta: 'ADD EVENT DETAILS', event: 'BOOK LAUNCH', kind: 'Card', motif: 'book-launch', background: '#fbf6ec', ink: '#241f1a', accent: '#9b3b2f', layout: 'editorial' },
  { id: 'gallery-opening-night', title: 'Opening Night', subtitle: 'Twelve new works, artist talk at eight', cta: 'ADD GALLERY DETAILS', event: 'GALLERY OPENING', kind: 'Poster', motif: 'gallery-easel', background: '#17181d', ink: '#f4f1e8', accent: '#d9c9a3', layout: 'frame' },
  { id: 'pet-adoption-day', title: 'A Home For Every Paw', subtitle: 'Meet twelve rescues and their foster families', cta: 'ADD ADOPTION DAY', event: 'PET ADOPTION', kind: 'Social', motif: 'pet-paw-heart', background: '#fdf3ea', ink: '#33231b', accent: '#c1653a', layout: 'story' },
];
