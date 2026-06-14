// Need Review
import AsyncStorage from "@react-native-async-storage/async-storage";

import { clearHabits, loadHabits, saveHabits } from "@/services/storage";

import { Habit } from "@/types/habit";

jest.mock("@react-native-async-storage/async-storage", () => ({
  setItem: jest.fn(),

  getItem: jest.fn(),

  removeItem: jest.fn(),
}));

const mockHabit: Habit = {
  id: "1",

  title: "Reading",

  description: "Read every day",

  createdAt: "2026-01-01",

  currentStreak: 5,

  longestStreak: 10,

  completedToday: false,

  completionDates: ["2026-01-01"],

  image: undefined,
};

describe("Habit storage", () => {
  beforeEach(() => {
    jest.clearAllMocks();

    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("should save habits", async () => {
    await saveHabits([mockHabit]);

    expect(AsyncStorage.setItem).toHaveBeenCalledWith(
      "habits",

      JSON.stringify([mockHabit]),
    );
  });

  test("should load habits", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify([mockHabit]),
    );

    const result = await loadHabits();

    expect(result).toEqual([mockHabit]);
  });

  test("should return empty array when storage is empty", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);

    const result = await loadHabits();

    expect(result).toEqual([]);
  });

  test("should return empty array for corrupted storage data", async () => {
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue("invalid-json");

    const result = await loadHabits();

    expect(result).toEqual([]);
  });

  test("should clear all habits", async () => {
    await clearHabits();

    expect(AsyncStorage.removeItem).toHaveBeenCalledWith("habits");
  });
});
