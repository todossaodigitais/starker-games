import { pickRandom, type AiDifficulty } from './difficulty.ts';

export type GammonColor = 'ivory' | 'dark';

export interface GammonMove {
  from: number | 'bar';
  to: number | 'off';
  die: number;
}

export interface GammonState {
  /** 24 casas: positivo = marfim, negativo = preto. */
  points: number[];
  bar: Record<GammonColor, number>;
  off: Record<GammonColor, number>;
  turn: GammonColor;
  dice: number[];
  rolled: [number, number] | null;
  winner: GammonColor | null;
  log: string[];
}

export function createGammonMatch(): GammonState {
  const points = Array(24).fill(0) as number[];
  // Marfim sai da casa 23 e vai até a 0; o preto faz o caminho inverso.
  points[23] = 2;
  points[12] = 5;
  points[7] = 3;
  points[5] = 5;
  points[0] = -2;
  points[11] = -5;
  points[16] = -3;
  points[18] = -5;

  return {
    points,
    bar: { ivory: 0, dark: 0 },
    off: { ivory: 0, dark: 0 },
    turn: 'ivory',
    dice: [],
    rolled: null,
    winner: null,
    log: [],
  };
}

function direction(color: GammonColor): number {
  return color === 'ivory' ? -1 : 1;
}

function canLand(state: GammonState, color: GammonColor, target: number): boolean {
  const value = state.points[target];
  return color === 'ivory' ? value >= -1 : value <= 1;
}

function allInHome(state: GammonState, color: GammonColor): boolean {
  if (state.bar[color] > 0) return false;
  if (color === 'ivory') {
    return state.points.every((value, index) => index <= 5 || value <= 0);
  }
  return state.points.every((value, index) => index >= 18 || value >= 0);
}

function highestIvoryPoint(state: GammonState): number {
  for (let index = 5; index >= 0; index--) {
    if (state.points[index] > 0) return index;
  }
  return -1;
}

function lowestDarkPoint(state: GammonState): number {
  for (let index = 18; index <= 23; index++) {
    if (state.points[index] < 0) return index;
  }
  return -1;
}

function canBearOff(
  state: GammonState,
  color: GammonColor,
  point: number,
  die: number
): boolean {
  if (!allInHome(state, color)) return false;

  if (color === 'ivory') {
    const distance = point + 1;
    if (die === distance) return true;
    if (die > distance) return point === highestIvoryPoint(state);
    return false;
  }

  const distance = 24 - point;
  if (die === distance) return true;
  if (die > distance) return point === lowestDarkPoint(state);
  return false;
}

export function getLegalGammonMoves(state: GammonState): GammonMove[] {
  if (state.winner !== null || state.dice.length === 0) return [];

  const color = state.turn;
  const dir = direction(color);
  const moves: GammonMove[] = [];
  const uniqueDice = [...new Set(state.dice)];

  for (const die of uniqueDice) {
    if (state.bar[color] > 0) {
      const target = color === 'ivory' ? 24 - die : die - 1;
      if (canLand(state, color, target)) {
        moves.push({ from: 'bar', to: target, die });
      }
      continue;
    }

    for (let point = 0; point < 24; point++) {
      const value = state.points[point];
      if (color === 'ivory' ? value <= 0 : value >= 0) continue;

      const target = point + dir * die;
      if (target >= 0 && target <= 23) {
        if (canLand(state, color, target)) {
          moves.push({ from: point, to: target, die });
        }
      } else if (canBearOff(state, color, point, die)) {
        moves.push({ from: point, to: 'off', die });
      }
    }
  }

  return moves;
}

export function rollGammonDice(state: GammonState): GammonState {
  if (state.winner !== null || state.dice.length > 0) return state;

  const first = Math.floor(Math.random() * 6) + 1;
  const second = Math.floor(Math.random() * 6) + 1;
  const rolled: [number, number] = [first, second];
  const dice =
    first === second
      ? [first, first, first, first]
      : [Math.max(first, second), Math.min(first, second)];

  const label = state.turn === 'ivory' ? 'Marfim' : 'Preto';
  const next: GammonState = {
    ...state,
    dice,
    rolled,
    log: [
      `${label} tirou ${first} e ${second}${first === second ? ' (dupla!)' : ''}`,
      ...state.log,
    ].slice(0, 30),
  };

  if (getLegalGammonMoves(next).length === 0) {
    return {
      ...next,
      turn: state.turn === 'ivory' ? 'dark' : 'ivory',
      dice: [],
    };
  }

  return next;
}

export function applyGammonMove(state: GammonState, move: GammonMove): GammonState {
  if (state.winner !== null || !state.dice.includes(move.die)) return state;

  const color = state.turn;
  const legal = getLegalGammonMoves(state).some(
    (item) => item.from === move.from && item.to === move.to && item.die === move.die
  );
  if (!legal) return state;

  const points = [...state.points];
  const bar = { ...state.bar };
  const off = { ...state.off };

  if (move.from === 'bar') {
    if (bar[color] === 0) return state;
    bar[color] -= 1;
  } else {
    const fromValue = points[move.from];
    if (color === 'ivory' ? fromValue <= 0 : fromValue >= 0) return state;
    points[move.from] += color === 'ivory' ? -1 : 1;
  }

  let hit = false;
  if (move.to === 'off') {
    off[color] += 1;
  } else {
    const targetValue = points[move.to];
    if (color === 'ivory' && targetValue === -1) {
      points[move.to] = 0;
      bar.dark += 1;
      hit = true;
    } else if (color === 'dark' && targetValue === 1) {
      points[move.to] = 0;
      bar.ivory += 1;
      hit = true;
    }
    points[move.to] += color === 'ivory' ? 1 : -1;
  }

  const dice = [...state.dice];
  dice.splice(dice.indexOf(move.die), 1);

  const label = color === 'ivory' ? 'Marfim' : 'Preto';
  let next: GammonState = {
    ...state,
    points,
    bar,
    off,
    dice,
    log: [
      `${label}: ${move.from === 'bar' ? 'barra' : move.from} → ${
        move.to === 'off' ? 'fora' : move.to
      } (${move.die})${hit ? ' · capturou!' : ''}`,
      ...state.log,
    ].slice(0, 30),
  };

  if (off[color] === 15) {
    return { ...next, winner: color };
  }

  if (next.dice.length === 0 || getLegalGammonMoves(next).length === 0) {
    next = {
      ...next,
      turn: color === 'ivory' ? 'dark' : 'ivory',
      dice: [],
      rolled: null,
    };
  }

  return next;
}

export function chooseAiGammonMove(
  state: GammonState,
  difficulty: AiDifficulty = 'medio'
): GammonMove | null {
  const moves = getLegalGammonMoves(state);
  if (moves.length === 0) return null;
  if (difficulty === 'facil') return pickRandom(moves);

  const scored = moves.map((move) => {
    let score = 0;

    if (move.to === 'off') score += 120;
    if (move.from === 'bar') score += 70;

    if (typeof move.to === 'number') {
      const target = state.points[move.to];
      // Capturar uma peça solta do adversário.
      if (state.turn === 'dark' && target === 1) score += 90;
      // Formar bloco (2+ peças).
      if (state.turn === 'dark' && target <= -1) score += 18;
      if (state.turn === 'ivory' && target >= 1) score += 18;
    }

    if (typeof move.from === 'number') {
      const fromValue = state.points[move.from];
      // Sair de uma peça isolada exposta.
      if (Math.abs(fromValue) === 1) score += 28;
    }

    if (difficulty === 'avancado' && typeof move.to === 'number') {
      // Evita deixar peça solta onde o adversário pode capturar.
      const nextValue = state.points[move.to] + (state.turn === 'dark' ? -1 : 1);
      if (Math.abs(nextValue) === 1) score -= 22;
    }

    return { move, score: score + Math.random() * 3 };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0].move;
}
