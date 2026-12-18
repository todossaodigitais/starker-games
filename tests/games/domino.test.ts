import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createDominoMatch,
  tilePips,
  handTotalPips,
  getPlayableSides,
  playDominoTile,
  drawFromBoneyard,
  passDominoTurn,
  type DominoState,
  type DominoTile,
} from '../../src/games/dominoEngine.ts';

test('Domino Engine - Inicialização da partida com 28 pedras', () => {
  const match = createDominoMatch(50);
  assert.equal(match.playerHand.length, 7);
  assert.equal(match.aiHand.length, 7);
  assert.equal(match.boneyard.length, 14);
  assert.equal(match.chain.length, 0);
  assert.equal(match.turn, 'player');
  assert.equal(match.winner, null);

  // Total de pedras = 7 + 7 + 14 = 28
  const totalTiles = match.playerHand.length + match.aiHand.length + match.boneyard.length;
  assert.equal(totalTiles, 28);
});

test('Domino Engine - Cálculo de pips e total da mão', () => {
  const tile: DominoTile = { id: '6-5', a: 6, b: 5 };
  assert.equal(tilePips(tile), 11);

  const hand: DominoTile[] = [
    { id: '6-6', a: 6, b: 6 },
    { id: '0-0', a: 0, b: 0 },
    { id: '3-4', a: 3, b: 4 },
  ];
  assert.equal(handTotalPips(hand), 12 + 0 + 7);
});

test('Domino Engine - Primeiro lance na mesa vazia e jogadas subsequentes', () => {
  let state = createDominoMatch(50);
  const firstTile = state.playerHand[0];

  // Mesa vazia aceita qualquer pedra
  const playableSides = getPlayableSides(state, firstTile);
  assert.ok(playableSides.includes('right'));

  const afterFirst = playDominoTile(state, 'player', firstTile.id, 'right');
  assert.notEqual(afterFirst, null);
  assert.equal(afterFirst?.chain.length, 1);
  assert.equal(afterFirst?.turn, 'ai');
  assert.equal(afterFirst?.leftEnd, firstTile.a);
  assert.equal(afterFirst?.rightEnd, firstTile.b);
});

test('Domino Engine - Compra do monte', () => {
  const state = createDominoMatch(50);
  const initialHandLen = state.playerHand.length;
  const initialBoneyardLen = state.boneyard.length;

  const afterDraw = drawFromBoneyard(state, 'player');
  assert.equal(afterDraw.playerHand.length, initialHandLen + 1);
  assert.equal(afterDraw.boneyard.length, initialBoneyardLen - 1);
});

test('Domino Engine - Jogo fechado (dois passes consecutivos)', () => {
  let state: DominoState = {
    chain: [{ id: '6-6', a: 6, b: 6 }],
    leftEnd: 6,
    rightEnd: 6,
    playerHand: [{ id: '1-1', a: 1, b: 1 }], // 2 pips
    aiHand: [{ id: '5-5', a: 5, b: 5 }], // 10 pips
    boneyard: [],
    turn: 'player',
    consecutivePasses: 0,
    winner: null,
    reason: '',
    playerPoints: 0,
    aiPoints: 0,
    targetScore: 50,
  };

  // Jogador passa
  state = passDominoTurn(state, 'player');
  assert.equal(state.turn, 'ai');
  assert.equal(state.consecutivePasses, 1);
  assert.equal(state.winner, null);

  // IA passa -> fecha o jogo
  state = passDominoTurn(state, 'ai');
  assert.equal(state.winner, 'player'); // Vence quem tem menos pips (2 vs 10)
  assert.ok(state.reason.includes('Jogo fechado'));
  assert.equal(state.playerPoints, 10); // Ganha os pips da mão do adversário
});
