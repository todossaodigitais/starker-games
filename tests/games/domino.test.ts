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
  const match = createDominoMatch(2, 50);
  assert.equal(match.seats.length, 2);
  assert.equal(match.seats[0].hand.length, 7);
  assert.equal(match.seats[1].hand.length, 7);
  assert.equal(match.boneyard.length, 14);
  assert.equal(match.chain.length, 0);
  assert.equal(match.turn, 0);
  assert.equal(match.winner, null);

  // Total de pedras = 7 + 7 + 14 = 28
  const totalTiles = match.seats[0].hand.length + match.seats[1].hand.length + match.boneyard.length;
  assert.equal(totalTiles, 28);
});

test('Domino Engine - Partida de 4 jogadores distribui todas as pedras', () => {
  const match = createDominoMatch(4, 50);
  assert.equal(match.seats.length, 4);
  assert.equal(match.seats[0].name, 'Você');
  assert.equal(match.seats[0].isHuman, true);
  assert.equal(match.seats[1].isHuman, false);
  assert.equal(match.boneyard.length, 0);
  const totalTiles = match.seats.reduce((sum, seat) => sum + seat.hand.length, 0);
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
  let state = createDominoMatch(2, 50);
  const firstTile = state.seats[0].hand[0];

  // Mesa vazia aceita qualquer pedra
  const playableSides = getPlayableSides(state, firstTile);
  assert.ok(playableSides.includes('right'));

  const afterFirst = playDominoTile(state, 0, firstTile.id, 'right');
  assert.notEqual(afterFirst, null);
  assert.equal(afterFirst?.chain.length, 1);
  assert.equal(afterFirst?.turn, 1);
  assert.equal(afterFirst?.leftEnd, firstTile.a);
  assert.equal(afterFirst?.rightEnd, firstTile.b);
});

test('Domino Engine - Compra do monte', () => {
  const state = createDominoMatch(2, 50);
  const initialHandLen = state.seats[0].hand.length;
  const initialBoneyardLen = state.boneyard.length;

  const afterDraw = drawFromBoneyard(state, 0);
  assert.equal(afterDraw.seats[0].hand.length, initialHandLen + 1);
  assert.equal(afterDraw.boneyard.length, initialBoneyardLen - 1);
});

test('Domino Engine - Jogo fechado (passes de todos os jogadores)', () => {
  let state: DominoState = {
    chain: [{ id: '6-6', a: 6, b: 6 }],
    leftEnd: 6,
    rightEnd: 6,
    seats: [
      { id: 'seat-0', name: 'Você', isHuman: true, hand: [{ id: '1-1', a: 1, b: 1 }], points: 0 }, // 2 pips
      { id: 'seat-1', name: 'IA Starker', isHuman: false, hand: [{ id: '5-5', a: 5, b: 5 }], points: 0 }, // 10 pips
    ],
    boneyard: [],
    turn: 0,
    consecutivePasses: 0,
    winner: null,
    reason: '',
    targetScore: 50,
  };

  // Jogador passa
  state = passDominoTurn(state, 0);
  assert.equal(state.turn, 1);
  assert.equal(state.consecutivePasses, 1);
  assert.equal(state.winner, null);

  // IA passa -> fecha o jogo
  state = passDominoTurn(state, 1);
  assert.equal(state.winner, 0); // Vence quem tem menos pips (2 vs 10)
  assert.ok(state.reason.includes('Jogo fechado'));
  assert.equal(state.seats[0].points, 10); // Ganha os pips da mão do adversário
});
