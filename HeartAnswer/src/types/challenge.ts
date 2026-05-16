export type ChallengeCategory = 'gratitude' | 'positivity' | 'luck';

export type ChallengeTemplate = {
  id: string;
  title: string;
  description: string;
  durationDays: 3 | 7 | 21 | 28;
  category: ChallengeCategory;
};

export type Challenge = {
  id: string;
  templateId: string;
  title: string;
  description: string;
  durationDays: 3 | 7 | 21 | 28;
  category: ChallengeCategory;
  startDate: string;
  completionDate: string | null;
  isCompleted: boolean;
  completedDayNumbers: number[];
};

export type DayEntry = {
  id: string;
  challengeId: string;
  dayNumber: number;
  date: string;
  taskDescription: string;
  reflection?: string;
  photoUri?: string;
  completed: boolean;
  timestamp: number;
};
