import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialUltimateState,
  applyUltimateMove,
  getLegalUltimateMoves,
  pickUltimateAiMove,
} from '../../src/games/ultimateTicTacToeEngine.ts';

test('Ultimate Tic-Tac-Toe - Criação do estado inicial', () => {
  const state = createInitialUltimateState();
  assert.equal(state.boards.length, 9);
  assert.equal(state.macroBoard.length, 9);
  assert.equal(state.activeBoard, null); // Primeiro lance é livre
  assert.equal(state.turn, 'X');
  assert.equal(state.winner, null);

  const moves = getLegalUltimateMoves(state);
  // 9 tabuleiros x 9 células = 81 lances possíveis
  assert.equal(moves.length, 81);
});

test('Ultimate Tic-Tac-Toe - O lance restringe o tabuleiro do próximo jogador', () => {
  let state = createInitialUltimateState();
  // Jogador X joga no tabuleiro 0, célula 4 (centro)
  state = applyUltimateMove(state, 0, 4);

  assert.equal(state.turn, 'O');
  // O próximo jogador DEVE jogar no tabuleiro 4 (centro)!
  assert.equal(state.activeBoard, 4);

  const moves = getLegalUltimateMoves(state);
  // Todos os lances devem ser exclusivamente no tabuleiro 4
  assert.ok(moves.every((m) => m.boardIdx === 4));
  assert.equal(moves.length, 9);
});

test('Ultimate Tic-Tac-Toe - Conquistar um mini tabuleiro reflete no macroBoard', () => {
  let state = createInitialUltimateState();
  // X joga no tabuleiro 0 na célula 0
  state = applyUltimateMove(state, 0, 0); // agora O deve jogar no board 0!
  state = applyUltimateMove(state, 0, 3); // O joga board 0 cell 3 -> manda X para board 3
  state = applyUltimateMove(state, 3, 0); // X joga board 3 cell 0 -> manda O para board 0
  state = applyUltimateMove(state, 0, 4); // O joga board 0 cell 4 -> manda X para board 4
  state = applyUltimateMove(state, 4, 0); // X joga board 4 cell 0 -> manda O para board 0
  state = applyUltimateMove(state, 0, 5); // O joga board 0 cell 5 -> manda X para board 5
  state = applyUltimateMove(state, 5, 0); // X joga board 5 cell 0 -> manda O para board 0

  // Agora board 0 tem:
  // cell 0: X
  // cell 3: O, cell 4: O, cell 5: O -> O venceu a linha horizontal do board 0!
  assert.equal(state.macroBoard[0], 'O');
});

test('Ultimate Tic-Tac-Toe - IA escolhe lance legal válido', () => {
  const state = createInitialUltimateState();
  const move = pickUltimateAiMove(state);
  assert.notEqual(move, null);
  assert.ok(move!.boardIdx >= 0 && move!.boardIdx < 9);
  assert.ok(move!.cellIdx >= 0 && move!.cellIdx < 9);
});
