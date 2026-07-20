/**
 * Shared Axios instance — re-exported from `@/api` for backward compatibility.
 * New code should prefer `import { apiClient, get, post } from "@/api"`.
 */
export { apiClient } from "@/api/client";
export { getErrorMessage as getApiErrorMessage } from "@/api/error";
