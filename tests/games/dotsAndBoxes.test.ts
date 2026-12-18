import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDotsAndBoxesState,
  applyDotsMove,
  getAvailableDotsMoves,
  pickDotsAiMove,
} from '../../src/games/dotsAndBoxesEngine.ts';

test('Dots and Boxes - Criação de estado inicial', () => {
  const state3 = createDotsAndBoxesState(3);
  assert.equal(state3.gridSize, 3);
  assert.equal(state3.turn, 1);
  assert.equal(state3.scores.p1, 0);
  assert.equal(state3.scores.p2, 0);
  assert.equal(state3.winner, null);

  const availableMoves = getAvailableDotsMoves(state3);
  // Para grade 3x3:
  // Bordas horizontais: (3+1) * 3 = 12
  // Bordas verticais: 3 * (3+1) = 12
  // Total = 24 bordas
  assert.equal(availableMoves.length, 24);
});

test('Dots and Boxes - Aplicação de lance alterna turno quando não há captura', () => {
  const state = createDotsAndBoxesState(3);
  const { nextState, capturedBoxes } = applyDotsMove(state, {
    orientation: 'h',
    row: 0,
    col: 0,
  });

  assert.equal(capturedBoxes, 0);
  assert.equal(nextState.hEdges[0][0], 1);
  assert.equal(nextState.turn, 2); // Passou a vez para P2
});

test('Dots and Boxes - Fechar caixa garante ponto e mantém o turno do jogador', () => {
  let state = createDotsAndBoxesState(2);

  // Fecha 3 lados da caixa (0, 0): topo (h 0,0), esquerda (v 0,0), direita (v 0,1)
  state = applyDotsMove(state, { orientation: 'h', row: 0, col: 0 }).nextState; // P1
  state = applyDotsMove(state, { orientation: 'v', row: 0, col: 0 }).nextState; // P2
  state = applyDotsMove(state, { orientation: 'v', row: 0, col: 1 }).nextState; // P1

  // Agora é a vez de P2 fechar a parte de baixo (h 1, 0)
  assert.equal(state.turn, 2);
  const { nextState, capturedBoxes } = applyDotsMove(state, {
    orientation: 'h',
    row: 1,
    col: 0,
  });

  assert.equal(capturedBoxes, 1);
  assert.equal(nextState.boxes[0][0], 2);
  assert.equal(nextState.scores.p2, 1);
  assert.equal(nextState.turn, 2); // Manteve o turno para lance extra!
});

test('Dots and Boxes - IA prioriza captura imediata', () => {
  let state = createDotsAndBoxesState(2);
  // Fecha 3 lados da caixa (0,0)
  state = applyDotsMove(state, { orientation: 'h', row: 0, col: 0 }).nextState;
  state = applyDotsMove(state, { orientation: 'v', row: 0, col: 0 }).nextState;
  state = applyDotsMove(state, { orientation: 'v', row: 0, col: 1 }).nextState;

  // Turno agora é do jogador atual. IA escolhe lance:
  const aiMove = pickDotsAiMove(state);
  assert.notEqual(aiMove, null);
  // O lance selecionado deve ser o fechamento da caixa (h 1, 0)
  assert.equal(aiMove?.orientation, 'h');
  assert.equal(aiMove?.row, 1);
  assert.equal(aiMove?.col, 0);
});
