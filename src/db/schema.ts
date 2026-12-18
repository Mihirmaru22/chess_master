import Dexie, { type Table } from 'dexie';
import type {
  AchievementRecord,
  DailyMission,
  DiagnosticResult,
  EndgameProgress,
  ExternalTaskRecord,
  GameAnalysisRow,
  GameRecord,
  LessonProgress,
  OpeningRepertoireEntry,
  PuzzleAttempt,
  RatingSnapshot,
  ReviewCard,
  ReviewLog,
  SavedPosition,
  SettingRow,
  SocraticAnswer,
  TrainingSession,
  UserProfile,
  XpEvent,
} from './types';

export const DB_NAME = 'chess-quest';

/**
 * Versioned IndexedDB schema. Never edit an existing version's stores — add a
 * new version with an upgrade() function instead.
 */
export const SCHEMA_V1 = {
  profile: 'id',
  lessonProgress: 'lessonId, status, completedAt',
  puzzleAttempts: '++id, puzzleId, createdAt, correct',
  games: '++id, completedAt, source, outcome',
  gameAnalysis: '++id, gameId, [gameId+ply], classification',
  reviewCards: '++id, &dedupeKey, sourceType, nextReviewAt, status, category',
  reviewLogs: '++id, cardId, reviewedAt',
  dailyMissions: 'id, date',
  achievements: 'id, unlockedAt',
  trainingSessions: '++id, date, activityType',
  xpEvents: '++id, date, source, [source+refId]',
  openingRepertoire: '++id, group, color',
  settings: 'key',
};

/** v2: priority index on review cards, endgame/socratic/external/rating/diagnostic/saved-position tables. */
export const SCHEMA_V2 = {
  ...SCHEMA_V1,
  reviewCards: '++id, &dedupeKey, sourceType, nextReviewAt, status, category, priority',
  socraticAnswers: '++id, treeId, createdAt, correct, errorTag',
  externalTasks: 'id, status, completedAt',
  ratingSnapshots: '++id, source, kind, date',
  endgameProgress: 'exerciseId, completedAt',
  diagnosticResults: '++id, completedAt',
  savedPositions: '++id, createdAt',
};

export const CURRENT_DB_VERSION = 2;

export const PRIORITY_BY_CATEGORY: Record<string, number> = {
  'repeated-blunder': 100,
  'failed-puzzle': 80,
  'missed-mate': 70,
  'opening-mistake': 60,
  'endgame-mistake': 50,
  blunder: 45,
  mistake: 35,
  lesson: 20,
  position: 10,
};

export class ChessQuestDB extends Dexie {
  profile!: Table<UserProfile, string>;
  lessonProgress!: Table<LessonProgress, string>;
  puzzleAttempts!: Table<PuzzleAttempt, number>;
  games!: Table<GameRecord, number>;
  gameAnalysis!: Table<GameAnalysisRow, number>;
  reviewCards!: Table<ReviewCard, number>;
  reviewLogs!: Table<ReviewLog, number>;
  dailyMissions!: Table<DailyMission, string>;
  achievements!: Table<AchievementRecord, string>;
  trainingSessions!: Table<TrainingSession, number>;
  xpEvents!: Table<XpEvent, number>;
  openingRepertoire!: Table<OpeningRepertoireEntry, number>;
  settings!: Table<SettingRow, string>;
  socraticAnswers!: Table<SocraticAnswer, number>;
  externalTasks!: Table<ExternalTaskRecord, string>;
  ratingSnapshots!: Table<RatingSnapshot, number>;
  endgameProgress!: Table<EndgameProgress, string>;
  diagnosticResults!: Table<DiagnosticResult, number>;
  savedPositions!: Table<SavedPosition, number>;

  constructor(name: string = DB_NAME) {
    super(name);
    this.version(1).stores(SCHEMA_V1);
    this.version(2)
      .stores(SCHEMA_V2)
      .upgrade(async (tx) => {
        // Backfill the new `priority` field on existing review cards.
        await tx
          .table('reviewCards')
          .toCollection()
          .modify((card: Partial<ReviewCard>) => {
            if (typeof card.priority !== 'number') card.priority = PRIORITY_BY_CATEGORY[card.category ?? 'position'] ?? 10;
            if (typeof card.lapses !== 'number') card.lapses = 0;
          });
        // v1 stored the puzzle rating only in settings; move it to the profile.
        const legacy = await tx.table('settings').get('puzzleRating');
        const profile = await tx.table('profile').get('me');
        if (profile && typeof profile.puzzleRating !== 'number') {
          profile.puzzleRating = typeof legacy?.value === 'number' ? legacy.value : 800;
          profile.puzzleRatingDeviation = 250;
          await tx.table('profile').put(profile);
        }
        if (legacy) await tx.table('settings').delete('puzzleRating');
      });
  }
}

export const db = new ChessQuestDB();

/** Names of all user-data tables, used for export/import and reset. */
export const TABLE_NAMES = [
  'profile',
  'lessonProgress',
  'puzzleAttempts',
  'games',
  'gameAnalysis',
  'reviewCards',
  'reviewLogs',
  'dailyMissions',
  'achievements',
  'trainingSessions',
  'xpEvents',
  'openingRepertoire',
  'settings',
  'socraticAnswers',
  'externalTasks',
  'ratingSnapshots',
  'endgameProgress',
  'diagnosticResults',
  'savedPositions',
] as const;
export type TableName = (typeof TABLE_NAMES)[number];
