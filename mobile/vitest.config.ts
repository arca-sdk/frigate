import { defineConfig } from "vitest/config";

// Unit tests cover the app's plain TypeScript; screens need a device.
export default defineConfig({
  test: {
    include: ["src/**/*.test.ts"],
  },
});
