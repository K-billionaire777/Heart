import type { TarotCardBase } from '../types';
import rawData from './tarot-meanings/tarot-images.json';

type RawCard = {
  name: string;
  number: string;
  arcana: string;
  suit: string;
  img: string;
  fortune_telling: string[];
  keywords: string[];
  meanings: { light: string[]; shadow: string[] };
  Archetype?: string;
  'Hebrew Alphabet'?: string;
  Numerology?: string;
  Elemental?: string;
  'Mythical/Spiritual'?: string;
  Affirmation?: string;
  'Questions to Ask'?: string[];
};

const cardImages: Record<string, any> = {
  m00: require('./tarot-meanings/cards/m00.jpg'),
  m01: require('./tarot-meanings/cards/m01.jpg'),
  m02: require('./tarot-meanings/cards/m02.jpg'),
  m03: require('./tarot-meanings/cards/m03.jpg'),
  m04: require('./tarot-meanings/cards/m04.jpg'),
  m05: require('./tarot-meanings/cards/m05.jpg'),
  m06: require('./tarot-meanings/cards/m06.jpg'),
  m07: require('./tarot-meanings/cards/m07.jpg'),
  m08: require('./tarot-meanings/cards/m08.jpg'),
  m09: require('./tarot-meanings/cards/m09.jpg'),
  m10: require('./tarot-meanings/cards/m10.jpg'),
  m11: require('./tarot-meanings/cards/m11.jpg'),
  m12: require('./tarot-meanings/cards/m12.jpg'),
  m13: require('./tarot-meanings/cards/m13.jpg'),
  m14: require('./tarot-meanings/cards/m14.jpg'),
  m15: require('./tarot-meanings/cards/m15.jpg'),
  m16: require('./tarot-meanings/cards/m16.jpg'),
  m17: require('./tarot-meanings/cards/m17.jpg'),
  m18: require('./tarot-meanings/cards/m18.jpg'),
  m19: require('./tarot-meanings/cards/m19.jpg'),
  m20: require('./tarot-meanings/cards/m20.jpg'),
  m21: require('./tarot-meanings/cards/m21.jpg'),
  c01: require('./tarot-meanings/cards/c01.jpg'),
  c02: require('./tarot-meanings/cards/c02.jpg'),
  c03: require('./tarot-meanings/cards/c03.jpg'),
  c04: require('./tarot-meanings/cards/c04.jpg'),
  c05: require('./tarot-meanings/cards/c05.jpg'),
  c06: require('./tarot-meanings/cards/c06.jpg'),
  c07: require('./tarot-meanings/cards/c07.jpg'),
  c08: require('./tarot-meanings/cards/c08.jpg'),
  c09: require('./tarot-meanings/cards/c09.jpg'),
  c10: require('./tarot-meanings/cards/c10.jpg'),
  c11: require('./tarot-meanings/cards/c11.jpg'),
  c12: require('./tarot-meanings/cards/c12.jpg'),
  c13: require('./tarot-meanings/cards/c13.jpg'),
  c14: require('./tarot-meanings/cards/c14.jpg'),
  s01: require('./tarot-meanings/cards/s01.jpg'),
  s02: require('./tarot-meanings/cards/s02.jpg'),
  s03: require('./tarot-meanings/cards/s03.jpg'),
  s04: require('./tarot-meanings/cards/s04.jpg'),
  s05: require('./tarot-meanings/cards/s05.jpg'),
  s06: require('./tarot-meanings/cards/s06.jpg'),
  s07: require('./tarot-meanings/cards/s07.jpg'),
  s08: require('./tarot-meanings/cards/s08.jpg'),
  s09: require('./tarot-meanings/cards/s09.jpg'),
  s10: require('./tarot-meanings/cards/s10.jpg'),
  s11: require('./tarot-meanings/cards/s11.jpg'),
  s12: require('./tarot-meanings/cards/s12.jpg'),
  s13: require('./tarot-meanings/cards/s13.jpg'),
  s14: require('./tarot-meanings/cards/s14.jpg'),
  w01: require('./tarot-meanings/cards/w01.jpg'),
  w02: require('./tarot-meanings/cards/w02.jpg'),
  w03: require('./tarot-meanings/cards/w03.jpg'),
  w04: require('./tarot-meanings/cards/w04.jpg'),
  w05: require('./tarot-meanings/cards/w05.jpg'),
  w06: require('./tarot-meanings/cards/w06.jpg'),
  w07: require('./tarot-meanings/cards/w07.jpg'),
  w08: require('./tarot-meanings/cards/w08.jpg'),
  w09: require('./tarot-meanings/cards/w09.jpg'),
  w10: require('./tarot-meanings/cards/w10.jpg'),
  w11: require('./tarot-meanings/cards/w11.jpg'),
  w12: require('./tarot-meanings/cards/w12.jpg'),
  w13: require('./tarot-meanings/cards/w13.jpg'),
  w14: require('./tarot-meanings/cards/w14.jpg'),
  p01: require('./tarot-meanings/cards/p01.jpg'),
  p02: require('./tarot-meanings/cards/p02.jpg'),
  p03: require('./tarot-meanings/cards/p03.jpg'),
  p04: require('./tarot-meanings/cards/p04.jpg'),
  p05: require('./tarot-meanings/cards/p05.jpg'),
  p06: require('./tarot-meanings/cards/p06.jpg'),
  p07: require('./tarot-meanings/cards/p07.jpg'),
  p08: require('./tarot-meanings/cards/p08.jpg'),
  p09: require('./tarot-meanings/cards/p09.jpg'),
  p10: require('./tarot-meanings/cards/p10.jpg'),
  p11: require('./tarot-meanings/cards/p11.jpg'),
  p12: require('./tarot-meanings/cards/p12.jpg'),
  p13: require('./tarot-meanings/cards/p13.jpg'),
  p14: require('./tarot-meanings/cards/p14.jpg'),
};

export function getCardImage(id: string): any {
  return cardImages[id] ?? null;
}

const rawCards = (rawData as any).cards as RawCard[];

function transformCard(raw: RawCard): TarotCardBase {
  const imgBase = raw.img.replace('.jpg', '');
  return {
    id: imgBase,
    name: raw.name,
    number: raw.number,
    arcana: raw.arcana === 'Major Arcana' ? 'major' : 'minor',
    suit: raw.suit,
    img: raw.img,
    fortuneTelling: raw.fortune_telling,
    keywords: raw.keywords,
    meanings: raw.meanings,
    questionsToAsk: raw['Questions to Ask'] ?? [],
    archetype: raw.Archetype,
    hebrewAlphabet: raw['Hebrew Alphabet'],
    numerology: raw.Numerology,
    elemental: raw.Elemental,
    mythicalSpiritual: raw['Mythical/Spiritual'],
    affirmation: raw.Affirmation,
  };
}

const allCards: TarotCardBase[] = rawCards.map(transformCard);

export const majorDeck = allCards.filter((c) => c.arcana === 'major');
export const cupsDeck = allCards.filter((c) => c.suit === 'Cups');
export const swordsDeck = allCards.filter((c) => c.suit === 'Swords');
export const wandsDeck = allCards.filter((c) => c.suit === 'Wands');
export const pentaclesDeck = allCards.filter((c) => c.suit === 'Pentacles');
export const fullDeck = allCards;

export function getDeckById(deckId: string): TarotCardBase[] {
  switch (deckId) {
    case 'major':
      return majorDeck;
    case 'cups':
      return cupsDeck;
    case 'swords':
      return swordsDeck;
    case 'wands':
      return wandsDeck;
    case 'pentacles':
      return pentaclesDeck;
    default:
      return fullDeck;
  }
}

export function getCardById(id: string): TarotCardBase | undefined {
  return allCards.find((c) => c.id === id);
}

export default allCards;
