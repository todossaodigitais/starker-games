export type CardSuit = '♠' | '♥' | '♦' | '♣';
export type CardRank =
  | 'A'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | 'J'
  | 'Q'
  | 'K';

export interface PlayingCard {
  id: string;
  suit: CardSuit;
  rank: CardRank;
}

export const CARD_SUITS: CardSuit[] = ['♠', '♥', '♦', '♣'];
export const CARD_RANKS: CardRank[] = [
  'A',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  'J',
  'Q',
  'K',
];

export function createPlayingDeck(): PlayingCard[] {
  return CARD_SUITS.flatMap((suit) =>
    CARD_RANKS.map((rank) => ({ id: `${rank}${suit}`, suit, rank }))
  );
}

export function shuffleCards<T>(cards: T[]): T[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function isRedSuit(suit: CardSuit): boolean {
  return suit === '♥' || suit === '♦';
}
