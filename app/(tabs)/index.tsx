import { useRouter } from "expo-router";
import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import { useHabits } from "@/contexts/HabitContext";

export default function HomeScreen() {
  const router = useRouter();

  const { habits } = useHabits();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>My Habits</Text>

      {habits.length === 0 ? (
        <Text style={styles.emptyText}>
          No habits yet. Create your first habit!
        </Text>
      ) : (
        <FlatList
          data={habits}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Pressable
              style={styles.habitCard}
              onPress={() => router.push(`/habit/${item.id}`)}
            >
              {item.image && (
                <Image
                  source={{
                    uri: item.image,
                  }}
                  style={styles.habitImage}
                />
              )}

              <View style={styles.habitInfo}>
                <Text style={styles.habitTitle}>{item.title}</Text>

                <Text style={styles.streakText}>
                  Current streak: {item.currentStreak}
                </Text>
              </View>
            </Pressable>
          )}
        />
      )}

      <Pressable
        style={styles.addButton}
        onPress={() => router.push("/add-habit")}
      >
        <Text style={styles.addButtonText}>+ Add Habit</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: "#F8F9FA",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 25,
  },

  list: {
    paddingBottom: 20,
  },

  emptyText: {
    flex: 1,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 16,
    color: "#777",
  },

  habitCard: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 16,
    marginBottom: 14,

    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 4,

    elevation: 3,
  },

  habitImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 14,
  },

  habitInfo: {
    flex: 1,
  },

  habitTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },

  streakText: {
    marginTop: 8,
    fontSize: 15,
    color: "#666",
  },

  addButton: {
    backgroundColor: "#4CAF50",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginBottom: 15,
  },

  addButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
