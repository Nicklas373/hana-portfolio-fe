import { APP_URL, BACKEND_BASE_PATH } from "./envConstant";

export const NV_APP_URL = APP_URL ?? "";
export const NV_API_BASE = `${(BACKEND_BASE_PATH ?? "/").replace(/\/$/, "")}/api/v1`;

export const NV_GENERIC_ERROR_HANDLER = "GENERIC_ERROR_HANDLER";
export const NV_UNEXPECTED_ERROR = "Unexpected error";
export const NV_UNEXPECTED_HEADER = "Unexpected headers";
