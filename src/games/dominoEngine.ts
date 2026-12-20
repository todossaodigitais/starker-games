import type { AiDifficulty } from './difficulty.ts';

export interface DominoTile {
  id: string;
  a: number;
  b: number;
}

export type DominoSide = 'left' | 'right';

export interface DominoSeat {
  id: string;
  name: string;
  isHuman: boolean;
  hand: DominoTile[];
  points: number;
}

export interface DominoState {
  chain: DominoTile[];
  leftEnd: number | null;
  rightEnd: number | null;
  seats: DominoSeat[];
  boneyard: DominoTile[];
  /** Índice do assento da vez (0 é sempre o jogador humano). */
  turn: number;
  consecutivePasses: number;
  /** Índice do assento vencedor da rodada, 'DRAW' ou null. */
  winner: number | 'DRAW' | null;
  reason: string;
  targetScore: number;
}

export const DOMINO_MIN_PLAYERS = 2;
export const DOMINO_MAX_PLAYERS = 4;

function createFullDeck(): DominoTile[] {
  const deck: DominoTile[] = [];
  for (let a = 0; a <= 6; a++) {
    for (let b = a; b <= 6; b++) {
      deck.push({ id: `${a}-${b}`, a, b });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function clampDominoPlayers(playerCount: number): number {
  return Math.min(DOMINO_MAX_PLAYERS, Math.max(DOMINO_MIN_PLAYERS, Math.round(playerCount)));
}

export function createDominoMatch(
  playerCount = 2,
  targetScore = 50,
  previousPoints: number[] = []
): DominoState {
  const totalPlayers = clampDominoPlayers(playerCount);
  const deck = createFullDeck();

  const seats: DominoSeat[] = Array.from({ length: totalPlayers }, (_, index) => ({
    id: `seat-${index}`,
    name: index === 0 ? 'Você' : totalPlayers === 2 ? 'IA Starker' : `IA Starker ${index}`,
    isHuman: index === 0,
    hand: deck.slice(index * 7, index * 7 + 7),
    points: previousPoints[index] ?? 0,
  }));

  return {
    chain: [],
    leftEnd: null,
    rightEnd: null,
    seats,
    boneyard: deck.slice(totalPlayers * 7),
    turn: 0,
    consecutivePasses: 0,
    winner: null,
    reason: '',
    targetScore,
  };
}

export function tilePips(tile: DominoTile): number {
  return tile.a + tile.b;
}

export function handTotalPips(hand: DominoTile[]): number {
  return hand.reduce((sum, t) => sum + tilePips(t), 0);
}

export function getPlayableSides(state: DominoState, tile: DominoTile): DominoSide[] {
  if (state.chain.length === 0) return ['right'];
  const sides: DominoSide[] = [];
  if (state.leftEnd !== null && (tile.a === state.leftEnd || tile.b === state.leftEnd)) {
    sides.push('left');
  }
  if (state.rightEnd !== null && (tile.a === state.rightEnd || tile.b === state.rightEnd)) {
    if (state.leftEnd !== state.rightEnd || sides.length === 0) {
      sides.push('right');
    }
  }
  return sides;
}

function resolveRoundEnd(
  state: DominoState,
  roundWinner: number | 'DRAW',
  reason: string
): DominoState {
  const seats = state.seats.map((seat, index) => {
    if (roundWinner === 'DRAW' || index !== roundWinner) return seat;
    const gained = state.seats.reduce(
      (sum, other, otherIndex) =>
        otherIndex === index ? sum : sum + handTotalPips(other.hand),
      0
    );
    return { ...seat, points: seat.points + gained };
  });

  return { ...state, seats, winner: roundWinner, reason };
}

export function playDominoTile(
  state: DominoState,
  seatIndex: number,
  tileId: string,
  side: DominoSide
): DominoState | null {
  if (state.winner !== null || state.turn !== seatIndex) return null;
  const seat = state.seats[seatIndex];
  if (!seat) return null;
  const idx = seat.hand.findIndex((t) => t.id === tileId);
  if (idx === -1) return null;

  const tile = seat.hand[idx];
  let nextChain: DominoTile[];
  let leftEnd = state.leftEnd;
  let rightEnd = state.rightEnd;

  if (state.chain.length === 0) {
    nextChain = [tile];
    leftEnd = tile.a;
    rightEnd = tile.b;
  } else if (side === 'left' && leftEnd !== null) {
    if (tile.b === leftEnd) {
      nextChain = [tile, ...state.chain];
      leftEnd = tile.a;
    } else if (tile.a === leftEnd) {
      nextChain = [{ ...tile, a: tile.b, b: tile.a }, ...state.chain];
      leftEnd = tile.b;
    } else {
      return null;
    }
  } else if (side === 'right' && rightEnd !== null) {
    if (tile.a === rightEnd) {
      nextChain = [...state.chain, tile];
      rightEnd = tile.b;
    } else if (tile.b === rightEnd) {
      nextChain = [...state.chain, { ...tile, a: tile.b, b: tile.a }];
      rightEnd = tile.a;
    } else {
      return null;
    }
  } else {
    return null;
  }

  const nextHand = seat.hand.filter((t) => t.id !== tileId);
  const seats = state.seats.map((s, index) =>
    index === seatIndex ? { ...s, hand: nextHand } : s
  );

  const nextState: DominoState = {
    ...state,
    chain: nextChain,
    leftEnd,
    rightEnd,
    seats,
    turn: (seatIndex + 1) % state.seats.length,
    consecutivePasses: 0,
  };

  if (nextHand.length === 0) {
    return resolveRoundEnd(nextState, seatIndex, `${seat.name} bateu todas as pedras!`);
  }

  return nextState;
}

export function drawFromBoneyard(state: DominoState, seatIndex: number): DominoState {
  if (state.winner !== null || state.turn !== seatIndex || state.boneyard.length === 0) {
    return state;
  }
  const [drawn, ...rest] = state.boneyard;
  return {
    ...state,
    boneyard: rest,
    seats: state.seats.map((seat, index) =>
      index === seatIndex ? { ...seat, hand: [...seat.hand, drawn] } : seat
    ),
    consecutivePasses: 0,
  };
}

export function passDominoTurn(state: DominoState, seatIndex: number): DominoState {
  if (state.winner !== null || state.turn !== seatIndex) return state;
  const nextPasses = state.consecutivePasses + 1;
  const nextState: DominoState = {
    ...state,
    turn: (seatIndex + 1) % state.seats.length,
    consecutivePasses: nextPasses,
  };

  if (nextPasses >= state.seats.length) {
    const pips = state.seats.map((seat) => handTotalPips(seat.hand));
    const lowest = Math.min(...pips);
    const lowestSeats = pips.filter((value) => value === lowest).length;
    const roundWinner: number | 'DRAW' =
      lowestSeats > 1 ? 'DRAW' : pips.indexOf(lowest);
    const scoreBoard = state.seats
      .map((seat, index) => `${seat.name}: ${pips[index]}`)
      .join(' | ');

    return resolveRoundEnd(
      nextState,
      roundWinner,
      `Jogo fechado! Pontos na mão — ${scoreBoard}`
    );
  }

  return nextState;
}

export function chooseAiDominoAction(
  state: DominoState,
  seatIndex: number,
  difficulty: AiDifficulty = 'medio'
):
  | { type: 'play'; tileId: string; side: DominoSide }
  | { type: 'draw' }
  | { type: 'pass' } {
  const hand = state.seats[seatIndex]?.hand ?? [];
  const candidates: Array<{ tile: DominoTile; side: DominoSide; score: number }> = [];

  for (const tile of hand) {
    const sides = getPlayableSides(state, tile);
    for (const side of sides) {
      // Prioritize shedding high-pip tiles and doubles
      let score = tilePips(tile) + (tile.a === tile.b ? 6 : 0);

      if (difficulty === 'avancado') {
        // Bônus por deixar pontas que a própria IA ainda consegue completar.
        const leftEnd =
          side === 'left' ? (tile.b === state.leftEnd ? tile.a : tile.b) : state.leftEnd;
        const rightEnd =
          side === 'right' ? (tile.a === state.rightEnd ? tile.b : tile.a) : state.rightEnd;
        const futureOptions = hand.filter(
          (other) =>
            other.id !== tile.id &&
            (other.a === leftEnd ||
              other.b === leftEnd ||
              other.a === rightEnd ||
              other.b === rightEnd)
        ).length;
        score += futureOptions * 3;
      }

      if (difficulty === 'facil') {
        score = Math.random();
      }

      candidates.push({ tile, side, score });
    }
  }

  if (candidates.length > 0) {
    candidates.sort((x, y) => y.score - x.score);
    return { type: 'play', tileId: candidates[0].tile.id, side: candidates[0].side };
  }

  if (state.boneyard.length > 0) return { type: 'draw' };
  return { type: 'pass' };
}
