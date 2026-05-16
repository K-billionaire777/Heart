import type { TarotCard, TarotCardBase, CardSpread, TarotReading } from '../types';
import allCards, { getDeckById } from '../data/tarotCards';

function shuffleDeck(deck: TarotCardBase[]): TarotCard[] {
  const shuffled = deck.map((card) => ({
    ...card,
    isReversed: Math.random() < 0.3,
  }));
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function drawCards(count: number = 3, deckId: string = 'full'): TarotCard[] {
  const deck = getDeckById(deckId);
  const shuffled = shuffleDeck(deck);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

const spreadNames: Record<number, CardSpread> = {
  1: 'single',
  3: 'past-present-future',
  5: 'five-card-cross',
  10: 'celtic-cross',
};

function getSpreadForCount(count: number): CardSpread {
  return spreadNames[count] ?? 'past-present-future';
}

function pickMeaning(card: TarotCard): string {
  const meanings = card.isReversed ? card.meanings.shadow : card.meanings.light;
  return meanings[Math.floor(Math.random() * meanings.length)] || '';
}

function pickFortune(card: TarotCard): string {
  return card.fortuneTelling[Math.floor(Math.random() * card.fortuneTelling.length)] || '';
}

export function composeInterpretation(
  question: string,
  cards: TarotCard[]
): string {
  let interpretation = '';

  if (cards.length === 1) {
    const card = cards[0];
    const dir = card.isReversed ? 'Ngược' : 'Xuôi';
    interpretation = `La bai duy nhat cho cau hoi cua ban:\n\n`;
    interpretation += `**${card.name}** (${dir})\n`;
    interpretation += `${pickMeaning(card)}\n\n`;
    interpretation += `Goi y: ${pickFortune(card)}`;
  } else if (cards.length === 3) {
    const labels = ['Qua Khu', 'Hien Tai', 'Tuong Lai'];
    interpretation = `Trai bai Qua Khu - Hien Tai - Tuong Lai cho cau hoi: "${question}"\n\n`;
    cards.forEach((card, i) => {
      const dir = card.isReversed ? 'Ngược' : 'Xuôi';
      interpretation += `**${labels[i]}: ${card.name}** (${dir})\n`;
      interpretation += `${pickMeaning(card)}\n\n`;
    });
    interpretation += `Tong the: Nhung la bai nay cho thay mot hanh trinh dang dien ra. Hay tin vao qua trinh.`;
  } else if (cards.length === 5) {
    interpretation = `Trai bai 5 la cho cau hoi cua ban:\n\n`;
    cards.forEach((card, i) => {
      const dir = card.isReversed ? 'Ngược' : 'Xuôi';
      interpretation += `**La ${i + 1}: ${card.name}** (${dir})\n`;
      interpretation += `${pickMeaning(card)}\n\n`;
    });
    interpretation += `Nhin chung: Cac la bai dang dan dat ban qua mot hanh trinh nhieu tang lop.`;
  } else {
    interpretation = `Trai bai Celtic Cross 10 la:\n\n`;
    cards.forEach((card, i) => {
      const dir = card.isReversed ? 'Ngược' : 'Xuôi';
      interpretation += `**Vi tri ${i + 1}: ${card.name}** (${dir})\n`;
      interpretation += `${pickMeaning(card)}\n\n`;
    });
  }

  return interpretation;
}

export function createReading(
  question: string,
  cards: TarotCard[]
): TarotReading {
  const spread = getSpreadForCount(cards.length);
  return {
    id: Date.now().toString(),
    question,
    cards,
    spread,
    cardCount: cards.length,
    interpretation: composeInterpretation(question, cards),
    timestamp: Date.now(),
  };
}
