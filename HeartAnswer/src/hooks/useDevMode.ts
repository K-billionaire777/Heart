import { useState, useEffect, useCallback } from 'react';
import {
  getDevMode,
  setDevMode,
  getDevDateOverride,
  setDevDateOverride,
} from '../services/devService';
import {
  saveDayEntry,
  getDayEntries,
  getChallenges,
  saveChallenge,
  getUserStats,
  updateUserStats,
} from '../services/storage';
import { updateChallengeProgress } from '../services/challengeService';
import { calculateStreak } from '../services/streakService';
import { getTaskForDay } from '../services/taskService';

export function useDevMode() {
  const [isDevMode, setIsDevMode] = useState(false);
  const [dateOverride, setDateOverride] = useState<string | null>(null);

  useEffect(() => {
    getDevMode().then(setIsDevMode);
    getDevDateOverride().then(setDateOverride);
  }, []);

  const effectiveDate = dateOverride ? new Date(dateOverride) : new Date();

  const toggleDevMode = useCallback(async () => {
    const next = !isDevMode;
    await setDevMode(next);
    setIsDevMode(next);
    if (!next) {
      await setDevDateOverride(null);
      setDateOverride(null);
    }
  }, [isDevMode]);

  const overrideDate = useCallback(async (date: string | null) => {
    await setDevDateOverride(date);
    setDateOverride(date);
  }, []);

  const advanceDays = useCallback(
    async (n: number) => {
      const current = dateOverride ? new Date(dateOverride) : new Date();
      current.setDate(current.getDate() + n);
      const newDate = current.toISOString().split('T')[0];
      await setDevDateOverride(newDate);
      setDateOverride(newDate);
    },
    [dateOverride]
  );

  const completeTodayChallenge = useCallback(async () => {
    const refDate = dateOverride ? new Date(dateOverride) : new Date();
    const challenges = await getChallenges();
    const active = challenges.find((c) => !c.isCompleted && c.startDate);
    if (!active) return false;

    const dayNumber = active.completedDayNumbers.length + 1;
    const task = getTaskForDay(active.id, dayNumber, active.category);

    const entry = {
      id: `${active.id}_day_${dayNumber}`,
      challengeId: active.id,
      dayNumber,
      date: refDate.toISOString(),
      taskDescription: task,
      reflection: '[DEV] Auto-completed',
      completed: true,
      timestamp: Date.now(),
    };

    await saveDayEntry(entry);
    const updated = updateChallengeProgress(active, entry);
    await saveChallenge(updated);

    const entries = await getDayEntries();
    const { current, longest } = calculateStreak(entries);
    const stats = await getUserStats();
    await updateUserStats({
      currentStreak: current,
      longestStreak: Math.max(longest, stats.longestStreak),
      lastActiveDate: refDate.toISOString(),
    });

    return true;
  }, [dateOverride]);

  const addFakeReading = useCallback(async (deckId: string) => {
    const { drawCards, createReading } = await import('../services/tarotService');
    const cards = drawCards(3, deckId);
    const reading = createReading('Reading test', cards);
    const { saveReading, getUserStats, updateUserStats } = await import('../services/storage');
    await saveReading(reading);
    const stats = await getUserStats();
    await updateUserStats({ totalReadings: stats.totalReadings + 1 });
  }, []);

  return {
    isDevMode,
    effectiveDate,
    dateOverride,
    toggleDevMode,
    overrideDate,
    advanceDays,
    completeTodayChallenge,
    addFakeReading,
  };
}
