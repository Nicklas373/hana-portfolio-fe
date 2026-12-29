import {
  APP_GENERIC_ERROR_HANDLER,
  APP_REQUEST_ERROR,
  APP_UNEXPECTED_ERROR,
} from "../constants/app";
import { nvErrorWrapper } from "./wrapper/errorWrapper";

export function errorFormatter(err: unknown): string {
  if (typeof err === "string") {
    return err.replace(/"/g, "");
  }

  if (err instanceof Error) {
    return err.message.replace(/"/g, "");
  }

  try {
    return JSON.stringify(err).replace(/"/g, "");
  } catch {
    return "Fail to parse error message :(";
  }
}

export const errorHandler = async (response: Response): Promise<never> => {
  let errorMessage: string;
  let altErrorMessage: string;
  let serverMessage: string;

  try {
    const responseMessage = await response.json();
    const hnApiError = responseMessage?.body?.error;

    if (hnApiError) {
      errorMessage = responseMessage?.body?.message ?? APP_REQUEST_ERROR;
      altErrorMessage = responseMessage?.body?.error ?? APP_UNEXPECTED_ERROR;
      serverMessage = "";
    } else {
      errorMessage = APP_REQUEST_ERROR;
      altErrorMessage = APP_GENERIC_ERROR_HANDLER;
      serverMessage =
        responseMessage?.messageError ?? messageErrorFormatter(responseMessage);
    }
  } catch (error) {
    errorMessage = APP_REQUEST_ERROR;
    altErrorMessage = APP_GENERIC_ERROR_HANDLER;
    serverMessage = messageErrorFormatter(error);
  }

  throw new nvErrorWrapper(
    false,
    response.status,
    errorMessage,
    [],
    serverMessage ?? altErrorMessage,
  );
};

export function getBodyParserError(
  error: unknown,
): { status: number; message: string } | null {
  if (typeof error !== "object" || error === null) return null;

  if (error instanceof SyntaxError && "body" in error) {
    return { status: 400, message: "Malformed JSON request body." };
  }

  const errType = "type" in error ? error.type : undefined;
  const status = "status" in error ? error.status : undefined;

  if (errType === "entity.too.large" && status === 413) {
    return { status: 413, message: "Request payload is too large." };
  }
  if (errType === "charset.unsupported" && status === 415) {
    return { status: 415, message: "Unsupported request charset." };
  }

  return null;
}

export const messageErrorFormatter = (
  message: unknown,
  maxLength = 250,
): string => {
  if (message == null) return "";

  const errorMessage =
    typeof message === "string" ? message : errorFormatter(message);

  const sanitizedErrorMessage = errorMessage
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (sanitizedErrorMessage.length <= maxLength) {
    return sanitizedErrorMessage;
  }

  return `${sanitizedErrorMessage.slice(0, maxLength)}...`;
};
