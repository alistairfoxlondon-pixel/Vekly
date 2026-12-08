import type { Mood } from './palettes';

/** Motif ids grouped by the kind of business or occasion they suit. */
const BUCKETS: { tokens: string[]; motifs: string[] }[] = [
  { tokens: ['coffee', 'espresso', 'roaster', 'cafe', 'café', 'tea house', 'teahouse'], motifs: ['coffee', 'teacup', 'kettle', 'croissant', 'cupcake', 'cake'] },
  { tokens: ['bakery', 'bake', 'patisserie', 'pastry', 'cake', 'dessert', 'chocolate', 'donut', 'waffle', 'pancake', 'ice cream', 'popsicle'], motifs: ['cake', 'cupcake', 'croissant', 'donut', 'waffle', 'pancakes', 'icecream', 'popsicle', 'bread', 'pretzel', 'milkshake'] },
  { tokens: ['restaurant', 'dining', 'bistro', 'pizza', 'burger', 'sushi', 'ramen', 'taco', 'food', 'catering', 'cooking', 'chef', 'kitchen', 'vegan', 'menu'], motifs: ['pizza', 'burger', 'sushiroll', 'ramen', 'taco', 'teacup', 'fryingpan', 'whisk', 'spatula', 'ladle', 'grater', 'cuttingboard', 'bento'] },
  { tokens: ['woodwork', 'carpenter', 'joinery', 'cabinetry', 'furniture maker'], motifs: ['hammer', 'saw', 'drill', 'ladder', 'ruler', 'screwdriver', 'pencil'] },
  { tokens: ['painting service', 'painter', 'decorator', 'wall paint', 'renovation'], motifs: ['paintroller', 'paintbrush', 'ladder', 'home', 'squarespiral'] },
  { tokens: ['swim', 'swimming', 'pool', 'aquatics'], motifs: ['wavesun', 'lifebuoy', 'buoy', 'drop', 'fish', 'shell'] },
  { tokens: ['juice', 'smoothie', 'lemonade', 'cider'], motifs: ['watermelon', 'lemon', 'cherries', 'grapes', 'strawberry', 'milkshake'] },
  { tokens: ['yoga', 'pilates', 'meditation', 'mindfulness', 'wellness', 'spa'], motifs: ['lotus', 'flower', 'leaf', 'sun', 'sprig', 'moon', 'candle'] },
  { tokens: ['cooking school', 'culinary', 'cooking class', 'cookery', 'baking class'], motifs: ['whisk', 'fryingpan', 'spatula', 'cuttingboard', 'teapot', 'bread', 'cupcake'] },
  { tokens: ['fitness', 'gym', 'trainer', 'athletic', 'martial', 'swim', 'climb', 'sports', 'boxing'], motifs: ['dumbbell', 'sneaker', 'heart', 'target', 'basketball', 'soccerball', 'tennisracket', 'skateboard', 'medal', 'trophy'] },
  { tokens: ['tech', 'startup', 'software', 'it support', 'web design', 'app', 'data', 'digital', 'cyber', 'coworking', 'innovation'], motifs: ['laptop', 'smartphone', 'keyboard', 'computermouse', 'robot', 'usbdrive', 'battery', 'gear', 'satellite', 'drone'] },
  { tokens: ['beauty', 'salon', 'spa', 'nail', 'barber', 'perfume', 'cosmetic', 'skincare'], motifs: ['mirror', 'handbag', 'highheel', 'necklace', 'ring', 'flower', 'spark', 'drop'] },
  { tokens: ['fashion', 'clothing', 'boutique', 'bridal', 'shoe', 'thrift', 'leather', 'tailor', 'cap', 'shoe store'], motifs: ['sneaker', 'highheel', 'handbag', 'necktie', 'bowtie', 'tophat', 'caphat', 'sunglasses'] },
  { tokens: ['wedding', 'ceremony', 'venue', 'bride', 'engagement', 'anniversary'], motifs: ['weddingrings', 'cake', 'flower', 'rose', 'tulip', 'bell', 'candle', 'wineglass', 'sprig'] },
  { tokens: ['travel', 'tour', 'hotel', 'resort', 'holiday', 'flight', 'camp', 'campground', 'safari'], motifs: ['plane', 'suitcase', 'map', 'palm', 'hotairballoon', 'tent', 'camera', 'compass', 'canoe'] },
  { tokens: ['education', 'school', 'tutor', 'academy', 'course', 'class', 'university', 'graduation', 'art school', 'learning'], motifs: ['book', 'pencil', 'gradcap', 'backpack', 'ruler', 'calculator', 'microscope', 'atom', 'globe'] },
  { tokens: ['real estate', 'property', 'mortgage', 'broker', 'interior', 'home decor', 'furniture', 'decor'], motifs: ['home', 'building', 'floorlamp', 'sofa', 'bookshelf', 'bed', 'plantpot', 'mirror'] },
  { tokens: ['finance', 'bank', 'insurance', 'accounting', 'tax', 'consulting', 'legal', 'law', 'mortgage', 'agency'], motifs: ['chart', 'chart', 'medal', 'shield', 'lock', 'key', 'calculator', 'building'] },
  { tokens: ['health', 'dentist', 'medical', 'clinic', 'pharmacy', 'therapy', 'nutrition', 'wellness', 'hospital'], motifs: ['heart', 'stethoscope', 'pillbottle', 'bandage', 'capsule', 'tooth', 'thermometer', 'medical'] },
  { tokens: ['pet', 'dog', 'cat', 'animal', 'vet', 'zoo', 'aquarium', 'stables', 'farm', 'honey'], motifs: ['paw', 'cat', 'fish', 'rabbit', 'bear', 'koala', 'duck', 'frog', 'turtle', 'duck'] },
  { tokens: ['garden', 'plant', 'florist', 'flower', 'nursery', 'botanical', 'greenhouse', 'terrarium', 'hydroponics', 'bonsai'], motifs: ['plantpot', 'sprig', 'tulip', 'rose', 'sunflower', 'daisy', 'lotus', 'cactus', 'palm', 'monstera', 'fern', 'succulent', 'wateringcan', 'shovel', 'rake', 'wheelbarrow', 'greenhouse', 'bonsai', 'aloeplant', 'mushroom'] },
  { tokens: ['art', 'gallery', 'studio', 'design', 'craft', 'pottery', 'mosaic', 'glass', 'print', 'letterpress', 'calligraphy', 'tattoo', 'weaving', 'woodwork', 'bookbinding'], motifs: ['paintbrush', 'paintroller', 'scissors', 'pencil', 'camera', 'filmstrip', 'mask', 'paintbrush'] },
  { tokens: ['music', 'band', 'dj', 'record', 'concert', 'podcast', 'piano', 'drum', 'festival', 'orchestra'], motifs: ['music', 'drum', 'microphone', 'headphones', 'recordplayer', 'cassette', 'radio', 'speaker', 'piano', 'trumpet', 'harmonica', 'accordion', 'flute'] },
  { tokens: ['sport', 'team', 'league', 'club', 'golf', 'tennis', 'skate', 'climb', 'archery', 'bowling', 'trampoline', 'laser tag'], motifs: ['basketball', 'soccerball', 'tennisracket', 'skateboard', 'target', 'medal', 'trophy', 'target'] },
  { tokens: ['outdoor', 'adventure', 'hike', 'fish', 'sail', 'surf', 'ski', 'climb', 'diving', 'kayak', 'charter'], motifs: ['tent', 'campfire', 'canoe', 'fishing', 'ship', 'lifebuoy', 'buoy', 'hotairballoon', 'mountain', 'waterfall', 'volcano', 'compass', 'binoculars'] },
  { tokens: ['cinema', 'theater', 'film', 'comedy', 'show', 'event', 'party', 'conference', 'photo booth'], motifs: ['mask', 'filmstrip', 'microphone', 'ticket', 'camera', 'music', 'spark'] },
  { tokens: ['auto', 'car', 'motor', 'garage', 'mechanic', 'limousine', 'vehicle'], motifs: ['truck', 'truck', 'motorcycle', 'bus', 'bicycle', 'traincar', 'wrench', 'gear', 'trafficcone', 'drill'] },
  { tokens: ['construction', 'build', 'plumb', 'electric', 'paint service', 'moving', 'storage', 'logistics', 'woodwork'], motifs: ['hardhat', 'hammer', 'wrench', 'screwdriver', 'ladder', 'shovel', 'drill', 'trafficcone', 'truck', 'building'] },
  { tokens: ['charity', 'community', 'nonprofit', 'volunteer', 'eco', 'environment', 'recycle', 'earth', 'green'], motifs: ['heart', 'globe', 'leaf', 'tree', 'sprig', 'sun', 'drop'] },
  { tokens: ['halloween', 'spooky', 'haunted', 'ghost', 'pumpkin', 'horror'], motifs: ['halloween-pumpkin', 'halloween-ghost-wave', 'halloween-haunted-house', 'halloween-cauldron', 'halloween-moonbats', 'halloween-spiderweb', 'halloween-black-cat', 'halloween-candycorn', 'halloween-tombstone', 'halloween-pumpkinstack'] },
  { tokens: ['christmas', 'winter', 'holiday market', 'advent'], motifs: ['christmastree', 'santahat', 'snowman', 'bell', 'gift', 'snow', 'candle', 'pinecone'] },
  { tokens: ['valentine', 'love', 'date night'], motifs: ['heart', 'weddingrings', 'rose', 'gift', 'cake', 'candle'] },
  { tokens: ['easter', 'spring'], motifs: ['easteregg', 'rabbit', 'flower', 'tulip', 'sunflower', 'butterfly'] },
  { tokens: ['diwali', 'india', 'lantern', 'light festival'], motifs: ['lantern', 'candle', 'flower', 'spark', 'lotus', 'firework'] },
  { tokens: ['new year', 'countdown', 'fireworks'], motifs: ['firework', 'bell', 'wineglass', 'spark', 'star', 'cocktailglass'] },
  { tokens: ['summer', 'beach', 'tropical', 'pool'], motifs: ['sun', 'wavesun', 'icecream', 'watermelon', 'sunglasses', 'palm', 'shell', 'starfish'] },
  { tokens: ['space', 'astronomy', 'planetarium', 'observatory', 'astrology', 'cosmic'], motifs: ['moon', 'orbit', 'rocket', 'satellite', 'comet', 'moon', 'atom', 'star', 'yinyang'] },
  { tokens: ['game', 'gaming', 'arcade', 'vr', 'esports', 'board game'], motifs: ['gamepad', 'joystick', 'vrheadset', 'robot', 'gamepad', 'target'] },
  { tokens: ['toy', 'kids', 'childcare', 'baby', 'play'], motifs: ['teddybear', 'babybottle', 'kite', 'balloon', 'pinata', 'gamepad', 'dinosaur'] },
  { tokens: ['book', 'library', 'bookstore', 'publish', 'author', 'comic', 'animation'], motifs: ['book', 'bookshelf', 'pencil', 'feather', 'map', 'desklamp'] },
  { tokens: ['photo', 'video', 'film studio', 'projector'], motifs: ['camera', 'filmstrip', 'desklamp', 'projector', 'camera'] },
  { tokens: ['clean', 'laundry', 'maintenance'], motifs: ['drop', 'spark', 'home', 'gear'] },
  { tokens: ['delivery', 'shipping', 'courier', 'logistics', 'storage'], motifs: ['truck', 'map', 'compass', 'timer'] },
  { tokens: ['security', 'safe', 'guard'], motifs: ['shield', 'lock', 'key', 'eye'] },
  { tokens: ['crystal', 'tarot', 'psychic', 'mystic'], motifs: ['moon', 'spark', 'star', 'candle', 'compass', 'yinyang'] },
  { tokens: ['wine bar', 'winery', 'wine', 'sommelier'], motifs: ['wineglass', 'grapes', 'cocktailglass', 'cuttingboard', 'cheese'] },
  { tokens: ['brewery', 'craft beer', 'beer', 'pub', 'taproom'], motifs: ['beermug', 'pretzel', 'music', 'drum', 'wineglass'] },
  { tokens: ['bar', 'distillery', 'cocktail', 'speakeasy'], motifs: ['cocktailglass', 'wineglass', 'recordplayer', 'music'] },
  { tokens: ['juice', 'smoothie', 'cider', 'lemonade'], motifs: ['watermelon', 'lemon', 'cherries', 'grapes', 'strawberry', 'milkshake'] },
  { tokens: ['market', 'farmers', 'honey', 'mushroom', 'orchard', 'harvest'], motifs: ['carrot', 'wheat', 'cherries', 'mushroom', 'pumpkin', 'bread'] },
  { tokens: ['weather', 'climate', 'environment'], motifs: ['raincloud', 'cloud', 'sun', 'snow', 'windswirl', 'tornado', 'thermometer'] },
  { tokens: ['circus', 'carnival', 'fair', 'amusement', 'fun'], motifs: ['circustent', 'ferriswheel', 'balloon', 'pinata', 'mask', 'spark'] },
  { tokens: ['science', 'lab', 'chemistry', 'museum', 'research'], motifs: ['flask', 'microscope', 'atom', 'magnet', 'moon', 'orbit'] },
  { tokens: ['stationery', 'print shop', 'notebook', 'paper'], motifs: ['pencil', 'ruler', 'scissors', 'book', 'feather', 'paintbrush'] },
  { tokens: ['jewel', 'watch', 'gold', 'luxury', 'boutique'], motifs: ['ring', 'necklace', 'watch', 'gem', 'crown', 'diamond'] },
  { tokens: ['interior', 'architect', 'renovation', 'paint'], motifs: ['floorlamp', 'sofa', 'mirror', 'home', 'paintroller', 'paintbrush'] },
  { tokens: ['drone', 'aerial', 'robotics', 'engineering'], motifs: ['drone', 'robot', 'gear', 'satellite', 'usbdrive'] },
  { tokens: ['recording', 'audio', 'sound'], motifs: ['microphone', 'headphones', 'speaker', 'recordplayer', 'cassette', 'radio'] },
  { tokens: ['cheese', 'charcuterie', 'deli', 'dairy', 'creamery'], motifs: ['cheese', 'bread', 'grapes', 'cuttingboard', 'wineglass', 'pretzel'] },
  { tokens: ['bed and breakfast', 'guesthouse', 'guest house', 'lodging', 'inn'], motifs: ['bed', 'kettle', 'teacup', 'key', 'flower', 'bread'] },
  { tokens: ['ecommerce', 'e-commerce', 'online store', 'dropship'], motifs: ['laptop', 'smartphone', 'truck', 'gift', 'gear'] },
  { tokens: ['neon', 'signage', 'sign maker'], motifs: ['spark', 'burst', 'star', 'music', 'moon'] },
  { tokens: ['escape room', 'puzzle room', 'mystery room'], motifs: ['lock', 'key', 'eye', 'gear', 'target'] },
  { tokens: ['automotive', 'auto shop', 'car wash', 'tyre', 'tire'], motifs: ['truck', 'wrench', 'gear', 'trafficcone', 'truck'] },
  { tokens: ['gift shop', 'souvenir', 'giftware'], motifs: ['gift', 'teddybear', 'balloon', 'cupcake', 'flower'] },
  { tokens: ['eid', 'ramadan', 'iftar', 'suhoor'], motifs: ['moon', 'star', 'lantern', 'candle', 'teacup'] },
  { tokens: ['holi', 'colour festival', 'color festival'], motifs: ['drop', 'sun', 'flower', 'spark', 'star'] },
  { tokens: ['day of the dead', 'dia de muertos', 'muertos'], motifs: ['skull', 'candle', 'flower', 'moon', 'star'] },
  { tokens: ['oktoberfest', 'beer festival', 'biergarten'], motifs: ['beermug', 'pretzel', 'accordion', 'drum', 'wheat'] },
  { tokens: ['thanksgiving', 'harvest festival', 'harvest supper'], motifs: ['pumpkin', 'bread', 'wheat', 'cherries', 'leaf'] },
  { tokens: ['pride', 'lgbtq', 'queer'], motifs: ['heart', 'star', 'balloon', 'spark', 'sun'] },
  { tokens: ['lunar new year', 'chinese new year', 'spring festival'], motifs: ['lantern', 'firework', 'bell', 'star', 'flower'] },
  { tokens: ['autumn market', 'fall market', 'apple market'], motifs: ['leaf', 'pumpkin', 'wheat', 'cherries', 'bread'] },
];

/** Filter out ids that the catalog does not expose, so affinity lists never reference dead motifs. */
function clean(ids: string[], available: Set<string>): string[] {
  return ids.filter((id) => available.has(id));
}

export interface IndustryProfile {
  moods: Mood[];
  motifs: string[];
  category: string;
}

const MOOD_RULES: { tokens: string[]; moods: Mood[] }[] = [
  { tokens: ['halloween', 'horror', 'haunted', 'ghost', 'spooky'], moods: ['dark', 'festive', 'bold'] },
  { tokens: ['cinema', 'theater', 'comedy', 'tattoo', 'record', 'gaming', 'arcade', 'vr', 'distillery', 'cocktail'], moods: ['dark', 'bold', 'editorial'] },
  { tokens: ['christmas', 'winter', 'holiday market', 'advent', 'new year', 'festival'], moods: ['festive', 'earthy', 'luxe'] },
  { tokens: ['wedding', 'bridal', 'ceremony', 'romance', 'valentine', 'baby', 'spa', 'perfume', 'jewel'], moods: ['soft', 'luxe', 'warm'] },
  { tokens: ['luxury', 'jewel', 'wine', 'distillery', 'hotel', 'gala', 'boutique', 'watch'], moods: ['luxe', 'dark', 'editorial'] },
  { tokens: ['fitness', 'sport', 'gym', 'climb', 'boxing', 'martial', 'skate', 'laser tag'], moods: ['bold', 'cool', 'festive'] },
  { tokens: ['tech', 'startup', 'finance', 'legal', 'consulting', 'insurance', 'data', 'coworking', 'logistics', 'it support'], moods: ['cool', 'editorial', 'fresh'] },
  { tokens: ['eco', 'garden', 'plant', 'organic', 'farm', 'charity', 'community', 'yoga', 'health', 'swim', 'cleaning', 'recycle'], moods: ['fresh', 'earthy', 'soft'] },
  { tokens: ['bakery', 'coffee', 'restaurant', 'food', 'catering', 'pizza', 'burger', 'sushi', 'dessert', 'chocolate', 'juice', 'tea', 'bar', 'brewery', 'patisserie', 'cooking', 'ice cream', 'market', 'harvest'], moods: ['warm', 'earthy', 'soft'] },
  { tokens: ['art', 'gallery', 'photo', 'film', 'studio', 'design', 'museum', 'print', 'pottery', 'calligraphy', 'woodwork', 'letterpress'], moods: ['editorial', 'bold', 'earthy'] },
  { tokens: ['party', 'carnival', 'concert', 'birthday', 'pride', 'event', 'venue', 'entertainment'], moods: ['festive', 'bold', 'warm'] },
];

export function industryProfile(industry: string, availableIds: string[] = []): IndustryProfile {
  const available = new Set(availableIds);
  const keep = (ids: string[]) => (available.size ? clean(ids, available) : ids);
  const haystack = industry.toLowerCase();
  const words = haystack.split(/[^a-z0-9]+/).filter(Boolean);
  const scored: { motifs: string[]; score: number; bucket: number }[] = [];
  BUCKETS.forEach((bucket, bucketIndex) => {
    let score = 0;
    for (const token of bucket.tokens) {
      if (token.includes(' ')) {
        if (haystack.includes(token)) score += 5;
        continue;
      }
      if (words.includes(token)) score += 3;
      else if (token.length >= 5 && words.some((word) => token.startsWith(word) || word.startsWith(token))) score += 1;
      if (words[0] === token) score += 2;
    }
    if (score) scored.push({ motifs: keep(bucket.motifs), score, bucket: bucketIndex });
  });
  // Buckets are ordered by priority, so the first strong match wins; this keeps
  // an illustration relevant instead of blending unrelated categories.
  const first = scored.reduce<{ motifs: string[]; score: number; bucket: number } | undefined>(
    (best, entry) => (!best || entry.score > best.score ? entry : best), undefined,
  );
  const motifs = first ? [...new Set(first.motifs)] : [];
  let moods: Mood[] = [];
  for (const rule of MOOD_RULES) {
    if (rule.tokens.some((t) => haystack.includes(t))) moods = [...new Set([...moods, ...rule.moods])];
  }
  if (!moods.length) moods = ['editorial', 'fresh'];
  const category = first ? BUCKETS.find((b) => b.motifs[0] === first.motifs[0])?.tokens[0] ?? 'general' : 'general';
  return { moods, motifs, category };
}

/** Final motif pool: industry-specific first, padded with a broad tasteful fallback. */
const FALLBACK = ['star', 'burst', 'spark', 'flower', 'sun', 'leaf', 'archway', 'target', 'orbit', 'knot', 'concentric', 'dotring'];

export function motifPool(industry: string, halloween: boolean, availableIds: string[] = []): string[] {
  const available = new Set(availableIds);
  const keep = (ids: string[]) => (available.size ? clean(ids, available) : ids);
  if (halloween) return keep(['halloween-pumpkin', 'halloween-ghost-wave', 'halloween-haunted-house', 'halloween-cauldron', 'halloween-moonbats', 'halloween-spiderweb', 'halloween-black-cat', 'halloween-candycorn', 'halloween-tombstone', 'halloween-pumpkinstack', 'halloween-witch-broom', 'halloween-skull', 'halloween-scarecrow', 'halloween-crystalball']);
  const { motifs } = industryProfile(industry, availableIds);
  const pool = motifs.length ? motifs : keep(FALLBACK);
  return [...new Set(pool)];
}
