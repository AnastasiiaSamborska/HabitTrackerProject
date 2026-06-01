import * as Haptics from "expo-haptics";

export function successFeedback() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
}

export function warningFeedback() {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
}

export function lightFeedback() {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
}
