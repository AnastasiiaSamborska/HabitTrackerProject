import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useHabits } from "@/contexts/HabitContext";

export default function StatisticsScreen() {
  const { habits } = useHabits();

  const totalHabits = habits.length;

  const completedToday = habits.filter((habit) => habit.completedToday).length;

  const longestStreak =
    habits.length > 0
      ? Math.max(...habits.map((habit) => habit.longestStreak))
      : 0;

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Statistics</Text>

      <Text style={styles.subtitle}>Your progress overview</Text>

      <SafeAreaView style={styles.card}>
        <Text style={styles.label}> Total Habits</Text>

        <Text style={styles.value}>{totalHabits}</Text>
      </SafeAreaView>

      <SafeAreaView style={styles.card}>
        <Text style={styles.label}> Completed Today</Text>

        <Text style={styles.value}>{completedToday}</Text>
      </SafeAreaView>

      <SafeAreaView style={styles.card}>
        <Text style={styles.label}> Longest Streak</Text>

        <Text style={styles.value}>{longestStreak}</Text>
      </SafeAreaView>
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
  },

  subtitle: {
    textAlign: "center",
    color: "#777",
    marginBottom: 25,
    fontSize: 16,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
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

  label: {
    fontSize: 16,
    color: "#666",
    marginBottom: 8,
  },

  value: {
    fontSize: 30,
    fontWeight: "bold",
  },
});
