import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // the real @decky/ui looks up Steam's webpack modules at import time
    alias: { "@decky/ui": new URL("./tests/ui-harness/mock-ui.tsx", import.meta.url).pathname },
  },
  test: {
    include: ["tests/frontend/**/*.test.ts"],
    environment: "node",
  },
});
