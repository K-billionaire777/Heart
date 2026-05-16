export type UserStats = {
  totalReadings: number;
  totalChallengesCompleted: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
};

export type UserSettings = {
  hapticsEnabled: boolean;
  soundEnabled: boolean;
  remindersEnabled: boolean;
  reminderTime: string; // HH:MM format, e.g. "08:00"
  themeMode?: 'dark' | 'light';
};
