import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialChessState,
  getLegalChessMoves,
  applyChessMove,
  isSquareAttacked,
} from '../../src/games/chessEngine.ts';

test('Chess Engine - Tabuleiro inicial e lances legais iniciais', () => {
  const state = createInitialChessState();
  assert.equal(state.turn, 'w');
  assert.equal(state.status, 'playing');
  assert.equal(state.winner, null);

  const moves = getLegalChessMoves(state, 'w');
  // No xadrez clássico, o jogador de brancas tem exatamente 20 lances legais iniciais:
  // 8 peões x 2 lances (1 ou 2 casas) = 16
  // 2 cavalos x 2 lances cada = 4
  // Total = 20
  assert.equal(moves.length, 20);
});

test('Chess Engine - Execução de lance de abertura e troca de turno', () => {
  const state = createInitialChessState();
  // Lance e2 para e4 (row 6, col 4 -> row 4, col 4)
  const e4Move = {
    from: { row: 6, col: 4 },
    to: { row: 4, col: 4 },
  };

  const nextState = applyChessMove(state, e4Move);
  assert.equal(nextState.turn, 'b');
  assert.equal(nextState.board[6][4], null);
  assert.deepEqual(nextState.board[4][4], { color: 'w', type: 'P' });
  assert.equal(nextState.moveHistory.length, 1);
  assert.ok(nextState.enPassantTarget !== null); // Alvo de en passant configurado na casa e3 (row 5, col 4)
});

test('Chess Engine - Rei não pode fazer lance que o coloque em xeque', () => {
  const state = createInitialChessState();
  // Limpa o tabuleiro para uma posição controlada:
  // Rei branco em e1 (7, 4), Torre preta em e8 (0, 4)
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      state.board[r][c] = null;
    }
  }
  state.board[7][4] = { color: 'w', type: 'K' };
  state.board[0][4] = { color: 'b', type: 'R' };

  // A coluna E está sob ataque da torre preta
  const isE1Attacked = isSquareAttacked(state.board, { row: 7, col: 4 }, 'b');
  assert.equal(isE1Attacked, true);

  const legalKingMoves = getLegalChessMoves(state, 'w');
  // O rei só pode se mover para casas fora da linha da torre (d1, f1, d2, f2)
  for (const move of legalKingMoves) {
    assert.notEqual(move.to.col, 4, 'Rei não pode permanecer ou andar na coluna atacada');
  }
});
