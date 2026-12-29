import axios from "axios";
import { APP_BASE_PATH, APP_URL } from "../constants/envConstant";

const baseUrl = (APP_URL ?? "").replace(/\/+$/, "");
const basePath = (APP_BASE_PATH ?? "/").replace(/^\/+|\/+$/g, "");
const NV_API_BASE = `${baseUrl}${basePath ? `/${basePath}` : ""}/api/v1`;

const instance = axios.create({
  baseURL: NV_API_BASE,
  timeout: 30000,
});

// No interceptor, no gateway token retrieval.
export default instance;
