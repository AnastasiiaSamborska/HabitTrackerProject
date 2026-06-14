import AsyncStorage from "@react-native-async-storage/async-storage";

import { Habit } from "@/types/habit";

const HABITS_KEY = "habits";

function isValidHabit(data: unknown): data is Habit {
  if (typeof data !== "object" || data === null) {
    return false;
  }

  const habit = data as Habit;

  return (
    typeof habit.id === "string" &&
    typeof habit.title === "string" &&
    typeof habit.createdAt === "string" &&
    typeof habit.currentStreak === "number" &&
    typeof habit.longestStreak === "number" &&
    typeof habit.completedToday === "boolean" &&
    Array.isArray(habit.completionDates)
  );
}

export async function saveHabits(habits: Habit[]): Promise<void> {
  try {
    await AsyncStorage.setItem(
      HABITS_KEY,

      JSON.stringify(habits),
    );
  } catch (error) {
    console.error("Failed to save habits:", error);
  }
}

export async function loadHabits(): Promise<Habit[]> {
  try {
    const data = await AsyncStorage.getItem(HABITS_KEY);

    if (!data) {
      return [];
    }

    const parsed = JSON.parse(data);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(isValidHabit);
  } catch (error) {
    console.error("Failed to load habits:", error);

    return [];
  }
}

export async function clearHabits(): Promise<void> {
  try {
    await AsyncStorage.removeItem(HABITS_KEY);
  } catch (error) {
    console.error("Failed to clear habits:", error);
  }
}
