import React, { createContext, useContext, useEffect, useState } from "react";

import { loadHabits, saveHabits } from "@/services/storage";
import { Habit, HabitData } from "@/types/habit";

interface HabitContextType {
  habits: Habit[];

  loading: boolean;

  error: string | null;

  addHabit: (data: HabitData) => boolean;

  updateHabit: (id: string, data: HabitData) => boolean;

  deleteHabit: (id: string) => void;

  toggleHabitCompletion: (id: string) => void;

  clearAllHabits: () => void;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const calculateCurrentStreak = (completionDates: string[]) => {
    if (completionDates.length === 0) {
      return 0;
    }

    const dates = [...completionDates].sort(
      (a, b) => new Date(b).getTime() - new Date(a).getTime(),
    );

    let streak = 0;

    const currentDate = new Date();

    for (const date of dates) {
      const expectedDate = currentDate.toISOString().split("T")[0];

      if (date === expectedDate) {
        streak++;

        currentDate.setDate(currentDate.getDate() - 1);
      } else {
        break;
      }
    }

    return streak;
  };

  useEffect(() => {
    async function fetchHabits() {
      try {
        setLoading(true);

        const storedHabits = await loadHabits();

        const today = new Date().toISOString().split("T")[0];

        const updatedHabits = storedHabits.map((habit) => ({
          ...habit,

          completedToday: habit.completionDates.includes(today),

          currentStreak: calculateCurrentStreak(habit.completionDates),
        }));

        setHabits(updatedHabits);

        setError(null);
      } catch (error) {
        setError("Failed to load habits");
      } finally {
        setLoading(false);
      }
    }

    fetchHabits();
  }, []);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const addHabit = (data: HabitData): boolean => {
    const alreadyExists = habits.some(
      (habit) =>
        habit.title.trim().toLowerCase() === data.title.trim().toLowerCase(),
    );

    if (alreadyExists) {
      return false;
    }

    const newHabit: Habit = {
      id: Date.now().toString(),

      title: data.title.trim(),

      description: data.description?.trim(),

      createdAt: new Date().toISOString(),

      currentStreak: 0,

      longestStreak: 0,

      completedToday: false,

      completionDates: [],

      reminderTime: data.reminderTime?.trim(),

      image: data.image,
    };

    setHabits((prev) => [...prev, newHabit]);

    return true;
  };

  const updateHabit = (id: string, data: HabitData): boolean => {
    const duplicateHabit = habits.find(
      (habit) =>
        habit.id !== id &&
        habit.title.trim().toLowerCase() === data.title.trim().toLowerCase(),
    );

    if (duplicateHabit) {
      return false;
    }

    setHabits((prev) =>
      prev.map((habit) =>
        habit.id === id
          ? {
              ...habit,

              title: data.title.trim(),

              description: data.description?.trim(),

              reminderTime: data.reminderTime?.trim(),

              image: data.image,
            }
          : habit,
      ),
    );

    return true;
  };

  const deleteHabit = (id: string) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  const clearAllHabits = () => {
    setHabits([]);
  };

  const toggleHabitCompletion = (id: string) => {
    const today = new Date().toISOString().split("T")[0];

    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) {
          return habit;
        }

        if (habit.completedToday) {
          const updatedDates = habit.completionDates.filter(
            (date) => date !== today,
          );

          return {
            ...habit,

            completedToday: false,

            completionDates: updatedDates,

            currentStreak: calculateCurrentStreak(updatedDates),
          };
        }

        const updatedDates = [...habit.completionDates, today];

        const newStreak = calculateCurrentStreak(updatedDates);

        return {
          ...habit,

          completedToday: true,

          completionDates: updatedDates,

          currentStreak: newStreak,

          longestStreak: Math.max(habit.longestStreak, newStreak),
        };
      }),
    );
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        loading,
        error,
        addHabit,
        updateHabit,
        deleteHabit,
        toggleHabitCompletion,
        clearAllHabits,
      }}
    >
      {children}
    </HabitContext.Provider>
  );
}

export function useHabits() {
  const context = useContext(HabitContext);

  if (!context) {
    throw new Error("useHabits must be used inside HabitProvider");
  }

  return context;
}
