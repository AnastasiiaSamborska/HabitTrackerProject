export interface Habit {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  currentStreak: number;
  longestStreak: number;
  completedToday: boolean;
  completionDates: string[];
  image?: string;
}

export interface HabitData {
  title: string;
  description?: string;
  image?: string;
}
