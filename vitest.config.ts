import { defineConfig } from "vitest/config";

export default defineConfig({
  // Vite 8 uses Oxc for TSX transforms; configure its JSX runtime explicitly.
  oxc: {
    jsx: {
      runtime: "automatic",
    },
  },
  test: {
    environment: "jsdom",
    environmentOptions: {
      jsdom: {
        url: "http://localhost/",
      },
    },
    setupFiles: ["./tests/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
    clearMocks: true,
  },
});
