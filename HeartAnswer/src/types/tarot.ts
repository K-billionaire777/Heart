export type TarotCardBase = {
  id: string;
  name: string;
  number: string;
  arcana: 'major' | 'minor';
  suit: string;
  img: string;
  fortuneTelling: string[];
  keywords: string[];
  meanings: {
    light: string[];
    shadow: string[];
  };
  questionsToAsk: string[];
  archetype?: string;
  hebrewAlphabet?: string;
  numerology?: string;
  elemental?: string;
  mythicalSpiritual?: string;
  affirmation?: string;
};

export type TarotCard = TarotCardBase & {
  isReversed: boolean;
};

export type CardSpread =
  | 'single'
  | 'past-present-future'
  | 'five-card-cross'
  | 'celtic-cross';

export type TarotReading = {
  id: string;
  question: string;
  cards: TarotCard[];
  spread: CardSpread;
  cardCount: number;
  interpretation: string;
  timestamp: number;
};

export type ChatMessage = {
  id: string;
  role: 'user' | 'ai' | 'system';
  content: string;
  timestamp: number;
  reading?: TarotReading;
};
