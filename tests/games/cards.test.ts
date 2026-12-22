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
  chooseAiPairsDiscard,
  chooseAiPairsDraw,
  countPairs,
  createPairsMatch,
  discardPairsCard,
  drawPairsCard,
  type PairsState,
} from '../../src/games/pairsEngine.ts';
import {
  canPlayUnoCard,
  chooseAiUnoAction,
  createUnoDeck,
  createUnoMatch,
  playUnoCard,
  type UnoCard,
  type UnoState,
} from '../../src/games/unoEngine.ts';
import {
  aiAcceptsTruco,
  aiWantsToCallTruco,
  callTruco,
  cardStrength,
  chooseAiTrucoCard,
  createTrucoMatch,
  playTrucoCard,
  respondTruco,
  type TrucoState,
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

test('Cartas - UNO respeita os níveis Fácil, Médio e Avançado da IA', () => {
  const base = createUnoMatch();
  const red = (id: string, value: UnoCard['value']): UnoCard => ({ id, color: 'red', value });
  const wild4: UnoCard = { id: 'ai-wild4', color: 'wild', value: 'wild4' };
  const state: UnoState = {
    ...base,
    discard: [red('top', '5')],
    activeColor: 'red',
    turn: 1,
    winner: null,
    hands: [
      [red('human-skip', 'skip'), red('human-2', '2')],
      [red('ai-1', '1'), red('ai-draw2', 'draw2'), wild4],
    ],
  };

  const advanced = chooseAiUnoAction(state, 'avancado');
  assert.equal(advanced?.cardId, 'ai-wild4');
  assert.equal(advanced?.chosenColor, 'red');

  const medium = chooseAiUnoAction(state, 'medio');
  assert.equal(medium?.cardId, 'ai-draw2');
  assert.equal(medium?.chosenColor, undefined);

  const easy = chooseAiUnoAction(state, 'facil');
  assert.ok(easy);
  assert.ok(state.hands[1].some((card) => card.id === easy.cardId));
});

test('Cartas - Truco adapta decisões e escolha de carta ao nível da IA', () => {
  const base = createTrucoMatch();
  const low: PlayingCard[] = [card('4'), card('5'), card('6')];
  const mixed: PlayingCard[] = [card('7'), card('A'), card('6')];
  const strong: PlayingCard[] = [card('2'), card('A'), card('6')];

  const build = (hand: PlayingCard[]): TrucoState => ({
    ...base,
    hands: [[card('4'), card('5'), card('8')], hand],
    table: [null, null],
    turn: 1,
  });

  // Abrindo a rodada, o Avançado sai com a carta mais forte e o Médio com a intermediária.
  assert.equal(chooseAiTrucoCard(build(mixed), 'avancado'), card('A').id);
  assert.equal(chooseAiTrucoCard(build(mixed), 'medio'), card('7').id);
  const easyPick = chooseAiTrucoCard(build(mixed), 'facil');
  assert.ok(
    mixed.some((item) => item.id === easyPick),
    `Fácil escolheu ${String(easyPick)}; mão: ${mixed.map((item) => item.id).join(',')}`
  );

  // Mãos fracas não motivam pedido de Truco; mão forte é aceita pelo Avançado.
  assert.equal(aiWantsToCallTruco(build(low), 'medio'), false);
  assert.equal(aiWantsToCallTruco(build(low), 'avancado'), false);
  assert.equal(aiWantsToCallTruco(build(low), 'facil'), false);
  assert.equal(aiAcceptsTruco(build(mixed), 'avancado'), true);
  assert.equal(aiAcceptsTruco(build(strong), 'medio'), true);
});

test('Cartas - Pares de 3 usa heurísticas diferentes por dificuldade', () => {
  const base = createPairsMatch();
  const hand: PlayingCard[] = [
    card('A', '♠'),
    card('A', '♥'),
    card('A', '♦'),
    card('K', '♠'),
    card('K', '♥'),
    card('Q', '♠'),
    card('J', '♠'),
  ];
  const state: PairsState = {
    ...base,
    turn: 1,
    seats: [
      { id: 'pairs-you', name: 'Você', isHuman: true, hand: [card('2'), card('3')] },
      { id: 'pairs-ai', name: 'IA Starker', isHuman: false, hand },
    ],
    discard: [card('9')],
  };

  // Avançado evita desmontar a trinca de Ases e descarta uma carta órfã.
  const advancedDiscard = chooseAiPairsDiscard(state, 'avancado');
  assert.ok(advancedDiscard === card('Q').id || advancedDiscard === card('J').id);

  const easyDiscard = chooseAiPairsDiscard(state, 'facil');
  assert.ok(easyDiscard && hand.some((item) => item.id === easyDiscard));

  const topAce: PairsState = {
    ...state,
    discard: [card('A', '♣')],
    seats: [
      state.seats[0],
      {
        ...state.seats[1],
        hand: [card('A', '♠'), card('K', '♠'), card('K', '♥'), card('Q', '♠')],
      },
    ],
  };
  // Com quantidade ímpar do mesmo valor do descarte, pegar o descarte completa um par.
  assert.equal(chooseAiPairsDraw(topAce, 'medio'), 'discard');
  assert.equal(chooseAiPairsDraw(topAce, 'avancado'), 'discard');

  const evenAce: PairsState = {
    ...topAce,
    seats: [
      state.seats[0],
      {
        ...state.seats[1],
        hand: [card('K', '♠'), card('K', '♥'), card('Q', '♠'), card('J', '♠')],
      },
    ],
  };
  assert.equal(chooseAiPairsDraw(evenAce, 'medio'), 'deck');
});
