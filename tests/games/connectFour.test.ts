import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONNECT_FOUR_COLS,
  CONNECT_FOUR_ROWS,
  applyConnectFourDrop,
  createConnectFourState,
  findWinningLine,
  getDropRow,
  getLegalConnectFourColumns,
  pickConnectFourAiMove,
  type ConnectFourCell,
  type ConnectFourState,
} from '../../src/games/connectFourEngine.ts';

test('Ligar 4 - Criação de estado inicial', () => {
  const state = createConnectFourState();

  assert.equal(state.board.length, CONNECT_FOUR_ROWS);
  assert.equal(state.board[0].length, CONNECT_FOUR_COLS);
  assert.equal(state.turn, 1);
  assert.equal(state.winner, null);
  assert.deepEqual(state.winLine, []);
  assert.equal(getLegalConnectFourColumns(state).length, 7);
  assert.ok(state.board.every((line) => line.every((cell) => cell === null)));
});

test('Ligar 4 - Peça cai na linha vazia mais baixa e o turno alterna', () => {
  const first = applyConnectFourDrop(createConnectFourState(), 3);

  assert.equal(first.board[5][3], 1);
  assert.equal(first.board[4][3], null);
  assert.equal(first.turn, 2);
  assert.deepEqual(first.lastMove, { row: 5, col: 3 });

  const second = applyConnectFourDrop(first, 3);
  assert.equal(second.board[4][3], 2);
  assert.equal(second.turn, 1);
  assert.equal(getDropRow(second.board, 3), 3);
});

test('Ligar 4 - Coluna cheia não aceita mais peças', () => {
  let state = createConnectFourState();
  for (let i = 0; i < CONNECT_FOUR_ROWS; i++) {
    state = applyConnectFourDrop(state, 0);
  }

  assert.equal(getDropRow(state.board, 0), -1);
  const afterExtraDrop = applyConnectFourDrop(state, 0);
  assert.equal(afterExtraDrop, state);
});

test('Ligar 4 - Detecta vitória horizontal e monta a linha vencedora', () => {
  let state = createConnectFourState();
  // J1: colunas 0, 1, 2 e 3 — J2 joga na coluna 6 entre as jogadas.
  state = applyConnectFourDrop(state, 0);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 1);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 2);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 3);

  assert.equal(state.winner, 1);
  assert.equal(state.winLine.length, 4);
  assert.ok(state.winLine.every((square) => square.row === 5));
});

test('Ligar 4 - Detecta vitória vertical', () => {
  let state = createConnectFourState();
  state = applyConnectFourDrop(state, 2);
  state = applyConnectFourDrop(state, 0);
  state = applyConnectFourDrop(state, 2);
  state = applyConnectFourDrop(state, 0);
  state = applyConnectFourDrop(state, 2);
  state = applyConnectFourDrop(state, 0);
  state = applyConnectFourDrop(state, 2);

  assert.equal(state.winner, 1);
  assert.equal(state.winLine.length, 4);
});

test('Ligar 4 - Detecta vitória diagonal', () => {
  const board: ConnectFourCell[][] = Array.from({ length: CONNECT_FOUR_ROWS }, () =>
    Array<ConnectFourCell>(CONNECT_FOUR_COLS).fill(null)
  );
  board[5][0] = 1;
  board[4][1] = 1;
  board[3][2] = 1;
  board[2][3] = 1;

  const line = findWinningLine(board, 2, 3);
  assert.equal(line.length, 4);
});

test('Ligar 4 - IA bloqueia a vitória imediata do rival', () => {
  let state = createConnectFourState();
  // J1 ameaça quatro na horizontal nas colunas 0, 1 e 2.
  state = applyConnectFourDrop(state, 0);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 1);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 2);
  state = applyConnectFourDrop(state, 5);
  state = applyConnectFourDrop(state, 4);

  const block: ConnectFourState = { ...state, turn: 2 };
  const move = pickConnectFourAiMove(block, 'medio');
  assert.equal(move, 3);
});

test('Ligar 4 - IA prioriza a própria vitória antes de bloquear', () => {
  let state = createConnectFourState();
  // J2 monta quatro na vertical na coluna 6; J1 monta três na horizontal.
  state = applyConnectFourDrop(state, 0);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 1);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 2);
  state = applyConnectFourDrop(state, 6);
  state = applyConnectFourDrop(state, 5);

  const aiTurn: ConnectFourState = { ...state, turn: 2 };
  const move = pickConnectFourAiMove(aiTurn, 'medio');
  assert.equal(move, 6);
});

test('Ligar 4 - IA avançada devolve uma coluna legal', () => {
  let state = createConnectFourState();
  state = applyConnectFourDrop(state, 3);
  state = applyConnectFourDrop(state, 3);
  state = applyConnectFourDrop(state, 2);

  const move = pickConnectFourAiMove({ ...state, turn: 2 }, 'avancado');
  assert.notEqual(move, null);
  assert.ok(move !== null && getLegalConnectFourColumns(state).includes(move));
});
