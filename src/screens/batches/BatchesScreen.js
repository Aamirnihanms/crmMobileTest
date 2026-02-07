// Batches (class groups) list and management screen for the IT institution CRM.
// Later we can add: list, view, edit batch schedule, capacity, and assigned faculty.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../../config/theme";

export default function BatchesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Batches</Text>
      {/* TODO: Implement batches list (list / view / edit) using FlatList and detail screens. */}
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

