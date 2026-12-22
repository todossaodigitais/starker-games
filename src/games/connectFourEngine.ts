import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type ConnectFourCell = 1 | 2 | null;

export const CONNECT_FOUR_ROWS = 6;
export const CONNECT_FOUR_COLS = 7;

export interface ConnectFourSquare {
  row: number;
  col: number;
}

export interface ConnectFourState {
  /** Linha 0 é o topo; a peça cai para a linha vazia mais baixa da coluna. */
  board: ConnectFourCell[][];
  turn: 1 | 2;
  winner: 1 | 2 | 'DRAW' | null;
  winLine: ConnectFourSquare[];
  lastMove: ConnectFourSquare | null;
  moveHistory: string[];
}

export function createConnectFourState(): ConnectFourState {
  return {
    board: Array.from({ length: CONNECT_FOUR_ROWS }, () =>
      Array<ConnectFourCell>(CONNECT_FOUR_COLS).fill(null)
    ),
    turn: 1,
    winner: null,
    winLine: [],
    lastMove: null,
    moveHistory: [],
  };
}

/** Retorna a linha onde a peça cairia, ou -1 se a coluna estiver cheia. */
export function getDropRow(board: ConnectFourCell[][], col: number): number {
  for (let row = CONNECT_FOUR_ROWS - 1; row >= 0; row--) {
    if (board[row][col] === null) return row;
  }
  return -1;
}

export function getLegalConnectFourColumns(state: ConnectFourState): number[] {
  if (state.winner !== null) return [];
  const columns: number[] = [];
  for (let col = 0; col < CONNECT_FOUR_COLS; col++) {
    if (getDropRow(state.board, col) !== -1) columns.push(col);
  }
  return columns;
}

/** Procura a linha de quatro peças que passa pela última peça jogada. */
export function findWinningLine(
  board: ConnectFourCell[][],
  row: number,
  col: number
): ConnectFourSquare[] {
  const player = board[row]?.[col];
  if (!player) return [];

  const directions: Array<[number, number]> = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];

  for (const [dr, dc] of directions) {
    const line: ConnectFourSquare[] = [{ row, col }];

    for (const sign of [1, -1] as const) {
      let r = row + dr * sign;
      let c = col + dc * sign;
      while (
        r >= 0 &&
        r < CONNECT_FOUR_ROWS &&
        c >= 0 &&
        c < CONNECT_FOUR_COLS &&
        board[r][c] === player
      ) {
        line.push({ row: r, col: c });
        r += dr * sign;
        c += dc * sign;
      }
    }

    if (line.length >= 4) return line;
  }

  return [];
}

export function applyConnectFourDrop(state: ConnectFourState, col: number): ConnectFourState {
  if (state.winner !== null) return state;
  if (!Number.isInteger(col) || col < 0 || col >= CONNECT_FOUR_COLS) return state;

  const row = getDropRow(state.board, col);
  if (row === -1) return state;

  const board = state.board.map((line) => [...line]);
  board[row][col] = state.turn;

  const winLine = findWinningLine(board, row, col);
  const isFull = board[0].every((cell) => cell !== null);
  const winner = winLine.length >= 4 ? state.turn : isFull ? 'DRAW' : null;
  const label = state.turn === 1 ? 'Jogador 1' : 'Jogador 2';

  return {
    board,
    turn: state.turn === 1 ? 2 : 1,
    winner,
    winLine: winLine.length >= 4 ? winLine : [],
    lastMove: { row, col },
    moveHistory: [`${label} soltou na coluna ${col + 1}`, ...state.moveHistory],
  };
}

function isBoardFull(board: ConnectFourCell[][]): boolean {
  return board[0].every((cell) => cell !== null);
}

function evaluateWindow(window: ConnectFourCell[], aiPlayer: 1 | 2): number {
  let own = 0;
  let rival = 0;
  for (const cell of window) {
    if (cell === aiPlayer) own++;
    else if (cell !== null) rival++;
  }

  if (own > 0 && rival > 0) return 0;
  if (own === 4) return 100_000;
  if (rival === 4) return -100_000;
  if (own === 3) return 90;
  if (own === 2) return 10;
  if (own === 1) return 1;
  if (rival === 3) return -100;
  if (rival === 2) return -11;
  if (rival === 1) return -1;
  return 0;
}

function evaluateBoard(board: ConnectFourCell[][], aiPlayer: 1 | 2): number {
  let score = 0;

  // Valoriza o controle das colunas centrais.
  for (let row = 0; row < CONNECT_FOUR_ROWS; row++) {
    const cell = board[row][3];
    if (cell === aiPlayer) score += 6;
    else if (cell !== null) score -= 6;
  }

  const windows: ConnectFourCell[][] = [];

  for (let row = 0; row < CONNECT_FOUR_ROWS; row++) {
    for (let col = 0; col < CONNECT_FOUR_COLS; col++) {
      if (col + 3 < CONNECT_FOUR_COLS) {
        windows.push([board[row][col], board[row][col + 1], board[row][col + 2], board[row][col + 3]]);
      }
      if (row + 3 < CONNECT_FOUR_ROWS) {
        windows.push([board[row][col], board[row + 1][col], board[row + 2][col], board[row + 3][col]]);
      }
      if (row + 3 < CONNECT_FOUR_ROWS && col + 3 < CONNECT_FOUR_COLS) {
        windows.push([
          board[row][col],
          board[row + 1][col + 1],
          board[row + 2][col + 2],
          board[row + 3][col + 3],
        ]);
      }
      if (row + 3 < CONNECT_FOUR_ROWS && col - 3 >= 0) {
        windows.push([
          board[row][col],
          board[row + 1][col - 1],
          board[row + 2][col - 2],
          board[row + 3][col - 3],
        ]);
      }
    }
  }

  for (const window of windows) score += evaluateWindow(window, aiPlayer);
  return score;
}

const COLUMN_ORDER = [3, 2, 4, 1, 5, 0, 6];

function search(
  board: ConnectFourCell[][],
  depth: number,
  toMove: 1 | 2,
  aiPlayer: 1 | 2,
  alpha: number,
  beta: number,
  lastDrop: { row: number; col: number } | null
): number {
  if (lastDrop) {
    const line = findWinningLine(board, lastDrop.row, lastDrop.col);
    if (line.length >= 4) {
      const winner = board[lastDrop.row][lastDrop.col];
      return winner === aiPlayer ? 1_000_000 + depth : -1_000_000 - depth;
    }
  }

  if (depth === 0 || isBoardFull(board)) return evaluateBoard(board, aiPlayer);

  const columns = COLUMN_ORDER.filter((col) => getDropRow(board, col) !== -1);
  if (columns.length === 0) return evaluateBoard(board, aiPlayer);

  if (toMove === aiPlayer) {
    let best = -Infinity;
    for (const col of columns) {
      const row = getDropRow(board, col);
      const nextBoard = board.map((line) => [...line]);
      nextBoard[row][col] = toMove;
      const value = search(nextBoard, depth - 1, toMove === 1 ? 2 : 1, aiPlayer, alpha, beta, {
        row,
        col,
      });
      best = Math.max(best, value);
      alpha = Math.max(alpha, value);
      if (alpha >= beta) break;
    }
    return best;
  }

  let best = Infinity;
  for (const col of columns) {
    const row = getDropRow(board, col);
    const nextBoard = board.map((line) => [...line]);
    nextBoard[row][col] = toMove;
    const value = search(nextBoard, depth - 1, toMove === 1 ? 2 : 1, aiPlayer, alpha, beta, {
      row,
      col,
    });
    best = Math.min(best, value);
    beta = Math.min(beta, value);
    if (alpha >= beta) break;
  }
  return best;
}

export function pickConnectFourAiMove(
  state: ConnectFourState,
  difficulty: AiDifficulty = 'medio'
): number | null {
  const legal = getLegalConnectFourColumns(state);
  if (legal.length === 0) return null;

  if (difficulty === 'facil') return pickRandom(legal);

  const me = state.turn;
  const opponent: 1 | 2 = me === 1 ? 2 : 1;

  // 1. Fecha a partida se puder.
  for (const col of legal) {
    const row = getDropRow(state.board, col);
    const board = state.board.map((line) => [...line]);
    board[row][col] = me;
    if (findWinningLine(board, row, col).length >= 4) return col;
  }

  // 2. Bloqueia a vitória imediata do rival.
  for (const col of legal) {
    const row = getDropRow(state.board, col);
    const board = state.board.map((line) => [...line]);
    board[row][col] = opponent;
    if (findWinningLine(board, row, col).length >= 4) return col;
  }

  if (difficulty === 'medio') {
    let best = legal[0];
    let bestScore = -Infinity;
    for (const col of legal) {
      const row = getDropRow(state.board, col);
      const board = state.board.map((line) => [...line]);
      board[row][col] = me;
      const score =
        evaluateBoard(board, me) + (3 - Math.abs(3 - col)) * 4 + Math.random() * 2;
      if (score > bestScore) {
        bestScore = score;
        best = col;
      }
    }
    return best;
  }

  let best = legal[0];
  let bestScore = -Infinity;
  for (const col of legal) {
    const row = getDropRow(state.board, col);
    const board = state.board.map((line) => [...line]);
    board[row][col] = me;
    const value = search(board, 4, opponent, me, -Infinity, Infinity, { row, col });
    if (value > bestScore) {
      bestScore = value;
      best = col;
    }
  }
  return best;
}
