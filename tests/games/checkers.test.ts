import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialCheckersState,
  getLegalCheckersMoves,
  countCheckersPieces,
} from '../../src/games/checkersEngine.ts';

test('Checkers Engine - Tabuleiro inicial tem 12 peças marfim e 12 escuras', () => {
  const state = createInitialCheckersState();
  const counts = countCheckersPieces(state.board);
  assert.equal(counts.ivory, 12);
  assert.equal(counts.dark, 12);
  assert.equal(state.turn, 'ivory');
  assert.equal(state.winner, null);
});

test('Checkers Engine - Lances de abertura para peças marfim', () => {
  const state = createInitialCheckersState();
  const moves = getLegalCheckersMoves(state, 'ivory');
  // As peças marfim da frente (linha 5) podem se mover para frente em diagonal
  assert.ok(moves.length > 0);
  for (const move of moves) {
    assert.equal(move.captures.length, 0); // Nenhum salto no início
    assert.ok(move.to.row < move.from.row); // Anda para cima (em direção à linha 0)
  }
});
