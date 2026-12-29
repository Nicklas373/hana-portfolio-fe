import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { defineConfig, loadEnv, type ConfigEnv } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "url";

// https://vite.dev/config/
export default ({ mode }: ConfigEnv) => {
  const env = loadEnv(mode, process.cwd(), "");
  const appPort = parseInt(env.VITE_PORT, 10) || 3000;
  const apiUrl = env.VITE_API_URL || "http://localhost";
  const apiPort =
    parseInt(env.VITE_BACKEND_PORT || env.VITE_API_PORT, 10) || 3001;
  const basePath = env.VITE_BASE_PATH || "/";
  const apiBasePath = env.VITE_API_BASE_PATH || "/";
  const apiProxyPath = `${apiBasePath.replace(/\/$/, "")}/api`;

  return defineConfig({
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: "serve",
    },
    base: basePath,
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      port: appPort,
      proxy: {
        [apiProxyPath]: {
          target: `${apiUrl}:${apiPort}`,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  });
};
