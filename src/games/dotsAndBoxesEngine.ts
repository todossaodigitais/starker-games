import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type EdgeOrientation = 'h' | 'v';

export interface DotsMove {
  orientation: EdgeOrientation;
  row: number;
  col: number;
}

export interface DotsAndBoxesState {
  gridSize: number; // number of boxes per side (e.g. 3 or 4)
  hEdges: (1 | 2 | null)[][]; // [gridSize + 1][gridSize]
  vEdges: (1 | 2 | null)[][]; // [gridSize][gridSize + 1]
  boxes: (1 | 2 | null)[][]; // [gridSize][gridSize]
  turn: 1 | 2;
  scores: { p1: number; p2: number };
  winner: 1 | 2 | 'DRAW' | null;
}

export function createDotsAndBoxesState(gridSize = 4): DotsAndBoxesState {
  return {
    gridSize,
    hEdges: Array.from({ length: gridSize + 1 }, () => Array(gridSize).fill(null)),
    vEdges: Array.from({ length: gridSize }, () => Array(gridSize + 1).fill(null)),
    boxes: Array.from({ length: gridSize }, () => Array(gridSize).fill(null)),
    turn: 1,
    scores: { p1: 0, p2: 0 },
    winner: null,
  };
}

function countBoxSides(state: DotsAndBoxesState, r: number, c: number): number {
  let count = 0;
  if (state.hEdges[r][c] !== null) count++;
  if (state.hEdges[r + 1][c] !== null) count++;
  if (state.vEdges[r][c] !== null) count++;
  if (state.vEdges[r][c + 1] !== null) count++;
  return count;
}

export function applyDotsMove(
  state: DotsAndBoxesState,
  move: DotsMove
): { nextState: DotsAndBoxesState; capturedBoxes: number } {
  if (state.winner !== null) return { nextState: state, capturedBoxes: 0 };

  const { orientation, row, col } = move;
  if (orientation === 'h' && state.hEdges[row]?.[col] !== null) {
    return { nextState: state, capturedBoxes: 0 };
  }
  if (orientation === 'v' && state.vEdges[row]?.[col] !== null) {
    return { nextState: state, capturedBoxes: 0 };
  }

  const hEdges = state.hEdges.map((r) => [...r]);
  const vEdges = state.vEdges.map((r) => [...r]);
  const boxes = state.boxes.map((r) => [...r]);

  if (orientation === 'h') hEdges[row][col] = state.turn;
  else vEdges[row][col] = state.turn;

  const tempState: DotsAndBoxesState = {
    ...state,
    hEdges,
    vEdges,
    boxes,
  };

  let capturedBoxes = 0;
  const n = state.gridSize;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (boxes[r][c] === null && countBoxSides(tempState, r, c) === 4) {
        boxes[r][c] = state.turn;
        capturedBoxes++;
      }
    }
  }

  const p1 = state.scores.p1 + (state.turn === 1 ? capturedBoxes : 0);
  const p2 = state.scores.p2 + (state.turn === 2 ? capturedBoxes : 0);
  const totalBoxes = n * n;

  let winner: DotsAndBoxesState['winner'] = null;
  if (p1 + p2 === totalBoxes) {
    winner = p1 > p2 ? 1 : p2 > p1 ? 2 : 'DRAW';
  }

  return {
    capturedBoxes,
    nextState: {
      ...tempState,
      scores: { p1, p2 },
      turn: capturedBoxes > 0 || winner !== null ? state.turn : state.turn === 1 ? 2 : 1,
      winner,
    },
  };
}

export function getAvailableDotsMoves(state: DotsAndBoxesState): DotsMove[] {
  const moves: DotsMove[] = [];
  const n = state.gridSize;
  for (let r = 0; r <= n; r++) {
    for (let c = 0; c < n; c++) {
      if (state.hEdges[r][c] === null) moves.push({ orientation: 'h', row: r, col: c });
    }
  }
  for (let r = 0; r < n; r++) {
    for (let c = 0; c <= n; c++) {
      if (state.vEdges[r][c] === null) moves.push({ orientation: 'v', row: r, col: c });
    }
  }
  return moves;
}

export function pickDotsAiMove(
  state: DotsAndBoxesState,
  difficulty: AiDifficulty = 'medio'
): DotsMove | null {
  const moves = getAvailableDotsMoves(state);
  if (moves.length === 0) return null;

  if (difficulty === 'facil') {
    return pickRandom(moves);
  }

  // 1. Capture any box if possible
  for (const move of moves) {
    const { capturedBoxes } = applyDotsMove(state, move);
    if (capturedBoxes > 0) return move;
  }

  // 2. Prefer moves that do not create a 3-sided box for the opponent
  const safeMoves = moves.filter((move) => {
    const { nextState } = applyDotsMove(state, move);
    for (let r = 0; r < nextState.gridSize; r++) {
      for (let c = 0; c < nextState.gridSize; c++) {
        if (nextState.boxes[r][c] === null && countBoxSides(nextState, r, c) === 3) {
          return false;
        }
      }
    }
    return true;
  });

  const pool = safeMoves.length > 0 ? safeMoves : moves;

  if (difficulty === 'medio') {
    return pickRandom(pool);
  }

  // Avançado: evita o lance que entrega mais caixas para o adversário no próximo turno.
  let bestMove = pool[0];
  let bestScore = -Infinity;

  for (const move of pool) {
    const { nextState, capturedBoxes } = applyDotsMove(state, move);
    let opponentBest = 0;
    for (const reply of getAvailableDotsMoves(nextState)) {
      const { capturedBoxes: replyBoxes } = applyDotsMove(nextState, reply);
      opponentBest = Math.max(opponentBest, replyBoxes);
    }
    const score = capturedBoxes * 10 - opponentBest + Math.random() * 0.5;
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}
