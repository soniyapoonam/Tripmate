/**
 * Public API module — repositories & services should use this.
 * Components must not call HTTP here.
 */

export { apiClient } from "./client";
export { apiRequest, del, get, post, put, request } from "./request";
export type { ApiRequestOptions } from "./request";
export {
  isApiError,
  isApiSuccess,
  unwrapApiData,
} from "./response";
export type { ApiErrorResponse, ApiResponse, ApiSuccessResponse } from "./response";
export { getErrorMessage, toAppError } from "./error";
