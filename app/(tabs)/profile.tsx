import QuoteCard from "@/components/QuoteCard";

import { useHabits } from "@/contexts/HabitContext";

import { Alert, Pressable, StyleSheet, Text, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const { clearAllHabits } = useHabits();

  const handleClearData = () => {
    Alert.alert("Clear Data", "Delete all saved habits?", [
      {
        text: "Cancel",
        style: "cancel",
      },

      {
        text: "Delete",
        style: "destructive",

        onPress: () => {
          clearAllHabits();

          Alert.alert("Success", "All habits were removed.");
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Profile</Text>

      <QuoteCard />

      <View style={styles.card}>
        <Text style={styles.label}>Application</Text>

        <Text style={styles.value}>Habit Tracker</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Version</Text>

        <Text style={styles.value}>1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Developer</Text>

        <Text style={styles.value}>Anastasiia Samborska</Text>
      </View>

      <Pressable style={styles.deleteButton} onPress={handleClearData}>
        <Text style={styles.deleteButtonText}>Clear All Habits</Text>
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
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,

    shadowColor: "#000",

    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.08,

    shadowRadius: 4,

    elevation: 3,
  },

  label: {
    fontSize: 14,
    color: "#777",
    marginBottom: 6,
  },

  value: {
    fontSize: 18,
    fontWeight: "600",
  },

  deleteButton: {
    marginTop: 20,
    backgroundColor: "#E53935",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
  },

  deleteButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
