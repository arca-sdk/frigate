// Expo finds the pnpm workspace and watches it, so the shared packages in
// ../packages resolve like any dependency.
const { getDefaultConfig } = require("expo/metro-config");

module.exports = getDefaultConfig(__dirname);
