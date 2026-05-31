import { z } from "zod";

export const habitSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Habit name must be at least 3 characters")
    .max(50, "Habit name must be at most 50 characters"),
});

export type HabitFormData = z.infer<typeof habitSchema>;
