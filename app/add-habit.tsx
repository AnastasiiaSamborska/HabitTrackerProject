import { useRouter } from "expo-router";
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

export default function AddHabitScreen() {
  const router = useRouter();

  const { addHabit } = useHabits();

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [reminderTime, setReminderTime] = useState("");

  const [image, setImage] = useState<string | undefined>();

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

  const handleAddHabit = () => {
    const validation = validateHabit(title, description, reminderTime);

    if (!validation.valid) {
      Alert.alert("Validation Error", validation.message);

      return;
    }

    const added = addHabit({
      title: title.trim(),

      description: description.trim(),

      reminderTime: reminderTime.trim(),

      image,
    });

    if (!added) {
      Alert.alert(
        "Habit already exists",
        "A habit with this title already exists.",
      );

      return;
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

      {image && (
        <Image
          source={{
            uri: image,
          }}
          style={styles.image}
        />
      )}

      <Pressable style={styles.imageButton} onPress={pickImage}>
        <Text style={styles.buttonText}>Choose Image</Text>
      </Pressable>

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

  image: {
    width: "100%",
    height: 180,
    borderRadius: 16,
    marginBottom: 16,
  },

  imageButton: {
    backgroundColor: "#2196F3",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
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
