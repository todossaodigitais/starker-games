import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyLudoMove,
  chooseAiLudoMove,
  createLudoMatch,
  getLegalLudoMoves,
  LUDO_BASE,
  ludoTrackIndex,
  rollLudoDice,
  type LudoState,
} from '../../src/games/ludoEngine.ts';

test('Ludo Engine - Criação da partida para 2 e 4 jogadores', () => {
  const duo = createLudoMatch(2);
  assert.equal(duo.players.length, 2);
  assert.equal(duo.players[0].isHuman, true);
  assert.equal(duo.players[1].isHuman, false);
  assert.equal(duo.players[0].tokens.length, 4);
  assert.ok(duo.players[0].tokens.every((token) => token.position === LUDO_BASE));
  assert.equal(duo.turn, 0);

  const quartet = createLudoMatch(4);
  assert.equal(quartet.players.length, 4);

  const local = createLudoMatch(3, true);
  assert.ok(local.players.every((player) => player.isHuman));
});

test('Ludo Engine - Rolar dado e entrar na pista com 6', () => {
  const state = createLudoMatch(2);
  const rolled = rollLudoDice(state);
  assert.ok(rolled.dice !== null && rolled.dice >= 1 && rolled.dice <= 6);

  const withSix: LudoState = { ...state, dice: 6 };
  const moves = getLegalLudoMoves(withSix);
  assert.equal(moves.length, 4);
  assert.ok(moves.every((move) => move.to === 0 && move.from === LUDO_BASE));

  const after = applyLudoMove(withSix, 0);
  assert.equal(after.players[0].tokens[0].position, 0);
  // Tirar 6 garante jogar novamente.
  assert.equal(after.turn, 0);
  assert.equal(after.dice, null);
});

test('Ludo Engine - Captura devolve a peça do adversário para a base', () => {
  const base = createLudoMatch(2);
  const state: LudoState = {
    ...base,
    dice: 1,
    players: [
      {
        ...base.players[0],
        tokens: [
          { id: 't0', position: 0 },
          { id: 't1', position: LUDO_BASE },
          { id: 't2', position: LUDO_BASE },
          { id: 't3', position: LUDO_BASE },
        ],
      },
      {
        ...base.players[1],
        tokens: [
          { id: 'o0', position: 40 }, // (13 + 40) % 52 = 1 → mesma casa do marfim em progresso 1
          { id: 'o1', position: LUDO_BASE },
          { id: 'o2', position: LUDO_BASE },
          { id: 'o3', position: LUDO_BASE },
        ],
      },
    ],
  };

  assert.equal(ludoTrackIndex(1, 40), ludoTrackIndex(0, 1));
  const moves = getLegalLudoMoves(state);
  const captureMove = moves.find((move) => move.tokenIndex === 0);
  assert.ok(captureMove);
  assert.equal(captureMove?.captures, 1);

  const after = applyLudoMove(state, 0);
  assert.equal(after.players[1].tokens[0].position, LUDO_BASE);
  assert.equal(after.turn, 0); // captura garante jogar novamente
});

test('Ludo Engine - IA escolhe um lance legal', () => {
  const state = createLudoMatch(2);
  const aiTurn: LudoState = { ...state, turn: 1, dice: 6 };
  const move = chooseAiLudoMove(aiTurn, 'medio');
  assert.ok(move);
  assert.ok(getLegalLudoMoves(aiTurn).some((item) => item.tokenIndex === move?.tokenIndex));
});
