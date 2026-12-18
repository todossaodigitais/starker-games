import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateTicTacToe, pickBestTicTacToeMove, type TicTacToeMark } from '../../src/games/ticTacToeEngine.ts';

test('TicTacToe Engine - Avaliação de vitória em linha, coluna e diagonal', () => {
  // Vitória em linha
  const boardRow: TicTacToeMark[] = [
    'X', 'X', 'X',
    'O', null, 'O',
    null, null, null,
  ];
  const resRow = evaluateTicTacToe(boardRow);
  assert.equal(resRow.winner, 'X');
  assert.deepEqual(resRow.line, [0, 1, 2]);

  // Vitória em coluna
  const boardCol: TicTacToeMark[] = [
    'O', 'X', null,
    'O', 'X', null,
    'O', null, 'X',
  ];
  const resCol = evaluateTicTacToe(boardCol);
  assert.equal(resCol.winner, 'O');
  assert.deepEqual(resCol.line, [0, 3, 6]);

  // Vitória em diagonal
  const boardDiag: TicTacToeMark[] = [
    'X', 'O', null,
    'O', 'X', null,
    null, 'O', 'X',
  ];
  const resDiag = evaluateTicTacToe(boardDiag);
  assert.equal(resDiag.winner, 'X');
  assert.deepEqual(resDiag.line, [0, 4, 8]);
});

test('TicTacToe Engine - Avaliação de empate (velha)', () => {
  const boardDraw: TicTacToeMark[] = [
    'X', 'O', 'X',
    'X', 'O', 'O',
    'O', 'X', 'X',
  ];
  const resDraw = evaluateTicTacToe(boardDraw);
  assert.equal(resDraw.winner, 'DRAW');
  assert.equal(resDraw.line, null);
});

test('TicTacToe Engine - IA escolhe lance de vitória imediata', () => {
  // IA é 'O'. Se O jogar na posição 2, vence a linha [0, 1, 2]
  const board: TicTacToeMark[] = [
    'O', 'O', null,
    'X', 'X', null,
    null, null, null,
  ];
  const bestMove = pickBestTicTacToeMove(board, 'O');
  assert.equal(bestMove, 2);
});

test('TicTacToe Engine - IA bloqueia ameaça imediata do adversário', () => {
  // Humano é 'X' prestes a vencer em [0, 1, 2]. IA é 'O'
  const board: TicTacToeMark[] = [
    'X', 'X', null,
    null, 'O', null,
    null, null, null,
  ];
  const bestMove = pickBestTicTacToeMove(board, 'O');
  assert.equal(bestMove, 2);
});
