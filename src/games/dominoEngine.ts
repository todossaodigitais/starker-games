export interface DominoTile {
  id: string;
  a: number;
  b: number;
}

export type DominoSide = 'left' | 'right';

export interface DominoState {
  chain: DominoTile[];
  leftEnd: number | null;
  rightEnd: number | null;
  playerHand: DominoTile[];
  aiHand: DominoTile[];
  boneyard: DominoTile[];
  turn: 'player' | 'ai';
  consecutivePasses: number;
  winner: 'player' | 'ai' | 'DRAW' | null;
  reason: string;
  playerPoints: number;
  aiPoints: number;
  targetScore: number;
}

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

export function createDominoMatch(
  targetScore = 50,
  prevPlayerPoints = 0,
  prevAiPoints = 0
): DominoState {
  const deck = createFullDeck();
  return {
    chain: [],
    leftEnd: null,
    rightEnd: null,
    playerHand: deck.slice(0, 7),
    aiHand: deck.slice(7, 14),
    boneyard: deck.slice(14),
    turn: 'player',
    consecutivePasses: 0,
    winner: null,
    reason: '',
    playerPoints: prevPlayerPoints,
    aiPoints: prevAiPoints,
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
  roundWinner: 'player' | 'ai' | 'DRAW',
  reason: string
): DominoState {
  const pPips = handTotalPips(state.playerHand);
  const aPips = handTotalPips(state.aiHand);
  const playerPoints = state.playerPoints + (roundWinner === 'player' ? aPips : 0);
  const aiPoints = state.aiPoints + (roundWinner === 'ai' ? pPips : 0);

  return {
    ...state,
    winner: roundWinner,
    reason,
    playerPoints,
    aiPoints,
  };
}

export function playDominoTile(
  state: DominoState,
  who: 'player' | 'ai',
  tileId: string,
  side: DominoSide
): DominoState | null {
  if (state.winner !== null || state.turn !== who) return null;
  const hand = who === 'player' ? state.playerHand : state.aiHand;
  const idx = hand.findIndex((t) => t.id === tileId);
  if (idx === -1) return null;

  const tile = hand[idx];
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

  const nextHand = hand.filter((t) => t.id !== tileId);
  const nextState: DominoState = {
    ...state,
    chain: nextChain,
    leftEnd,
    rightEnd,
    playerHand: who === 'player' ? nextHand : state.playerHand,
    aiHand: who === 'ai' ? nextHand : state.aiHand,
    turn: who === 'player' ? 'ai' : 'player',
    consecutivePasses: 0,
  };

  if (nextHand.length === 0) {
    return resolveRoundEnd(
      nextState,
      who,
      who === 'player' ? 'Você bateu todas as pedras!' : 'A IA bateu todas as pedras.'
    );
  }

  return nextState;
}

export function drawFromBoneyard(state: DominoState, who: 'player' | 'ai'): DominoState {
  if (state.winner !== null || state.turn !== who || state.boneyard.length === 0) return state;
  const [drawn, ...rest] = state.boneyard;
  return {
    ...state,
    boneyard: rest,
    playerHand: who === 'player' ? [...state.playerHand, drawn] : state.playerHand,
    aiHand: who === 'ai' ? [...state.aiHand, drawn] : state.aiHand,
    consecutivePasses: 0,
  };
}

export function passDominoTurn(state: DominoState, who: 'player' | 'ai'): DominoState {
  if (state.winner !== null || state.turn !== who) return state;
  const nextPasses = state.consecutivePasses + 1;
  const nextState: DominoState = {
    ...state,
    turn: who === 'player' ? 'ai' : 'player',
    consecutivePasses: nextPasses,
  };

  if (nextPasses >= 2) {
    const pPips = handTotalPips(state.playerHand);
    const aPips = handTotalPips(state.aiHand);
    const roundWinner = pPips < aPips ? 'player' : aPips < pPips ? 'ai' : 'DRAW';
    return resolveRoundEnd(
      nextState,
      roundWinner,
      `Jogo fechado! Pontos na mão — Você: ${pPips} | IA: ${aPips}`
    );
  }

  return nextState;
}

export function chooseAiDominoAction(state: DominoState):
  | { type: 'play'; tileId: string; side: DominoSide }
  | { type: 'draw' }
  | { type: 'pass' } {
  const candidates: Array<{ tile: DominoTile; side: DominoSide; score: number }> = [];
  for (const tile of state.aiHand) {
    const sides = getPlayableSides(state, tile);
    for (const side of sides) {
      // Prioritize shedding high-pip tiles and doubles
      const score = tilePips(tile) + (tile.a === tile.b ? 6 : 0);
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
