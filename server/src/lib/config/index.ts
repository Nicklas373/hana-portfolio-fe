import fs from "node:fs";
import { isProd } from "./env";

const readSecret = (secretName: string): string | undefined => {
  if (!isProd) {
    return undefined;
  }

  const secretPath = `/run/secrets/${secretName}`;

  if (!fs.existsSync(secretPath)) {
    return undefined;
  }

  const value = fs.readFileSync(secretPath, "utf8").trim();

  return value || undefined;
};

const parsedPort = Number(process.env.EXPRESS_APP_PORT);

export const config = {
  app: {
    name: process.env.EXPRESS_APP_NAME,
    port: Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : 3001,
    apiKey:
      readSecret("hana_portfolio_api_key") ?? process.env.EXPRESS_APP_API_KEY,
    basePath: process.env.EXPRESS_APP_BASE_PATH,
    cfSiteKey:
      readSecret("hana_portfolio_cf_key") ??
      process.env.EXPRESS_TURNSTILE_SITE_KEY,
    corsOrigins: process.env.EXPRESS_APP_ORIGINS,
    remoteUrl: process.env.EXPRESS_APP_REMOTE_URL,
  },
};
