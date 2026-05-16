import AsyncStorage from '@react-native-async-storage/async-storage';
import type {
  TarotReading,
  Challenge,
  DayEntry,
  UserStats,
  UserSettings,
} from '../types';

const KEYS = {
  READINGS: '@heartanswer/readings',
  CHALLENGES: '@heartanswer/challenges',
  DAY_ENTRIES: '@heartanswer/day_entries',
  USER_STATS: '@heartanswer/user_stats',
  SETTINGS: '@heartanswer/settings',
};

const DEFAULT_SETTINGS: UserSettings = {
  hapticsEnabled: true,
  soundEnabled: true,
  remindersEnabled: false,
  reminderTime: '08:00',
};

const DEFAULT_STATS: UserStats = {
  totalReadings: 0,
  totalChallengesCompleted: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
};

// --- Generic helpers ---
async function getJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

async function setJSON(key: string, value: unknown): Promise<void> {
  await AsyncStorage.setItem(key, JSON.stringify(value));
}

// --- Readings ---
export async function getReadings(): Promise<TarotReading[]> {
  return getJSON<TarotReading[]>(KEYS.READINGS, []);
}

export async function saveReading(reading: TarotReading): Promise<void> {
  const readings = await getReadings();
  readings.unshift(reading);
  await setJSON(KEYS.READINGS, readings);
}

// --- Challenges ---
export async function getChallenges(): Promise<Challenge[]> {
  return getJSON<Challenge[]>(KEYS.CHALLENGES, []);
}

export async function saveChallenge(challenge: Challenge): Promise<void> {
  const challenges = await getChallenges();
  const idx = challenges.findIndex((c) => c.id === challenge.id);
  if (idx >= 0) {
    challenges[idx] = challenge;
  } else {
    challenges.push(challenge);
  }
  await setJSON(KEYS.CHALLENGES, challenges);
}

export async function getActiveChallenge(): Promise<Challenge | null> {
  const challenges = await getChallenges();
  return (
    challenges.find((c) => !c.isCompleted && c.startDate !== null) ?? null
  );
}

// --- Day Entries ---
export async function getDayEntries(): Promise<DayEntry[]> {
  return getJSON<DayEntry[]>(KEYS.DAY_ENTRIES, []);
}

export async function saveDayEntry(entry: DayEntry): Promise<void> {
  const entries = await getDayEntries();
  const idx = entries.findIndex((e) => e.id === entry.id);
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.push(entry);
  }
  await setJSON(KEYS.DAY_ENTRIES, entries);
}

export async function getEntriesForChallenge(
  challengeId: string
): Promise<DayEntry[]> {
  const entries = await getDayEntries();
  return entries.filter((e) => e.challengeId === challengeId);
}

// --- User Stats ---
export async function getUserStats(): Promise<UserStats> {
  return getJSON<UserStats>(KEYS.USER_STATS, DEFAULT_STATS);
}

export async function updateUserStats(
  partial: Partial<UserStats>
): Promise<void> {
  const stats = await getUserStats();
  await setJSON(KEYS.USER_STATS, { ...stats, ...partial });
}

// --- Settings ---
export async function getSettings(): Promise<UserSettings> {
  return getJSON<UserSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS);
}

export async function updateSettings(
  partial: Partial<UserSettings>
): Promise<void> {
  const settings = await getSettings();
  await setJSON(KEYS.SETTINGS, { ...settings, ...partial });
}

// --- Bulk clear ---
export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}
