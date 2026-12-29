import { APP_GENERIC_ERROR_HANDLER, APP_REQUEST_ERROR } from "../constants/app";
import { config } from "../lib/config";
import { errorFormatter } from "../lib/helper";
import { nvErrorWrapper } from "../lib/wrapper/errorWrapper";

export const hnApiFetch = async (path: string, options: RequestInit = {}) => {
  const url = `${config.app.remoteUrl}${path}`;
  const headers = {
    Authorization: `x-hana-key ${config.app.apiKey}`,
    "Content-Type": "application/json",
    ...(options.headers ?? {}),
  };

  const response = await fetch(url, {
    ...options,
    headers,
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    let errorMessage: string;
    let errorDetail: string;

    try {
      const responseContent = await response.json();
      errorMessage = responseContent?.message ?? APP_REQUEST_ERROR;
      errorDetail = responseContent?.error ?? APP_GENERIC_ERROR_HANDLER;
    } catch (error) {
      errorMessage = APP_GENERIC_ERROR_HANDLER;
      errorDetail = errorFormatter(error);
    }
    throw new nvErrorWrapper(
      false,
      response.status,
      errorMessage,
      [],
      errorDetail,
    );
  }

  return response;
};
