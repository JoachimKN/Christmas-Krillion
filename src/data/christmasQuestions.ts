import type { QuestionItem, RarityKey, RarityMeta, SkyLandmark } from '../types/game';

export const TOTAL_QUESTIONS = 7;
export const QUESTION_SECONDS = 20;
export const MAX_SCORE = TOTAL_QUESTIONS * 100; // 700 pts
export const MAX_ALTITUDE = MAX_SCORE * 10; // 7,000 m

export const RARITY_META: Record<RarityKey, RarityMeta> = {
  MISS: {
    key: 'MISS',
    label: 'Miss',
    points: 0,
    altitude: 0,
    color: '#94a3b8',
    textColor: 'text-slate-300',
    surfaceBg: 'bg-slate-800/70',
    borderColor: 'border-slate-600/60',
    barColor: '#64748b',
    emoji: '⬛',
  },
  VERY_COMMON: {
    key: 'VERY_COMMON',
    label: 'Very Common',
    points: 10,
    altitude: 100,
    color: '#9ec5d6',
    textColor: 'text-[#c2dfeb]',
    surfaceBg: 'bg-[#1d3948]/80',
    borderColor: 'border-[#73a8be]/50',
    barColor: '#73a8be',
    emoji: '⬜',
  },
  SLIGHTLY_COMMON: {
    key: 'SLIGHTLY_COMMON',
    label: 'Slightly Common',
    points: 30,
    altitude: 300,
    color: '#67e8f9',
    textColor: 'text-[#92f0fc]',
    surfaceBg: 'bg-[#12424f]/80',
    borderColor: 'border-[#38bdf8]/55',
    barColor: '#38bdf8',
    emoji: '🟦',
  },
  RARE: {
    key: 'RARE',
    label: 'Rare',
    points: 60,
    altitude: 600,
    color: '#34d399',
    textColor: 'text-[#6ee7b7]',
    surfaceBg: 'bg-[#113f36]/80',
    borderColor: 'border-[#34d399]/60',
    barColor: '#34d399',
    emoji: '🟩',
  },
  EPIC: {
    key: 'EPIC',
    label: 'Epic',
    points: 85,
    altitude: 850,
    color: '#c084fc',
    textColor: 'text-[#d8b4fe]',
    surfaceBg: 'bg-[#362052]/80',
    borderColor: 'border-[#c084fc]/60',
    barColor: '#c084fc',
    emoji: '🟪',
  },
  ONE_IN_A_TRILLION: {
    key: 'ONE_IN_A_TRILLION',
    label: 'One in a Trillion',
    points: 100,
    altitude: 1000,
    color: '#f6c86e',
    textColor: 'text-[#fde68a]',
    surfaceBg: 'bg-[#4f3611]/85',
    borderColor: 'border-[#f6c86e]/80',
    barColor: '#f6c86e',
    emoji: '🟨',
  },
};

export const RARITY_ORDER: RarityKey[] = [
  'VERY_COMMON',
  'SLIGHTLY_COMMON',
  'RARE',
  'EPIC',
  'ONE_IN_A_TRILLION',
];

export const SKY_LANDMARKS: SkyLandmark[] = [
  { altitude: 0, name: 'Village Square', subtitle: 'Ready for takeoff' },
  { altitude: 1000, name: 'Pine Tree Canopy', subtitle: 'Clearing the chimney smoke' },
  { altitude: 2200, name: 'Snow Cloud Deck', subtitle: 'Flurries racing past the runners' },
  { altitude: 3800, name: 'Moonbeam Ridge', subtitle: 'Skimming the crescent moon' },
  { altitude: 5000, name: 'Aurora Curtain', subtitle: 'Emerald lights across the reins' },
  { altitude: 6200, name: 'Comet Slipstream', subtitle: 'Among the shooting stars' },
  { altitude: 7000, name: 'North Star Zenith', subtitle: 'One in a trillion flight' },
];

export function getLandmarkForAltitude(altitude: number): SkyLandmark {
  let current = SKY_LANDMARKS[0];
  for (const lm of SKY_LANDMARKS) {
    if (altitude >= lm.altitude) {
      current = lm;
    }
  }
  return current;
}

export function getFlightRank(totalScore: number): { title: string; line: string } {
  if (totalScore >= 650) {
    return {
      title: 'North Star Legend',
      line: 'Santa himself had to ask where you found those answers.',
    };
  }
  if (totalScore >= 520) {
    return {
      title: 'Aurora Navigator',
      line: 'You flew straight past the obvious picks into the northern lights.',
    };
  }
  if (totalScore >= 380) {
    return {
      title: 'Moonlight Captain',
      line: 'A strong sleigh run with plenty of clever holiday cuts.',
    };
  }
  if (totalScore >= 240) {
    return {
      title: 'Cloudburst Rider',
      line: 'Steady altitude — a couple of wilder picks would push you into orbit.',
    };
  }
  if (totalScore >= 100) {
    return {
      title: 'Rooftop Hopper',
      line: 'Safe, cozy answers that mostly hugged the village chimneys.',
    };
  }
  return {
    title: 'Grounded in Snow',
    line: 'The reindeer are still warming up — give it another launch.',
  };
}

export const CURATED_CHRISTMAS_QUESTIONS: QuestionItem[] = [
  {
    id: 'jumper-motif',
    prompt: 'Name something you put on a Christmas jumper',
    category: 'Festive Wardrobe',
    hint: 'Design, patch, character, or decoration sewn onto a sweater',
    placeholder: 'e.g. a motif, trim, or icon...',
  },
  {
    id: 'stocking-filler',
    prompt: 'Name something traditionally tucked inside a Christmas stocking',
    category: 'Traditions',
    hint: 'Classic, vintage, or regional stocking stuffers',
    placeholder: 'e.g. a small gift or treat...',
  },
  {
    id: 'christmas-spice',
    prompt: 'Name a spice or aromatic used in Christmas baking',
    category: 'Holiday Kitchen',
    hint: 'Used in gingerbread, mince pies, stollen, or festive cookies',
    placeholder: 'e.g. a baking spice...',
  },
  {
    id: 'reindeer-rival',
    prompt: 'Name a real animal associated with Christmas traditions',
    category: 'Winter Fauna',
    hint: 'Birds, livestock, or folklore animals across cultures',
    placeholder: 'e.g. an animal...',
  },
  {
    id: 'carol-noun',
    prompt: 'Name a traditional Christmas carol written before 1900',
    category: 'Music & Carols',
    hint: 'Hymns, folk carols, or old festive songs',
    placeholder: 'e.g. a carol title...',
  },
  {
    id: 'side-dish',
    prompt: 'Name a side dish served on a Christmas dinner table',
    category: 'Holiday Feast',
    hint: 'From any country or family tradition',
    placeholder: 'e.g. a festive side...',
  },
  {
    id: 'movie-villain',
    prompt: 'Name a villain or antagonist in a Christmas movie',
    category: 'Screen & Film',
    hint: 'Real, animated, or TV-movie holiday foes',
    placeholder: 'e.g. a character name...',
  },
  {
    id: 'tree-ornament',
    prompt: 'Name an object people hang on a Christmas tree',
    category: 'Decorations',
    hint: 'Ornaments, edibles, or cultural decorations',
    placeholder: 'e.g. something hung on branches...',
  },
  {
    id: 'santa-alias',
    prompt: 'Name a regional name for Santa Claus or a gift-bringer',
    category: 'World Folklore',
    hint: 'From any language, legend, or country',
    placeholder: 'e.g. a gift-bringer name...',
  },
  {
    id: 'holiday-dessert',
    prompt: 'Name a traditional Christmas dessert from anywhere in the world',
    category: 'Sweet Treats',
    hint: 'Cakes, puddings, breads, or confections',
    placeholder: 'e.g. a festive dessert...',
  },
  {
    id: 'winter-plant',
    prompt: 'Name a plant or flower linked to Christmas',
    category: 'Winter Nature',
    hint: 'Trees, berries, herbs, or winter blooms',
    placeholder: 'e.g. a plant name...',
  },
  {
    id: 'christmas-drink',
    prompt: 'Name a warm or cold drink associated with Christmas',
    category: 'Holiday Drinks',
    hint: 'Alcoholic or non-alcoholic seasonal drinks worldwide',
    placeholder: 'e.g. a seasonal drink...',
  },
  {
    id: 'alt-christmas-film',
    prompt: 'Name a movie set at Christmas that is not strictly a kids movie',
    category: 'Screen & Film',
    hint: 'Action, thriller, drama, or dark comedy set during Christmas',
    placeholder: 'e.g. a movie title...',
  },
  {
    id: 'twelve-days',
    prompt: 'Name a gift from the song "The Twelve Days of Christmas"',
    category: 'Music & Carols',
    hint: 'Any bird, person, or item gifted in the song',
    placeholder: 'e.g. a gift lyric...',
  },
  {
    id: 'nativity-role',
    prompt: 'Name someone or something found in a Nativity scene',
    category: 'Traditions',
    hint: 'Characters, animals, props, or regional figurines',
    placeholder: 'e.g. a Nativity figure...',
  },
  {
    id: 'christmas-market',
    prompt: 'Name a European city famous for its Christmas market',
    category: 'Geography',
    hint: 'Historic or regional Christkindlmarkts and winter fairs',
    placeholder: 'e.g. a city...',
  },
  {
    id: 'christmas-island-town',
    prompt: 'Name a real town or place with a Christmas-themed name',
    category: 'Geography',
    hint: 'Cities, villages, islands, or streets around the world',
    placeholder: 'e.g. a real place name...',
  },
  {
    id: 'folklore-creature',
    prompt: 'Name a creature or spirit from winter holiday folklore',
    category: 'World Folklore',
    hint: 'Scandinavian, Alpine, Slavic, Celtic, or other traditions',
    placeholder: 'e.g. a folklore creature...',
  },
  {
    id: 'christmas-cookie',
    prompt: 'Name a specific variety of Christmas cookie or biscuit',
    category: 'Holiday Kitchen',
    hint: 'Classic cookies from any country',
    placeholder: 'e.g. a cookie name...',
  },
  {
    id: 'christmas-eve-tradition',
    prompt: 'Name a Christmas Eve custom practiced in a specific country',
    category: 'World Traditions',
    hint: 'Food, games, rituals, or evening activities',
    placeholder: 'e.g. a custom or ritual...',
  },
  {
    id: 'gift-wrapping',
    prompt: 'Name something you need to wrap a Christmas present',
    category: 'Preparations',
    hint: 'Tools, papers, ribbons, or finishing touches',
    placeholder: 'e.g. a wrapping supply...',
  },
  {
    id: 'scrooge-actor',
    prompt: 'Name an actor who has played Ebenezer Scrooge',
    category: 'Screen & Film',
    hint: 'Film, TV, stage, or animated voice cast',
    placeholder: 'e.g. an actor name...',
  },
  {
    id: 'classic-toy',
    prompt: 'Name a famous retro Christmas toy or gift craze',
    category: 'Gifts & Toys',
    hint: 'From any decade between the 1900s and today',
    placeholder: 'e.g. a classic toy...',
  },
  {
    id: 'christmas-scent',
    prompt: 'Name a scent people associate with Christmas',
    category: 'Atmosphere',
    hint: 'Candles, trees, baking, weather, or hearth smells',
    placeholder: 'e.g. a winter scent...',
  },
  {
    id: 'reindeer-name',
    prompt: 'Name one of Santa Claus’s reindeer (classic or obscure pop culture)',
    category: 'Santa Lore',
    hint: 'Include traditional poem names or documented spin-offs',
    placeholder: 'e.g. a reindeer name...',
  },
  {
    id: 'christmas-book',
    prompt: 'Name a book or story about Christmas',
    category: 'Literature',
    hint: 'Novels, picture books, poems, or classic short stories',
    placeholder: 'e.g. a book title...',
  },
  {
    id: 'modern-xmas-song',
    prompt: 'Name a Christmas song released after the year 2000',
    category: 'Music & Carols',
    hint: 'Pop, indie, rock, or movie soundtrack holiday tracks',
    placeholder: 'e.g. a song title...',
  },
  {
    id: 'cracker-item',
    prompt: 'Name something found inside a British Christmas cracker',
    category: 'Traditions',
    hint: 'Paper items, novelties, or classic mini gifts',
    placeholder: 'e.g. a cracker item...',
  },
  {
    id: 'tree-topper',
    prompt: 'Name something people put on the very top of a Christmas tree',
    category: 'Decorations',
    hint: 'Traditional or quirky documented toppers',
    placeholder: 'e.g. a topper...',
  },
  {
    id: 'christmas-bread',
    prompt: 'Name a festive bread or pastry eaten during Christmas',
    category: 'Holiday Kitchen',
    hint: 'Sweet or savory regional holiday loaves',
    placeholder: 'e.g. a holiday bread...',
  },
  {
    id: 'snowy-city',
    prompt: 'Name a capital city known for heavy snow in December',
    category: 'Geography',
    hint: 'Northern hemisphere capitals or high-altitude cities',
    placeholder: 'e.g. a capital city...',
  },
  {
    id: 'christmas-cheese',
    prompt: 'Name a cheese commonly served on a Christmas cheeseboard',
    category: 'Holiday Feast',
    hint: 'Hard, soft, blue, or regional festive cheeses',
    placeholder: 'e.g. a cheese variety...',
  },
  {
    id: 'nutcracker-character',
    prompt: 'Name a character or dance from Tchaikovsky’s The Nutcracker',
    category: 'Music & Stage',
    hint: 'Act I or Act II characters and divertissements',
    placeholder: 'e.g. a character or dance...',
  },
  {
    id: 'christmas-colors',
    prompt: 'Name a gemstone, metal, or pigment linked to traditional Christmas decor',
    category: 'Decorations',
    hint: 'Beyond just plain red and green',
    placeholder: 'e.g. a shade, metal, or stone...',
  },
  {
    id: 'polar-explorer',
    prompt: 'Name an object found inside Santa’s North Pole workshop',
    category: 'Santa Lore',
    hint: 'Tools, machines, furniture, or elf equipment',
    placeholder: 'e.g. a workshop item...',
  },
  {
    id: 'winter-sport',
    prompt: 'Name an outdoor activity families do on a snowy Christmas Day',
    category: 'Winter Play',
    hint: 'Games, sports, or traditions in the snow',
    placeholder: 'e.g. a snowy activity...',
  },
  {
    id: 'xmas-special',
    prompt: 'Name a TV show famous for a beloved Christmas special episode',
    category: 'Screen & Film',
    hint: 'Sitcoms, animated classics, sci-fi, or drama series',
    placeholder: 'e.g. a TV show...',
  },
  {
    id: 'festive-fruit',
    prompt: 'Name a fruit or nut traditionally eaten at Christmas',
    category: 'Holiday Feast',
    hint: 'Fresh, dried, candied, or roasted in shells',
    placeholder: 'e.g. a fruit or nut...',
  },
  {
    id: 'gift-excuse',
    prompt: 'Name a classic "boring" gift people politely smile about on Christmas',
    category: 'Gifts & Toys',
    hint: 'Practical everyday staples that always end up under the tree',
    placeholder: 'e.g. a practical gift...',
  },
  {
    id: 'christmas-herb',
    prompt: 'Name an evergreen tree species commonly used as a Christmas tree',
    category: 'Winter Nature',
    hint: 'Firs, spruces, pines, or regional conifers',
    placeholder: 'e.g. a tree species...',
  },
  {
    id: 'christmas-meat',
    prompt: 'Name a main centerpiece dish served at Christmas dinner worldwide',
    category: 'Holiday Feast',
    hint: 'Meat, fish, or vegetarian holiday mains',
    placeholder: 'e.g. a centerpiece dish...',
  },
  {
    id: 'advent-window',
    prompt: 'Name something you find behind a door of an Advent calendar',
    category: 'Traditions',
    hint: 'Edible, collectible, or specialty calendar surprises',
    placeholder: 'e.g. an advent surprise...',
  },
];

export function selectGameQuestions(
  seenIds: string[],
  count = TOTAL_QUESTIONS,
  ensureFirstId?: string
): QuestionItem[] {
  const unseen = CURATED_CHRISTMAS_QUESTIONS.filter((q) => !seenIds.includes(q.id));
  const pool = unseen.length >= count ? unseen : [...CURATED_CHRISTMAS_QUESTIONS];

  // Fisher-Yates shuffle
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  if (ensureFirstId) {
    const idx = shuffled.findIndex((q) => q.id === ensureFirstId);
    if (idx > 0) {
      const [item] = shuffled.splice(idx, 1);
      shuffled.unshift(item);
    } else if (idx === -1) {
      const fallback = CURATED_CHRISTMAS_QUESTIONS.find((q) => q.id === ensureFirstId);
      if (fallback) {
        shuffled.unshift(fallback);
      }
    }
  }

  return shuffled.slice(0, count);
}
