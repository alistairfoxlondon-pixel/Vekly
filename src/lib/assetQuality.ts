import type { HolidayTemplate } from './holiday';

export type ReviewStatus = 'pending-human-review';
export interface AssetProvenance {
  assetId: string;
  name: string;
  description: string;
  category: string;
  subcategory: string;
  region: string;
  keywords: string[];
  style: string;
  intendedUse: string[];
  sourceFile: string;
  sourceMethod: string;
  createdAt: string;
  originalityReview: ReviewStatus;
  license: string;
  commercialUse: 'not-cleared';
  sourceFormat: 'SVG';
  editable: 'separate SVG objects; group can be ungrouped in Vekly';
}

const taxonomy: Record<string, { category: string; subcategory: string; region: string; keywords: string[]; use: string[] }> = {
  'harvest-lantern': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['pumpkin', 'autumn', 'jack-o-lantern', 'harvest'], use: ['poster', 'invitation', 'sticker'] },
  'moon-bat': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['moon', 'bat', 'night', 'spooky'], use: ['poster', 'social post', 'sticker'] },
  potion: { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['potion', 'apothecary', 'witch', 'bottle'], use: ['poster', 'packaging', 'sticker'] },
  'winter-bauble': { category: 'Christmas and winter', subcategory: 'Ornament', region: 'International', keywords: ['ornament', 'bauble', 'winter', 'star'], use: ['greeting card', 'packaging', 'social post'] },
  'diwali-diya': { category: 'Diwali', subcategory: 'Festival illustration', region: 'South Asia', keywords: ['diya', 'lamp', 'light', 'celebration'], use: ['greeting card', 'poster', 'social post'] },
  maple: { category: 'Canada Day', subcategory: 'Regional symbol', region: 'Canada', keywords: ['maple leaf', 'Canada', 'leaf'], use: ['poster', 'social post', 'badge'] },
  'new-year': { category: 'New Year', subcategory: 'Celebration', region: 'International', keywords: ['fireworks', 'celebration', 'new year'], use: ['banner', 'social post', 'greeting card'] },
  'spring-lantern': { category: 'Lunar New Year', subcategory: 'Festival illustration', region: 'East Asia', keywords: ['lantern', 'lunar new year', 'spring'], use: ['greeting card', 'poster', 'social post'] },
  'haunted-house': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['haunted house', 'house', 'night'], use: ['poster', 'invitation', 'sticker'] },
  'ghost-lantern': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['ghost', 'lantern', 'halloween'], use: ['poster', 'invitation', 'sticker'] },
  'witch-candle': { category: 'Halloween', subcategory: 'Seasonal illustration', region: 'International', keywords: ['candle', 'witch', 'stars'], use: ['poster', 'invitation', 'sticker'] },
  'web-medallion': { category: 'Halloween', subcategory: 'Decorative element', region: 'International', keywords: ['spider web', 'medallion', 'frame'], use: ['border', 'badge', 'sticker'] },
  'evergreen-wreath': { category: 'Christmas and winter', subcategory: 'Seasonal decoration', region: 'International', keywords: ['evergreen', 'wreath', 'winter'], use: ['greeting card', 'packaging', 'poster'] },
  'graduation-cap': { category: 'Graduation', subcategory: 'Celebration illustration', region: 'International', keywords: ['graduation', 'cap', 'education'], use: ['invitation', 'announcement', 'social post'] },
  'earth-globe': { category: 'Earth Day', subcategory: 'Environmental illustration', region: 'International', keywords: ['earth', 'globe', 'leaf', 'environment'], use: ['campaign poster', 'social post', 'web graphic'] },
  'birthday-cake': { category: 'Birthday', subcategory: 'Celebration illustration', region: 'International', keywords: ['birthday', 'cake', 'candles'], use: ['greeting card', 'invitation', 'sticker'] },
  'valentine-rose': { category: "Valentine's Day", subcategory: 'Floral illustration', region: 'International', keywords: ['valentine', 'rose', 'flower'], use: ['greeting card', 'invitation', 'social post'] },
  'pride-rainbow': { category: 'Pride', subcategory: 'Celebration graphic', region: 'International', keywords: ['pride', 'rainbow', 'community'], use: ['event poster', 'banner', 'social post'] },
  'sale-tag': { category: 'Retail promotion', subcategory: 'Price graphic', region: 'Commercial', keywords: ['sale', 'price tag', 'retail', 'discount'], use: ['promotion', 'price label', 'banner'] },
  'diwali-rangoli': { category: 'Diwali', subcategory: 'Mandala ornament', region: 'South Asia', keywords: ['rangoli', 'mandala', 'diwali', 'floor art'], use: ['poster', 'greeting card', 'social post'] },
  'diwali-marigold': { category: 'Diwali', subcategory: 'Floral garland', region: 'South Asia', keywords: ['marigold', 'garland', 'diwali', 'flower'], use: ['greeting card', 'packaging', 'social post'] },
  'eid-lantern': { category: 'Eid', subcategory: 'Lantern', region: 'Middle East and North Africa', keywords: ['fanous', 'lantern', 'eid', 'ramadan'], use: ['greeting card', 'poster', 'social post'] },
  'eid-moon': { category: 'Eid', subcategory: 'Symbol', region: 'Middle East and North Africa', keywords: ['crescent', 'moon', 'mosque', 'eid', 'ramadan'], use: ['greeting card', 'poster', 'banner'] },
  'lny-blossom': { category: 'Lunar New Year', subcategory: 'Botanical illustration', region: 'East Asia', keywords: ['plum blossom', 'branch', 'spring', 'lunar new year'], use: ['greeting card', 'poster', 'social post'] },
  'lny-envelope': { category: 'Lunar New Year', subcategory: 'Red envelope', region: 'East Asia', keywords: ['hongbao', 'envelope', 'coin', 'lunar new year'], use: ['greeting card', 'promotion', 'social post'] },
  'cny-firecracker': { category: 'Lunar New Year', subcategory: 'Celebration illustration', region: 'East Asia', keywords: ['firecracker', 'new year', 'celebration', 'spring festival'], use: ['poster', 'social post', 'sticker'] },
  'hanukkah-menorah': { category: 'Hanukkah', subcategory: 'Ceremonial object', region: 'International', keywords: ['menorah', 'hanukkah', 'candles', 'hanukkiah'], use: ['greeting card', 'poster', 'social post'] },
  'kwanzaa-kinara': { category: 'Kwanzaa', subcategory: 'Ceremonial object', region: 'North America', keywords: ['kinara', 'kwanzaa', 'candles', 'principles'], use: ['greeting card', 'poster', 'social post'] },
  'dayofthedead-skull': { category: 'Day of the Dead', subcategory: 'Folk art', region: 'Mexico', keywords: ['sugar skull', 'calavera', 'dia de muertos', 'marigold'], use: ['poster', 'invitation', 'social post'] },
  'thanksgiving-cornucopia': { category: 'Thanksgiving', subcategory: 'Harvest illustration', region: 'North America', keywords: ['cornucopia', 'harvest', 'thanksgiving', 'basket'], use: ['greeting card', 'poster', 'menu'] },
  'thanksgiving-turkey': { category: 'Thanksgiving', subcategory: 'Seasonal illustration', region: 'North America', keywords: ['turkey', 'thanksgiving', 'autumn'], use: ['greeting card', 'poster', 'social post'] },
  'holi-splash': { category: 'Holi', subcategory: 'Festival illustration', region: 'South Asia', keywords: ['holi', 'colour', 'powder', 'festival', 'spring'], use: ['poster', 'social post', 'banner'] },
  'easter-egg': { category: 'Easter', subcategory: 'Seasonal decoration', region: 'International', keywords: ['easter egg', 'egg', 'stripes', 'spring'], use: ['greeting card', 'invitation', 'social post'] },
  'easter-bunny': { category: 'Easter', subcategory: 'Character illustration', region: 'International', keywords: ['bunny', 'rabbit', 'easter', 'spring'], use: ['greeting card', 'invitation', 'sticker'] },
  'mothers-bouquet': { category: 'Mother’s Day', subcategory: 'Floral illustration', region: 'International', keywords: ['bouquet', 'flowers', 'mothers day', 'gift'], use: ['greeting card', 'poster', 'social post'] },
  'fathers-tie': { category: 'Father’s Day', subcategory: 'Apparel illustration', region: 'International', keywords: ['necktie', 'tie', 'fathers day', 'gift'], use: ['greeting card', 'poster', 'social post'] },
  'wedding-arch': { category: 'Wedding', subcategory: 'Ceremony decor', region: 'International', keywords: ['wedding arch', 'floral arch', 'ceremony', 'wedding'], use: ['invitation', 'poster', 'menu'] },
  'birthday-balloons': { category: 'Birthday', subcategory: 'Party decoration', region: 'International', keywords: ['balloons', 'birthday', 'party', 'celebration'], use: ['greeting card', 'invitation', 'social post'] },
  'babyshower-onesie': { category: 'Baby shower', subcategory: 'Baby goods', region: 'International', keywords: ['onesie', 'baby', 'baby shower', 'newborn'], use: ['invitation', 'greeting card', 'social post'] },
  'housewarming-key': { category: 'Housewarming', subcategory: 'Symbol', region: 'International', keywords: ['key', 'house', 'home', 'housewarming', 'new home'], use: ['invitation', 'poster', 'social post'] },
  'graduation-scroll': { category: 'Graduation', subcategory: 'Achievement illustration', region: 'International', keywords: ['diploma', 'scroll', 'ribbon', 'graduation'], use: ['invitation', 'announcement', 'social post'] },
  'blackfriday-tag': { category: 'Retail promotion', subcategory: 'Price graphic', region: 'Commercial', keywords: ['black friday', 'price tag', 'sale', 'discount'], use: ['promotion', 'price label', 'banner'] },
  'sale-burst': { category: 'Retail promotion', subcategory: 'Badge', region: 'Commercial', keywords: ['sale', 'starburst', 'badge', 'discount'], use: ['promotion', 'social post', 'banner'] },
  'backtoschool-pack': { category: 'Back to school', subcategory: 'School supply', region: 'International', keywords: ['backpack', 'back to school', 'school', 'stationery'], use: ['poster', 'social post', 'flyer'] },
  'ribbon-awareness': { category: 'Awareness campaign', subcategory: 'Symbol', region: 'International', keywords: ['awareness ribbon', 'ribbon', 'cause', 'support'], use: ['poster', 'campaign graphic', 'social post'] },
  'film-festival-laurel': { category: 'Film festival', subcategory: 'Award emblem', region: 'International', keywords: ['laurel', 'award', 'film festival', 'winner'], use: ['poster', 'certificate', 'social post'] },
  'grand-opening': { category: 'Grand opening', subcategory: 'Retail event', region: 'Commercial', keywords: ['ribbon cutting', 'grand opening', 'store', 'launch'], use: ['invitation', 'poster', 'banner'] },
  'oktoberfest-pretzel': { category: 'Oktoberfest', subcategory: 'Food illustration', region: 'Germany', keywords: ['pretzel', 'oktoberfest', 'beer', 'bakery'], use: ['menu', 'poster', 'social post'] },
  'oktoberfest-mug': { category: 'Oktoberfest', subcategory: 'Food illustration', region: 'Germany', keywords: ['beer stein', 'mug', 'oktoberfest', 'toast'], use: ['menu', 'poster', 'social post'] },
  'carnival-mask': { category: 'Carnival', subcategory: 'Costume illustration', region: 'International', keywords: ['carnival', 'mask', 'feathers', 'mardi gras'], use: ['poster', 'invitation', 'social post'] },
  'cider-mug': { category: 'Autumn', subcategory: 'Seasonal drink', region: 'International', keywords: ['cider', 'mug', 'cinnamon', 'autumn'], use: ['menu', 'poster', 'social post'] },
  'snow-globe': { category: 'Winter', subcategory: 'Seasonal decoration', region: 'International', keywords: ['snow globe', 'winter', 'snow', 'gift'], use: ['greeting card', 'poster', 'social post'] },
  'christmas-star': { category: 'Christmas', subcategory: 'Ornament', region: 'International', keywords: ['christmas star', 'star', 'holiday', 'ornament'], use: ['greeting card', 'poster', 'packaging'] },
  'gingerbread': { category: 'Christmas', subcategory: 'Food illustration', region: 'International', keywords: ['gingerbread', 'cookie', 'christmas', 'bakery'], use: ['menu', 'greeting card', 'social post'] },
  'poinsettia': { category: 'Christmas', subcategory: 'Floral illustration', region: 'International', keywords: ['poinsettia', 'flower', 'christmas', 'winter'], use: ['greeting card', 'poster', 'packaging'] },
  'valentine-letter': { category: 'Valentine’s Day', subcategory: 'Stationery illustration', region: 'International', keywords: ['love letter', 'envelope', 'heart', 'valentine'], use: ['greeting card', 'invitation', 'social post'] },
  'newyear-champagne': { category: 'New Year', subcategory: 'Celebration illustration', region: 'International', keywords: ['champagne', 'toast', 'new year', 'glasses'], use: ['poster', 'invitation', 'social post'] },
  'memorial-poppy': { category: 'Remembrance', subcategory: 'Commemoration', region: 'International', keywords: ['poppy', 'remembrance', 'memorial', 'veteran'], use: ['poster', 'social post', 'badge'] },
  'pride-flags': { category: 'Pride', subcategory: 'Celebration graphic', region: 'International', keywords: ['pride', 'flag', 'progress', 'community'], use: ['poster', 'banner', 'social post'] },
  'earth-sprout': { category: 'Earth Day', subcategory: 'Environmental illustration', region: 'International', keywords: ['sprout', 'seedling', 'earth day', 'growth'], use: ['poster', 'campaign graphic', 'social post'] },
  'canada-maple-crest': { category: 'Canada Day', subcategory: 'Regional emblem', region: 'Canada', keywords: ['maple leaf', 'crest', 'canada day'], use: ['poster', 'social post', 'badge'] },
  'summer-sun-badge': { category: 'Summer', subcategory: 'Seasonal badge', region: 'International', keywords: ['sun', 'summer', 'badge', 'sale'], use: ['promotion', 'social post', 'banner'] },
  'chinese-knot': { category: 'Lunar New Year', subcategory: 'Decorative ornament', region: 'East Asia', keywords: ['knot', 'prosperity', 'lunar new year', 'ornament'], use: ['greeting card', 'poster', 'packaging'] },
  'winter-mittens': { category: 'Winter', subcategory: 'Seasonal clothing', region: 'International', keywords: ['mittens', 'winter', 'snow', 'cold'], use: ['greeting card', 'poster', 'social post'] },
  'stpat-shamrock': { category: 'St Patrick’s Day', subcategory: 'Regional symbol', region: 'Ireland', keywords: ['shamrock', 'clover', 'st patricks day', 'ireland'], use: ['poster', 'social post', 'badge'] },
  'fiesta-guitar': { category: 'Cinco de Mayo', subcategory: 'Festival illustration', region: 'Mexico', keywords: ['guitar', 'fiesta', 'mariachi', 'cinco de mayo'], use: ['poster', 'social post', 'banner'] },
  'ramadan-dates': { category: 'Ramadan', subcategory: 'Food illustration', region: 'Middle East and North Africa', keywords: ['dates', 'iftar', 'ramadan', 'bowl'], use: ['menu', 'greeting card', 'social post'] },
  'midautumn-mooncake': { category: 'Mid-Autumn Festival', subcategory: 'Food illustration', region: 'East Asia', keywords: ['mooncake', 'mid-autumn', 'festival', 'pastry'], use: ['menu', 'greeting card', 'poster'] },
  'bastille-rosette': { category: 'Bastille Day', subcategory: 'Civic decoration', region: 'France', keywords: ['rosette', 'tricolour', 'bastille day', 'france'], use: ['poster', 'banner', 'social post'] },
  'cny-dragon': { category: 'Lunar New Year', subcategory: 'Festival illustration', region: 'East Asia', keywords: ['dragon', 'dragon dance', 'lunar new year', 'parade'], use: ['poster', 'banner', 'social post'] },
  'thanksgiving-pie': { category: 'Thanksgiving', subcategory: 'Food illustration', region: 'North America', keywords: ['pie', 'pastry', 'thanksgiving', 'dessert'], use: ['menu', 'greeting card', 'social post'] },
  'hanukkah-dreidel': { category: 'Hanukkah', subcategory: 'Ceremonial object', region: 'International', keywords: ['dreidel', 'hanukkah', 'spinning top'], use: ['greeting card', 'poster', 'social post'] },
  'kwanzaa-corn': { category: 'Kwanzaa', subcategory: 'Harvest symbol', region: 'North America', keywords: ['corn', 'harvest', 'kwanzaa', 'first fruits'], use: ['greeting card', 'poster', 'menu'] },
  'valentine-locket': { category: 'Valentine’s Day', subcategory: 'Jewellery illustration', region: 'International', keywords: ['locket', 'heart', 'pendant', 'valentine'], use: ['greeting card', 'invitation', 'social post'] },
  'easter-basket': { category: 'Easter', subcategory: 'Seasonal decoration', region: 'International', keywords: ['basket', 'easter eggs', 'spring', 'easter'], use: ['greeting card', 'invitation', 'poster'] },
  'spring-chick': { category: 'Easter', subcategory: 'Character illustration', region: 'International', keywords: ['chick', 'eggshell', 'spring', 'easter'], use: ['greeting card', 'social post', 'sticker'] },
  'solstice-candle': { category: 'Winter solstice', subcategory: 'Seasonal illustration', region: 'International', keywords: ['candle', 'solstice', 'winter', 'light'], use: ['greeting card', 'invitation', 'poster'] },
  'beach-umbrella': { category: 'Summer', subcategory: 'Recreation illustration', region: 'International', keywords: ['umbrella', 'beach', 'summer', 'sand'], use: ['poster', 'banner', 'social post'] },
  'apple-basket': { category: 'Autumn harvest', subcategory: 'Food illustration', region: 'International', keywords: ['apples', 'basket', 'orchard', 'harvest'], use: ['menu', 'poster', 'social post'] },
  'school-cup': { category: 'Back to school', subcategory: 'School supply', region: 'International', keywords: ['pencils', 'pencil cup', 'school', 'stationery'], use: ['poster', 'flyer', 'social post'] },
  'retirement-clock': { category: 'Retirement', subcategory: 'Achievement illustration', region: 'International', keywords: ['pocket watch', 'clock', 'retirement', 'time'], use: ['invitation', 'greeting card', 'poster'] },
  'book-launch': { category: 'Book launch', subcategory: 'Literary illustration', region: 'International', keywords: ['book', 'open book', 'launch', 'reading'], use: ['invitation', 'poster', 'social post'] },
  'gallery-easel': { category: 'Gallery opening', subcategory: 'Art illustration', region: 'International', keywords: ['easel', 'canvas', 'gallery', 'exhibition'], use: ['invitation', 'poster', 'social post'] },
  'pet-paw-heart': { category: 'Pet adoption', subcategory: 'Animal welfare', region: 'International', keywords: ['paw', 'heart', 'pet adoption', 'rescue'], use: ['poster', 'social post', 'flyer'] },
  'diwali-clay-lamp': { category: 'Diwali', subcategory: 'Festival illustration', region: 'South Asia', keywords: ['diya', 'clay lamp', 'light', 'diwali'], use: ['greeting card', 'poster', 'social post'] },
  'eid-crescent-lantern': { category: 'Eid', subcategory: 'Festival illustration', region: 'Middle East and beyond', keywords: ['crescent', 'lantern', 'eid', 'ramadan'], use: ['invitation', 'poster', 'social post'] },
  'holi-powder-bowl': { category: 'Holi', subcategory: 'Festival illustration', region: 'South Asia', keywords: ['holi', 'powder', 'colour', 'bowl'], use: ['poster', 'social post', 'flyer'] },
  'bonfire-night-flame': { category: 'Bonfire Night', subcategory: 'Seasonal illustration', region: 'United Kingdom', keywords: ['bonfire', 'flame', 'fireworks', 'autumn'], use: ['poster', 'social post', 'banner'] },
  'poppy-remembrance': { category: 'Remembrance', subcategory: 'Commemorative symbol', region: 'United Kingdom and Commonwealth', keywords: ['poppy', 'remembrance', 'memorial'], use: ['poster', 'programme', 'social post'] },
  'autumn-leaf-wreath': { category: 'Autumn harvest', subcategory: 'Wreath', region: 'International', keywords: ['wreath', 'leaf', 'autumn', 'harvest'], use: ['menu', 'poster', 'packaging'] },
  'winter-mitten': { category: 'Christmas and winter', subcategory: 'Seasonal illustration', region: 'International', keywords: ['mitten', 'snow', 'winter', 'knit'], use: ['greeting card', 'market flyer', 'sticker'] },
  'coffee-cup-steam': { category: 'Coffee shop', subcategory: 'Hospitality illustration', region: 'International', keywords: ['coffee', 'cup', 'steam', 'cafe'], use: ['menu', 'social post', 'card'] },
  'book-stack': { category: 'Books and publishing', subcategory: 'Editorial illustration', region: 'International', keywords: ['book', 'stack', 'reading', 'library'], use: ['poster', 'social post', 'bookmark'] },
  'concert-ticket-stub': { category: 'Live music', subcategory: 'Ticketing illustration', region: 'International', keywords: ['ticket', 'concert', 'gig', 'stub'], use: ['ticket', 'social post', 'poster'] },
  'lny-firecracker': { category: 'Lunar New Year', subcategory: 'Festival illustration', region: 'East Asia', keywords: ['firecracker', 'lunar new year', 'celebration'], use: ['social post', 'poster', 'market flyer'] },
  'gallery-frame': { category: 'Galleries and museums', subcategory: 'Editorial illustration', region: 'International', keywords: ['frame', 'gallery', 'art', 'exhibition'], use: ['invitation', 'poster', 'programme'] },
  'harvest-wheat': { category: 'Autumn harvest', subcategory: 'Seasonal illustration', region: 'International', keywords: ['wheat', 'harvest', 'autumn', 'grain'], use: ['greeting card', 'poster', 'packaging'] },
};

export function buildHolidayAssetRegistry(elements: readonly { id: string; label: string }[]): AssetProvenance[] {
  return elements.map((element) => {
    const details = taxonomy[element.id] ?? { category: 'Seasonal', subcategory: 'Illustration', region: 'Unspecified', keywords: [], use: ['decorative graphic'] };
    return {
      assetId: `VEK-HOL-${element.id.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`,
      name: element.label,
      description: `Independently authored vector artwork: ${element.label}.`,
      category: details.category,
      subcategory: details.subcategory,
      region: details.region,
      keywords: [...new Set([element.label.toLowerCase(), ...details.keywords])],
      style: 'Hand-authored flat vector illustration',
      intendedUse: details.use,
      sourceFile: 'src/lib/holiday.ts',
      sourceMethod: 'Original SVG geometry authored in this repository; no external artwork sources recorded.',
      createdAt: 'Not recorded',
      originalityReview: 'pending-human-review',
      license: 'Project licensing is not established; no license is granted by this metadata record.',
      commercialUse: 'not-cleared',
      sourceFormat: 'SVG',
      editable: 'separate SVG objects; group can be ungrouped in Vekly',
    };
  });
}

function normalizedTree(node: Element, ignorePaint = false): string {
  const attrs = [...node.attributes]
    .filter((a) => a.name !== 'xmlns' && !(ignorePaint && ['fill', 'stroke', 'style', 'opacity'].includes(a.name)))
    .map((a) => [a.name, a.value] as const)
    .sort(([a], [b]) => a.localeCompare(b));
  const attributes = attrs.map(([name, value]) => `${name}=${JSON.stringify(value)}`).join('|');
  const children = [...node.children].map((child) => normalizedTree(child, ignorePaint)).join('');
  const text = [...node.childNodes].filter((child) => child.nodeType === 3).map((child) => child.textContent?.trim() || '').join('');
  return `<${node.localName}|${attributes}>${text}${children}</${node.localName}>`;
}

export interface AssetInspection {
  assetId: string;
  technicalStatus: 'pass' | 'reject';
  reasons: string[];
  originalityStatus: 'unique-in-library' | 'duplicate' | 'near-duplicate' | 'not-checked';
  publishable: false;
  note: string;
}

/** Technical gate only. A pass is not visual, originality, cultural, or legal approval. */
export function inspectHolidayLibrary(
  elements: readonly { id: string; label: string; svg: string }[],
  parser: (source: string) => Document = (source) => new DOMParser().parseFromString(source, 'image/svg+xml'),
): AssetInspection[] {
  const manifest = buildHolidayAssetRegistry(elements);
  const exact = new Map<string, number>();
  const geometry = new Map<string, number>();
  const results: AssetInspection[] = [];

  elements.forEach((asset, index) => {
    const reasons: string[] = [];
    let exactKey = '';
    let geometryKey = '';
    try {
      const doc = parser(asset.svg);
      const root = doc.documentElement;
      if (doc.querySelector('parsererror') || root?.localName !== 'svg') reasons.push('Malformed SVG document');
      if (root?.namespaceURI !== 'http://www.w3.org/2000/svg') reasons.push('Missing SVG namespace');
      const box = (root?.getAttribute('viewBox') || '').trim().split(/[ ,]+/).map(Number);
      if (box.length !== 4 || !box.every(Number.isFinite) || box[2] <= 0 || box[3] <= 0) reasons.push('Invalid or missing viewBox');
      if (!root?.querySelector('path,rect,circle,ellipse,line,polyline,polygon')) reasons.push('No supported vector geometry');
      if (root?.querySelector('script,foreignObject,iframe,object,embed')) reasons.push('Active or embedded non-vector content');
      for (const el of [...(root?.querySelectorAll('*') || [])]) {
        if ([...el.attributes].some((attr) => attr.name.toLowerCase().startsWith('on'))) reasons.push('Event-handler attribute found');
        for (const attr of ['href', 'xlink:href']) {
          const ref = el.getAttribute(attr);
          if (ref && !ref.startsWith('#') && !ref.startsWith('data:image/')) reasons.push('External resource reference found');
        }
      }
      if (root) {
        exactKey = normalizedTree(root);
        geometryKey = normalizedTree(root, true);
      }
    } catch {
      reasons.push('SVG inspection failed');
    }

    let originalityStatus: AssetInspection['originalityStatus'] = 'unique-in-library';
    if (exactKey && exact.has(exactKey)) originalityStatus = 'duplicate';
    else if (geometryKey && geometry.has(geometryKey)) originalityStatus = 'near-duplicate';
    else if (!exactKey || !geometryKey) originalityStatus = 'not-checked';
    if (exactKey) exact.set(exactKey, (exact.get(exactKey) ?? 0) + 1);
    if (geometryKey) geometry.set(geometryKey, (geometry.get(geometryKey) ?? 0) + 1);
    if (originalityStatus === 'duplicate') reasons.push('Exact structural duplicate detected within this batch');
    if (originalityStatus === 'near-duplicate') reasons.push('Same SVG geometry with paint-only differences detected within this batch');

    results.push({
      assetId: manifest[index].assetId,
      technicalStatus: reasons.length ? 'reject' : 'pass',
      reasons,
      originalityStatus,
      publishable: false,
      note: 'Human visual, cultural-context, originality, and licensing approval is still required.',
    });
  });
  return results;
}

export function buildHolidayTemplateRegistry(templates: readonly HolidayTemplate[]) {
  return templates.map((template) => ({
    assetId: `VEK-TPL-${template.id.toUpperCase().replace(/[^A-Z0-9]+/g, '-')}`,
    name: template.title,
    description: template.subtitle,
    category: template.event,
    subcategory: template.kind,
    keywords: [template.event.toLowerCase(), template.kind.toLowerCase(), template.title.toLowerCase()],
    style: 'Hand-composed editable template',
    intendedUse: [template.kind.toLowerCase(), 'editable event design'],
    sourceFile: 'src/lib/holiday.ts and src/App.tsx template renderer',
    sourceMethod: 'Original composition and editable text/shapes; template uses vector source components.',
    createdAt: 'Not recorded',
    originalityReview: 'pending-human-review' as const,
    license: 'Project licensing is not established; no license is granted by this metadata record.',
    commercialUse: 'not-cleared' as const,
  }));
}

export function inspectHolidayTemplates(templates: readonly HolidayTemplate[]) {
  const ids = new Set<string>();
  return templates.map((template) => {
    const reasons: string[] = [];
    if (!template.id || ids.has(template.id)) reasons.push('Missing or duplicate template ID');
    ids.add(template.id);
    if (!template.title.trim() || !template.subtitle.trim() || !template.cta.trim()) reasons.push('Missing editable text content');
    if (!/^#[0-9a-f]{6}$/i.test(template.background) || !/^#[0-9a-f]{6}$/i.test(template.ink) || !/^#[0-9a-f]{6}$/i.test(template.accent)) reasons.push('Invalid palette color');
    return { templateId: template.id, technicalStatus: reasons.length ? 'reject' as const : 'pass' as const, reasons, publishable: false as const, note: 'Layout and cultural-context approval require human review.' };
  });
}
