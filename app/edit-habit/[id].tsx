import { useLocalSearchParams, useRouter } from "expo-router";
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

export default function EditHabitScreen() {
  const { id } = useLocalSearchParams();

  const router = useRouter();

  const { habits, updateHabit } = useHabits();

  const habit = habits.find((habit) => habit.id === id);

  if (!habit) {
    return (
      <View style={styles.container}>
        <Text>Habit not found</Text>
      </View>
    );
  }

  const [title, setTitle] = useState(habit.title);

  const [description, setDescription] = useState(habit.description || "");

  const [reminderTime, setReminderTime] = useState(habit.reminderTime || "");

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert("Error", "Habit title is required");

      return;
    }

    const updated = updateHabit(habit.id, {
      title,
      description,
      reminderTime,
    });

    if (!updated) {
      Alert.alert(
        "Habit already exists",
        "A habit with this title already exists.",
      );

      return;
    }

    Alert.alert("Success", "Habit updated successfully.");

    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Habit</Text>

      <TextInput
        style={styles.input}
        placeholder="Habit title"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.descriptionInput]}
        placeholder="Description"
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

      <Pressable style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Save Changes</Text>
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
    backgroundColor: "#2196F3",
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
