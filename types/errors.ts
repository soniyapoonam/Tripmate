/**
 * Application error taxonomy — provider-agnostic.
 * Map Axios / Zod / domain failures into this shape at the boundary.
 */

export type AppErrorCode =
  | "VALIDATION_ERROR"
  | "API_ERROR"
  | "NETWORK_ERROR"
  | "TIMEOUT"
  | "ROUTE_NOT_FOUND"
  | "INVALID_ROUTE"
  | "VEHICLE_UNAVAILABLE"
  | "INVALID_DATE"
  | "PAST_DATE"
  | "INVALID_EMAIL"
  | "INVALID_PHONE"
  | "BOOKING_FAILED"
  | "PAYMENT_FAILED"
  | "UNAUTHORIZED"
  | "UNKNOWN";

export interface AppError {
  code: AppErrorCode;
  message: string;
  /** Field-level validation (Laravel / Zod style) */
  fieldErrors?: Record<string, string | string[]>;
  status?: number;
  retryable?: boolean;
  cause?: unknown;
}

export function createAppError(
  code: AppErrorCode,
  message: string,
  extras: Omit<AppError, "code" | "message"> = {},
): AppError {
  return { code, message, ...extras };
}

export function isAppError(value: unknown): value is AppError {
  return (
    typeof value === "object" &&
    value !== null &&
    "code" in value &&
    "message" in value &&
    typeof (value as AppError).code === "string" &&
    typeof (value as AppError).message === "string"
  );
}

/** Infer domain error from free-text / thrown Error messages (mock-friendly). */
export function appErrorFromMessage(message: string, cause?: unknown): AppError {
  const lower = message.toLowerCase();
  if (lower.includes("route not found") || lower.includes("invalid route")) {
    return createAppError(
      lower.includes("invalid route") ? "INVALID_ROUTE" : "ROUTE_NOT_FOUND",
      message,
      { cause, retryable: false },
    );
  }
  if (lower.includes("vehicle unavailable") || lower.includes("no vehicles available")) {
    return createAppError("VEHICLE_UNAVAILABLE", message, { cause, retryable: true });
  }
  if (lower.includes("past") && lower.includes("date")) {
    return createAppError("PAST_DATE", message, { cause, retryable: false });
  }
  if (lower.includes("invalid date") || (lower.includes("date") && lower.includes("required"))) {
    return createAppError("INVALID_DATE", message, { cause, retryable: false });
  }
  if (lower.includes("email")) {
    return createAppError("INVALID_EMAIL", message, { cause, retryable: false });
  }
  if (lower.includes("mobile") || lower.includes("phone")) {
    return createAppError("INVALID_PHONE", message, { cause, retryable: false });
  }
  if (lower.includes("booking") && (lower.includes("fail") || lower.includes("unable"))) {
    return createAppError("BOOKING_FAILED", message, { cause, retryable: true });
  }
  if (lower.includes("unauthorized") || lower.includes("unauthenticated")) {
    return createAppError("UNAUTHORIZED", message, { cause, status: 401, retryable: false });
  }
  if (lower.includes("payment")) {
    return createAppError("PAYMENT_FAILED", message, { cause, retryable: true });
  }
  if (lower.includes("timeout") || lower.includes("timed out")) {
    return createAppError("TIMEOUT", message, { cause, retryable: true });
  }
  if (lower.includes("network")) {
    return createAppError("NETWORK_ERROR", message, { cause, retryable: true });
  }
  return createAppError("UNKNOWN", message, { cause });
}
