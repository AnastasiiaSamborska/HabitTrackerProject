import { Stack } from "expo-router";

import { HabitProvider } from "@/contexts/HabitContext";

export default function RootLayout() {
  return (
    <HabitProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="login"
          options={{
            title: "Login",
          }}
        />

        <Stack.Screen
          name="register"
          options={{
            title: "Register",
          }}
        />

        <Stack.Screen
          name="add-habit"
          options={{
            title: "Add Habit",
          }}
        />

        <Stack.Screen
          name="edit-habit/[id]"
          options={{
            title: "Edit Habit",
          }}
        />

        <Stack.Screen
          name="habit/[id]"
          options={{
            title: "Habit Details",
          }}
        />
      </Stack>
    </HabitProvider>
  );
}
