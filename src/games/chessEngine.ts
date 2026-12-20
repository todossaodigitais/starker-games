import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type ChessColor = 'w' | 'b';
export type PieceType = 'P' | 'N' | 'B' | 'R' | 'Q' | 'K';

export interface ChessPiece {
  color: ChessColor;
  type: PieceType;
}

export interface ChessSquare {
  row: number; // 0 (rank 8) .. 7 (rank 1)
  col: number; // 0 (a) .. 7 (h)
}

export interface ChessMove {
  from: ChessSquare;
  to: ChessSquare;
  promotion?: PieceType;
  isCastle?: 'K' | 'Q';
  isEnPassant?: boolean;
}

export interface ChessState {
  board: (ChessPiece | null)[][];
  turn: ChessColor;
  castling: { wK: boolean; wQ: boolean; bK: boolean; bQ: boolean };
  enPassantTarget: ChessSquare | null;
  status: 'playing' | 'check' | 'checkmate' | 'stalemate';
  winner: ChessColor | 'DRAW' | null;
  moveHistory: string[];
}

const PIECE_VALUES: Record<PieceType, number> = {
  P: 100,
  N: 320,
  B: 330,
  R: 500,
  Q: 900,
  K: 20000,
};

export function createInitialChessState(): ChessState {
  const backRank: PieceType[] = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
  const board: (ChessPiece | null)[][] = Array.from({ length: 8 }, () => Array(8).fill(null));

  for (let c = 0; c < 8; c++) {
    board[0][c] = { color: 'b', type: backRank[c] };
    board[1][c] = { color: 'b', type: 'P' };
    board[6][c] = { color: 'w', type: 'P' };
    board[7][c] = { color: 'w', type: backRank[c] };
  }

  return {
    board,
    turn: 'w',
    castling: { wK: true, wQ: true, bK: true, bQ: true },
    enPassantTarget: null,
    status: 'playing',
    winner: null,
    moveHistory: [],
  };
}

function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function squareToNotation(sq: ChessSquare): string {
  const files = 'abcdefgh';
  return `${files[sq.col]}${8 - sq.row}`;
}

function generatePseudoMoves(state: ChessState, color: ChessColor): ChessMove[] {
  const moves: ChessMove[] = [];
  const { board, enPassantTarget, castling } = state;

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = board[r][c];
      if (!piece || piece.color !== color) continue;
      const from = { row: r, col: c };

      if (piece.type === 'P') {
        const dir = color === 'w' ? -1 : 1;
        const startRow = color === 'w' ? 6 : 1;
        const promoRow = color === 'w' ? 0 : 7;

        if (inBounds(r + dir, c) && !board[r + dir][c]) {
          moves.push({
            from,
            to: { row: r + dir, col: c },
            promotion: r + dir === promoRow ? 'Q' : undefined,
          });
          if (r === startRow && !board[r + dir * 2][c]) {
            moves.push({ from, to: { row: r + dir * 2, col: c } });
          }
        }

        for (const dc of [-1, 1]) {
          const nr = r + dir;
          const nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (target && target.color !== color) {
            moves.push({
              from,
              to: { row: nr, col: nc },
              promotion: nr === promoRow ? 'Q' : undefined,
            });
          } else if (enPassantTarget && enPassantTarget.row === nr && enPassantTarget.col === nc) {
            moves.push({ from, to: { row: nr, col: nc }, isEnPassant: true });
          }
        }
      } else if (piece.type === 'N') {
        const jumps = [
          [-2, -1],
          [-2, 1],
          [-1, -2],
          [-1, 2],
          [1, -2],
          [1, 2],
          [2, -1],
          [2, 1],
        ];
        for (const [dr, dc] of jumps) {
          const nr = r + dr;
          const nc = c + dc;
          if (!inBounds(nr, nc)) continue;
          const target = board[nr][nc];
          if (!target || target.color !== color) {
            moves.push({ from, to: { row: nr, col: nc } });
          }
        }
      } else if (piece.type === 'B' || piece.type === 'R' || piece.type === 'Q') {
        const dirs: number[][] = [];
        if (piece.type === 'B' || piece.type === 'Q') dirs.push([-1, -1], [-1, 1], [1, -1], [1, 1]);
        if (piece.type === 'R' || piece.type === 'Q') dirs.push([-1, 0], [1, 0], [0, -1], [0, 1]);

        for (const [dr, dc] of dirs) {
          let nr = r + dr;
          let nc = c + dc;
          while (inBounds(nr, nc)) {
            const target = board[nr][nc];
            if (!target) {
              moves.push({ from, to: { row: nr, col: nc } });
            } else {
              if (target.color !== color) moves.push({ from, to: { row: nr, col: nc } });
              break;
            }
            nr += dr;
            nc += dc;
          }
        }
      } else if (piece.type === 'K') {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            if (dr === 0 && dc === 0) continue;
            const nr = r + dr;
            const nc = c + dc;
            if (!inBounds(nr, nc)) continue;
            const target = board[nr][nc];
            if (!target || target.color !== color) {
              moves.push({ from, to: { row: nr, col: nc } });
            }
          }
        }

        // Castling
        const homeRow = color === 'w' ? 7 : 0;
        if (r === homeRow && c === 4) {
          const canK = color === 'w' ? castling.wK : castling.bK;
          const canQ = color === 'w' ? castling.wQ : castling.bQ;
          if (canK && !board[homeRow][5] && !board[homeRow][6]) {
            moves.push({ from, to: { row: homeRow, col: 6 }, isCastle: 'K' });
          }
          if (canQ && !board[homeRow][3] && !board[homeRow][2] && !board[homeRow][1]) {
            moves.push({ from, to: { row: homeRow, col: 2 }, isCastle: 'Q' });
          }
        }
      }
    }
  }

  return moves;
}

export function isSquareAttacked(
  board: (ChessPiece | null)[][],
  sq: ChessSquare,
  byColor: ChessColor
): boolean {
  // Check pawn attacks
  const pawnDir = byColor === 'w' ? 1 : -1;
  for (const dc of [-1, 1]) {
    const pr = sq.row + pawnDir;
    const pc = sq.col + dc;
    if (inBounds(pr, pc) && board[pr][pc]?.color === byColor && board[pr][pc]?.type === 'P') {
      return true;
    }
  }

  // Knights
  const jumps = [
    [-2, -1],
    [-2, 1],
    [-1, -2],
    [-1, 2],
    [1, -2],
    [1, 2],
    [2, -1],
    [2, 1],
  ];
  for (const [dr, dc] of jumps) {
    const nr = sq.row + dr;
    const nc = sq.col + dc;
    if (inBounds(nr, nc) && board[nr][nc]?.color === byColor && board[nr][nc]?.type === 'N') {
      return true;
    }
  }

  // Kings
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = sq.row + dr;
      const nc = sq.col + dc;
      if (inBounds(nr, nc) && board[nr][nc]?.color === byColor && board[nr][nc]?.type === 'K') {
        return true;
      }
    }
  }

  // Sliders
  const ortho = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];
  for (const [dr, dc] of ortho) {
    let nr = sq.row + dr;
    let nc = sq.col + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p.color === byColor && (p.type === 'R' || p.type === 'Q')) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  const diag = [
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];
  for (const [dr, dc] of diag) {
    let nr = sq.row + dr;
    let nc = sq.col + dc;
    while (inBounds(nr, nc)) {
      const p = board[nr][nc];
      if (p) {
        if (p.color === byColor && (p.type === 'B' || p.type === 'Q')) return true;
        break;
      }
      nr += dr;
      nc += dc;
    }
  }

  return false;
}

function findKing(board: (ChessPiece | null)[][], color: ChessColor): ChessSquare | null {
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if (board[r][c]?.color === color && board[r][c]?.type === 'K') {
        return { row: r, col: c };
      }
    }
  }
  return null;
}

function applyMoveRaw(state: ChessState, move: ChessMove): ChessState {
  const board = state.board.map((row) => [...row]);
  const moving = board[move.from.row][move.from.col]!;
  const captured = board[move.to.row][move.to.col];

  board[move.from.row][move.from.col] = null;
  board[move.to.row][move.to.col] = move.promotion
    ? { color: moving.color, type: move.promotion }
    : moving;

  if (move.isEnPassant) {
    board[move.from.row][move.to.col] = null;
  }

  if (move.isCastle === 'K') {
    const r = move.from.row;
    board[r][5] = board[r][7];
    board[r][7] = null;
  } else if (move.isCastle === 'Q') {
    const r = move.from.row;
    board[r][3] = board[r][0];
    board[r][0] = null;
  }

  const castling = { ...state.castling };
  if (moving.type === 'K') {
    if (moving.color === 'w') {
      castling.wK = false;
      castling.wQ = false;
    } else {
      castling.bK = false;
      castling.bQ = false;
    }
  }
  if (moving.type === 'R') {
    if (move.from.row === 7 && move.from.col === 0) castling.wQ = false;
    if (move.from.row === 7 && move.from.col === 7) castling.wK = false;
    if (move.from.row === 0 && move.from.col === 0) castling.bQ = false;
    if (move.from.row === 0 && move.from.col === 7) castling.bK = false;
  }

  let enPassantTarget: ChessSquare | null = null;
  if (moving.type === 'P' && Math.abs(move.to.row - move.from.row) === 2) {
    enPassantTarget = {
      row: (move.from.row + move.to.row) / 2,
      col: move.from.col,
    };
  }

  const nextTurn: ChessColor = state.turn === 'w' ? 'b' : 'w';
  const notation = move.isCastle
    ? move.isCastle === 'K'
      ? 'O-O'
      : 'O-O-O'
    : `${moving.type === 'P' ? '' : moving.type}${squareToNotation(move.from)}${
        captured || move.isEnPassant ? 'x' : '→'
      }${squareToNotation(move.to)}`;

  return {
    board,
    turn: nextTurn,
    castling,
    enPassantTarget,
    status: 'playing',
    winner: null,
    moveHistory: [notation, ...state.moveHistory],
  };
}

export function getLegalChessMoves(state: ChessState, color: ChessColor = state.turn): ChessMove[] {
  const enemy: ChessColor = color === 'w' ? 'b' : 'w';
  const pseudo = generatePseudoMoves(state, color);

  return pseudo.filter((move) => {
    if (move.isCastle) {
      const kingPos = findKing(state.board, color);
      if (!kingPos || isSquareAttacked(state.board, kingPos, enemy)) return false;
      const passCol = move.isCastle === 'K' ? 5 : 3;
      if (isSquareAttacked(state.board, { row: kingPos.row, col: passCol }, enemy)) return false;
    }
    const next = applyMoveRaw(state, move);
    const nextKing = findKing(next.board, color);
    if (!nextKing) return false;
    return !isSquareAttacked(next.board, nextKing, enemy);
  });
}

export function applyChessMove(state: ChessState, move: ChessMove): ChessState {
  const next = applyMoveRaw(state, move);
  const nextEnemy: ChessColor = next.turn === 'w' ? 'b' : 'w';
  const king = findKing(next.board, next.turn);
  const inCheck = king ? isSquareAttacked(next.board, king, nextEnemy) : false;
  const legalResponses = getLegalChessMoves(next, next.turn);

  if (legalResponses.length === 0) {
    return {
      ...next,
      status: inCheck ? 'checkmate' : 'stalemate',
      winner: inCheck ? nextEnemy : 'DRAW',
    };
  }

  return {
    ...next,
    status: inCheck ? 'check' : 'playing',
  };
}

function evaluateBoard(board: (ChessPiece | null)[][]): number {
  let score = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (!p) continue;
      const centerBonus = r >= 2 && r <= 5 && c >= 2 && c <= 5 ? 12 : 0;
      const val = PIECE_VALUES[p.type] + centerBonus;
      score += p.color === 'b' ? val : -val;
    }
  }
  return score;
}

export function pickAiChessMove(
  state: ChessState,
  difficulty: AiDifficulty = 'medio'
): ChessMove | null {
  const legal = getLegalChessMoves(state, 'b');
  if (legal.length === 0) return null;

  if (difficulty === 'facil') {
    // Erra com frequência, mas ainda gosta de uma captura óbvia.
    const captures = legal.filter((move) => state.board[move.to.row][move.to.col] !== null);
    const pool = captures.length > 0 && Math.random() < 0.4 ? captures : legal;
    return pickRandom(pool);
  }

  const isAdvanced = difficulty === 'avancado';
  let bestMove = legal[0];
  let bestScore = -Infinity;

  for (const move of legal) {
    const afterAi = applyChessMove(state, move);
    if (afterAi.status === 'checkmate') return move;

    // 1-ply reply worst-case (fast & solid tactical AI)
    const whiteReplies = getLegalChessMoves(afterAi, 'w');
    let worstForAi = evaluateBoard(afterAi.board);
    if (whiteReplies.length > 0) {
      const replies = isAdvanced ? whiteReplies : whiteReplies.slice(0, 24);
      let minReplyScore = Infinity;
      for (const reply of replies) {
        const afterWhite = applyMoveRaw(afterAi, reply);
        const s = evaluateBoard(afterWhite.board);
        if (s < minReplyScore) minReplyScore = s;
      }
      worstForAi = minReplyScore;
    }

    // O nível médio às vezes se distrai; o avançado joga sempre o melhor avaliado.
    const jitter = isAdvanced ? 0 : Math.random() * 4;
    if (worstForAi + jitter > bestScore) {
      bestScore = worstForAi + jitter;
      bestMove = move;
    }
  }

  return bestMove;
}
