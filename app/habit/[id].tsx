import { useHabits } from "@/contexts/HabitContext";
import { lightFeedback, warningFeedback } from "@/services/haptics";

import { useLocalSearchParams, useRouter } from "expo-router";

import { Alert, Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function HabitDetailsScreen() {
  const { id } = useLocalSearchParams();

  const router = useRouter();

  const { habits, deleteHabit, toggleHabitCompletion } = useHabits();

  const habit = habits.find((habit) => habit.id === id);

  if (!habit) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Habit not found</Text>
      </View>
    );
  }

  const handleComplete = () => {
    lightFeedback();

    toggleHabitCompletion(habit.id);
  };

  const handleDelete = () => {
    warningFeedback();

    Alert.alert("Delete Habit", "Are you sure you want to delete this habit?", [
      {
        text: "Cancel",
        style: "cancel",
      },

      {
        text: "Delete",
        style: "destructive",

        onPress: () => {
          deleteHabit(habit.id);

          router.back();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {habit.image && (
        <Image
          source={{
            uri: habit.image,
          }}
          style={styles.image}
        />
      )}

      <Text style={styles.title}>{habit.title}</Text>

      <Text style={styles.description}>
        {habit.description || "No description"}
      </Text>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          Current streak: {habit.currentStreak}
        </Text>

        <Text style={styles.infoText}>
          Longest streak: {habit.longestStreak}
        </Text>

        <Text style={styles.infoText}>
          Completed today: {habit.completedToday ? "Yes" : "No"}
        </Text>

        <Text style={styles.infoText}>
          Daily reminder: {habit.reminderTime || "Not set"}
        </Text>
      </View>

      <Pressable style={styles.completeButton} onPress={handleComplete}>
        <Text style={styles.buttonText}>
          {habit.completedToday ? "Undo Completion" : "Complete Today"}
        </Text>
      </Pressable>

      <Pressable
        style={styles.editButton}
        onPress={() =>
          router.push({
            pathname: "/edit-habit/[id]",

            params: {
              id: habit.id,
            },
          })
        }
      >
        <Text style={styles.buttonText}>Edit Habit</Text>
      </Pressable>

      <Pressable style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.buttonText}>Delete Habit</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  image: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 12,
  },

  description: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
  },

  infoCard: {
    backgroundColor: "#f5f5f5",
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },

  infoText: {
    fontSize: 16,
    marginBottom: 8,
  },

  completeButton: {
    backgroundColor: "#4CAF50",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  editButton: {
    backgroundColor: "#2196F3",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },

  deleteButton: {
    backgroundColor: "#E53935",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
