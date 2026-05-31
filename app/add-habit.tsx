import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useHabits } from "@/contexts/HabitContext";
import {
  requestNotificationPermission,
  scheduleHabitNotification,
} from "@/services/notification";

export default function AddHabitScreen() {
  const router = useRouter();

  const { addHabit } = useHabits();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [reminderTime, setReminderTime] = useState("");

  const handleAddHabit = async () => {
    if (!title.trim()) {
      Alert.alert("Error", "Habit title is required");

      return;
    }

    const added = addHabit({
      title,
      description,
      reminderTime,
    });

    if (!added) {
      Alert.alert(
        "Habit already exists",
        "A habit with this title already exists.",
      );

      return;
    }

    if (reminderTime.trim()) {
      const granted = await requestNotificationPermission();

      if (granted) {
        await scheduleHabitNotification(title, reminderTime);
      }
    }

    Alert.alert("Success", "Habit created successfully.");

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Habit</Text>

      <TextInput
        style={styles.input}
        placeholder="Habit title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Description (optional)"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <TextInput
        style={styles.input}
        placeholder="Reminder time (e.g. 20:00)"
        value={reminderTime}
        onChangeText={setReminderTime}
      />

      <Pressable style={styles.button} onPress={handleAddHabit}>
        <Text style={styles.buttonText}>Create Habit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
  },

  descriptionInput: {
    height: 100,
    textAlignVertical: "top",
  },

  button: {
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
