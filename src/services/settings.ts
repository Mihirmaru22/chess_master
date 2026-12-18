import { db } from '../db/schema';
import { DEFAULT_SRS, type SrsConfig } from '../learning/srs';
import { DEFAULT_THRESHOLDS, type ClassifyThresholds } from '../analysis/classify';
import { DEFAULT_STREAK, type StreakConfig } from '../learning/streak';
import type { AnalysisProfileId } from '../engine/levels';

export interface AppSettings {
  srs: SrsConfig;
  thresholds: ClassifyThresholds;
  streak: StreakConfig;
  analysisProfile: AnalysisProfileId;
  theme: 'dark' | 'light';
  boardTheme: 'walnut' | 'slate' | 'olive' | 'marble';
  showCoordinates: boolean;
  animations: boolean;
  showLegalMoves: boolean;
  timedPuzzleSeconds: number;
  /** Optional Lichess personal API token, stored only in this browser. */
  lichessToken: string;
}

export const DEFAULT_SETTINGS: AppSettings = {
  srs: DEFAULT_SRS,
  thresholds: DEFAULT_THRESHOLDS,
  streak: DEFAULT_STREAK,
  analysisProfile: 'balanced',
  theme: 'dark',
  boardTheme: 'walnut',
  showCoordinates: true,
  animations: true,
  showLegalMoves: true,
  timedPuzzleSeconds: 60,
  lichessToken: '',
};

export async function getSettings(): Promise<AppSettings> {
  const rows = await db.settings.toArray();
  const out: Record<string, unknown> = { ...DEFAULT_SETTINGS };
  for (const r of rows) {
    if (r.key in DEFAULT_SETTINGS) {
      const def = (DEFAULT_SETTINGS as unknown as Record<string, unknown>)[r.key];
      if (def && typeof def === 'object' && r.value && typeof r.value === 'object') out[r.key] = { ...def, ...r.value };
      else if (typeof r.value === typeof def) out[r.key] = r.value;
    }
  }
  return out as unknown as AppSettings;
}

export async function setSetting<K extends keyof AppSettings>(key: K, value: AppSettings[K]): Promise<void> {
  await db.settings.put({ key, value });
}
