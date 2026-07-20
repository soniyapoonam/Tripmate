import type { AxiosRequestConfig } from "axios";

import { apiClient } from "@/api/client";
import { toAppError } from "@/api/error";

export interface ApiRequestOptions extends AxiosRequestConfig {
  /** Extra retries after the first attempt (default 0) */
  retry?: number;
  /** Delay between retries in ms (default 400) */
  retryDelayMs?: number;
}

async function sleep(ms: number) {
  await new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Execute a request with optional retry for timeout / network / 5xx.
 * Placeholders only — no live Laravel endpoints required yet.
 */
export async function request<T>(config: ApiRequestOptions): Promise<T> {
  const retries = config.retry ?? 0;
  const delay = config.retryDelayMs ?? 400;
  const axiosConfig: ApiRequestOptions = { ...config };
  delete axiosConfig.retry;
  delete axiosConfig.retryDelayMs;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await apiClient.request<T>(axiosConfig);
      return response.data;
    } catch (error) {
      const appError = toAppError(error);
      const canRetry =
        attempt < retries &&
        Boolean(appError.retryable) &&
        (appError.code === "TIMEOUT" ||
          appError.code === "NETWORK_ERROR" ||
          appError.code === "API_ERROR");

      if (!canRetry) {
        throw appError;
      }
      await sleep(delay * (attempt + 1));
    }
  }

  throw toAppError(new Error("Request failed after retries"));
}

export function get<T>(url: string, options?: ApiRequestOptions) {
  return request<T>({ ...options, method: "GET", url });
}

export function post<T>(url: string, data?: unknown, options?: ApiRequestOptions) {
  return request<T>({ ...options, method: "POST", url, data });
}

export function put<T>(url: string, data?: unknown, options?: ApiRequestOptions) {
  return request<T>({ ...options, method: "PUT", url, data });
}

export function del<T>(url: string, options?: ApiRequestOptions) {
  return request<T>({ ...options, method: "DELETE", url });
}

/** Alias matching common REST naming */
export const apiRequest = {
  get,
  post,
  put,
  delete: del,
  request,
};
