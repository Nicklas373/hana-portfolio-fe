import app from "./app";
import packageJson from "../../package.json";
import { config } from "./lib/config";
import pinoConfig from "./lib/pino/config";

if (!config.app.remoteUrl) {
  pinoConfig.warn("EXPRESS_APP_REMOTE_URL is not configured");
}
if (!config.app.apiKey) {
  pinoConfig.warn("EXPRESS_APP_API_KEY is not configured");
}

app.listen(config.app.port, () => {
  pinoConfig.info(
    `${packageJson.name} v${packageJson.version} running on port ${config.app.port}`,
  );
});
