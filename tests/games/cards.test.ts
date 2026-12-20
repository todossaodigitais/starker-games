import test from 'node:test';
import assert from 'node:assert/strict';
import type { PlayingCard } from '../../src/games/cards.ts';
import {
  createBlackjackRound,
  handValue,
  hitBlackjack,
  standBlackjack,
} from '../../src/games/blackjackEngine.ts';
import {
  countPairs,
  createPairsMatch,
  discardPairsCard,
  drawPairsCard,
} from '../../src/games/pairsEngine.ts';
import {
  canPlayUnoCard,
  chooseAiUnoAction,
  createUnoDeck,
  createUnoMatch,
  playUnoCard,
} from '../../src/games/unoEngine.ts';
import {
  callTruco,
  cardStrength,
  createTrucoMatch,
  playTrucoCard,
  respondTruco,
} from '../../src/games/trucoEngine.ts';

const card = (rank: PlayingCard['rank'], suit: PlayingCard['suit'] = '♠'): PlayingCard => ({
  id: `${rank}${suit}`,
  rank,
  suit,
});

test('Cartas - Blackjack calcula mãos com As valendo 1 ou 11', () => {
  assert.equal(handValue([card('A'), card('K')]), 21);
  assert.equal(handValue([card('A'), card('A'), card('9')]), 21);
  assert.equal(handValue([card('A'), card('9'), card('9')]), 19);

  const round = createBlackjackRound();
  assert.equal(round.playerHand.length, 2);
  assert.equal(round.dealerHand.length, 2);
  assert.equal(round.status, 'playing');

  const afterHit = hitBlackjack(round);
  assert.equal(afterHit.playerHand.length, 3);

  const afterStand = standBlackjack(round);
  assert.notEqual(afterStand.status, 'playing');
  assert.equal(afterStand.dealerHidden, false);
});

test('Cartas - Pares de 3 compra, descarta e conta pares', () => {
  const state = createPairsMatch();
  assert.equal(state.seats.length, 2);
  assert.equal(state.seats[0].hand.length, 6);
  assert.equal(state.discard.length, 1);
  assert.equal(state.phase, 'draw');

  const afterDraw = drawPairsCard(state, 'deck');
  assert.equal(afterDraw.seats[0].hand.length, 7);
  assert.equal(afterDraw.phase, 'discard');

  const afterDiscard = discardPairsCard(afterDraw, afterDraw.seats[0].hand[0].id);
  assert.equal(afterDiscard.seats[0].hand.length, 6);
  assert.equal(afterDiscard.turn, 1);

  assert.equal(
    countPairs([
      card('A'),
      card('A', '♥'),
      card('K'),
      card('K', '♦'),
      card('2'),
      card('2', '♣'),
    ]),
    3
  );
});

test('Cartas - UNO cria baralho completo e aplica cartas válidas', () => {
  assert.equal(createUnoDeck().length, 108);

  const state = createUnoMatch();
  assert.equal(state.hands[0].length, 7);
  assert.equal(state.hands[1].length, 7);
  assert.equal(state.discard.length, 1);

  const playable = state.hands[0].find((item) => canPlayUnoCard(state, item));
  if (playable) {
    const next = playUnoCard(
      state,
      0,
      playable.id,
      playable.color === 'wild' ? 'red' : undefined
    );
    assert.equal(next.hands[0].length, 6);
  }

  const aiAction = chooseAiUnoAction({ ...state, turn: 1 });
  if (aiAction) {
    assert.ok(state.hands[1].some((item) => item.id === aiAction.cardId));
  }
});

test('Cartas - Truco distribui mãos, resolve rodada e aceita pedido de truco', () => {
  const state = createTrucoMatch();
  assert.equal(state.hands[0].length, 3);
  assert.equal(state.hands[1].length, 3);
  assert.equal(state.handValue, 1);
  assert.ok(cardStrength(card('3')) > cardStrength(card('4')));

  const called = callTruco(state, 0);
  assert.equal(called.pendingTruco?.by, 0);
  assert.equal(called.pendingTruco?.value, 3);

  const accepted = respondTruco(called, true);
  assert.equal(accepted.handValue, 3);
  assert.equal(accepted.pendingTruco, null);

  const afterHuman = playTrucoCard(state, 0, state.hands[0][0].id);
  assert.equal(afterHuman.turn, 1);
  assert.ok(afterHuman.table[0]);

  const afterAi = playTrucoCard(afterHuman, 1, afterHuman.hands[1][0].id);
  assert.ok(afterAi.roundWins[0] + afterAi.roundWins[1] >= 1);
});
