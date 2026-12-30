import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Vitest menjalankan file *.test.js di folder tests.
// Alias @ disamakan dengan jsconfig.json supaya import "@/lib/..." tetap jalan.
export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    include: ["tests/**/*.test.js"],
  },
});
