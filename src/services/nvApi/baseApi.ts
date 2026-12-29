import {
  NV_API_BASE,
  NV_GENERIC_ERROR_HANDLER,
  NV_UNEXPECTED_ERROR,
} from "../../constants/nvConstant";
import type { errorWrapper } from "../../types/nvTypes";

export const nvApiFetch = async <T = unknown>(
  path: string,
  options: RequestInit = {},
) => {
  const url = `${NV_API_BASE}${path}`;
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers ?? {}),
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    let responseMessage: {
      message?: string;
      error?: string;
      body?: {
        message?: string;
        error?: string;
      };
    } | null;

    try {
      responseMessage = await response.json();
    } catch {
      responseMessage = null;
    }

    const titleMessage =
      responseMessage?.message ??
      responseMessage?.body?.message ??
      NV_UNEXPECTED_ERROR;
    const reasonMessage =
      responseMessage?.error ??
      responseMessage?.body?.error ??
      NV_GENERIC_ERROR_HANDLER;

    throw Object.assign(new Error(titleMessage), {
      businessTitle: titleMessage,
      businessMessage: reasonMessage,
    }) as errorWrapper;
  }

  return (await response.json()) as T;
};
