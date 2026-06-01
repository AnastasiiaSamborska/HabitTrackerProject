import { validateHabit } from "@/utils/validation";

describe("validateHabit", () => {
  test("should reject empty title", () => {
    const result = validateHabit("", "", "");

    expect(result.valid).toBe(false);
  });

  test("should reject too short title", () => {
    const result = validateHabit("A", "", "");

    expect(result.valid).toBe(false);
  });

  test("should reject too long title", () => {
    const result = validateHabit("A".repeat(101), "", "");

    expect(result.valid).toBe(false);
  });

  test("should reject invalid reminder time", () => {
    const result = validateHabit("Reading", "Read books every day", "99:99");

    expect(result.valid).toBe(false);
  });

  test("should accept valid habit data", () => {
    const result = validateHabit("Running", "Morning exercise", "08:00");

    expect(result.valid).toBe(true);
  });
});
