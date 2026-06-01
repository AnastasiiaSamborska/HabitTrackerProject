import { useHabits } from "@/contexts/HabitContext";
import { warningFeedback } from "@/services/haptics";

import { useRouter } from "expo-router";

import {
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  GestureHandlerRootView,
  Swipeable,
} from "react-native-gesture-handler";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();

  const { habits, deleteHabit, loading, error } = useHabits();

  const handleDelete = (id: string) => {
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
          deleteHabit(id);
        },
      },
    ]);
  };

  const renderRightActions = (id: string) => {
    return (
      <Pressable style={styles.deleteAction} onPress={() => handleDelete(id)}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    );
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        {loading ? (
          <Text style={styles.centerText}>Loading habits...</Text>
        ) : error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <>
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
                  <Swipeable
                    renderRightActions={() => renderRightActions(item.id)}
                  >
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
                  </Swipeable>
                )}
              />
            )}

            <Pressable
              style={styles.addButton}
              onPress={() => router.push("/add-habit")}
            >
              <Text style={styles.addButtonText}>+ Add Habit</Text>
            </Pressable>
          </>
        )}
      </SafeAreaView>
    </GestureHandlerRootView>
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

  centerText: {
    flex: 1,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 18,
  },

  errorText: {
    flex: 1,
    textAlign: "center",
    textAlignVertical: "center",
    color: "red",
    fontSize: 18,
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

  deleteAction: {
    backgroundColor: "#E53935",
    justifyContent: "center",
    alignItems: "center",
    width: 90,
    height: 88,
    borderRadius: 16,
  },

  deleteText: {
    color: "white",
    fontWeight: "bold",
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
