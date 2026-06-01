import React, { createContext, useContext, useEffect, useState } from "react";

import { loadHabits, saveHabits } from "@/services/storage";
import { Habit, HabitData } from "@/types/habit";

interface HabitContextType {
  habits: Habit[];

  addHabit: (data: HabitData) => boolean;

  updateHabit: (id: string, data: HabitData) => boolean;

  deleteHabit: (id: string) => void;

  toggleHabitCompletion: (id: string) => void;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export function HabitProvider({ children }: { children: React.ReactNode }) {
  const [habits, setHabits] = useState<Habit[]>([]);

  useEffect(() => {
    async function fetchHabits() {
      const storedHabits = await loadHabits();

      setHabits(storedHabits);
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

      title: data.title,

      description: data.description,

      createdAt: new Date().toISOString(),

      currentStreak: 0,

      longestStreak: 0,

      completedToday: false,

      completionDates: [],

      reminderTime: data.reminderTime,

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

              title: data.title,

              description: data.description,

              reminderTime: data.reminderTime,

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

  const toggleHabitCompletion = (id: string) => {
    const today = new Date().toISOString().split("T")[0];

    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) {
          return habit;
        }

        if (habit.completedToday) {
          return {
            ...habit,

            completedToday: false,

            currentStreak: Math.max(0, habit.currentStreak - 1),

            completionDates: habit.completionDates.filter(
              (date) => date !== today,
            ),
          };
        }

        const newStreak = habit.currentStreak + 1;

        return {
          ...habit,

          completedToday: true,

          currentStreak: newStreak,

          longestStreak: Math.max(habit.longestStreak, newStreak),

          completionDates: [...habit.completionDates, today],
        };
      }),
    );
  };

  return (
    <HabitContext.Provider
      value={{
        habits,
        addHabit,
        updateHabit,
        deleteHabit,
        toggleHabitCompletion,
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
