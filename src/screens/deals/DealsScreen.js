// Deals / opportunities management screen.
// TODO: Use deals API hooks to fetch pipelines, stages, and deal details.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../../config/theme";

export default function DealsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Deals</Text>
      {/* TODO: Implement kanban-style board or list of deals by status. */}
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

