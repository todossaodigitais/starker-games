import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type ReversiCell = 1 | 2 | null;
export type ReversiPlayer = 1 | 2;

export interface ReversiSquare {
  row: number;
  col: number;
}

export interface ReversiMove extends ReversiSquare {
  flips: ReversiSquare[];
}

export interface ReversiState {
  board: ReversiCell[][];
  turn: ReversiPlayer;
  winner: ReversiPlayer | 'DRAW' | null;
  lastMove: { row: number; col: number; flips: number } | null;
  /** Quantas vezes seguidas um jogador precisou passar a vez. */
  passes: number;
  moveHistory: string[];
}

const BOARD_SIZE = 8;

const DIRECTIONS: Array<[number, number]> = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

function inBounds(row: number, col: number): boolean {
  return row >= 0 && row < BOARD_SIZE && col >= 0 && col < BOARD_SIZE;
}

function other(player: ReversiPlayer): ReversiPlayer {
  return player === 1 ? 2 : 1;
}

function squareName(row: number, col: number): string {
  return `${'abcdefgh'[col]}${row + 1}`;
}

/**
 * Reversi: o jogador 1 joga com as peças escuras e começa a partida.
 * O tabuleiro começa com quatro peças cruzadas no centro.
 */
export function createInitialReversiState(): ReversiState {
  const board: ReversiCell[][] = Array.from({ length: BOARD_SIZE }, () =>
    Array<ReversiCell>(BOARD_SIZE).fill(null)
  );

  board[3][3] = 2;
  board[3][4] = 1;
  board[4][3] = 1;
  board[4][4] = 2;

  return {
    board,
    turn: 1,
    winner: null,
    lastMove: null,
    passes: 0,
    moveHistory: [],
  };
}

export function countReversiPieces(board: ReversiCell[][]): { p1: number; p2: number } {
  let p1 = 0;
  let p2 = 0;
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (board[row][col] === 1) p1++;
      else if (board[row][col] === 2) p2++;
    }
  }
  return { p1, p2 };
}

/** Lista as peças que seriam viradas ao colocar uma peça em (row, col). */
export function getReversiFlips(
  board: ReversiCell[][],
  row: number,
  col: number,
  player: ReversiPlayer
): ReversiSquare[] {
  if (!inBounds(row, col) || board[row][col] !== null) return [];

  const rival = other(player);
  const flips: ReversiSquare[] = [];

  for (const [dr, dc] of DIRECTIONS) {
    const path: ReversiSquare[] = [];
    let r = row + dr;
    let c = col + dc;

    while (inBounds(r, c) && board[r][c] === rival) {
      path.push({ row: r, col: c });
      r += dr;
      c += dc;
    }

    if (path.length > 0 && inBounds(r, c) && board[r][c] === player) {
      flips.push(...path);
    }
  }

  return flips;
}

export function getLegalReversiMoves(
  state: ReversiState,
  player: ReversiPlayer = state.turn
): ReversiMove[] {
  if (state.winner !== null) return [];

  const moves: ReversiMove[] = [];
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      if (state.board[row][col] !== null) continue;
      const flips = getReversiFlips(state.board, row, col, player);
      if (flips.length > 0) moves.push({ row, col, flips });
    }
  }
  return moves;
}

export function applyReversiMove(state: ReversiState, row: number, col: number): ReversiState {
  if (state.winner !== null) return state;

  const flips = getReversiFlips(state.board, row, col, state.turn);
  if (flips.length === 0) return state;

  const board = state.board.map((line) => [...line]);
  board[row][col] = state.turn;
  for (const square of flips) board[square.row][square.col] = state.turn;

  const rival = other(state.turn);
  const label = state.turn === 1 ? 'Escuro' : 'Claro';
  const entry = `${label} jogou em ${squareName(row, col)} (+${flips.length})`;

  const base: ReversiState = {
    ...state,
    board,
    lastMove: { row, col, flips: flips.length },
    moveHistory: [entry, ...state.moveHistory],
  };

  const rivalMoves = getLegalReversiMoves({ ...base, turn: rival }, rival);
  if (rivalMoves.length > 0) {
    return { ...base, turn: rival };
  }

  // O rival não tem jogada: passa a vez. Se o jogador atual também não tiver,
  // a partida termina e ganha quem tiver mais peças no tabuleiro.
  const ownMoves = getLegalReversiMoves({ ...base, turn: state.turn }, state.turn);
  if (ownMoves.length > 0) {
    return { ...base, turn: state.turn, passes: state.passes + 1 };
  }

  const counts = countReversiPieces(board);
  const winner: ReversiState['winner'] =
    counts.p1 === counts.p2 ? 'DRAW' : counts.p1 > counts.p2 ? 1 : 2;

  return { ...base, turn: rival, winner, passes: state.passes + 1 };
}

// Pesos posicionais clássicos: cantos valem muito e casas vizinhas aos cantos
// são perigosas porque entregam o canto ao adversário.
const POSITION_WEIGHTS: number[][] = [
  [120, -20, 20, 5, 5, 20, -20, 120],
  [-20, -40, -5, -5, -5, -5, -40, -20],
  [20, -5, 15, 3, 3, 15, -5, 20],
  [5, -5, 3, 3, 3, 3, -5, 5],
  [5, -5, 3, 3, 3, 3, -5, 5],
  [20, -5, 15, 3, 3, 15, -5, 20],
  [-20, -40, -5, -5, -5, -5, -40, -20],
  [120, -20, 20, 5, 5, 20, -20, 120],
];

function evaluateReversi(board: ReversiCell[][], player: ReversiPlayer): number {
  const rival = other(player);
  let score = 0;
  for (let row = 0; row < BOARD_SIZE; row++) {
    for (let col = 0; col < BOARD_SIZE; col++) {
      const cell = board[row][col];
      if (cell === player) score += POSITION_WEIGHTS[row][col];
      else if (cell === rival) score -= POSITION_WEIGHTS[row][col];
    }
  }
  return score;
}

function scoreMove(move: ReversiMove): number {
  const weight = POSITION_WEIGHTS[move.row][move.col];
  return move.flips.length * 2 + weight;
}

export function pickReversiAiMove(
  state: ReversiState,
  difficulty: AiDifficulty = 'medio'
): ReversiMove | null {
  const legal = getLegalReversiMoves(state, state.turn);
  if (legal.length === 0) return null;

  if (difficulty === 'facil') return pickRandom(legal);

  const me = state.turn;

  if (difficulty === 'medio') {
    let best = legal[0];
    let bestScore = -Infinity;
    for (const move of legal) {
      const score = scoreMove(move) + Math.random() * 4;
      if (score > bestScore) {
        bestScore = score;
        best = move;
      }
    }
    return best;
  }

  // Avançado: olha a resposta do adversário e prioriza cantos, mobilidade e
  // estabilidade das peças, sem sacrificar o resultado final.
  let best = legal[0];
  let bestScore = -Infinity;

  for (const move of legal) {
    const next = applyReversiMove(state, move.row, move.col);

    let replyScore = 0;
    if (next.winner !== null) {
      replyScore = next.winner === me ? 500 : next.winner === 'DRAW' ? 0 : -500;
    } else {
      const replies = getLegalReversiMoves(next, next.turn);
      let worst = Infinity;
      for (const reply of replies) {
        const after = applyReversiMove(next, reply.row, reply.col);
        const counts = countReversiPieces(after.board);
        const diff = me === 1 ? counts.p1 - counts.p2 : counts.p2 - counts.p1;
        worst = Math.min(worst, diff);
      }
      replyScore = worst === Infinity ? 0 : worst;
    }

    const score = evaluateReversi(next.board, me) + replyScore * 4 + Math.random();
    if (score > bestScore) {
      bestScore = score;
      best = move;
    }
  }

  return best;
}
