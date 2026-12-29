import { configDefaults, defineConfig } from "vitest/config";
import { loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    test: {
      environment: "node",
      env,
      globals: true,
      include: ["src/**/*.{test,spec}.{ts,tsx,js,jsx}"],
      exclude: [...configDefaults.exclude, "**/dist/**", "server/**"],
      coverage: {
        include: ["src/**/*.{ts,tsx}"],
        exclude: [
          "src/**/__test__/**",
          "src/**/__tests__/**",
          "src/constants/**",
          "src/assets/**",
          "src/main.tsx",
          "src/**/*.d.ts",
          "src/interfaces/**",
          "src/types/**",
        ],
      },
    },
  };
});
