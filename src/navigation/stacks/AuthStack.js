// Authentication stack.
// Put all unauthenticated screens here: Login, ForgotPassword, etc.

import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../../screens/auth/LoginScreen";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerTitle: "Admin Login" }}
      />
    </Stack.Navigator>
  );
}

