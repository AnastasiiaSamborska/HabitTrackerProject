import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";

import {
  Alert,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { useHabits } from "@/contexts/HabitContext";

import { validateHabit } from "@/utils/validation";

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

  const [image, setImage] = useState<string | undefined>(habit.image);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permission required", "Gallery permission is required.");

      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,

      allowsEditing: true,

      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSave = () => {
    const validation = validateHabit(title, description, reminderTime);

    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);

      return;
    }

    const updated = updateHabit(habit.id, {
      title: title.trim(),

      description: description.trim(),

      reminderTime: reminderTime.trim(),

      image,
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

      {image && (
        <Image
          source={{
            uri: image,
          }}
          style={styles.image}
        />
      )}

      <Pressable style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.buttonText}>Change Image</Text>
      </Pressable>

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

  image: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 16,
  },

  imageButton: {
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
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
