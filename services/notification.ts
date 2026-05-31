import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission() {
  const { status } = await Notifications.requestPermissionsAsync();

  return status === "granted";
}

export async function scheduleHabitNotification(
  title: string,
  reminderTime: string,
) {
  if (!reminderTime.trim()) {
    return;
  }

  const parts = reminderTime.split(":");

  if (parts.length !== 2) {
    return;
  }

  const hour = Number(parts[0]);
  const minute = Number(parts[1]);

  if (
    Number.isNaN(hour) ||
    Number.isNaN(minute) ||
    hour < 0 ||
    hour > 23 ||
    minute < 0 ||
    minute > 59
  ) {
    return;
  }

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "Habit reminder",
      body: `Don't forget: ${title}`,
    },

    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });
}
