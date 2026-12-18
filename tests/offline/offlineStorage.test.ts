import test from 'node:test';
import assert from 'node:assert/strict';

// Mock do localStorage para ambiente Node
const store = new Map<string, string>();
const mockLocalStorage = {
  getItem: (key: string) => store.get(key) || null,
  setItem: (key: string, value: string) => {
    store.set(key, String(value));
  },
  removeItem: (key: string) => {
    store.delete(key);
  },
  clear: () => {
    store.clear();
  },
};

(globalThis as unknown as { localStorage: typeof mockLocalStorage }).localStorage = mockLocalStorage;

import {
  getAllOfflineStats,
  getGameOfflineStats,
  recordOfflineMatchResult,
  saveOfflineMatch,
  loadOfflineMatch,
  clearOfflineMatch,
} from '../../src/offline/offlineStorage.ts';

test('Offline Storage - Gravação e recuperação de estatísticas offline', () => {
  mockLocalStorage.clear();

  const initial = getGameOfflineStats('xadrez');
  assert.equal(initial.played, 0);
  assert.equal(initial.wins, 0);

  // Registra vitória
  recordOfflineMatchResult('xadrez', 'win');
  const afterWin = getGameOfflineStats('xadrez');
  assert.equal(afterWin.played, 1);
  assert.equal(afterWin.wins, 1);
  assert.equal(afterWin.losses, 0);

  // Registra derrota
  recordOfflineMatchResult('xadrez', 'loss');
  const afterLoss = getGameOfflineStats('xadrez');
  assert.equal(afterLoss.played, 2);
  assert.equal(afterLoss.wins, 1);
  assert.equal(afterLoss.losses, 1);

  const all = getAllOfflineStats();
  assert.ok('xadrez' in all);
});

test('Offline Storage - Salvar, recuperar e limpar partida em andamento', () => {
  mockLocalStorage.clear();

  const dummyState = { turn: 'player', board: [1, 2, 3] };
  saveOfflineMatch('domino', 'vs_ai', 120, dummyState);

  const saved = loadOfflineMatch<typeof dummyState>('domino');
  assert.notEqual(saved, null);
  assert.equal(saved?.gameSlug, 'domino');
  assert.equal(saved?.elapsedSeconds, 120);
  assert.deepEqual(saved?.state, dummyState);

  clearOfflineMatch('domino');
  const afterClear = loadOfflineMatch('domino');
  assert.equal(afterClear, null);
});
