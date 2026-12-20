import { pickRandom, type AiDifficulty } from './difficulty.ts';
import { evaluateTicTacToe, type TicTacToeMark } from './ticTacToeEngine.ts';

export interface UltimateTicTacToeState {
  boards: TicTacToeMark[][]; // 9 boards, each with 9 cells
  macroBoard: (TicTacToeMark | 'DRAW')[]; // winner of each mini-board
  activeBoard: number | null; // 0..8 or null if free move
  turn: 'X' | 'O';
  winner: 'X' | 'O' | 'DRAW' | null;
  winningLine: number[] | null;
}

export function createInitialUltimateState(): UltimateTicTacToeState {
  return {
    boards: Array.from({ length: 9 }, () => Array(9).fill(null)),
    macroBoard: Array(9).fill(null),
    activeBoard: null, // first player can choose any board
    turn: 'X',
    winner: null,
    winningLine: null,
  };
}

export function applyUltimateMove(
  state: UltimateTicTacToeState,
  boardIdx: number,
  cellIdx: number
): UltimateTicTacToeState {
  if (state.winner !== null) return state;

  // Validate board constraint
  if (state.activeBoard !== null && state.activeBoard !== boardIdx) {
    return state;
  }

  // Validate mini-board is not already concluded
  if (state.macroBoard[boardIdx] !== null) {
    return state;
  }

  // Validate cell is empty
  if (state.boards[boardIdx][cellIdx] !== null) {
    return state;
  }

  const nextBoards = state.boards.map((b, i) => (i === boardIdx ? [...b] : b));
  nextBoards[boardIdx][cellIdx] = state.turn;

  // Evaluate if this mini-board was won or drawn
  const nextMacro = [...state.macroBoard];
  const miniRes = evaluateTicTacToe(nextBoards[boardIdx]);
  if (miniRes.winner !== null) {
    nextMacro[boardIdx] = miniRes.winner;
  }

  // Evaluate if macro board was won or drawn
  // For macro evaluation, convert 'DRAW' to null so evaluateTicTacToe can check alignment
  const macroAsMarks: TicTacToeMark[] = nextMacro.map((m) =>
    m === 'X' || m === 'O' ? m : null
  );
  const macroRes = evaluateTicTacToe(macroAsMarks);

  let winner: 'X' | 'O' | 'DRAW' | null = null;
  let winningLine: number[] | null = null;

  if (macroRes.winner === 'X' || macroRes.winner === 'O') {
    winner = macroRes.winner;
    winningLine = macroRes.line;
  } else if (nextMacro.every((m) => m !== null)) {
    // Count wins if full
    const xWins = nextMacro.filter((m) => m === 'X').length;
    const oWins = nextMacro.filter((m) => m === 'O').length;
    winner = xWins > oWins ? 'X' : oWins > xWins ? 'O' : 'DRAW';
  }

  // Next active board is the cellIdx played, UNLESS that board is already resolved
  let nextActiveBoard: number | null = cellIdx;
  if (nextMacro[cellIdx] !== null) {
    // Free move! Can play on any unresolved board
    nextActiveBoard = null;
  }

  return {
    boards: nextBoards,
    macroBoard: nextMacro,
    activeBoard: winner !== null ? null : nextActiveBoard,
    turn: state.turn === 'X' ? 'O' : 'X',
    winner,
    winningLine,
  };
}

export function getLegalUltimateMoves(
  state: UltimateTicTacToeState
): Array<{ boardIdx: number; cellIdx: number }> {
  if (state.winner !== null) return [];
  const moves: Array<{ boardIdx: number; cellIdx: number }> = [];

  const candidateBoards =
    state.activeBoard !== null
      ? [state.activeBoard]
      : Array.from({ length: 9 }, (_, i) => i).filter((i) => state.macroBoard[i] === null);

  for (const bIdx of candidateBoards) {
    if (state.macroBoard[bIdx] !== null) continue;
    for (let cIdx = 0; cIdx < 9; cIdx++) {
      if (state.boards[bIdx][cIdx] === null) {
        moves.push({ boardIdx: bIdx, cellIdx: cIdx });
      }
    }
  }

  return moves;
}

const PREFERRED_CELLS = [4, 0, 2, 6, 8, 1, 3, 5, 7];

export function pickUltimateAiMove(
  state: UltimateTicTacToeState,
  difficulty: AiDifficulty = 'medio'
): { boardIdx: number; cellIdx: number } | null {
  const legal = getLegalUltimateMoves(state);
  if (legal.length === 0) return null;

  if (difficulty === 'facil') {
    return pickRandom(legal);
  }

  const aiMark = state.turn;
  const humanMark = aiMark === 'X' ? 'O' : 'X';

  // 1. Check if any move immediately wins a mini-board
  for (const move of legal) {
    const next = applyUltimateMove(state, move.boardIdx, move.cellIdx);
    if (next.macroBoard[move.boardIdx] === aiMark) {
      // If it also wins the whole game, definitely pick it!
      if (next.winner === aiMark) return move;
      return move;
    }
  }

  // 2. Block immediate mini-board win by opponent
  for (const move of legal) {
    const testBoard = [...state.boards[move.boardIdx]];
    testBoard[move.cellIdx] = humanMark;
    if (evaluateTicTacToe(testBoard).winner === humanMark) {
      return move;
    }
  }

  if (difficulty === 'medio') {
    // 3. Prefer center or corners of mini boards
    for (const cell of PREFERRED_CELLS) {
      const found = legal.find((m) => m.cellIdx === cell);
      if (found) return found;
    }
    return legal[0];
  }

  // Avançado: avalia todos os lances e escolhe o de maior pontuação posicional.
  let bestMove = legal[0];
  let bestScore = -Infinity;

  for (const move of legal) {
    const next = applyUltimateMove(state, move.boardIdx, move.cellIdx);
    let score = 0;

    if (next.winner === aiMark) score += 1000;
    if (next.macroBoard[move.boardIdx] === aiMark) score += 120;

    // Se o próximo quadrante obrigatório for ruim para o humano, é ótimo para a IA.
    if (next.activeBoard !== null && next.winner === null) {
      const opponentMoves = getLegalUltimateMoves(next);
      const opponentCanWinBoard = opponentMoves.some((opponentMove) => {
        const testBoard = [...next.boards[opponentMove.boardIdx]];
        testBoard[opponentMove.cellIdx] = humanMark;
        return evaluateTicTacToe(testBoard).winner === humanMark;
      });
      if (opponentCanWinBoard) score -= 60;
      if (opponentMoves.length === 0) score += 30;
    }

    score += (PREFERRED_CELLS.length - PREFERRED_CELLS.indexOf(move.cellIdx)) * 0.5;
    score += Math.random() * 2;

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}
