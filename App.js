// Root entry for the CRM Mobile Admin app.
// Here we set up navigation, global providers (React Query, state, theme), and the root navigator.

import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { TamaguiProvider } from "tamagui";
import RootNavigator from "./src/navigation/RootNavigator";
import { theme } from "./src/config/theme";
import { StatusBar } from "expo-status-bar";
import tamaguiConfig from "./tamagui.config";

// Create a single QueryClient instance for the app.
const queryClient = new QueryClient();

export default function App() {
  // TODO: Wrap with any global context providers here (auth, theme, etc).

  return (
    <SafeAreaProvider>
      <TamaguiProvider config={tamaguiConfig} defaultTheme="crmLight">
        <QueryClientProvider client={queryClient}>
          <NavigationContainer
            theme={{
              ...theme.navigationTheme
            }}
          >
            <StatusBar style="dark" />
            <RootNavigator />
          </NavigationContainer>
        </QueryClientProvider>
      </TamaguiProvider>
    </SafeAreaProvider>
  );
}

