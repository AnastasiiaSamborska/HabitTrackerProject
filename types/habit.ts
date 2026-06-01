export interface Habit {
  id: string;
  title: string;
  description?: string;
  createdAt: string;
  currentStreak: number;
  longestStreak: number;
  completedToday: boolean;
  completionDates: string[];
  reminderTime?: string;
  image?: string;
}

export interface HabitData {
  title: string;
  description?: string;
  reminderTime?: string;
  image?: string;
}
