import AsyncStorage from "@react-native-async-storage/async-storage";

import { clearHabits, loadHabits, saveHabits } from "@/services/storage";

jest.mock("@react-native-async-storage/async-storage", () => ({
  setItem: jest.fn(),

  getItem: jest.fn(),

  removeItem: jest.fn(),
}));

describe("Habit storage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should save habits", async () => {
    const habits = [
      {
        id: "1",

        title: "Running",

        description: "Morning run",

        createdAt: new Date().toISOString(),

        currentStreak: 0,

        longestStreak: 0,

        completedToday: false,

        completionDates: [],
      },
    ];

    await saveHabits(habits);

    expect(AsyncStorage.setItem).toHaveBeenCalled();
  });

  test("should load habits", async () => {
    const habits = [
      {
        id: "1",

        title: "Reading",
      },
    ];

    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
      JSON.stringify(habits),
    );

    const result = await loadHabits();

    expect(result).toEqual(habits);
  });

  test("should clear all habits", async () => {
    await clearHabits();

    expect(AsyncStorage.removeItem).toHaveBeenCalled();
  });
});
