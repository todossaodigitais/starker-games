import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type TicTacToeMark = 'X' | 'O' | null;

export interface TicTacToeResult {
  winner: 'X' | 'O' | 'DRAW' | null;
  line: number[] | null;
}

const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function evaluateTicTacToe(board: TicTacToeMark[]): TicTacToeResult {
  for (const line of WIN_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: 'DRAW', line: null };
  }
  return { winner: null, line: null };
}

function emptyCells(board: TicTacToeMark[]): number[] {
  return board.reduce<number[]>((acc, cell, idx) => {
    if (cell === null) acc.push(idx);
    return acc;
  }, []);
}

function pickHeuristicMove(board: TicTacToeMark[], aiMark: 'X' | 'O'): number {
  const humanMark: 'X' | 'O' = aiMark === 'X' ? 'O' : 'X';

  // 1. Win if possible
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const next = [...board];
      next[i] = aiMark;
      if (evaluateTicTacToe(next).winner === aiMark) return i;
    }
  }

  // 2. Block immediate threat
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const next = [...board];
      next[i] = humanMark;
      if (evaluateTicTacToe(next).winner === humanMark) return i;
    }
  }

  // 3. Center, corners, sides
  const priority = [4, 0, 2, 6, 8, 1, 3, 5, 7];
  for (const idx of priority) {
    if (board[idx] === null) return idx;
  }

  return -1;
}

function minimax(
  board: TicTacToeMark[],
  aiMark: 'X' | 'O',
  current: 'X' | 'O',
  depth: number
): number {
  const result = evaluateTicTacToe(board);
  if (result.winner === aiMark) return 10 - depth;
  if (result.winner === 'DRAW') return 0;
  if (result.winner !== null) return depth - 10;

  const maximizing = current === aiMark;
  let best = maximizing ? -Infinity : Infinity;

  for (const idx of emptyCells(board)) {
    board[idx] = current;
    const score = minimax(board, aiMark, current === 'X' ? 'O' : 'X', depth + 1);
    board[idx] = null;
    best = maximizing ? Math.max(best, score) : Math.min(best, score);
  }

  return best;
}

function pickPerfectMove(board: TicTacToeMark[], aiMark: 'X' | 'O'): number {
  let bestMove = -1;
  let bestScore = -Infinity;

  for (const idx of emptyCells(board)) {
    const next = [...board];
    next[idx] = aiMark;
    const score = minimax(next, aiMark, aiMark === 'X' ? 'O' : 'X', 1);
    if (score > bestScore) {
      bestScore = score;
      bestMove = idx;
    }
  }

  return bestMove;
}

export function pickBestTicTacToeMove(
  board: TicTacToeMark[],
  aiMark: 'X' | 'O',
  difficulty: AiDifficulty = 'medio'
): number {
  if (emptyCells(board).length === 0) return -1;

  if (difficulty === 'facil') {
    // Às vezes acerta, mas costuma jogar no aleatório para dar chance ao humano.
    if (Math.random() < 0.2) return pickHeuristicMove(board, aiMark);
    return pickRandom(emptyCells(board)) ?? -1;
  }

  if (difficulty === 'medio') {
    return pickHeuristicMove(board, aiMark);
  }

  return pickPerfectMove(board, aiMark);
}
