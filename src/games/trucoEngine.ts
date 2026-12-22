import { pickRandom, type AiDifficulty } from './difficulty.ts';
import { createPlayingDeck, shuffleCards, type PlayingCard } from './cards.ts';

const TRUCO_STRENGTH: Record<string, number> = {
  '4': 1,
  '5': 2,
  '6': 3,
  '7': 4,
  Q: 5,
  J: 6,
  K: 7,
  A: 8,
  '2': 9,
  '3': 10,
};

export interface TrucoState {
  deck: PlayingCard[];
  hands: [PlayingCard[], PlayingCard[]];
  table: [PlayingCard | null, PlayingCard | null];
  roundWins: [number, number];
  scores: [number, number];
  /** Valor da mão: 1, 3, 6, 9 ou 12. */
  handValue: number;
  pendingTruco: { by: 0 | 1; value: number } | null;
  turn: 0 | 1;
  round: number;
  handWinner: 0 | 1 | null;
  matchWinner: 0 | 1 | null;
  log: string[];
}

export function cardStrength(card: PlayingCard): number {
  return TRUCO_STRENGTH[card.rank] ?? 0;
}

function freshTrucoDeck(): PlayingCard[] {
  return shuffleCards(
    createPlayingDeck().filter((card) => !['8', '9', '10'].includes(card.rank))
  );
}

function dealTrucoHand(deck: PlayingCard[]): {
  hands: [PlayingCard[], PlayingCard[]];
  deck: PlayingCard[];
} {
  const nextDeck = [...deck];
  const hands: [PlayingCard[], PlayingCard[]] = [[], []];
  for (let index = 0; index < 3; index++) {
    hands[0].push(nextDeck.pop()!);
    hands[1].push(nextDeck.pop()!);
  }
  return { hands, deck: nextDeck };
}

export function createTrucoMatch(): TrucoState {
  const { hands, deck } = dealTrucoHand(freshTrucoDeck());

  return {
    deck,
    hands,
    table: [null, null],
    roundWins: [0, 0],
    scores: [0, 0],
    handValue: 1,
    pendingTruco: null,
    turn: 0,
    round: 1,
    handWinner: null,
    matchWinner: null,
    log: ['Nova mão iniciada! Truco Paulista simplificado.'],
  };
}

function finishTrucoHand(state: TrucoState, handWinner: 0 | 1): TrucoState {
  const scores: [number, number] = [...state.scores] as [number, number];
  scores[handWinner] += state.handValue;

  const label = handWinner === 0 ? 'Você' : 'IA';
  const log = [
    `${label} ganhou a mão (+${state.handValue} ponto${state.handValue > 1 ? 's' : ''}).`,
    ...state.log,
  ];

  if (scores[handWinner] >= 12) {
    return { ...state, scores, handWinner, matchWinner: handWinner, log };
  }

  const deckSource = state.deck.length >= 6 ? state.deck : freshTrucoDeck();
  const { hands, deck } = dealTrucoHand(deckSource);

  return {
    ...state,
    scores,
    hands,
    deck,
    table: [null, null],
    roundWins: [0, 0],
    handValue: 1,
    pendingTruco: null,
    round: 1,
    handWinner: null,
    turn: handWinner,
    log: ['Nova mão distribuída.', ...log],
  };
}

function resolveTrucoRound(state: TrucoState): TrucoState {
  const [card0, card1] = state.table;
  if (!card0 || !card1) return state;

  const strength0 = cardStrength(card0);
  const strength1 = cardStrength(card1);

  let roundWinner: 0 | 1;
  if (strength0 > strength1) roundWinner = 0;
  else if (strength1 > strength0) roundWinner = 1;
  else roundWinner = state.roundWins[0] >= state.roundWins[1] ? 0 : 1;

  const roundWins: [number, number] = [...state.roundWins] as [number, number];
  roundWins[roundWinner] += 1;

  const log = [
    `Rodada ${state.round}: ${roundWinner === 0 ? 'Você' : 'IA'} venceu.`,
    ...state.log,
  ];

  if (roundWins[roundWinner] === 2 || state.round >= 3) {
    const handWinner: 0 | 1 =
      roundWins[0] > roundWins[1] ? 0 : roundWins[1] > roundWins[0] ? 1 : roundWinner;
    return finishTrucoHand({ ...state, roundWins, log }, handWinner);
  }

  return {
    ...state,
    roundWins,
    round: state.round + 1,
    table: [null, null],
    turn: roundWinner,
    log,
  };
}

export function playTrucoCard(
  state: TrucoState,
  player: 0 | 1,
  cardId: string
): TrucoState {
  if (state.matchWinner !== null || state.handWinner !== null || state.pendingTruco) {
    return state;
  }
  if (state.turn !== player || state.table[player] !== null) return state;

  const card = state.hands[player].find((item) => item.id === cardId);
  if (!card) return state;

  const hands: [PlayingCard[], PlayingCard[]] = [
    [...state.hands[0]],
    [...state.hands[1]],
  ];
  hands[player] = hands[player].filter((item) => item.id !== cardId);

  const table: [PlayingCard | null, PlayingCard | null] = [state.table[0], state.table[1]];
  table[player] = card;

  const next: TrucoState = {
    ...state,
    hands,
    table,
    turn: (player === 0 ? 1 : 0) as 0 | 1,
    log: [`${player === 0 ? 'Você' : 'IA'} jogou ${card.rank}${card.suit}.`, ...state.log],
  };

  if (table[0] && table[1]) return resolveTrucoRound(next);
  return next;
}

export function canCallTruco(state: TrucoState, player: 0 | 1): boolean {
  if (state.matchWinner !== null || state.handWinner !== null || state.pendingTruco) {
    return false;
  }
  if (state.turn !== player) return false;
  return state.handValue < 12;
}

export function callTruco(state: TrucoState, player: 0 | 1): TrucoState {
  if (!canCallTruco(state, player)) return state;

  const value =
    state.handValue === 1
      ? 3
      : state.handValue === 3
        ? 6
        : state.handValue === 6
          ? 9
          : 12;

  return {
    ...state,
    pendingTruco: { by: player, value },
    log: [`${player === 0 ? 'Você' : 'IA'} pediu Truco! (mão valeria ${value})`, ...state.log],
  };
}

export function respondTruco(state: TrucoState, accept: boolean): TrucoState {
  if (!state.pendingTruco) return state;

  const { by, value } = state.pendingTruco;

  if (accept) {
    return {
      ...state,
      pendingTruco: null,
      handValue: value,
      log: [`Truco aceito! A mão agora vale ${value}.`, ...state.log],
    };
  }

  return finishTrucoHand({ ...state, pendingTruco: null }, by);
}

export function trucoHandStrength(hand: PlayingCard[]): number {
  return hand.reduce((sum, card) => sum + cardStrength(card), 0);
}

export function aiWantsToCallTruco(
  state: TrucoState,
  difficulty: AiDifficulty = 'medio'
): boolean {
  if (!canCallTruco(state, 1)) return false;
  const strength = trucoHandStrength(state.hands[1]);
  if (difficulty === 'facil') return strength >= 22 && Math.random() < 0.25;
  if (difficulty === 'avancado') return strength >= 15 && Math.random() < 0.75;
  return strength >= 18 && Math.random() < 0.65;
}

export function aiAcceptsTruco(
  state: TrucoState,
  difficulty: AiDifficulty = 'medio'
): boolean {
  const strength = trucoHandStrength(state.hands[1]);
  if (difficulty === 'facil') return strength >= 21 || Math.random() < 0.15;
  if (difficulty === 'avancado') return strength >= 14 || Math.random() < 0.3;
  return strength >= 16 || Math.random() < 0.25;
}

export function chooseAiTrucoCard(
  state: TrucoState,
  difficulty: AiDifficulty = 'medio'
): string | null {
  const hand = state.hands[1];
  if (hand.length === 0) return null;

  if (difficulty === 'facil') {
    return pickRandom(hand)?.id ?? null;
  }

  const opponentCard = state.table[0];
  const sorted = [...hand].sort((a, b) => cardStrength(a) - cardStrength(b));

  if (!opponentCard) {
    // Avançado abre com a carta mais forte para garantir a rodada;
    // médio guarda as fortes e sai com uma carta intermediária.
    if (difficulty === 'avancado') return sorted[sorted.length - 1]?.id ?? sorted[0].id;
    return sorted[Math.floor(sorted.length / 2)]?.id ?? sorted[0].id;
  }

  const opponentStrength = cardStrength(opponentCard);
  const winning = sorted.find((card) => cardStrength(card) > opponentStrength);
  return (winning ?? sorted[0]).id;
}
