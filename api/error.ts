import type { AppError } from "@/types/errors";
import { appErrorFromMessage, createAppError, isAppError } from "@/types/errors";
import type { ApiErrorResponse } from "@/types/api";
import axios from "axios";

/**
 * Normalize unknown failures into AppError.
 */
export function toAppError(error: unknown, fallback = "Something went wrong"): AppError {
  if (isAppError(error)) return error;

  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (error.code === "ECONNABORTED") {
      return createAppError("TIMEOUT", "Request timed out. Please try again.", {
        cause: error,
        retryable: true,
      });
    }
    if (!error.response) {
      return createAppError("NETWORK_ERROR", "Network error. Check your connection.", {
        cause: error,
        retryable: true,
      });
    }
    const status = error.response.status;
    const message = error.response.data?.message ?? error.message ?? fallback;
    if (status === 401 || status === 403) {
      return createAppError("UNAUTHORIZED", message, {
        status,
        cause: error,
        fieldErrors: error.response.data?.errors,
        retryable: false,
      });
    }
    if (status === 422) {
      return createAppError("VALIDATION_ERROR", message, {
        status,
        cause: error,
        fieldErrors: error.response.data?.errors,
        retryable: false,
      });
    }
    return createAppError("API_ERROR", message, {
      status,
      cause: error,
      fieldErrors: error.response.data?.errors,
      retryable: status >= 500,
    });
  }

  if (error instanceof Error) {
    return appErrorFromMessage(error.message, error);
  }

  return createAppError("UNKNOWN", fallback, { cause: error });
}

export function getErrorMessage(error: unknown, fallback = "Something went wrong"): string {
  return toAppError(error, fallback).message;
}
