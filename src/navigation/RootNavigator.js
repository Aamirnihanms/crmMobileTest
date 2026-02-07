// Root navigator for the app.
// Here we define the main navigation flow (auth stack, main tab stack, etc.).
// TODO: Connect this with real auth state to decide whether to show AuthStack or MainTabs.

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthStack from "./stacks/AuthStack";
import MainTabs from "./tabs/MainTabs";
import LeadDetailsScreen from "../screens/leads/LeadDetailsScreen";
import { useAuthStore } from "../store/authStore";

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthenticated = !!accessToken;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {isAuthenticated ? (
        <>
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen
            name="LeadDetails"
            component={LeadDetailsScreen}
            options={{ headerTitle: "Lead Details", headerShown: true }}
          />
        </>
      ) : (
        <Stack.Screen name="Auth" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}

