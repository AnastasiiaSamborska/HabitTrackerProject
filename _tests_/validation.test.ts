import { validateHabit } from "@/utils/validation";

describe("validateHabit", () => {
  test("should reject empty title", () => {
    const result = validateHabit("", "");

    expect(result.valid).toBe(false);
  });

  test("should reject too short title", () => {
    const result = validateHabit("A", "");

    expect(result.valid).toBe(false);
  });

  test("should reject too long title", () => {
    const result = validateHabit("A".repeat(101), "");

    expect(result.valid).toBe(false);
  });

  test("should accept valid habit data with description", () => {
    const result = validateHabit("Running", "Morning exercise");

    expect(result.valid).toBe(true);
  });

  test("should accept valid habit data without description", () => {
    const result = validateHabit("Reading", "");

    expect(result.valid).toBe(true);
  });
});
