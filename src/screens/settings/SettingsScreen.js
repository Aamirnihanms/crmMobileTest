// Settings / configuration screen for the admin app.
// TODO: Use user/profile API hooks to manage profile, preferences, notifications, etc.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../../config/theme";

export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      {/* TODO: Add options for account, notifications, themes, and app settings. */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    backgroundColor: colors.background
  },
  title: {
    ...typography.heading,
    marginBottom: spacing.lg
  }
});

