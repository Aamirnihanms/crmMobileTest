// Tamagui configuration with a custom purple + white theme for the CRM app.

const { createTamagui } = require("tamagui");
const { tokens, themes, shorthands } = require("@tamagui/config/v5");

// Base themes from the default config
const baseLight = themes.light;
const baseDark = themes.dark;

// Custom Blue + White light theme (TaskZen)
const crmLight = {
  ...baseLight,
  background: "#F9FAFB", // App background
  backgroundStrong: "#FFFFFF", // Cards/Surface
  backgroundFocus: "#EFF6FF", // Light blue focus
  color: "#111827", // Dark slate text
  colorHover: "#2F80ED", // Primary blue hover
  colorPress: "#1D4ED8", // Darker blue press
  colorFocus: "#2F80ED", // Blue focus
  borderColor: "#E5E7EB", // Light gray border
  borderColorHover: "#93C5FD",
  borderColorFocus: "#2F80ED",
  shadowColor: "#00000020",
  accentBackground: "#2F80ED",
  accentColor: "#FFFFFF"
};

// Dark mode variant (Dark Slate + Blue)
const crmDark = {
  ...baseDark,
  background: "#111827", // Dark background
  backgroundStrong: "#1F2937", // Darker surface
  backgroundFocus: "#374151",
  color: "#F9FAFB", // Light text
  colorHover: "#60A5FA", // Light blue
  colorPress: "#3B82F6",
  colorFocus: "#60A5FA",
  borderColor: "#374151",
  borderColorHover: "#2F80ED",
  borderColorFocus: "#60A5FA",
  shadowColor: "#000000",
  accentBackground: "#2F80ED",
  accentColor: "#FFFFFF"
};

const appConfig = createTamagui({
  tokens,
  themes: {
    ...themes,
    crmLight,
    crmDark
  },
  shorthands
});

module.exports = appConfig;
module.exports.tamaguiConfig = appConfig;

