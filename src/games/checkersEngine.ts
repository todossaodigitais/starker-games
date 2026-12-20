import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type CheckersColor = 'ivory' | 'dark';

export interface CheckersPiece {
  color: CheckersColor;
  king: boolean;
}

export interface CheckersSquare {
  row: number;
  col: number;
}

export interface CheckersMove {
  from: CheckersSquare;
  to: CheckersSquare;
  captures: CheckersSquare[];
  promotes: boolean;
}

export interface CheckersState {
  board: (CheckersPiece | null)[][];
  turn: CheckersColor;
  winner: CheckersColor | 'DRAW' | null;
  moveHistory: string[];
}

export function createInitialCheckersState(): CheckersState {
  const board: (CheckersPiece | null)[][] = Array.from({ length: 8 }, () => Array(8).fill(null));
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      if ((r + c) % 2 === 1) {
        if (r < 3) board[r][c] = { color: 'dark', king: false };
        else if (r > 4) board[r][c] = { color: 'ivory', king: false };
      }
    }
  }
  return {
    board,
    turn: 'ivory',
    winner: null,
    moveHistory: [],
  };
}

function inBounds(r: number, c: number): boolean {
  return r >= 0 && r < 8 && c >= 0 && c < 8;
}

function sqNotation(sq: CheckersSquare): string {
  return `${'abcdefgh'[sq.col]}${8 - sq.row}`;
}

function findCaptureSequences(
  board: (CheckersPiece | null)[][],
  from: CheckersSquare,
  piece: CheckersPiece,
  alreadyCaptured: CheckersSquare[]
): CheckersMove[] {
  const results: CheckersMove[] = [];
  const dirs = [
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];

  const isCaptured = (r: number, c: number) =>
    alreadyCaptured.some((cap) => cap.row === r && cap.col === c);

  if (!piece.king) {
    for (const [dr, dc] of dirs) {
      const mr = from.row + dr;
      const mc = from.col + dc;
      const lr = from.row + dr * 2;
      const lc = from.col + dc * 2;
      if (!inBounds(lr, lc)) continue;
      const mid = board[mr][mc];
      if (mid && mid.color !== piece.color && !isCaptured(mr, mc) && !board[lr][lc]) {
        const nextBoard = board.map((row) => [...row]);
        nextBoard[from.row][from.col] = null;
        nextBoard[mr][mc] = null;
        nextBoard[lr][lc] = piece;
        const nextCaps = [...alreadyCaptured, { row: mr, col: mc }];
        const followUps = findCaptureSequences(nextBoard, { row: lr, col: lc }, piece, nextCaps);
        if (followUps.length > 0) {
          for (const sub of followUps) {
            results.push({
              from,
              to: sub.to,
              captures: sub.captures,
              promotes:
                (piece.color === 'ivory' && sub.to.row === 0) ||
                (piece.color === 'dark' && sub.to.row === 7),
            });
          }
        } else {
          results.push({
            from,
            to: { row: lr, col: lc },
            captures: nextCaps,
            promotes:
              (piece.color === 'ivory' && lr === 0) || (piece.color === 'dark' && lr === 7),
          });
        }
      }
    }
  } else {
    // Flying King diagonal captures
    for (const [dr, dc] of dirs) {
      let r = from.row + dr;
      let c = from.col + dc;
      let enemySq: CheckersSquare | null = null;
      while (inBounds(r, c)) {
        const cell = board[r][c];
        if (!cell) {
          if (enemySq) {
            const nextBoard = board.map((row) => [...row]);
            nextBoard[from.row][from.col] = null;
            nextBoard[enemySq.row][enemySq.col] = null;
            nextBoard[r][c] = piece;
            const nextCaps = [...alreadyCaptured, enemySq];
            const followUps = findCaptureSequences(nextBoard, { row: r, col: c }, piece, nextCaps);
            if (followUps.length > 0) {
              for (const sub of followUps) {
                results.push({ from, to: sub.to, captures: sub.captures, promotes: false });
              }
            } else {
              results.push({
                from,
                to: { row: r, col: c },
                captures: nextCaps,
                promotes: false,
              });
            }
          }
        } else if (cell.color === piece.color || isCaptured(r, c)) {
          break;
        } else {
          if (enemySq) break;
          enemySq = { row: r, col: c };
        }
        r += dr;
        c += dc;
      }
    }
  }

  return results;
}

export function getLegalCheckersMoves(
  state: CheckersState,
  color: CheckersColor = state.turn
): CheckersMove[] {
  const captureMoves: CheckersMove[] = [];
  const quietMoves: CheckersMove[] = [];

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const piece = state.board[r][c];
      if (!piece || piece.color !== color) continue;
      const from = { row: r, col: c };

      captureMoves.push(...findCaptureSequences(state.board, from, piece, []));

      if (!piece.king) {
        const forward = color === 'ivory' ? -1 : 1;
        for (const dc of [-1, 1]) {
          const nr = r + forward;
          const nc = c + dc;
          if (inBounds(nr, nc) && !state.board[nr][nc]) {
            quietMoves.push({
              from,
              to: { row: nr, col: nc },
              captures: [],
              promotes: (color === 'ivory' && nr === 0) || (color === 'dark' && nr === 7),
            });
          }
        }
      } else {
        for (const [dr, dc] of [
          [-1, -1],
          [-1, 1],
          [1, -1],
          [1, 1],
        ]) {
          let nr = r + dr;
          let nc = c + dc;
          while (inBounds(nr, nc) && !state.board[nr][nc]) {
            quietMoves.push({
              from,
              to: { row: nr, col: nc },
              captures: [],
              promotes: false,
            });
            nr += dr;
            nc += dc;
          }
        }
      }
    }
  }

  // Mandatory capture by maximum number of pieces (as shown in reference rules!)
  if (captureMoves.length > 0) {
    const maxCaps = Math.max(...captureMoves.map((m) => m.captures.length));
    return captureMoves.filter((m) => m.captures.length === maxCaps);
  }

  return quietMoves;
}

export function countCheckersPieces(board: (CheckersPiece | null)[][]): {
  ivory: number;
  dark: number;
} {
  let ivory = 0;
  let dark = 0;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const p = board[r][c];
      if (p?.color === 'ivory') ivory++;
      else if (p?.color === 'dark') dark++;
    }
  }
  return { ivory, dark };
}

export function applyCheckersMove(state: CheckersState, move: CheckersMove): CheckersState {
  const board = state.board.map((row) => [...row]);
  const moving = board[move.from.row][move.from.col]!;
  board[move.from.row][move.from.col] = null;
  for (const cap of move.captures) {
    board[cap.row][cap.col] = null;
  }
  board[move.to.row][move.to.col] = {
    color: moving.color,
    king: moving.king || move.promotes,
  };

  const nextTurn: CheckersColor = state.turn === 'ivory' ? 'dark' : 'ivory';
  const label = state.turn === 'ivory' ? 'Marfim' : 'Preto';
  const entry = `${label} · ${sqNotation(move.from)} ${
    move.captures.length > 0 ? `×(${move.captures.length})` : '→'
  } ${sqNotation(move.to)}`;

  const nextBase: CheckersState = {
    board,
    turn: nextTurn,
    winner: null,
    moveHistory: [entry, ...state.moveHistory],
  };

  const counts = countCheckersPieces(board);
  if (counts.ivory === 0) return { ...nextBase, winner: 'dark' };
  if (counts.dark === 0) return { ...nextBase, winner: 'ivory' };

  const responses = getLegalCheckersMoves(nextBase, nextTurn);
  if (responses.length === 0) {
    return { ...nextBase, winner: state.turn };
  }

  return nextBase;
}

export function pickAiCheckersMove(
  state: CheckersState,
  difficulty: AiDifficulty = 'medio'
): CheckersMove | null {
  const legal = getLegalCheckersMoves(state, state.turn);
  if (legal.length === 0) return null;

  if (difficulty === 'facil') {
    return pickRandom(legal);
  }

  let best = legal[0];
  let bestScore = -Infinity;

  for (const move of legal) {
    let score = move.captures.length * 120 + (move.promotes ? 80 : 0);
    // Prefer center control
    if (move.to.row >= 2 && move.to.row <= 5 && move.to.col >= 2 && move.to.col <= 5) {
      score += 18;
    }
    const next = applyCheckersMove(state, move);
    if (next.winner === state.turn) return move;

    // Penalize if opponent immediately gets a bigger capture
    const oppMoves = getLegalCheckersMoves(next, next.turn);
    const maxOppCap = oppMoves.reduce((mx, m) => Math.max(mx, m.captures.length), 0);
    score -= maxOppCap * 100;

    if (difficulty === 'avancado') {
      // Olha a melhor resposta do adversário e o material que sobra.
      let worstMaterial = Infinity;
      for (const reply of oppMoves) {
        const afterReply = applyCheckersMove(next, reply);
        const counts = countCheckersPieces(afterReply.board);
        const material =
          state.turn === 'ivory'
            ? counts.ivory - counts.dark
            : counts.dark - counts.ivory;
        worstMaterial = Math.min(worstMaterial, material);
      }
      score += (worstMaterial === Infinity ? 0 : worstMaterial) * 10;
    } else {
      score += Math.random() * 5;
    }

    if (score > bestScore) {
      bestScore = score;
      best = move;
    }
  }

  return best;
}
