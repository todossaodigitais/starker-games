import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyReversiMove,
  countReversiPieces,
  createInitialReversiState,
  getLegalReversiMoves,
  getReversiFlips,
  pickReversiAiMove,
  type ReversiCell,
  type ReversiState,
} from '../../src/games/reversiEngine.ts';

function boardFrom(rows: Array<Array<ReversiCell>>): ReversiCell[][] {
  return rows.map((row) => [...row]);
}

function emptyBoard(): ReversiCell[][] {
  return Array.from({ length: 8 }, () => Array<ReversiCell>(8).fill(null));
}

test('Reversi - Estado inicial com quatro peças no centro', () => {
  const state = createInitialReversiState();
  const counts = countReversiPieces(state.board);

  assert.equal(state.turn, 1);
  assert.equal(state.winner, null);
  assert.equal(counts.p1, 2);
  assert.equal(counts.p2, 2);
  assert.equal(state.board[3][3], 2);
  assert.equal(state.board[3][4], 1);
  assert.equal(state.board[4][3], 1);
  assert.equal(state.board[4][4], 2);

  // As quatro jogadas iniciais clássicas: d3, c4, f5 e e6.
  const moves = getLegalReversiMoves(state);
  assert.equal(moves.length, 4);
  const keys = moves.map((move) => `${move.row}-${move.col}`).sort();
  assert.deepEqual(keys, ['2-3', '3-2', '4-5', '5-4']);
});

test('Reversi - Jogada inicial vira uma peça e passa a vez', () => {
  const state = createInitialReversiState();
  const next = applyReversiMove(state, 2, 3);

  assert.notEqual(next, state);
  assert.equal(next.board[2][3], 1);
  assert.equal(next.board[3][3], 1);
  assert.equal(next.turn, 2);
  assert.deepEqual(next.lastMove, { row: 2, col: 3, flips: 1 });

  const counts = countReversiPieces(next.board);
  assert.equal(counts.p1, 4);
  assert.equal(counts.p2, 1);
});

test('Reversi - Jogada ilegal não altera o estado', () => {
  const state = createInitialReversiState();

  assert.equal(applyReversiMove(state, 0, 0), state);
  assert.equal(applyReversiMove(state, 3, 3), state);
  assert.deepEqual(getReversiFlips(state.board, 0, 0, 1), []);
});

test('Reversi - Vira peças em várias direções', () => {
  const board = emptyBoard();
  // Peças claras (2) cercadas por escuras (1) em linhas diferentes.
  board[3][4] = 2;
  board[3][5] = 2;
  board[3][6] = 1;
  board[4][3] = 2;
  board[5][3] = 2;
  board[6][3] = 1;
  board[4][4] = 2;
  board[5][5] = 2;
  board[6][6] = 1;

  const flips = getReversiFlips(board, 3, 3, 1);
  assert.equal(flips.length, 6);
});

test('Reversi - Fim de jogo quando o tabuleiro fica cheio', () => {
  const board = emptyBoard();
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      board[row][col] = 1;
    }
  }
  board[7][0] = null;
  board[7][1] = 2;

  const state: ReversiState = {
    board,
    turn: 1,
    winner: null,
    lastMove: null,
    passes: 0,
    moveHistory: [],
  };

  const next = applyReversiMove(state, 7, 0);
  assert.equal(next.winner, 1);
  assert.equal(next.board[7][1], 1);
  assert.equal(next.passes, 1);

  const counts = countReversiPieces(next.board);
  assert.equal(counts.p1, 64);
  assert.equal(counts.p2, 0);
});

test('Reversi - Jogador sem jogadas legais é detectado', () => {
  const board = emptyBoard();
  board[0][0] = 2;
  board[3][3] = 1;
  board[3][4] = 1;

  const state: ReversiState = {
    board,
    turn: 2,
    winner: null,
    lastMove: null,
    passes: 0,
    moveHistory: [],
  };

  assert.deepEqual(getLegalReversiMoves(state, 2), []);
});

test('Reversi - IA escolhe uma jogada legal', () => {
  const state = createInitialReversiState();

  for (const difficulty of ['facil', 'medio', 'avancado'] as const) {
    const move = pickReversiAiMove(state, difficulty);
    assert.notEqual(move, null);
    if (!move) continue;
    assert.ok(
      getLegalReversiMoves(state).some(
        (legal) => legal.row === move.row && legal.col === move.col
      )
    );
  }
});

test('Reversi - IA prefere um canto quando ele está disponível', () => {
  const board = emptyBoard();
  board[0][1] = 1;
  board[0][2] = 2;
  board[2][0] = 2;
  board[3][0] = 1;

  const state: ReversiState = {
    board,
    turn: 2,
    winner: null,
    lastMove: null,
    passes: 0,
    moveHistory: [],
  };

  const move = pickReversiAiMove(state, 'avancado');
  assert.notEqual(move, null);
  if (!move) return;

  // A jogada em (0,0) é legal e captura a peça escura em (0,1).
  const cornerMove = getLegalReversiMoves(state, 2).find(
    (legal) => legal.row === 0 && legal.col === 0
  );
  assert.notEqual(cornerMove, undefined);
  assert.equal(move.row, 0);
  assert.equal(move.col, 0);
});
