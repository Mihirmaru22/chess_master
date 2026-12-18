import { db } from '../db/schema';
import { recordActivity } from './activity';
import { checkMoveStatic } from '../learning/exercise';
import { verifyWithEngine } from './exerciseCheck';
import type { Acceptance } from '../content/types';
import { ERROR_TAG_LABELS } from '../content/socratic';

export async function saveSocraticAnswer(a: { treeId: string; questionId: string; answerId: string; correct: boolean; errorTag?: string; context: string }) {
  await db.socraticAnswers.add({ ...a, createdAt: Date.now() });
}

/** XP once per tree + position (anti-farming via the XP dedupe key). */
export async function completeSocratic(treeId: string, context: string, correctCount: number, total: number) {
  await recordActivity({
    xp: { source: 'socratic', refId: `${treeId}:${context}`, amount: Math.max(1, correctCount), reason: `Thinking routine: ${correctCount}/${total}` },
    mission: { type: 'socratic' },
  });
}

/** Grade a candidate move: authored acceptance first, otherwise the engine. */
export async function gradeCandidate(fen: string, san: string, acceptance?: Acceptance): Promise<{ correct: boolean; feedback: string }> {
  if (acceptance) {
    const v = checkMoveStatic(acceptance, fen, san);
    if (v === 'correct') return { correct: true, feedback: `${san} addresses the position.` };
    if (v === 'incorrect' && acceptance.kind !== 'engine') return { correct: false, feedback: `${san} does not solve the problem. Compare it with your answers above.` };
  }
  try {
    const r = await verifyWithEngine(fen, san, acceptance?.kind === 'engine' ? acceptance.tolerance : 60);
    return r.accepted
      ? { correct: true, feedback: `${san} is a good candidate (engine: ${r.played}).` }
      : { correct: false, feedback: `${san} is weaker than ${r.bestSan ?? 'the best move'} (engine: ${r.played} vs ${r.best}).` };
  } catch {
    return { correct: false, feedback: 'The engine is unavailable, so this candidate could not be checked.' };
  }
}

/** Most frequent thinking errors (for analytics and the dashboard). */
export async function thinkingErrorStats(): Promise<{ tag: string; label: string; count: number }[]> {
  const rows = await db.socraticAnswers.toArray();
  const counts = new Map<string, number>();
  for (const r of rows) if (!r.correct && r.errorTag) counts.set(r.errorTag, (counts.get(r.errorTag) ?? 0) + 1);
  return [...counts.entries()].map(([tag, count]) => ({ tag, label: ERROR_TAG_LABELS[tag] ?? tag, count })).sort((a, b) => b.count - a.count);
}
