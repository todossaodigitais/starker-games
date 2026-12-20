export interface GameOfflineStats {
  gameSlug: string;
  played: number;
  wins: number;
  losses: number;
  draws: number;
  lastPlayedAt: string;
}

export interface SavedMatchRecord<T = unknown> {
  gameSlug: string;
  mode: string;
  savedAt: string;
  elapsedSeconds: number;
  state: T;
}

const STATS_KEY = 'starker_offline_stats_v1';
const SAVED_MATCHES_KEY = 'starker_saved_matches_v1';

export function getAllOfflineStats(): Record<string, GameOfflineStats> {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, GameOfflineStats>) : {};
  } catch {
    return {};
  }
}

export function getGameOfflineStats(gameSlug: string): GameOfflineStats {
  const all = getAllOfflineStats();
  return (
    all[gameSlug] || {
      gameSlug,
      played: 0,
      wins: 0,
      losses: 0,
      draws: 0,
      lastPlayedAt: '',
    }
  );
}

export function recordOfflineMatchResult(
  gameSlug: string,
  outcome: 'win' | 'loss' | 'draw'
): GameOfflineStats {
  const all = getAllOfflineStats();
  const current = getGameOfflineStats(gameSlug);
  const updated: GameOfflineStats = {
    ...current,
    played: current.played + 1,
    wins: current.wins + (outcome === 'win' ? 1 : 0),
    losses: current.losses + (outcome === 'loss' ? 1 : 0),
    draws: current.draws + (outcome === 'draw' ? 1 : 0),
    lastPlayedAt: new Date().toISOString(),
  };
  all[gameSlug] = updated;
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(all));
  } catch {
    // ignore quota errors
  }
  return updated;
}

export function saveOfflineMatch<T>(
  gameSlug: string,
  mode: string,
  elapsedSeconds: number,
  state: T
): void {
  try {
    const raw = localStorage.getItem(SAVED_MATCHES_KEY);
    const all = raw ? (JSON.parse(raw) as Record<string, SavedMatchRecord>) : {};
    all[gameSlug] = {
      gameSlug,
      mode,
      savedAt: new Date().toISOString(),
      elapsedSeconds,
      state,
    };
    localStorage.setItem(SAVED_MATCHES_KEY, JSON.stringify(all));
  } catch {
    // ignore storage errors
  }
}

export function getAllSavedMatches(): SavedMatchRecord[] {
  try {
    const raw = localStorage.getItem(SAVED_MATCHES_KEY);
    if (!raw) return [];
    const all = JSON.parse(raw) as Record<string, SavedMatchRecord>;
    return Object.values(all).sort(
      (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
    );
  } catch {
    return [];
  }
}

export function loadOfflineMatch<T>(gameSlug: string): SavedMatchRecord<T> | null {
  try {
    const raw = localStorage.getItem(SAVED_MATCHES_KEY);
    if (!raw) return null;
    const all = JSON.parse(raw) as Record<string, SavedMatchRecord<T>>;
    return all[gameSlug] || null;
  } catch {
    return null;
  }
}

export function clearOfflineMatch(gameSlug: string): void {
  try {
    const raw = localStorage.getItem(SAVED_MATCHES_KEY);
    if (!raw) return;
    const all = JSON.parse(raw) as Record<string, SavedMatchRecord>;
    delete all[gameSlug];
    localStorage.setItem(SAVED_MATCHES_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}
