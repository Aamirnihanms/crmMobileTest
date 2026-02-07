// Customers list and management screen.
// TODO: Use customers API hooks to fetch, search, filter, and paginate customers.

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, spacing, typography } from "../../config/theme";

export default function CustomersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Customers</Text>
      {/* TODO: Implement search bar, filters, and customers list using FlatList. */}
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

