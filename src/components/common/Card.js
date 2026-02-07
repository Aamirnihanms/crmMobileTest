// Reusable card component for surfaces (e.g., stats, list items, etc.).
// Use this throughout the app for consistent look & feel.

import React from "react";
import { View, StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../config/theme";

export default function Card({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
    borderWidth: 1,
    borderColor: colors.border
  }
});

