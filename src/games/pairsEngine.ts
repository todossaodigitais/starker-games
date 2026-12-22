import { pickRandom, type AiDifficulty } from './difficulty.ts';
import { createPlayingDeck, shuffleCards, type PlayingCard } from './cards.ts';

export interface PairsSeat {
  id: string;
  name: string;
  isHuman: boolean;
  hand: PlayingCard[];
}

export interface PairsState {
  deck: PlayingCard[];
  discard: PlayingCard[];
  seats: PairsSeat[];
  turn: number;
  phase: 'draw' | 'discard';
  winner: number | null;
  log: string[];
}

export function countPairs(hand: PlayingCard[]): number {
  const counts = new Map<string, number>();
  for (const card of hand) {
    counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1);
  }
  return [...counts.values()].reduce((pairs, count) => pairs + Math.floor(count / 2), 0);
}

export function createPairsMatch(): PairsState {
  const deck = shuffleCards(createPlayingDeck());

  const seats: PairsSeat[] = [
    { id: 'pairs-you', name: 'Você', isHuman: true, hand: deck.splice(0, 6) },
    { id: 'pairs-ai', name: 'IA Starker', isHuman: false, hand: deck.splice(0, 6) },
  ];

  const firstDiscard = deck.pop();
  const discard = firstDiscard ? [firstDiscard] : [];

  return {
    deck,
    discard,
    seats,
    turn: 0,
    phase: 'draw',
    winner: null,
    log: ['Objetivo: forme 3 pares na mão antes do adversário.'],
  };
}

export function drawPairsCard(
  state: PairsState,
  source: 'deck' | 'discard'
): PairsState {
  if (state.winner !== null || state.phase !== 'draw') return state;

  let deck = [...state.deck];
  let discardPile = [...state.discard];

  // Recicla o descarte (mantendo a carta do topo) quando o monte acaba.
  if (source === 'deck' && deck.length === 0) {
    const top = discardPile[discardPile.length - 1];
    const recyclable = discardPile.slice(0, -1);
    deck = shuffleCards(recyclable);
    discardPile = top ? [top] : [];
  }

  const card = source === 'discard' ? discardPile.pop() : deck.pop();
  if (!card) return state;

  const seats = state.seats.map((seat, index) =>
    index === state.turn ? { ...seat, hand: [...seat.hand, card] } : seat
  );

  return {
    ...state,
    deck,
    discard: discardPile,
    seats,
    phase: 'discard',
    log: [
      `${state.seats[state.turn].name} comprou ${card.rank}${card.suit} do ${
        source === 'deck' ? 'monte' : 'descarte'
      }.`,
      ...state.log,
    ].slice(0, 20),
  };
}

export function discardPairsCard(state: PairsState, cardId: string): PairsState {
  if (state.winner !== null || state.phase !== 'discard') return state;

  const seat = state.seats[state.turn];
  const card = seat.hand.find((item) => item.id === cardId);
  if (!card) return state;

  const hand = seat.hand.filter((item) => item.id !== cardId);
  const seats = state.seats.map((item, index) =>
    index === state.turn ? { ...item, hand } : item
  );
  const discard = [...state.discard, card];

  if (countPairs(hand) >= 3) {
    return {
      ...state,
      seats,
      discard,
      winner: state.turn,
      log: [`${seat.name} formou 3 pares e venceu a partida!`, ...state.log],
    };
  }

  return {
    ...state,
    seats,
    discard,
    turn: (state.turn + 1) % state.seats.length,
    phase: 'draw',
    log: [`${seat.name} descartou ${card.rank}${card.suit}.`, ...state.log].slice(0, 20),
  };
}

export function chooseAiPairsDraw(
  state: PairsState,
  difficulty: AiDifficulty = 'medio'
): 'deck' | 'discard' {
  const top = state.discard[state.discard.length - 1];
  if (!top) return 'deck';
  if (difficulty === 'facil') {
    return pickRandom(['deck', 'discard'] as const) ?? 'deck';
  }
  const hand = state.seats[state.turn].hand;
  const sameRank = hand.filter((card) => card.rank === top.rank).length;
  return sameRank % 2 === 1 ? 'discard' : 'deck';
}

export function chooseAiPairsDiscard(
  state: PairsState,
  difficulty: AiDifficulty = 'medio'
): string | null {
  const hand = state.seats[state.turn].hand;
  if (hand.length === 0) return null;

  const counts = new Map<string, number>();
  for (const card of hand) {
    counts.set(card.rank, (counts.get(card.rank) ?? 0) + 1);
  }

  if (difficulty === 'facil') {
    return pickRandom(hand)?.id ?? null;
  }

  const withoutPair = hand.filter((card) => (counts.get(card.rank) ?? 0) % 2 === 1);

  if (difficulty === 'avancado') {
    // Evita desmontar trincas: descarta primeiro uma carta órfã (contagem 1).
    const oddPool = withoutPair.length > 0 ? withoutPair : hand;
    const minCount = Math.min(...oddPool.map((card) => counts.get(card.rank) ?? 0));
    const safest = oddPool.filter((card) => (counts.get(card.rank) ?? 0) === minCount);
    return pickRandom(safest)?.id ?? safest[0]?.id ?? null;
  }

  const pool = withoutPair.length > 0 ? withoutPair : hand;
  return pool[Math.floor(Math.random() * pool.length)].id;
}
