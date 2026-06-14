// Need review
import { Dimensions, ScrollView, StyleSheet, Text, View } from "react-native";

import { Calendar } from "react-native-calendars";
import { MarkedDates } from "react-native-calendars/src/types";

import { BarChart } from "react-native-chart-kit";

import { useHabits } from "@/contexts/HabitContext";

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();

  const month = String(date.getMonth() + 1).padStart(2, "0");

  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function StatisticsScreen() {
  const { habits, loading, error } = useHabits();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.centerText}>Loading statistics...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  const totalHabits = habits.length;

  const completedToday = habits.filter((habit) => habit.completedToday).length;

  const longestStreak =
    habits.length > 0
      ? Math.max(...habits.map((habit) => habit.longestStreak))
      : 0;

  const last7Days: Date[] = [];

  for (let i = 6; i >= 0; i--) {
    const date = new Date();

    date.setDate(date.getDate() - i);

    last7Days.push(date);
  }

  const labels = last7Days.map((date) =>
    date.toLocaleDateString("en-US", {
      weekday: "short",
    }),
  );

  const weeklyData = last7Days.map((date) => {
    const dateString = formatLocalDate(date);

    let completedCount = 0;

    habits.forEach((habit) => {
      if (habit.completionDates.includes(dateString)) {
        completedCount++;
      }
    });

    return completedCount;
  });

  const chartData = {
    labels,

    datasets: [
      {
        data: weeklyData,
      },
    ],
  };

  const markedDates: MarkedDates = {};

  habits.forEach((habit) => {
    habit.completionDates.forEach((date) => {
      markedDates[date] = {
        selected: true,

        selectedColor: "#4CAF50",
      };
    });
  });

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.title}>Statistics</Text>

      <Text style={styles.subtitle}>Weekly Activity</Text>

      <View style={styles.chartContainer}>
        <BarChart
          data={chartData}
          width={Dimensions.get("window").width - 50}
          height={220}
          yAxisLabel=""
          yAxisSuffix=""
          fromZero
          chartConfig={{
            backgroundColor: "#ffffff",

            backgroundGradientFrom: "#ffffff",

            backgroundGradientTo: "#ffffff",

            decimalPlaces: 0,

            color: (opacity = 1) => `rgba(76, 175, 80, ${opacity})`,

            labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
          }}
          style={styles.chart}
        />
      </View>

      <Text style={styles.calendarTitle}>Activity Calendar</Text>

      <View style={styles.calendarContainer}>
        <Calendar markedDates={markedDates} hideExtraDays enableSwipeMonths />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.smallCard}>
          <Text style={styles.label}>Total</Text>

          <Text style={styles.value}>{totalHabits}</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.label}>Today</Text>

          <Text style={styles.value}>{completedToday}</Text>
        </View>

        <View style={styles.smallCard}>
          <Text style={styles.label}>Streak</Text>

          <Text style={styles.value}>{longestStreak}</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 30,
    backgroundColor: "#F8F9FA",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
  },

  centerText: {
    fontSize: 18,
  },

  errorText: {
    fontSize: 18,
    color: "red",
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
    marginBottom: 20,
    fontSize: 16,
  },

  chartContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    paddingVertical: 10,
    elevation: 3,
  },

  chart: {
    borderRadius: 16,
  },

  calendarTitle: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 16,
    marginBottom: 8,
  },

  calendarContainer: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 6,
    marginBottom: 20,
    elevation: 3,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  smallCard: {
    flex: 1,
    backgroundColor: "white",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginHorizontal: 4,
    elevation: 3,
  },

  label: {
    fontSize: 14,
    color: "#666",
    marginBottom: 6,
  },

  value: {
    fontSize: 24,
    fontWeight: "bold",
  },
});
