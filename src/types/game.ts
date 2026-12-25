export type GamePhase = 'TITLE' | 'PLAYING' | 'SCORING' | 'ROUND_RESULT' | 'SUMMARY';

export type RarityKey =
  | 'MISS'
  | 'VERY_COMMON'
  | 'SLIGHTLY_COMMON'
  | 'RARE'
  | 'EPIC'
  | 'ONE_IN_A_TRILLION';

export interface QuestionItem {
  id: string;
  prompt: string;
  category: string;
  hint?: string;
  placeholder?: string;
}

export interface GroundingSource {
  url: string;
  title?: string;
}

export interface ScoreResponse {
  valid: boolean;
  rarity: RarityKey;
  rarityLabel: string;
  points: number;
  altitudeGain: number;
  popularityNote: string;
  reason: string;
  commonExample: string;
  trillionExample: string;
  sources: GroundingSource[];
  timedOut: boolean;
}

export interface RoundRecord {
  question: QuestionItem;
  answer: string;
  timeRemaining: number;
  result: ScoreResponse;
}

export interface SkyLandmark {
  altitude: number;
  name: string;
  subtitle: string;
}

export interface RarityMeta {
  key: RarityKey;
  label: string;
  points: number;
  altitude: number;
  color: string;
  textColor: string;
  surfaceBg: string;
  borderColor: string;
  barColor: string;
  emoji: string;
}

export interface StoredGameStats {
  bestScore: number;
  bestAltitude: number;
  gamesPlayed: number;
  trillionCount: number;
  seenQuestionIds: string[];
  seenPrompts: string[];
}
