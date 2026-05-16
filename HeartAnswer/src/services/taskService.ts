import type { ChallengeCategory } from '../types';
import { DAILY_TASK_POOL } from '../data/dailyTaskPool';

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

export function getTaskForDay(
  challengeId: string,
  dayNumber: number,
  category: ChallengeCategory
): string {
  const pool = DAILY_TASK_POOL[category];
  const index = (hashCode(challengeId) + dayNumber) % pool.length;
  return pool[index];
}
