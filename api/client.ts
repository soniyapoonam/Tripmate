import axios, { type AxiosError, type AxiosInstance } from "axios";

import { env } from "@/lib/env";
import { appConfig } from "@/config/app.config";
import type { ApiErrorResponse } from "@/types/api";

/**
 * Shared Axios instance for future Laravel API communication.
 * Prefer `@/api/request` helpers (get/post/put/delete) from repositories/services.
 * UI must never import this client directly.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: appConfig.api.timeoutMs,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
    ...appConfig.api.defaultHeaders,
  },
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = window.localStorage.getItem(appConfig.auth.tokenStorageKey);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorResponse>) => Promise.reject(error),
);
