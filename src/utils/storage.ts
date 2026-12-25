import type { StoredGameStats } from '../types/game';

const STORAGE_KEY = 'krillion_xmas_stats_v1';

const DEFAULT_STATS: StoredGameStats = {
  bestScore: 0,
  bestAltitude: 0,
  gamesPlayed: 0,
  trillionCount: 0,
  seenQuestionIds: [],
  seenPrompts: [],
};

export function loadGameStats(): StoredGameStats {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATS };
    const parsed = JSON.parse(raw) as Partial<StoredGameStats>;
    return {
      bestScore: typeof parsed.bestScore === 'number' ? parsed.bestScore : 0,
      bestAltitude: typeof parsed.bestAltitude === 'number' ? parsed.bestAltitude : 0,
      gamesPlayed: typeof parsed.gamesPlayed === 'number' ? parsed.gamesPlayed : 0,
      trillionCount: typeof parsed.trillionCount === 'number' ? parsed.trillionCount : 0,
      seenQuestionIds: Array.isArray(parsed.seenQuestionIds) ? parsed.seenQuestionIds.slice(-60) : [],
      seenPrompts: Array.isArray(parsed.seenPrompts) ? parsed.seenPrompts.slice(-60) : [],
    };
  } catch {
    return { ...DEFAULT_STATS };
  }
}

export function saveGameStats(stats: StoredGameStats): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}

export function recordSeenQuestions(
  current: StoredGameStats,
  questions: Array<{ id: string; prompt: string }>
): StoredGameStats {
  const nextIds = Array.from(new Set([...current.seenQuestionIds, ...questions.map((q) => q.id)])).slice(-42);
  const nextPrompts = Array.from(
    new Set([...current.seenPrompts, ...questions.map((q) => q.prompt)])
  ).slice(-60);
  const updated: StoredGameStats = {
    ...current,
    seenQuestionIds: nextIds,
    seenPrompts: nextPrompts,
  };
  saveGameStats(updated);
  return updated;
}

export function recordCompletedGame(
  current: StoredGameStats,
  score: number,
  altitude: number,
  trillions: number
): StoredGameStats {
  const updated: StoredGameStats = {
    ...current,
    bestScore: Math.max(current.bestScore, score),
    bestAltitude: Math.max(current.bestAltitude, altitude),
    gamesPlayed: current.gamesPlayed + 1,
    trillionCount: current.trillionCount + trillions,
  };
  saveGameStats(updated);
  return updated;
}
