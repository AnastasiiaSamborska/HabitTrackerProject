export function validateHabit(
  title: string,
  description?: string,
  reminderTime?: string,
) {
  const trimmedTitle = title.trim();

  if (!trimmedTitle) {
    return {
      valid: false,
      message: "Habit title is required",
    };
  }

  if (trimmedTitle.length < 3) {
    return {
      valid: false,
      message: "Title must contain at least 3 characters",
    };
  }

  if (trimmedTitle.length > 40) {
    return {
      valid: false,
      message: "Title cannot exceed 40 characters",
    };
  }

  if (description && description.trim().length > 200) {
    return {
      valid: false,
      message: "Description cannot exceed 200 characters",
    };
  }

  if (
    reminderTime &&
    reminderTime.trim() &&
    !/^([01]\d|2[0-3]):([0-5]\d)$/.test(reminderTime.trim())
  ) {
    return {
      valid: false,
      message: "Reminder time must use HH:mm format",
    };
  }

  return {
    valid: true,
    message: "",
  };
}
