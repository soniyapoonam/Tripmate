/**
 * Typed access to public environment variables.
 * Never put secrets in NEXT_PUBLIC_* variables.
 *
 * Provider switches (architecture only — no live Google keys required):
 * - NEXT_PUBLIC_PLACES_PROVIDER=mock|google
 * - NEXT_PUBLIC_ROUTES_PROVIDER=mock|google
 * - NEXT_PUBLIC_GOOGLE_MAPS_KEY=
 */

export type PlacesProviderEnv = "mock" | "google";
export type RoutesProviderEnv = "mock" | "google";

function asProvider(value: string | undefined, fallback: "mock"): PlacesProviderEnv | RoutesProviderEnv {
  if (value === "google" || value === "mock") return value;
  return fallback;
}

export const env = {
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  appName: process.env.NEXT_PUBLIC_APP_NAME ?? "TripMate Travels",
  apiBaseUrl:
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:8000/api/v1",
  /** Alias for NEXT_PUBLIC_API_URL */
  apiUrl:
    process.env.NEXT_PUBLIC_API_URL ??
    process.env.NEXT_PUBLIC_API_BASE_URL ??
    "http://localhost:8000/api/v1",
  googleMapsApiKey:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ??
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ??
    "",
  /** Explicit alias used in architecture docs */
  googleMapsKey:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY ??
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ??
    "",
  placesProvider: asProvider(process.env.NEXT_PUBLIC_PLACES_PROVIDER, "mock") as PlacesProviderEnv,
  routesProvider: asProvider(process.env.NEXT_PUBLIC_ROUTES_PROVIDER, "mock") as RoutesProviderEnv,
  razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "",
  /** Future: razorpay | stripe | laravel | mock — no live integration yet */
  paymentProvider: process.env.NEXT_PUBLIC_PAYMENT_PROVIDER ?? "mock",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  cdnUrl: process.env.NEXT_PUBLIC_CDN_URL ?? "",
} as const;
