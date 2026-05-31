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
import { catalogHabits } from "@/data/CatalogHabits";

export default function CatalogScreen() {
  const { habits, addHabit } = useHabits();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Habit Catalog</Text>

      <FlatList
        data={catalogHabits}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const alreadyAdded = habits.some(
            (habit) => habit.title.toLowerCase() === item.title.toLowerCase(),
          );

          return (
            <View style={styles.card}>
              <Image source={item.image} style={styles.image} />

              <Text style={styles.habitTitle}>{item.title}</Text>

              <Text style={styles.description}>{item.description}</Text>

              <Pressable
                style={[styles.button, alreadyAdded && styles.disabledButton]}
                disabled={alreadyAdded}
                onPress={() => {
                  addHabit({
                    title: item.title,
                    description: item.description,
                  });
                }}
              >
                <Text style={styles.buttonText}>
                  {alreadyAdded ? "Added" : "Add Habit"}
                </Text>
              </Pressable>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 16,
    marginBottom: 16,
    overflow: "hidden",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.08,
    shadowRadius: 4,

    elevation: 3,
  },

  image: {
    width: "100%",
    height: 180,
  },

  habitTitle: {
    fontSize: 20,
    fontWeight: "bold",
    paddingHorizontal: 12,
    paddingTop: 12,
  },

  description: {
    paddingHorizontal: 12,
    paddingTop: 6,
    paddingBottom: 12,
    color: "#666",
    lineHeight: 20,
  },

  button: {
    backgroundColor: "#4CAF50",
    margin: 12,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },

  disabledButton: {
    backgroundColor: "#9E9E9E",
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
