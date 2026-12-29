import packageJson from "../../package.json";

export const APP_NAME: string | undefined = import.meta.env.VITE_APP_NAME;
export const APP_BASE_PATH: string | undefined = import.meta.env.VITE_BASE_PATH;
export const APP_URL: string | undefined = import.meta.env.VITE_BASE_URL;
export const APP_PORT: string | undefined = import.meta.env.VITE_PORT;
export const APP_VERSION: string | undefined = packageJson.version;
export const BACKEND_URL: string | undefined = import.meta.env.VITE_API_URL;
export const BACKEND_BASE_PATH: string | undefined = import.meta.env
  .VITE_API_BASE_PATH;
export const BACKEND_PORT: string | undefined = import.meta.env
  .VITE_BACKEND_PORT;
export const APP_TURNSTILE_SITE_KEY: string | undefined = import.meta.env
  .VITE_TURNSTILE_SITE_KEY;
