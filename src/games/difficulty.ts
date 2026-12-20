export type AiDifficulty = 'facil' | 'medio' | 'avancado';

export const AI_DIFFICULTIES: AiDifficulty[] = ['facil', 'medio', 'avancado'];

export const AI_DIFFICULTY_LABELS: Record<AiDifficulty, string> = {
  facil: 'Fácil',
  medio: 'Médio',
  avancado: 'Avançado',
};

export function parseAiDifficulty(value: string | null): AiDifficulty {
  return value === 'facil' || value === 'avancado' ? value : 'medio';
}

export function pickRandom<T>(items: T[]): T | null {
  if (items.length === 0) return null;
  return items[Math.floor(Math.random() * items.length)];
}
