import type { Challenge, DayEntry } from '../types';

export function createChallenge(
  templateId: string,
  title: string,
  description: string,
  durationDays: 3 | 7 | 21 | 28,
  category: Challenge['category']
): Challenge {
  return {
    id: Date.now().toString(),
    templateId,
    title,
    description,
    durationDays,
    category,
    startDate: new Date().toISOString(),
    completionDate: null,
    isCompleted: false,
    completedDayNumbers: [],
  };
}

export function updateChallengeProgress(
  challenge: Challenge,
  dayEntry: DayEntry
): Challenge {
  const updated = { ...challenge };
  if (!updated.completedDayNumbers.includes(dayEntry.dayNumber)) {
    updated.completedDayNumbers = [
      ...updated.completedDayNumbers,
      dayEntry.dayNumber,
    ];
  }
  updated.isCompleted =
    updated.completedDayNumbers.length >= updated.durationDays;
  if (updated.isCompleted && !updated.completionDate) {
    updated.completionDate = new Date().toISOString();
  }
  return updated;
}

export function getCompletedDayCount(challenge: Challenge): number {
  return challenge.completedDayNumbers.length;
}

export function getCurrentDay(challenge: Challenge): number {
  if (challenge.isCompleted) return challenge.durationDays;
  return Math.min(
    challenge.completedDayNumbers.length + 1,
    challenge.durationDays
  );
}

export function isDayCompleted(
  challenge: Challenge,
  dayNumber: number
): boolean {
  return challenge.completedDayNumbers.includes(dayNumber);
}
