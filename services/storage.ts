import AsyncStorage from "@react-native-async-storage/async-storage";

import { Habit } from "@/types/habit";

const HABITS_KEY = "habits";

export async function saveHabits(habits: Habit[]): Promise<void> {
  try {
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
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

    return JSON.parse(data);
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
