import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyGammonMove,
  chooseAiGammonMove,
  createGammonMatch,
  getLegalGammonMoves,
  rollGammonDice,
  type GammonState,
} from '../../src/games/gammonEngine.ts';

test('Gammon Engine - Configuração inicial com 15 peças de cada lado', () => {
  const state = createGammonMatch();
  const ivory = state.points.reduce((sum, value) => sum + Math.max(value, 0), 0);
  const dark = state.points.reduce((sum, value) => sum + Math.max(-value, 0), 0);

  assert.equal(ivory, 15);
  assert.equal(dark, 15);
  assert.equal(state.turn, 'ivory');
  assert.deepEqual(state.dice, []);
  assert.equal(state.winner, null);
});

test('Gammon Engine - Rolagem de dados e execução de um lance', () => {
  const state = createGammonMatch();
  const rolled = rollGammonDice(state);
  assert.ok(rolled.dice.length === 2 || rolled.dice.length === 4);

  const moves = getLegalGammonMoves(rolled);
  assert.ok(moves.length > 0);

  const after = applyGammonMove(rolled, moves[0]);
  assert.notEqual(after, rolled);
});

test('Gammon Engine - Entrada da barra respeita o dado', () => {
  const base = createGammonMatch();
  const state: GammonState = {
    ...base,
    bar: { ivory: 1, dark: 0 },
    dice: [3],
    rolled: [3, 3],
  };

  const moves = getLegalGammonMoves(state);
  assert.ok(moves.some((move) => move.from === 'bar' && move.to === 21 && move.die === 3));
});

test('Gammon Engine - Retirada de peça permitida quando todas estão em casa', () => {
  const base = createGammonMatch();
  const points = Array(24).fill(0) as number[];
  points[0] = 2;
  points[3] = 1;

  const state: GammonState = {
    ...base,
    points,
    bar: { ivory: 0, dark: 0 },
    off: { ivory: 12, dark: 0 },
    turn: 'ivory',
    dice: [1],
    rolled: [1, 1],
  };

  const moves = getLegalGammonMoves(state);
  assert.ok(moves.some((move) => move.from === 0 && move.to === 'off' && move.die === 1));
});

test('Gammon Engine - IA escolhe um lance legal', () => {
  const base = createGammonMatch();
  const state: GammonState = {
    ...base,
    turn: 'dark',
    dice: [3, 1],
    rolled: [3, 1],
  };

  const move = chooseAiGammonMove(state, 'medio');
  assert.ok(move);
});
