import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type LudoColor = 'red' | 'blue' | 'green' | 'yellow';

export interface LudoToken {
  id: string;
  /** -1 = base; 0..50 = pista principal; 51..55 = reta final; 56 = chegada. */
  position: number;
}

export interface LudoPlayer {
  id: string;
  name: string;
  color: LudoColor;
  isHuman: boolean;
  tokens: LudoToken[];
  finished: number;
}

export interface LudoState {
  players: LudoPlayer[];
  turn: number;
  dice: number | null;
  winner: number | null;
  log: string[];
}

export interface LudoMove {
  tokenIndex: number;
  from: number;
  to: number;
  captures: number;
}

export const LUDO_TRACK_LENGTH = 52;
export const LUDO_BASE = -1;
export const LUDO_HOME = 56;

export const LUDO_COLORS: LudoColor[] = ['red', 'blue', 'green', 'yellow'];

// Casas seguras da pista: entrada de cada jogador + estrelas.
const SAFE_TRACK_INDEXES = [0, 8, 13, 21, 26, 34, 39, 47];

export function createLudoMatch(playerCount = 2, allHuman = false): LudoState {
  const total = Math.min(4, Math.max(2, playerCount));

  return {
    players: Array.from({ length: total }, (_, index) => ({
      id: `ludo-player-${index}`,
      name:
        allHuman || index === 0
          ? index === 0
            ? 'Você'
            : `Jogador ${index + 1}`
          : total === 2
            ? 'IA Starker'
            : `IA Starker ${index}`,
      color: LUDO_COLORS[index],
      isHuman: allHuman || index === 0,
      tokens: Array.from({ length: 4 }, (_, tokenIndex) => ({
        id: `token-${index}-${tokenIndex}`,
        position: LUDO_BASE,
      })),
      finished: 0,
    })),
    turn: 0,
    dice: null,
    winner: null,
    log: [],
  };
}

/** Converte o progresso de um jogador na casa absoluta da pista (0..51). */
export function ludoTrackIndex(playerIndex: number, progress: number): number {
  return (playerIndex * 13 + progress) % LUDO_TRACK_LENGTH;
}

export function getLegalLudoMoves(state: LudoState): LudoMove[] {
  if (state.dice === null || state.winner !== null) return [];

  const playerIndex = state.turn;
  const player = state.players[playerIndex];
  const moves: LudoMove[] = [];

  player.tokens.forEach((token, tokenIndex) => {
    if (token.position === LUDO_HOME) return;

    let to: number;
    if (token.position === LUDO_BASE) {
      if (state.dice !== 6) return;
      to = 0;
    } else {
      to = token.position + state.dice!;
      if (to > LUDO_HOME) return;
    }

    let captures = 0;
    if (to <= 50) {
      const track = ludoTrackIndex(playerIndex, to);
      if (!SAFE_TRACK_INDEXES.includes(track)) {
        state.players.forEach((other, otherIndex) => {
          if (otherIndex === playerIndex) return;
          captures += other.tokens.filter(
            (otherToken) =>
              otherToken.position >= 0 &&
              otherToken.position <= 50 &&
              ludoTrackIndex(otherIndex, otherToken.position) === track
          ).length;
        });
      }
    }

    moves.push({ tokenIndex, from: token.position, to, captures });
  });

  return moves;
}

export function rollLudoDice(state: LudoState): LudoState {
  if (state.winner !== null || state.dice !== null) return state;
  const dice = Math.floor(Math.random() * 6) + 1;
  return {
    ...state,
    dice,
    log: [`${state.players[state.turn].name} tirou ${dice}`, ...state.log].slice(0, 30),
  };
}

export function passLudoTurn(state: LudoState): LudoState {
  if (state.winner !== null) return state;
  return {
    ...state,
    dice: null,
    turn: (state.turn + 1) % state.players.length,
  };
}

export function applyLudoMove(state: LudoState, tokenIndex: number): LudoState {
  const move = getLegalLudoMoves(state).find((item) => item.tokenIndex === tokenIndex);
  if (!move || state.dice === null) return state;

  const players = state.players.map((player) => ({
    ...player,
    tokens: player.tokens.map((token) => ({ ...token })),
  }));
  const current = players[state.turn];
  current.tokens[tokenIndex].position = move.to;

  if (move.captures > 0 && move.to <= 50) {
    const track = ludoTrackIndex(state.turn, move.to);
    players.forEach((player, playerIndex) => {
      if (playerIndex === state.turn) return;
      player.tokens.forEach((token) => {
        if (
          token.position >= 0 &&
          token.position <= 50 &&
          ludoTrackIndex(playerIndex, token.position) === track
        ) {
          token.position = LUDO_BASE;
        }
      });
    });
  }

  if (move.to === LUDO_HOME) current.finished += 1;

  const won = current.finished === 4;
  const extraTurn = state.dice === 6 || move.captures > 0 || move.to === LUDO_HOME;
  const nextTurn = extraTurn ? state.turn : (state.turn + 1) % state.players.length;

  return {
    ...state,
    players,
    turn: won ? state.turn : nextTurn,
    dice: null,
    winner: won ? state.turn : null,
    log: [
      `${current.name}: peça ${tokenIndex + 1} ${
        move.to === LUDO_HOME ? 'chegou!' : `avançou para ${move.to}`
      }${move.captures > 0 ? ` (capturou ${move.captures})` : ''}`,
      ...state.log,
    ].slice(0, 30),
  };
}

export function chooseAiLudoMove(
  state: LudoState,
  difficulty: AiDifficulty = 'medio'
): LudoMove | null {
  const moves = getLegalLudoMoves(state);
  if (moves.length === 0) return null;
  if (difficulty === 'facil') return pickRandom(moves);

  const scored = moves.map((move) => {
    let score = 0;
    if (move.to === LUDO_HOME) score += 200;
    score += move.captures * 150;
    if (move.from === LUDO_BASE) score += 80;
    score += move.to * 0.6;

    if (difficulty === 'avancado' && move.to <= 50) {
      // Evita pousar em casa que um adversário alcança no próximo dado.
      const track = ludoTrackIndex(state.turn, move.to);
      state.players.forEach((player, index) => {
        if (index === state.turn) return;
        player.tokens.forEach((token) => {
          if (token.position < 0 || token.position > 50) return;
          const distance =
            (track - ludoTrackIndex(index, token.position) + LUDO_TRACK_LENGTH) %
            LUDO_TRACK_LENGTH;
          if (distance >= 1 && distance <= 6) score -= 40;
        });
      });
    }

    return { move, score: score + Math.random() * 2 };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0].move;
}
