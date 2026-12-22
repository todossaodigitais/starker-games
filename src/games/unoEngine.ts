import { pickRandom, type AiDifficulty } from './difficulty.ts';
import { shuffleCards } from './cards.ts';

export type UnoColor = 'red' | 'yellow' | 'green' | 'blue';
export type UnoCardColor = UnoColor | 'wild';
export type UnoValue =
  | '0'
  | '1'
  | '2'
  | '3'
  | '4'
  | '5'
  | '6'
  | '7'
  | '8'
  | '9'
  | 'skip'
  | 'reverse'
  | 'draw2'
  | 'wild'
  | 'wild4';

export interface UnoCard {
  id: string;
  color: UnoCardColor;
  value: UnoValue;
}

export interface UnoState {
  deck: UnoCard[];
  discard: UnoCard[];
  hands: [UnoCard[], UnoCard[]];
  turn: 0 | 1;
  activeColor: UnoColor;
  winner: 0 | 1 | null;
  log: string[];
}

export const UNO_COLORS: UnoColor[] = ['red', 'yellow', 'green', 'blue'];

export const UNO_COLOR_LABELS: Record<UnoColor, string> = {
  red: 'Vermelho',
  yellow: 'Amarelo',
  green: 'Verde',
  blue: 'Azul',
};

export const UNO_VALUE_LABELS: Record<UnoValue, string> = {
  '0': '0',
  '1': '1',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  skip: 'Pular',
  reverse: 'Inverter',
  draw2: '+2',
  wild: 'Coringa',
  wild4: '+4',
};

const NUMBER_VALUES: UnoValue[] = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const ACTION_VALUES: UnoValue[] = ['skip', 'reverse', 'draw2'];

export function createUnoDeck(): UnoCard[] {
  const cards: UnoCard[] = [];

  for (const color of UNO_COLORS) {
    for (const value of NUMBER_VALUES) {
      cards.push({ id: `${color}-${value}-a`, color, value });
      if (value !== '0') cards.push({ id: `${color}-${value}-b`, color, value });
    }
    for (const value of ACTION_VALUES) {
      cards.push({ id: `${color}-${value}-a`, color, value });
      cards.push({ id: `${color}-${value}-b`, color, value });
    }
  }

  for (let index = 0; index < 4; index++) {
    cards.push({ id: `wild-${index}`, color: 'wild', value: 'wild' });
    cards.push({ id: `wild4-${index}`, color: 'wild', value: 'wild4' });
  }

  return cards;
}

export function describeUnoCard(card: UnoCard): string {
  const color = card.color === 'wild' ? '' : `${UNO_COLOR_LABELS[card.color]} `;
  return `${color}${UNO_VALUE_LABELS[card.value]}`;
}

export function topUnoCard(state: UnoState): UnoCard {
  return state.discard[state.discard.length - 1];
}

export function createUnoMatch(): UnoState {
  const deck = shuffleCards(createUnoDeck());
  const hands: [UnoCard[], UnoCard[]] = [[], []];

  for (let index = 0; index < 7; index++) {
    hands[0].push(deck.pop()!);
    hands[1].push(deck.pop()!);
  }

  let starter = deck.pop()!;
  while (starter.color === 'wild') {
    deck.unshift(starter);
    starter = deck.pop()!;
  }

  return {
    deck,
    discard: [starter],
    hands,
    turn: 0,
    activeColor: starter.color as UnoColor,
    winner: null,
    log: ['Começou! Combine a cor ou o número da carta do topo.'],
  };
}

export function canPlayUnoCard(state: UnoState, card: UnoCard): boolean {
  if (state.winner !== null) return false;
  if (card.color === 'wild') return true;
  return card.color === state.activeColor || card.value === topUnoCard(state).value;
}

function ensureUnoDeck(state: UnoState): { deck: UnoCard[]; discard: UnoCard[] } {
  if (state.deck.length > 0) {
    return { deck: [...state.deck], discard: [...state.discard] };
  }
  const top = state.discard[state.discard.length - 1];
  const discard = top ? [top] : [];
  return { deck: shuffleCards(state.discard.slice(0, -1)), discard };
}

export function playUnoCard(
  state: UnoState,
  playerIndex: 0 | 1,
  cardId: string,
  chosenColor?: UnoColor
): UnoState {
  if (state.winner !== null || state.turn !== playerIndex) return state;

  const card = state.hands[playerIndex].find((item) => item.id === cardId);
  if (!card || !canPlayUnoCard(state, card)) return state;
  if (card.color === 'wild' && !chosenColor) return state;

  const ensured = ensureUnoDeck(state);
  let deck = ensured.deck;
  let discard = [...ensured.discard, card];

  const hands: [UnoCard[], UnoCard[]] = [[...state.hands[0]], [...state.hands[1]]];
  hands[playerIndex] = hands[playerIndex].filter((item) => item.id !== cardId);

  const activeColor = card.color === 'wild' ? chosenColor! : card.color;
  const opponent = ((playerIndex + 1) % 2) as 0 | 1;
  let nextTurn: 0 | 1 = opponent;
  const log = [
    `${playerIndex === 0 ? 'Você' : 'IA'} jogou ${describeUnoCard(card)}.`,
    ...state.log,
  ];

  if (card.value === 'skip' || card.value === 'reverse') {
    nextTurn = playerIndex;
    log.unshift('Turno extra!');
  }

  if (card.value === 'draw2' || card.value === 'wild4') {
    const count = card.value === 'draw2' ? 2 : 4;
    for (let index = 0; index < count; index++) {
      if (deck.length === 0) {
        const top = discard[discard.length - 1];
        deck = shuffleCards(discard.slice(0, -1));
        discard = top ? [top] : [];
      }
      const drawn = deck.pop();
      if (drawn) hands[opponent].push(drawn);
    }
    nextTurn = playerIndex;
    log.unshift(`O oponente comprou ${count} cartas.`);
  }

  const winner = hands[playerIndex].length === 0 ? playerIndex : null;

  return {
    ...state,
    deck,
    discard,
    hands,
    turn: winner !== null ? state.turn : nextTurn,
    activeColor,
    winner,
    log: log.slice(0, 25),
  };
}

export function drawUnoCard(state: UnoState, playerIndex: 0 | 1): UnoState {
  if (state.winner !== null || state.turn !== playerIndex) return state;

  const { deck, discard } = ensureUnoDeck(state);
  const card = deck.pop();
  if (!card) return state;

  const hands: [UnoCard[], UnoCard[]] = [[...state.hands[0]], [...state.hands[1]]];
  hands[playerIndex].push(card);

  return {
    ...state,
    deck,
    discard,
    hands,
    turn: ((playerIndex + 1) % 2) as 0 | 1,
    log: [
      `${playerIndex === 0 ? 'Você' : 'IA'} comprou uma carta.`,
      ...state.log,
    ].slice(0, 25),
  };
}

export function chooseAiUnoAction(
  state: UnoState,
  difficulty: AiDifficulty = 'medio'
): { cardId: string; chosenColor?: UnoColor } | null {
  const hand = state.hands[1];
  const playable = hand.filter((card) => canPlayUnoCard(state, card));
  if (playable.length === 0) return null;

  const chooseColor = (): UnoColor => {
    if (difficulty === 'facil') return pickRandom(UNO_COLORS) ?? 'red';
    const counts: Record<UnoColor, number> = { red: 0, yellow: 0, green: 0, blue: 0 };
    for (const item of hand) {
      if (item.color !== 'wild') counts[item.color] += 1;
    }
    return (Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
      'red') as UnoColor;
  };

  if (difficulty === 'facil') {
    const card = pickRandom(playable)!;
    return {
      cardId: card.id,
      chosenColor: card.color === 'wild' ? chooseColor() : undefined,
    };
  }

  let card: UnoCard;
  if (difficulty === 'avancado') {
    // Oponente perto de zerar a mão: prioriza cartas que atrasam o rival.
    const pressure = state.hands[0].length <= 3 || hand.length <= 3;
    const score = (item: UnoCard) => {
      if (item.value === 'wild4') return pressure ? 6 : 2;
      if (item.value === 'draw2') return pressure ? 5 : 4;
      if (item.value === 'skip' || item.value === 'reverse') return pressure ? 4 : 3;
      if (item.color === 'wild') return pressure ? 1 : 3;
      return pressure ? 3 : 4;
    };
    card = [...playable].sort((a, b) => score(b) - score(a))[0];
  } else {
    const priority = (item: UnoCard) => {
      if (item.value === 'draw2' || item.value === 'wild4') return 3;
      if (item.value === 'skip' || item.value === 'reverse') return 2;
      if (item.color === 'wild') return 1;
      return 0;
    };
    card = [...playable].sort((a, b) => priority(b) - priority(a))[0];
  }

  return {
    cardId: card.id,
    chosenColor: card.color === 'wild' ? chooseColor() : undefined,
  };
}
