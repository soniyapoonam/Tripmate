import type { ApiErrorResponse, ApiResponse, ApiSuccessResponse } from "@/types/api";

export type { ApiErrorResponse, ApiResponse, ApiSuccessResponse };

export function isApiSuccess<T>(response: ApiResponse<T>): response is ApiSuccessResponse<T> {
  return response.success === true;
}

export function isApiError(response: ApiResponse<unknown>): response is ApiErrorResponse {
  return response.success === false;
}

export function unwrapApiData<T>(response: ApiResponse<T>): T {
  if (!isApiSuccess(response)) {
    throw new Error(response.message || "API request failed");
  }
  return response.data;
}
