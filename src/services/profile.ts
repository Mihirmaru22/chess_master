import { db } from '../db/schema';
import type { UserProfile } from '../db/types';

export async function getProfile(): Promise<UserProfile | undefined> {
  return db.profile.get('me');
}

export async function saveProfile(p: UserProfile): Promise<void> {
  await db.profile.put(p);
}

export function defaultProfile(name: string, now = Date.now()): UserProfile {
  return {
    id: 'me',
    name: name.trim().slice(0, 40) || 'Student',
    createdAt: now,
    targetRating: 1500,
    estimatedRating: null,
    preferredTrainingMinutes: 45,
    preferences: { timeControl: '10+0', color: 'white', hasChessCom: false, hasLichess: false },
    onboardingComplete: false,
    puzzleRating: 800,
    puzzleRatingDeviation: 300,
  };
}
