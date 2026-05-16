import type { DayEntry } from '../types';

export function calculateStreak(entries: DayEntry[]): {
  current: number;
  longest: number;
} {
  if (entries.length === 0) return { current: 0, longest: 0 };

  // Get unique dates with completed entries, sorted descending
  const dates = [
    ...new Set(
      entries
        .filter((e) => e.completed)
        .map((e) => e.date.split('T')[0])
    ),
  ].sort((a, b) => b.localeCompare(a));

  if (dates.length === 0) return { current: 0, longest: 0 };

  // Calculate current streak: count consecutive days from today (or yesterday with grace)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  let current = 0;
  let checkDate = new Date(today);

  for (let i = 0; i < dates.length; i++) {
    const dateStr =
      checkDate.toISOString().split('T')[0];
    if (dates.includes(dateStr)) {
      current++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else if (i === 0) {
      // First iteration — allow 1-day grace (check yesterday)
      checkDate = new Date(yesterday);
      if (dates.includes(checkDate.toISOString().split('T')[0])) {
        current++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    } else {
      break;
    }
  }

  // Calculate longest streak
  let longest = 1;
  let streak = 1;
  for (let i = 1; i < dates.length; i++) {
    const prev = new Date(dates[i - 1]);
    const curr = new Date(dates[i]);
    const diffDays =
      (prev.getTime() - curr.getTime()) / (1000 * 60 * 60 * 24);
    if (Math.round(diffDays) === 1) {
      streak++;
      longest = Math.max(longest, streak);
    } else {
      streak = 1;
    }
  }
  if (dates.length === 1) longest = current;

  return { current, longest };
}

export function getStreakMilestone(streak: number): string | null {
  const milestones = [7, 14, 21, 30];
  if (milestones.includes(streak)) {
    return `🔥 Chuỗi ${streak} ngày liên tiếp!`;
  }
  return null;
}
