// Central place for colors, typography, spacing and navigation theme.
// In a real app, extend this with light/dark modes and design tokens from your design system.

export const colors = {
  primary: "#2F80ED", // Blue from Figma/TaskZen
  primaryDark: "#1D4ED8",
  primaryLight: "#60A5FA",
  secondary: "#6C63FF", // Accent if needed
  background: "#F9FAFB", // Very light gray for app background
  surface: "#FFFFFF", // Pure white for cards
  border: "#E5E7EB",
  textPrimary: "#111827", // Dark slate
  textSecondary: "#6B7280", // Cool gray
  danger: "#DC2626",
  warning: "#EA580C",
  success: "#10B981"
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32
};

export const radius = {
  sm: 6,
  md: 10,
  lg: 16,
  pill: 999
};

export const typography = {
  heading: {
    fontSize: 24,
    fontWeight: "700"
  },
  subheading: {
    fontSize: 18,
    fontWeight: "600"
  },
  body: {
    fontSize: 14,
    fontWeight: "400"
  },
  caption: {
    fontSize: 12,
    fontWeight: "400"
  }
};

// Navigation theming (used by @react-navigation)
export const theme = {
  navigationTheme: {
    dark: false,
    // React Navigation v7 uses `fonts` for default text styles in headers/tabs.
    // If this is missing, you may see runtime errors like: "Cannot read property 'regular' of undefined".
    fonts: {
      regular: {
        fontFamily: "System",
        fontWeight: "400"
      },
      medium: {
        fontFamily: "System",
        fontWeight: "500"
      },
      bold: {
        fontFamily: "System",
        fontWeight: "700"
      },
      heavy: {
        fontFamily: "System",
        fontWeight: "800"
      }
    },
    colors: {
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.textPrimary,
      border: colors.border,
      notification: colors.primaryLight
    }
  },
  colors,
  spacing,
  radius,
  typography
};

