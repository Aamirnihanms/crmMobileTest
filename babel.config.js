// Babel config for React Native / Expo.
// Add plugins/presets here (e.g. for Reanimated, module-resolver aliases, etc).

module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      "react-native-reanimated/plugin"
    ]
  };
};

