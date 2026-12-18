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

export function pickBestTicTacToeMove(board: TicTacToeMark[], aiMark: 'X' | 'O'): number {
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
