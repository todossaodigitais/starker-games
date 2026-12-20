import { createPlayingDeck, shuffleCards, type PlayingCard } from './cards.ts';
import type { AiDifficulty } from './difficulty.ts';

export interface BlackjackState {
  deck: PlayingCard[];
  playerHand: PlayingCard[];
  dealerHand: PlayingCard[];
  status: 'playing' | 'player-bust' | 'player-win' | 'dealer-win' | 'push';
  dealerHidden: boolean;
  message: string;
}

export function handValue(hand: PlayingCard[]): number {
  let total = 0;
  let aces = 0;

  for (const card of hand) {
    if (card.rank === 'A') {
      aces += 1;
      total += 11;
    } else if (card.rank === 'J' || card.rank === 'Q' || card.rank === 'K') {
      total += 10;
    } else {
      total += Number(card.rank);
    }
  }

  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }

  return total;
}

export function createBlackjackRound(
  previousDeck?: PlayingCard[]
): BlackjackState {
  const deck =
    previousDeck && previousDeck.length >= 12
      ? [...previousDeck]
      : shuffleCards(createPlayingDeck());

  const playerHand = [deck.pop()!, deck.pop()!];
  const dealerHand = [deck.pop()!, deck.pop()!];

  return {
    deck,
    playerHand,
    dealerHand,
    status: 'playing',
    dealerHidden: true,
    message: `Sua mão vale ${handValue(playerHand)}.`,
  };
}

export function hitBlackjack(state: BlackjackState): BlackjackState {
  if (state.status !== 'playing' || !state.dealerHidden) return state;

  const deck = [...state.deck];
  const card = deck.pop();
  if (!card) return state;

  const playerHand = [...state.playerHand, card];
  const total = handValue(playerHand);

  if (total > 21) {
    return {
      ...state,
      deck,
      playerHand,
      status: 'player-bust',
      dealerHidden: false,
      message: `Você estourou com ${total}.`,
    };
  }

  return { ...state, deck, playerHand, message: `Sua mão vale ${total}.` };
}

export function standBlackjack(
  state: BlackjackState,
  difficulty: AiDifficulty = 'medio'
): BlackjackState {
  if (state.status !== 'playing' || !state.dealerHidden) return state;

  const deck = [...state.deck];
  const dealerHand = [...state.dealerHand];
  const limit = difficulty === 'facil' ? 16 : 17;
  const hitsSoft17 = difficulty === 'avancado';

  const shouldHit = () => {
    const total = handValue(dealerHand);
    if (total < limit) return true;
    if (total === 17 && hitsSoft17 && dealerHand.some((card) => card.rank === 'A')) {
      return true;
    }
    return false;
  };

  while (shouldHit() && deck.length > 0) {
    dealerHand.push(deck.pop()!);
  }

  const playerTotal = handValue(state.playerHand);
  const dealerTotal = handValue(dealerHand);

  let status: BlackjackState['status'];
  let message: string;

  if (dealerTotal > 21) {
    status = 'player-win';
    message = `A banca estourou com ${dealerTotal}. Você venceu com ${playerTotal}!`;
  } else if (dealerTotal > playerTotal) {
    status = 'dealer-win';
    message = `A banca fez ${dealerTotal} e venceu dos seus ${playerTotal}.`;
  } else if (dealerTotal < playerTotal) {
    status = 'player-win';
    message = `Você venceu: ${playerTotal} contra ${dealerTotal} da banca!`;
  } else {
    status = 'push';
    message = `Empate em ${playerTotal}: as apostas voltam.`;
  }

  return { ...state, deck, dealerHand, dealerHidden: false, status, message };
}
